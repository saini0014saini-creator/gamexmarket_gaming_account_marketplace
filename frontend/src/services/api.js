const API_BASE = import.meta.env.VITE_API_URL || '/api';

const TOKEN_KEY = 'gamex_auth_token';

export function getAuthToken() {
  if (typeof window === 'undefined') return null;
  return window.localStorage.getItem(TOKEN_KEY);
}

export function setAuthToken(token) {
  if (typeof window === 'undefined') return;
  if (token) window.localStorage.setItem(TOKEN_KEY, token);
  else window.localStorage.removeItem(TOKEN_KEY);
}

async function request(path, options = {}) {
  const token = getAuthToken();
  const headers = {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...(options.headers || {})
  };

  const res = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const err = new Error(data.error || `Request failed with status ${res.status}`);
    err.status = res.status;
    err.data = data;
    throw err;
  }
  return data;
}

export const api = {
  health: () => request('/health'),

  auth: {
    register: (payload) => request('/auth/register', { method: 'POST', body: JSON.stringify(payload) }),
    login: (payload) => request('/auth/login', { method: 'POST', body: JSON.stringify(payload) }),
    demoLogin: (role) => request('/auth/demo-login', { method: 'POST', body: JSON.stringify({ role }) }),
    me: () => request('/auth/me'),
    updateProfile: (payload) => request('/auth/profile', { method: 'PATCH', body: JSON.stringify(payload) }),
    toggleWishlist: (accountId) => request(`/auth/wishlist/${accountId}`, { method: 'POST' })
  },

  accounts: {
    list: (params = {}) => {
      const qs = new URLSearchParams(
        Object.entries(params).filter(([, v]) => v !== undefined && v !== '' && v !== null)
      ).toString();
      return request(`/accounts${qs ? `?${qs}` : ''}`);
    },
    get: (id) => request(`/accounts/${id}`),
    create: (payload) => request('/accounts', { method: 'POST', body: JSON.stringify(payload) }),
    update: (id, payload) => request(`/accounts/${id}`, { method: 'PATCH', body: JSON.stringify(payload) }),
    updateStatus: (id, status, reason) =>
      request(`/accounts/${id}/status`, { method: 'PATCH', body: JSON.stringify({ status, reason }) }),
    remove: (id) => request(`/accounts/${id}`, { method: 'DELETE' })
  },

  orders: {
    list: () => request('/orders'),
    create: (payload) => request('/orders', { method: 'POST', body: JSON.stringify(payload) }),
    confirm: (id, orderStatus = 'Completed') =>
      request(`/orders/${id}/confirm`, { method: 'PATCH', body: JSON.stringify({ orderStatus }) }),
    cancel: (id) => request(`/orders/${id}`, { method: 'DELETE' })
  },

  wallet: {
    get: () => request('/wallet'),
    deposit: (amount, method) =>
      request('/wallet/deposit', { method: 'POST', body: JSON.stringify({ amount, method }) }),
    withdraw: (amount, destination) =>
      request('/wallet/withdraw', { method: 'POST', body: JSON.stringify({ amount, destination }) })
  },

  support: {
    createTicket: (payload) => request('/support', { method: 'POST', body: JSON.stringify(payload) }),
    listTickets: () => request('/support')
  },

  stats: {
    get: () => request('/stats'),
    adminUsers: () => request('/admin/users')
  }
};
