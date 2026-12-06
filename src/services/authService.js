import api from '../api/axios';
import {
  DEMO_ACCOUNTS,
  DEMO_SUBSCRIPTION,
  getActiveDemoUser,
  isDemoToken,
  loginAsDemoRole,
  shouldUseDemoFallback,
} from './demoStore';

export const authService = {
  /**
   * Login user — falls back gracefully to local demo sandbox if cloud API is offline.
   */
  async login(credentials) {
    try {
      const response = await api.post('/login', credentials);
      if (response.data?.token) {
        localStorage.setItem('token', response.data.token);
      }
      return response.data;
    } catch (err) {
      if (shouldUseDemoFallback(err)) {
        const email = String(credentials?.email || '').toLowerCase();
        const role = email.includes('admin')
          ? 'admin'
          : email.includes('librarian')
          ? 'librarian'
          : 'member';
        const customName = email.includes('@') ? email.split('@')[0] : undefined;
        return loginAsDemoRole(role, {
          ...(customName ? { name: customName.replace(/[._-]/g, ' ') } : {}),
          ...(email ? { email } : {}),
        });
      }
      throw err;
    }
  },

  /**
   * Register new user — supports offline demo account creation when backend is unreachable.
   */
  async register(data) {
    try {
      const response = await api.post('/register', data);
      if (response.data?.token) {
        localStorage.setItem('token', response.data.token);
      }
      return response.data;
    } catch (err) {
      if (shouldUseDemoFallback(err)) {
        return loginAsDemoRole('member', {
          name: data?.name || DEMO_ACCOUNTS.member.name,
          email: data?.email || DEMO_ACCOUNTS.member.email,
        });
      }
      throw err;
    }
  },

  /**
   * Instant 1-click demo role login (Member / Librarian / Admin)
   */
  demoLogin(role = 'member') {
    return loginAsDemoRole(role);
  },

  /**
   * Logout current user
   */
  async logout() {
    try {
      if (!isDemoToken()) {
        const response = await api.post('/logout');
        return response.data;
      }
      return { message: 'Signed out of demo session' };
    } finally {
      localStorage.removeItem('token');
    }
  },

  /**
   * Fetch authenticated user & subscription status
   */
  async getMe() {
    if (isDemoToken()) {
      const user = getActiveDemoUser();
      return {
        data: user,
        user,
        subscription: user?.role === 'librarian' ? DEMO_SUBSCRIPTION : null,
      };
    }
    const response = await api.get('/me');
    return response.data;
  },
};

export default authService;
