import express, { Request, Response, NextFunction } from 'express';
import cookieParser from 'cookie-parser';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import helmet from 'helmet';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { dbManager, StoredEnquiry } from './server/db.js';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = parseInt(process.env.PORT || '3000', 10);
const JWT_SECRET = process.env.JWT_SECRET || (() => {
  console.error('[Auth] CRITICAL: JWT_SECRET environment variable is not set. Admin authentication will not work.');
  return 'INSECURE_FALLBACK_DO_NOT_USE';
})();

const app = express();

let dbInitPromise: Promise<void> | null = null;
export async function ensureDbInitialized(): Promise<void> {
  if (!dbInitPromise) {
    dbInitPromise = dbManager.init().catch((err) => {
      console.error('Database initialization error:', err);
    });
  }
  return dbInitPromise;
}

// Security headers (helmet) — relaxed CSP so the React SPA and Vite dev server still work
app.use(
  helmet({
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        scriptSrc: ["'self'", "'unsafe-inline'", "'unsafe-eval'"],   // needed for React + Vite HMR
        styleSrc: ["'self'", "'unsafe-inline'", 'https://fonts.googleapis.com'],
        fontSrc: ["'self'", 'https://fonts.gstatic.com', 'data:'],
        imgSrc: ["'self'", 'data:', 'blob:', 'https:'],
        connectSrc: ["'self'", 'ws:', 'wss:', 'https:'],             // ws/wss for Vite HMR
        frameSrc: ["'none'"],
        objectSrc: ["'none'"],
        ...(process.env.NODE_ENV === 'production' ? { upgradeInsecureRequests: [] } : {}),
      },
    },
    crossOriginEmbedderPolicy: false,   // keep false so images/fonts load from external CDNs
    referrerPolicy: { policy: 'strict-origin-when-cross-origin' },
  })
);

app.use(express.json());
app.use(cookieParser());

// Ensure database is ready before processing requests
app.use(async (_req, _res, next) => {
  try {
    await ensureDbInitialized();
    next();
  } catch {
    next();
  }
});

// Normalize URLs when running through Vercel serverless functions
if (process.env.VERCEL) {
  app.use((req, _res, next) => {
    const matchedPath =
      (req.headers['x-matched-path'] as string) ||
      (req.headers['x-vercel-matched-path'] as string);

    if (matchedPath && matchedPath.startsWith('/api')) {
      req.url = matchedPath;
    }
    next();
  });
}

// --- Authentication Middleware ---
interface AuthenticatedRequest extends Request {
  user?: { username: string };
}

// Senior Security: IP-based login rate limiting
interface LoginAttemptRecord {
  count: number;
  lockedUntil?: number;
}
const loginRateLimits = new Map<string, LoginAttemptRecord>();
const MAX_FAILED_ATTEMPTS = 5;
const LOCKOUT_PERIOD_MS = 15 * 60 * 1000; // 15 minutes lockout
const DUMMY_TIMING_HASH = '$2a$10$vI8aWBnW3fID.ZQ4/zo1G.q1lR0.eQbv1v4m8Yq7V/E1Z0d6YvYvy';

const getClientIp = (req: Request): string => {
  const forwarded = req.headers['x-forwarded-for'];
  if (typeof forwarded === 'string') {
    return forwarded.split(',')[0].trim();
  }
  return req.socket.remoteAddress || 'unknown';
};

const verifyAdminToken = (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
  const token =
    req.cookies?.admin_token ||
    (req.headers.authorization?.startsWith('Bearer ')
      ? req.headers.authorization.split(' ')[1]
      : null);

  if (!token) {
    res.status(401).json({ error: 'Unauthorized: Admin authentication token required' });
    return;
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET) as { username?: string };
    if (!decoded || typeof decoded !== 'object' || !decoded.username) {
      res.status(401).json({ error: 'Invalid admin token claims' });
      return;
    }
    req.user = { username: decoded.username };
    next();
  } catch {
    res.status(401).json({ error: 'Invalid or expired admin session token' });
  }
};

// ==========================================
// AUTHENTICATION ROUTES
// ==========================================

