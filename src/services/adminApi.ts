/**
 * Admin API service client
 * Sends authenticated requests to /api/admin/* endpoints
 */

const TOKEN_KEY = 'shriyash_admin_token';

export const adminAuth = {
  getToken: (): string | null => {
    try {
      return localStorage.getItem(TOKEN_KEY);
    } catch {
      return null;
    }
  },
  setToken: (token: string) => {
    try {
      localStorage.setItem(TOKEN_KEY, token);
    } catch {
      // Ignore
    }
  },
  clearToken: () => {
    try {
      localStorage.removeItem(TOKEN_KEY);
    } catch {
      // Ignore
    }
  },
};

const getHeaders = () => {
  const token = adminAuth.getToken();
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  };
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }
  return headers;
};

async function handleResponse<T>(res: Response): Promise<T> {
  if (res.status === 401) {
    adminAuth.clearToken();
    throw new Error('Unauthorized');
  }
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.error || 'Server request failed');
  }
  return data;
}

export const adminApi = {
  // Auth
  login: async (username: string, password: string) => {
    const res = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password }),
    });
    const data = await handleResponse<{ token: string; user: { username: string } }>(res);
    if (data.token) {
      adminAuth.setToken(data.token);
    }
    return data;
  },

  logout: async () => {
    try {
      await fetch('/api/auth/logout', { method: 'POST', headers: getHeaders() });
    } finally {
      adminAuth.clearToken();
    }
  },

  verifySession: async (): Promise<{ authenticated: boolean; user?: { username: string } }> => {
    try {
      const res = await fetch('/api/auth/verify', { headers: getHeaders() });
      if (!res.ok) return { authenticated: false };
      return await res.json();
    } catch {
      return { authenticated: false };
    }
  },

  changePassword: async (currentPassword: string, newPassword: string) => {
    const res = await fetch('/api/admin/change-password', {
      method: 'PUT',
      headers: getHeaders(),
      body: JSON.stringify({ currentPassword, newPassword }),
    });
    return handleResponse<{ success: boolean; message: string }>(res);
  },

  // Overview & Analytics
  getOverview: async () => {
    const res = await fetch('/api/admin/overview', { headers: getHeaders() });
    return handleResponse<any>(res);
  },

  getAnalytics: async () => {
    const res = await fetch('/api/admin/analytics', { headers: getHeaders() });
    return handleResponse<any>(res);
  },

  // Projects CRUD
  getProjects: async () => {
    const res = await fetch('/api/admin/projects', { headers: getHeaders() });
    return handleResponse<{ projects: any[] }>(res);
  },

  createProject: async (projectData: any) => {
    const res = await fetch('/api/admin/projects', {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(projectData),
    });
    return handleResponse<{ project: any }>(res);
  },

  updateProject: async (id: string, projectData: any) => {
    const res = await fetch(`/api/admin/projects/${id}`, {
      method: 'PUT',
      headers: getHeaders(),
      body: JSON.stringify(projectData),
    });
    return handleResponse<{ project: any }>(res);
  },

  deleteProject: async (id: string) => {
    const res = await fetch(`/api/admin/projects/${id}`, {
      method: 'DELETE',
      headers: getHeaders(),
    });
    return handleResponse<{ success: boolean }>(res);
  },

  reorderProjects: async (orderedIds: string[]) => {
    const res = await fetch('/api/admin/projects/reorder', {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify({ orderedIds }),
    });
    return handleResponse<{ projects: any[] }>(res);
  },

  // Content
  getContent: async () => {
    const res = await fetch('/api/admin/content', { headers: getHeaders() });
    return handleResponse<{ content: any }>(res);
  },

  updateContent: async (contentData: any) => {
    const res = await fetch('/api/admin/content', {
      method: 'PUT',
      headers: getHeaders(),
      body: JSON.stringify(contentData),
    });
    return handleResponse<{ success: boolean; content: any }>(res);
  },

  // Enquiries
  getEnquiries: async (status?: string, search?: string) => {
    const params = new URLSearchParams();
    if (status && status !== 'All') params.append('status', status);
    if (search) params.append('search', search);

    const res = await fetch(`/api/admin/enquiries?${params.toString()}`, { headers: getHeaders() });
    return handleResponse<{ enquiries: any[] }>(res);
  },

  updateEnquiryStatus: async (id: string, status: string, notes?: string) => {
    const res = await fetch(`/api/admin/enquiries/${id}/status`, {
      method: 'PATCH',
      headers: getHeaders(),
      body: JSON.stringify({ status, notes }),
    });
    return handleResponse<{ enquiry: any }>(res);
  },

  deleteEnquiry: async (id: string) => {
    const res = await fetch(`/api/admin/enquiries/${id}`, {
      method: 'DELETE',
      headers: getHeaders(),
    });
    return handleResponse<{ success: boolean }>(res);
  },

  // Media
  getMedia: async () => {
    const res = await fetch('/api/admin/media', { headers: getHeaders() });
    return handleResponse<{ media: any[] }>(res);
  },

  createMedia: async (mediaData: { title: string; url: string; category?: string; dimensions?: string }) => {
    const res = await fetch('/api/admin/media', {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(mediaData),
    });
    return handleResponse<{ asset: any }>(res);
  },

  deleteMedia: async (id: string) => {
    const res = await fetch(`/api/admin/media/${id}`, {
      method: 'DELETE',
      headers: getHeaders(),
    });
    return handleResponse<{ success: boolean }>(res);
  },

  // Settings
  getSettings: async () => {
    const res = await fetch('/api/admin/settings', { headers: getHeaders() });
    return handleResponse<any>(res);
  },

  updateSettings: async (settingsData: any) => {
    const res = await fetch('/api/admin/settings', {
      method: 'PUT',
      headers: getHeaders(),
      body: JSON.stringify(settingsData),
    });
    return handleResponse<{ success: boolean; settings: any }>(res);
  },
};
