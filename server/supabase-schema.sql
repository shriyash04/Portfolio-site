-- ==============================================================================
-- SHIROYASH KHOT PORTFOLIO - SUPABASE POSTGRESQL SCHEMA
-- Execute this script in the Supabase Dashboard SQL Editor (or via psql)
-- ==============================================================================

-- 1. PROJECTS TABLE
CREATE TABLE IF NOT EXISTS projects (
  id TEXT PRIMARY KEY,
  slug TEXT NOT NULL UNIQUE,
  title TEXT NOT NULL,
  subtitle TEXT NOT NULL,
  badge_label TEXT DEFAULT 'Self-initiated concept / Portfolio project',
  category TEXT NOT NULL,
  year TEXT NOT NULL,
  hero_image TEXT NOT NULL,
  secondary_image TEXT,
  overview TEXT NOT NULL,
  problem_opportunity TEXT,
  approach TEXT,
  design_decisions JSONB DEFAULT '[]'::jsonb,
  key_features JSONB DEFAULT '[]'::jsonb,
  technologies JSONB DEFAULT '[]'::jsonb,
  responsive_highlights JSONB DEFAULT '[]'::jsonb,
  live_demo_url TEXT DEFAULT '#',
  github_url TEXT DEFAULT '',
  deliverables JSONB DEFAULT '[]'::jsonb,
  published BOOLEAN DEFAULT true,
  featured BOOLEAN DEFAULT false,
  order_num INTEGER DEFAULT 0,
  view_count INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Index for ordering and published queries
CREATE INDEX IF NOT EXISTS idx_projects_order ON projects (order_num ASC);
CREATE INDEX IF NOT EXISTS idx_projects_published ON projects (published);

-- 2. CONTENT TABLE (Single row for portfolio content)
CREATE TABLE IF NOT EXISTS content (
  id TEXT PRIMARY KEY DEFAULT 'main',
  personal_info JSONB NOT NULL,
  seo JSONB NOT NULL,
  services JSONB NOT NULL,
  process_steps JSONB NOT NULL,
  why_work_with_me JSONB NOT NULL,
  tech_stack JSONB NOT NULL,
  client_faqs JSONB NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. ENQUIRIES TABLE
CREATE TABLE IF NOT EXISTS enquiries (
  id TEXT PRIMARY KEY,
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  company TEXT,
  service_type TEXT NOT NULL,
  budget_range TEXT NOT NULL,
  timeline TEXT NOT NULL,
  project_summary TEXT NOT NULL,
  status TEXT DEFAULT 'New' CHECK (status IN ('New', 'Contacted', 'In Progress', 'Completed', 'Archived')),
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_enquiries_status ON enquiries (status);
CREATE INDEX IF NOT EXISTS idx_enquiries_created_at ON enquiries (created_at DESC);

-- 4. VISITOR ANALYTICS TABLE
CREATE TABLE IF NOT EXISTS analytics (
  id TEXT PRIMARY KEY,
  visitor_id TEXT NOT NULL,
  path TEXT NOT NULL,
  referrer TEXT,
  user_agent TEXT,
  device_type TEXT CHECK (device_type IN ('Desktop', 'Mobile', 'Tablet')),
  country TEXT,
  project_id TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_analytics_created_at ON analytics (created_at DESC);
CREATE INDEX IF NOT EXISTS idx_analytics_visitor_id ON analytics (visitor_id);
CREATE INDEX IF NOT EXISTS idx_analytics_path ON analytics (path);

-- 5. MEDIA ASSETS TABLE
CREATE TABLE IF NOT EXISTS media (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  url TEXT NOT NULL,
  category TEXT DEFAULT 'Projects',
  dimensions TEXT DEFAULT '1920x1080',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 6. SETTINGS TABLE
CREATE TABLE IF NOT EXISTS settings (
  id TEXT PRIMARY KEY DEFAULT 'main',
  site_name TEXT DEFAULT 'Shriyash Khot Studio',
  tracking_enabled BOOLEAN DEFAULT true,
  notify_on_enquiry BOOLEAN DEFAULT true,
  primary_contact_email TEXT DEFAULT 'shriyashkhot04@gmail.com',
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 7. ADMIN USERS TABLE
CREATE TABLE IF NOT EXISTS admin_users (
  username TEXT PRIMARY KEY,
  password_hash TEXT NOT NULL,
  last_login TIMESTAMPTZ,
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ENABLE ROW LEVEL SECURITY (RLS) FOR PRODUCTION SAFETY
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE content ENABLE ROW LEVEL SECURITY;
ALTER TABLE enquiries ENABLE ROW LEVEL SECURITY;
ALTER TABLE analytics ENABLE ROW LEVEL SECURITY;
ALTER TABLE media ENABLE ROW LEVEL SECURITY;
ALTER TABLE settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE admin_users ENABLE ROW LEVEL SECURITY;

-- Allow service_role key full bypass for backend API queries
DROP POLICY IF EXISTS "Service Role Full Access Projects" ON projects;
CREATE POLICY "Service Role Full Access Projects" ON projects USING (auth.role() = 'service_role') WITH CHECK (auth.role() = 'service_role');

DROP POLICY IF EXISTS "Service Role Full Access Content" ON content;
CREATE POLICY "Service Role Full Access Content" ON content USING (auth.role() = 'service_role') WITH CHECK (auth.role() = 'service_role');

DROP POLICY IF EXISTS "Service Role Full Access Enquiries" ON enquiries;
CREATE POLICY "Service Role Full Access Enquiries" ON enquiries USING (auth.role() = 'service_role') WITH CHECK (auth.role() = 'service_role');

DROP POLICY IF EXISTS "Service Role Full Access Analytics" ON analytics;
CREATE POLICY "Service Role Full Access Analytics" ON analytics USING (auth.role() = 'service_role') WITH CHECK (auth.role() = 'service_role');

DROP POLICY IF EXISTS "Service Role Full Access Media" ON media;
CREATE POLICY "Service Role Full Access Media" ON media USING (auth.role() = 'service_role') WITH CHECK (auth.role() = 'service_role');

DROP POLICY IF EXISTS "Service Role Full Access Settings" ON settings;
CREATE POLICY "Service Role Full Access Settings" ON settings USING (auth.role() = 'service_role') WITH CHECK (auth.role() = 'service_role');

DROP POLICY IF EXISTS "Service Role Full Access AdminUsers" ON admin_users;
CREATE POLICY "Service Role Full Access AdminUsers" ON admin_users USING (auth.role() = 'service_role') WITH CHECK (auth.role() = 'service_role');

-- Public Read Policies for published projects and site content (in case client direct read is ever used)
DROP POLICY IF EXISTS "Public Read Published Projects" ON projects;
CREATE POLICY "Public Read Published Projects" ON projects FOR SELECT USING (published = true);

DROP POLICY IF EXISTS "Public Read Content" ON content;
CREATE POLICY "Public Read Content" ON content FOR SELECT USING (true);

DROP POLICY IF EXISTS "Public Read Settings" ON settings;
CREATE POLICY "Public Read Settings" ON settings FOR SELECT USING (true);

DROP POLICY IF EXISTS "Public Read Media" ON media;
CREATE POLICY "Public Read Media" ON media FOR SELECT USING (true);