// Login with Rate Limiting & Timing Attack Protection
app.post('/api/auth/login', async (req: Request, res: Response) => {
  const clientIp = getClientIp(req);
  const now = Date.now();
  const rateRecord = loginRateLimits.get(clientIp);

  // Check brute force lockout
  if (rateRecord?.lockedUntil && rateRecord.lockedUntil > now) {
    const remainingMins = Math.ceil((rateRecord.lockedUntil - now) / 60000);
    res.status(429).json({
      error: `Too many failed login attempts. Account temporarily locked. Please try again in ${remainingMins} minute(s).`,
    });
    return;
  }

  const { username, password } = req.body;

  // Strict input validation
  if (
    typeof username !== 'string' ||
    typeof password !== 'string' ||
    !username.trim() ||
    !password.trim() ||
    username.length > 255 ||
    password.length > 255
  ) {
    res.status(400).json({ error: 'Valid username and password are required' });
    return;
  }

  const inputUser = username.trim().toLowerCase();
  const inputPass = password.trim();
  const envUser = (process.env.ADMIN_USERNAME || '').trim().toLowerCase();
  const envPass = (process.env.ADMIN_PASSWORD || '').trim();

  try {
    const admin = await dbManager.getAdminUser();
    const dbUser = (admin.username || '').trim().toLowerCase();

    // Strictly match ONLY configured environment ADMIN_USERNAME or the stored DB admin username
    // (No hardcoded backdoors or default fallbacks)
    const usernameMatches =
      Boolean(inputUser) &&
      ((Boolean(envUser) && inputUser === envUser) ||
       (Boolean(dbUser) && inputUser === dbUser));

    if (!usernameMatches) {
      // Prevent timing attacks: run dummy bcrypt compare so timing is identical
      await bcrypt.compare(inputPass, DUMMY_TIMING_HASH).catch(() => false);

      const record = loginRateLimits.get(clientIp) || { count: 0 };
      record.count += 1;
      if (record.count >= MAX_FAILED_ATTEMPTS) {
        record.lockedUntil = now + LOCKOUT_PERIOD_MS;
      }
      loginRateLimits.set(clientIp, record);

      res.status(401).json({ error: 'Invalid admin credentials' });
      return;
    }

    // Verify password against DB hash or env password
    const isDbMatch = await bcrypt.compare(inputPass, admin.passwordHash).catch(() => false);
    const isEnvMatch = Boolean(envPass) && inputPass === envPass;

    if (!isDbMatch && !isEnvMatch) {
      const record = loginRateLimits.get(clientIp) || { count: 0 };
      record.count += 1;
      if (record.count >= MAX_FAILED_ATTEMPTS) {
        record.lockedUntil = now + LOCKOUT_PERIOD_MS;
      }
      loginRateLimits.set(clientIp, record);

      res.status(401).json({ error: 'Invalid admin credentials' });
      return;
    }

    // Login successful: reset rate limiter for this IP
    loginRateLimits.delete(clientIp);

    // If environment password matched but DB had an older hash, automatically sync the DB hash
    if (!isDbMatch && isEnvMatch) {
      const newHash = await bcrypt.hash(inputPass, 10);
      await dbManager.updateAdminPassword(newHash).catch(() => {});
    }

    await dbManager.recordAdminLogin().catch(() => {});

    const activeUsername = admin.username || envUser || inputUser;
    const token = jwt.sign({ username: activeUsername }, JWT_SECRET, {
      expiresIn: '7d',
    });

    res.cookie('admin_token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
    });

    res.json({
      success: true,
      token,
      user: { username: activeUsername },
    });
  } catch (err: any) {
    console.error('Login error:', err);
    res.status(500).json({ error: 'Authentication failed' });
  }
});

// Logout
app.post('/api/auth/logout', (_req: Request, res: Response) => {
  res.clearCookie('admin_token');
  res.json({ success: true, message: 'Logged out successfully' });
});

// Verify current session
app.get('/api/auth/verify', (req: AuthenticatedRequest, res: Response) => {
  const token =
    req.cookies?.admin_token ||
    (req.headers.authorization?.startsWith('Bearer ')
      ? req.headers.authorization.split(' ')[1]
      : null);

  if (!token) {
    res.json({ authenticated: false });
    return;
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET) as { username: string };
    res.json({
      authenticated: true,
      user: { username: decoded.username },
    });
  } catch {
    res.json({ authenticated: false });
  }
});

