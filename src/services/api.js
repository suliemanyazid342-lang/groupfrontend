const BASE_URL = 'http://localhost:5000/api';

// ─── Token Management ─────────────────────────────────────────────────────────
export const tokenStore = {
  get: () => localStorage.getItem('accessToken'),
  getRefresh: () => localStorage.getItem('refreshToken'),
  set: (access, refresh) => {
    localStorage.setItem('accessToken', access);
    if (refresh) localStorage.setItem('refreshToken', refresh);
  },
  clear: () => {
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
    localStorage.removeItem('nestfinder_user');
  },
};

// ─── Core Fetch with Auto Token Refresh ──────────────────────────────────────
let isRefreshing = false;
let refreshQueue = [];

async function request(endpoint, options = {}) {
  const headers = { 'Content-Type': 'application/json', ...options.headers };
  const token = tokenStore.get();
  if (token) headers['Authorization'] = `Bearer ${token}`;

  const res = await fetch(`${BASE_URL}${endpoint}`, { ...options, headers });
  const data = await res.json().catch(() => ({}));

  if (res.status === 401 && data.code === 'TOKEN_EXPIRED') {
    if (isRefreshing) {
      return new Promise((resolve, reject) => {
        refreshQueue.push({ resolve, reject });
      }).then(() => request(endpoint, options));
    }
    isRefreshing = true;
    try {
      const refreshed = await refreshTokens();
      if (refreshed) {
        refreshQueue.forEach(p => p.resolve());
        refreshQueue = [];
        return request(endpoint, options);
      }
    } catch {
      refreshQueue.forEach(p => p.reject());
      refreshQueue = [];
      tokenStore.clear();
      window.dispatchEvent(new Event('auth:logout'));
    } finally {
      isRefreshing = false;
    }
  }

  if (!res.ok) throw { status: res.status, message: data.error || 'Request failed', details: data.details };
  return data;
}

async function refreshTokens() {
  const refreshToken = tokenStore.getRefresh();
  if (!refreshToken) return false;
  const res = await fetch(`${BASE_URL}/auth/refresh`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ refreshToken }),
  });
  if (!res.ok) return false;
  const data = await res.json();
  tokenStore.set(data.accessToken, data.refreshToken);
  return true;
}

// ─── Auth API ─────────────────────────────────────────────────────────────────
export const authAPI = {
  register: (payload) => request('/auth/register', { method: 'POST', body: JSON.stringify(payload) }),
  login: (email, password) => request('/auth/login', { method: 'POST', body: JSON.stringify({ email, password }) }),
  logout: (refreshToken) => request('/auth/logout', { method: 'POST', body: JSON.stringify({ refreshToken }) }),
};

// ─── User API ─────────────────────────────────────────────────────────────────
export const userAPI = {
  getMe: () => request('/users/me'),
  updateProfile: (data) => request('/users/me', { method: 'PUT', body: JSON.stringify(data) }),
  changePassword: (currentPassword, newPassword) =>
    request('/users/me/password', { method: 'PUT', body: JSON.stringify({ currentPassword, newPassword }) }),
  deleteAccount: (password) => request('/users/me', { method: 'DELETE', body: JSON.stringify({ password }) }),
  getActivity: () => request('/users/me/activity'),
};

// ─── Favorites API ────────────────────────────────────────────────────────────
export const favoritesAPI = {
  getAll: () => request('/users/me/favorites'),
  add: (propertyId) => request(`/users/me/favorites/${propertyId}`, { method: 'POST' }),
  remove: (propertyId) => request(`/users/me/favorites/${propertyId}`, { method: 'DELETE' }),
};