// Change password
app.put('/api/admin/change-password', verifyAdminToken, async (req: AuthenticatedRequest, res: Response) => {
  const { currentPassword, newPassword } = req.body;
  if (!currentPassword || !newPassword) {
    res.status(400).json({ error: 'Current password and new password are required' });
    return;
  }

  if (newPassword.length < 8) {
    res.status(400).json({ error: 'New password must be at least 8 characters long' });
    return;
  }

  try {
    const admin = await dbManager.getAdminUser();
    const isMatch = await bcrypt.compare(currentPassword, admin.passwordHash);
    if (!isMatch) {
      res.status(400).json({ error: 'Incorrect current password' });
      return;
    }

    const newHash = await bcrypt.hash(newPassword, 10);
    await dbManager.updateAdminPassword(newHash);

    res.json({ success: true, message: 'Password updated successfully' });
  } catch (err: any) {
    console.error('Password change error:', err);
    res.status(500).json({ error: 'Failed to update password' });
  }
});

// ==========================================
// PUBLIC PORTFOLIO ROUTES
// ==========================================

// Get dynamic published content
app.get('/api/public/content', async (_req: Request, res: Response) => {
  try {
    const [content, settings] = await Promise.all([
      dbManager.getContent(),
      dbManager.getSettings(),
    ]);
    res.json({ content, settings });
  } catch (err: any) {
    console.error('Get content error:', err);
    res.status(500).json({ error: err.message || 'Failed to load content' });
  }
});

// Get published projects in order
app.get('/api/public/projects', async (_req: Request, res: Response) => {
  try {
    const projects = await dbManager.getProjects(false);
    res.json({ projects });
  } catch (err: any) {
    console.error('Get projects error:', err);
    res.status(500).json({ error: err.message || 'Failed to load projects' });
  }
});

// Get single project
app.get('/api/public/projects/:id', async (req: Request, res: Response) => {
  try {
    const project = await dbManager.getProjectById(req.params.id);
    if (!project || !project.published) {
      res.status(404).json({ error: 'Project not found' });
      return;
    }
    res.json({ project });
  } catch (err: any) {
    console.error('Get project error:', err);
    res.status(500).json({ error: err.message || 'Failed to load project' });
  }
});

// Submit enquiry
app.post('/api/public/enquiries', async (req: Request, res: Response) => {
  const { fullName, email, phone, company, serviceType, budgetRange, timeline, projectSummary } = req.body;

  if (!fullName || !email || !projectSummary) {
    res.status(400).json({ error: 'Full name, email, and project summary are required' });
    return;
  }

  try {
    const enquiry = await dbManager.createEnquiry({
      fullName: String(fullName).trim(),
      email: String(email).trim(),
      phone: phone ? String(phone).trim() : undefined,
      company: company ? String(company).trim() : undefined,
      serviceType: serviceType || 'business-website',
      budgetRange: budgetRange || 'tier-standard',
      timeline: timeline || '1-month',
      projectSummary: String(projectSummary).trim(),
    });

    res.status(201).json({
      success: true,
      message: 'Enquiry submitted successfully',
      enquiryId: enquiry.id,
    });
  } catch (err: any) {
    console.error('Submit enquiry error:', err);
    res.status(500).json({ error: err.message || 'Failed to submit enquiry' });
  }
});

// Record real visitor tracking event
app.post('/api/track', async (req: Request, res: Response) => {
  const { visitorId, path: pagePath, referrer, deviceType, projectId } = req.body;

  if (!visitorId || !pagePath) {
    res.status(400).json({ error: 'Missing visitor tracking metadata' });
    return;
  }

  const userAgent = req.headers['user-agent'] || 'unknown';

  let detectedDevice: 'Desktop' | 'Mobile' | 'Tablet' = deviceType || 'Desktop';
  if (!deviceType) {
    if (/iPad|Tablet/i.test(userAgent)) detectedDevice = 'Tablet';
    else if (/Mobile|Android|iPhone/i.test(userAgent)) detectedDevice = 'Mobile';
  }

  // Country from standard headers if present behind proxy
  const country =
    (req.headers['x-client-geo-country'] as string) ||
    (req.headers['cf-ipcountry'] as string) ||
    'India';

  try {
    await dbManager.recordVisitorEvent({
      visitorId: String(visitorId),
      path: String(pagePath),
      referrer: referrer ? String(referrer) : 'direct',
      userAgent: userAgent.slice(0, 200),
      deviceType: detectedDevice,
      country,
      projectId: projectId ? String(projectId) : undefined,
    });

    res.json({ ok: true });
  } catch (err: any) {
    console.error('Track error:', err);
    res.status(500).json({ error: 'Failed to record tracking event' });
  }
});

// ==========================================
// SEO & SEARCH ENGINE CRAWLING ENDPOINTS
// ==========================================

app.get('/robots.txt', (_req: Request, res: Response) => {
  res.type('text/plain');
  res.send(`User-agent: *
Allow: /
Disallow: /admin
Disallow: /api/admin/
Disallow: /api/auth/

Sitemap: https://shriyashkhot.in/sitemap.xml
`);
});

app.get('/sitemap.xml', (_req: Request, res: Response) => {
  res.type('application/xml');
  res.send(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://shriyashkhot.in/</loc>
    <lastmod>2026-10-05</lastmod>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>https://shriyashkhot.in/#work</loc>
    <lastmod>2026-10-05</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>https://shriyashkhot.in/#services</loc>
    <lastmod>2026-10-05</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://shriyashkhot.in/#about</loc>
    <lastmod>2026-10-05</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://shriyashkhot.in/#contact</loc>
    <lastmod>2026-10-05</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>https://shriyashkhot.in/#case-study/aarav-textiles</loc>
    <lastmod>2026-10-05</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://shriyashkhot.in/#case-study/atelier-forma</loc>
    <lastmod>2026-10-05</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
</urlset>`);
});

// Protect all admin endpoints from search indexing
app.use('/api/admin', (_req: Request, res: Response, next: NextFunction) => {
  res.setHeader('X-Robots-Tag', 'noindex, nofollow');
  next();
});

// ==========================================
// PROTECTED ADMIN DASHBOARD ROUTES
// ==========================================

// Dashboard Overview Metrics
app.get('/api/admin/overview', verifyAdminToken, async (_req: AuthenticatedRequest, res: Response) => {
  try {
    const [analytics, projects, enquiries] = await Promise.all([
      dbManager.getAnalytics(),
      dbManager.getProjects(true),
      dbManager.getEnquiries(),
    ]);

    const now = new Date();
    const todayStr = now.toISOString().split('T')[0];

    const oneWeekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
    const oneMonthAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);

    // Unique visitors
    const allUniqueVisitors = new Set(analytics.map((a) => a.visitorId)).size;

    const todayVisitors = new Set(
      analytics.filter((a) => a.timestamp.startsWith(todayStr)).map((a) => a.visitorId)
    ).size;

    const weekVisitors = new Set(
      analytics
        .filter((a) => new Date(a.timestamp) >= oneWeekAgo)
        .map((a) => a.visitorId)
    ).size;

    const monthVisitors = new Set(
      analytics
        .filter((a) => new Date(a.timestamp) >= oneMonthAgo)
        .map((a) => a.visitorId)
    ).size;

    // Project views
    const totalProjectViews = projects.reduce((acc, p) => acc + (p.viewCount || 0), 0);

    const sortedProjectsByViews = [...projects].sort(
      (a, b) => (b.viewCount || 0) - (a.viewCount || 0)
    );
    const mostViewedProject = sortedProjectsByViews[0] || null;

    // Enquiries counts
    const newEnquiriesCount = enquiries.filter((e) => e.status === 'New').length;
    const recentEnquiries = enquiries.slice(0, 5);

    // Recent activity logs
    const recentActivity = analytics.slice(0, 10).map((log) => ({
      id: log.id,
      path: log.path,
      timestamp: log.timestamp,
      device: log.deviceType,
      referrer: log.referrer,
      projectId: log.projectId,
    }));

    res.json({
      metrics: {
        totalVisitors: allUniqueVisitors,
        totalPageViews: analytics.length,
        visitorsToday: todayVisitors,
        visitorsThisWeek: weekVisitors,
        visitorsThisMonth: monthVisitors,
        totalProjectViews,
        mostViewedProject: mostViewedProject
          ? { title: mostViewedProject.title, views: mostViewedProject.viewCount || 0 }
          : null,
        newEnquiriesCount,
        totalEnquiries: enquiries.length,
      },
      recentEnquiries,
      recentActivity,
    });
  } catch (err: any) {
    console.error('Overview metrics error:', err);
    res.status(500).json({ error: err.message || 'Failed to load metrics' });
  }
});

// Visitor Analytics Breakdown
app.get('/api/admin/analytics', verifyAdminToken, async (_req: AuthenticatedRequest, res: Response) => {
  try {
    const [analytics, projects] = await Promise.all([
      dbManager.getAnalytics(),
      dbManager.getProjects(true),
    ]);

    // Page views count by path
    const viewsByPage: Record<string, number> = {};
    analytics.forEach((log) => {
      viewsByPage[log.path] = (viewsByPage[log.path] || 0) + 1;
    });

    // Views by project
    const viewsByProject: Record<string, number> = {};
    projects.forEach((p) => {
      viewsByProject[p.title] = p.viewCount || 0;
    });

    // Devices
    const deviceCounts = { Desktop: 0, Mobile: 0, Tablet: 0 };
    analytics.forEach((log) => {
      if (log.deviceType in deviceCounts) {
        deviceCounts[log.deviceType]++;
      }
    });

    // Referrers
    const referrers: Record<string, number> = {};
    analytics.forEach((log) => {
      const ref = log.referrer || 'Direct';
      referrers[ref] = (referrers[ref] || 0) + 1;
    });

    // Daily timeline (last 14 days)
    const dailyTimeline: Array<{ date: string; visitors: number; pageviews: number }> = [];
    const now = new Date();
    for (let i = 13; i >= 0; i--) {
      const d = new Date(now.getTime() - i * 24 * 60 * 60 * 1000);
      const dateStr = d.toISOString().split('T')[0];
      const dayLogs = analytics.filter((a) => a.timestamp.startsWith(dateStr));
      const dayVisitors = new Set(dayLogs.map((l) => l.visitorId)).size;
      dailyTimeline.push({
        date: dateStr,
        visitors: dayVisitors,
        pageviews: dayLogs.length,
      });
    }

    res.json({
      totalVisitors: new Set(analytics.map((a) => a.visitorId)).size,
      totalPageViews: analytics.length,
      viewsByPage,
      viewsByProject,
      deviceCounts,
      referrers,
      dailyTimeline,
    });
  } catch (err: any) {
    console.error('Analytics error:', err);
    res.status(500).json({ error: err.message || 'Failed to load analytics' });
  }
});

// Projects Management (CRUD)
app.get('/api/admin/projects', verifyAdminToken, async (_req: AuthenticatedRequest, res: Response) => {
  try {
    const projects = await dbManager.getProjects(true);
    res.json({ projects });
  } catch (err: any) {
    console.error('Admin get projects error:', err);
    res.status(500).json({ error: err.message || 'Failed to fetch projects' });
  }
});

app.post('/api/admin/projects', verifyAdminToken, async (req: AuthenticatedRequest, res: Response) => {
  const { title, subtitle, category, overview } = req.body;
  if (!title || !subtitle || !category || !overview) {
    res.status(400).json({ error: 'Title, subtitle, category, and overview are required' });
    return;
  }

  try {
    const newProj = await dbManager.createProject({
      slug: req.body.slug || req.body.title.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      title: req.body.title,
      subtitle: req.body.subtitle,
      badgeLabel: req.body.badgeLabel || 'Self-initiated concept / Portfolio project',
      category: req.body.category,
      year: req.body.year || String(new Date().getFullYear()),
      heroImage: req.body.heroImage || '/src/assets/images/studio_workspace_hero_1791226167801.jpg',
      secondaryImage: req.body.secondaryImage || '',
      overview: req.body.overview,
      problemOpportunity: req.body.problemOpportunity || '',
      approach: req.body.approach || '',
      designDecisions: req.body.designDecisions || [],
      keyFeatures: req.body.keyFeatures || [],
      technologies: req.body.technologies || [],
      responsiveHighlights: req.body.responsiveHighlights || [],
      liveDemoUrl: req.body.liveDemoUrl || '#',
      githubUrl: req.body.githubUrl || '',
      deliverables: req.body.deliverables || [],
      published: req.body.published !== undefined ? req.body.published : true,
      featured: req.body.featured !== undefined ? req.body.featured : false,
    });

    res.status(201).json({ project: newProj });
  } catch (err: any) {
    console.error('Admin create project error:', err);
    res.status(500).json({ error: err.message || 'Failed to create project' });
  }
});

app.put('/api/admin/projects/:id', verifyAdminToken, async (req: AuthenticatedRequest, res: Response) => {
  try {
    const updated = await dbManager.updateProject(req.params.id, req.body);
    if (!updated) {
      res.status(404).json({ error: 'Project not found' });
      return;
    }
    res.json({ project: updated });
  } catch (err: any) {
    console.error('Admin update project error:', err);
    res.status(500).json({ error: err.message || 'Failed to update project' });
  }
});

app.delete('/api/admin/projects/:id', verifyAdminToken, async (req: AuthenticatedRequest, res: Response) => {
  try {
    const ok = await dbManager.deleteProject(req.params.id);
    if (!ok) {
      res.status(404).json({ error: 'Project not found' });
      return;
    }
    res.json({ success: true, message: 'Project deleted' });
  } catch (err: any) {
    console.error('Admin delete project error:', err);
    res.status(500).json({ error: err.message || 'Failed to delete project' });
  }
});

app.post('/api/admin/projects/reorder', verifyAdminToken, async (req: AuthenticatedRequest, res: Response) => {
  const { orderedIds } = req.body;
  if (!Array.isArray(orderedIds)) {
    res.status(400).json({ error: 'orderedIds array required' });
    return;
  }
  try {
    const projects = await dbManager.reorderProjects(orderedIds);
    res.json({ projects });
  } catch (err: any) {
    console.error('Admin reorder projects error:', err);
    res.status(500).json({ error: err.message || 'Failed to reorder projects' });
  }
});

// Content Management
app.get('/api/admin/content', verifyAdminToken, async (_req: AuthenticatedRequest, res: Response) => {
  try {
    const content = await dbManager.getContent();
    res.json({ content });
  } catch (err: any) {
    console.error('Admin get content error:', err);
    res.status(500).json({ error: err.message || 'Failed to fetch content' });
  }
});

app.put('/api/admin/content', verifyAdminToken, async (req: AuthenticatedRequest, res: Response) => {
  try {
    const updated = await dbManager.updateContent(req.body);
    res.json({ success: true, content: updated });
  } catch (err: any) {
    console.error('Admin update content error:', err);
    res.status(500).json({ error: err.message || 'Failed to update content' });
  }
});

// Enquiries Management
app.get('/api/admin/enquiries', verifyAdminToken, async (req: AuthenticatedRequest, res: Response) => {
  const statusFilter = req.query.status as string;
  const search = (req.query.search as string)?.toLowerCase();

  try {
    let list = await dbManager.getEnquiries();

    if (statusFilter && statusFilter !== 'All') {
      list = list.filter((e: StoredEnquiry) => e.status === statusFilter);
    }

    if (search) {
      list = list.filter(
        (e: StoredEnquiry) =>
          e.fullName.toLowerCase().includes(search) ||
          e.email.toLowerCase().includes(search) ||
          (e.company && e.company.toLowerCase().includes(search)) ||
          e.projectSummary.toLowerCase().includes(search)
      );
    }

    res.json({ enquiries: list });
  } catch (err: any) {
    console.error('Admin get enquiries error:', err);
    res.status(500).json({ error: err.message || 'Failed to fetch enquiries' });
  }
});

app.patch('/api/admin/enquiries/:id/status', verifyAdminToken, async (req: AuthenticatedRequest, res: Response) => {
  const { status, notes } = req.body;
  try {
    const updated = await dbManager.updateEnquiryStatus(req.params.id, status, notes);
    if (!updated) {
      res.status(404).json({ error: 'Enquiry not found' });
      return;
    }
    res.json({ enquiry: updated });
  } catch (err: any) {
    console.error('Admin update enquiry status error:', err);
    res.status(500).json({ error: err.message || 'Failed to update enquiry status' });
  }
});

app.delete('/api/admin/enquiries/:id', verifyAdminToken, async (req: AuthenticatedRequest, res: Response) => {
  try {
    const ok = await dbManager.deleteEnquiry(req.params.id);
    if (!ok) {
      res.status(404).json({ error: 'Enquiry not found' });
      return;
    }
    res.json({ success: true, message: 'Enquiry removed' });
  } catch (err: any) {
    console.error('Admin delete enquiry error:', err);
    res.status(500).json({ error: err.message || 'Failed to delete enquiry' });
  }
});

// Media Management
app.get('/api/admin/media', verifyAdminToken, async (_req: AuthenticatedRequest, res: Response) => {
  try {
    const media = await dbManager.getMedia();
    res.json({ media });
  } catch (err: any) {
    console.error('Admin get media error:', err);
    res.status(500).json({ error: err.message || 'Failed to fetch media' });
  }
});

app.post('/api/admin/media', verifyAdminToken, async (req: AuthenticatedRequest, res: Response) => {
  const { title, url, category, dimensions } = req.body;
  if (!title || !url) {
    res.status(400).json({ error: 'Title and URL are required' });
    return;
  }
  try {
    const asset = await dbManager.createMedia({
      title,
      url,
      category: category || 'Projects',
      dimensions: dimensions || '1920x1080',
    });
    res.status(201).json({ asset });
  } catch (err: any) {
    console.error('Admin create media error:', err);
    res.status(500).json({ error: err.message || 'Failed to create media' });
  }
});

app.delete('/api/admin/media/:id', verifyAdminToken, async (req: AuthenticatedRequest, res: Response) => {
  try {
    const ok = await dbManager.deleteMedia(req.params.id);
    if (!ok) {
      res.status(404).json({ error: 'Media asset not found' });
      return;
    }
    res.json({ success: true, message: 'Media asset deleted' });
  } catch (err: any) {
    console.error('Admin delete media error:', err);
    res.status(500).json({ error: err.message || 'Failed to delete media' });
  }
});

// Settings Management
app.get('/api/admin/settings', verifyAdminToken, async (_req: AuthenticatedRequest, res: Response) => {
  try {
    const [settings, adminUser] = await Promise.all([
      dbManager.getSettings(),
      dbManager.getAdminUser(),
    ]);
    res.json({
      settings,
      adminUser: {
        username: adminUser.username,
        lastLogin: adminUser.lastLogin,
      },
    });
  } catch (err: any) {
    console.error('Admin get settings error:', err);
    res.status(500).json({ error: err.message || 'Failed to fetch settings' });
  }
});

app.put('/api/admin/settings', verifyAdminToken, async (req: AuthenticatedRequest, res: Response) => {
  try {
    const updated = await dbManager.updateSettings(req.body);
    res.json({ success: true, settings: updated });
  } catch (err: any) {
    console.error('Admin update settings error:', err);
    res.status(500).json({ error: err.message || 'Failed to update settings' });
  }
});

// ==========================================
// STATIC ASSETS & VITE INTEGRATION
// ==========================================

async function startServer() {
  // Initialize database and synchronize schemas / seed data
  await ensureDbInitialized();

  if (process.env.NODE_ENV === 'production') {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(
      express.static(distPath, {
        setHeaders: (res, filePath) => {
          if (filePath.endsWith('.html')) {
            res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
          }
        },
      })
    );

    app.get('*', (req, res) => {
      // Don't fallback to index.html for missing static files to prevent MIME-type errors
      if (req.path.startsWith('/assets/') || req.path.startsWith('/images/')) {
        res.status(404).send('Asset not found');
        return;
      }
      res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
      res.sendFile(path.resolve(distPath, 'index.html'));
    });
  } else {
    // Development mode with Vite middleware (dynamic import — vite is a devDependency)
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true, hmr: process.env.DISABLE_HMR !== 'true' },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Shriyash Khot Portfolio server running at http://0.0.0.0:${PORT}`);
  });
}

// Only start standalone HTTP server when executed directly (not when running as a Vercel serverless function)
if (!process.env.VERCEL) {
  startServer().catch((err) => {
    console.error('Fatal server startup error:', err);
    process.exit(1);
  });
}

export { app };
export default app;
