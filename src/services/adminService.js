import api from '../api/axios';
import memberService from './memberService';
import {
  demoGetAdminDashboard,
  demoGetLibraries,
  demoGetLibrary,
  loadDemoState,
  runWithDemoFallback,
  saveDemoState,
} from './demoStore';
import { paginateDemoList } from './demoFallbackData';

export const adminService = {
  getDashboard: async (params = {}) =>
    runWithDemoFallback(
      async () => (await api.get('/admin/dashboard', { params })).data,
      () => demoGetAdminDashboard()
    ),

  getLibraries: async (params = {}) =>
    runWithDemoFallback(
      async () => (await api.get('/admin/libraries', { params })).data,
      () => demoGetLibraries(params)
    ),

  getLibrary: async (id) =>
    runWithDemoFallback(
      async () => (await api.get(`/admin/libraries/${id}`)).data,
      () => demoGetLibrary(id)
    ),

  createLibrary: async (data) =>
    runWithDemoFallback(
      async () => (await api.post('/admin/libraries', data)).data,
      () => {
        const state = loadDemoState();
        const lib = {
          id: Date.now(),
          name: data.name || 'New Community Library',
          city: data.city || 'Phnom Penh',
          address: data.address || 'Phnom Penh, Cambodia',
          phone: data.phone || '+855 23 000 000',
          email: data.email || 'library@openshelf.app',
          description: data.description || 'Partner library in the OpenShelf Network.',
          status: 'active',
          books_count: 0,
          rating: 4.8,
          created_at: new Date().toISOString(),
          owner: { name: 'Library Admin', avatar_url: null },
        };
        state.libraries = [lib, ...state.libraries];
        saveDemoState(state);
        return { message: 'Library created', data: lib };
      }
    ),

  updateLibrary: async (id, data) =>
    runWithDemoFallback(
      async () => (await api.put(`/admin/libraries/${id}`, data)).data,
      () => {
        const state = loadDemoState();
        state.libraries = state.libraries.map((l) =>
          String(l.id) === String(id) ? { ...l, ...data } : l
        );
        saveDemoState(state);
        return { message: 'Library updated' };
      }
    ),

  updateLibraryStatus: async (id, status, rejection_reason = null) =>
    runWithDemoFallback(
      async () => (await api.patch(`/admin/libraries/${id}/status`, { status, rejection_reason })).data,
      () => {
        const state = loadDemoState();
        state.libraries = state.libraries.map((l) =>
          String(l.id) === String(id) ? { ...l, status, rejection_reason } : l
        );
        saveDemoState(state);
        return { message: `Library status changed to ${status}` };
      }
    ),

  getLibrarians: async (params = {}) =>
    runWithDemoFallback(
      async () => (await api.get('/admin/librarians', { params })).data,
      () => paginateDemoList(loadDemoState().librarians, params)
    ),

  getLibrarian: async (id) =>
    runWithDemoFallback(
      async () => (await api.get(`/admin/librarians/${id}`)).data,
      () => {
        const list = loadDemoState().librarians;
        return { data: list.find((l) => String(l.id) === String(id)) || list[0] };
      }
    ),

  createLibrarian: async (data) =>
    runWithDemoFallback(
      async () => (await api.post('/admin/librarians', data)).data,
      () => {
        const state = loadDemoState();
        const lib = { id: Date.now(), role: 'librarian', status: 'active', ...data, created_at: new Date().toISOString() };
        state.librarians = [lib, ...state.librarians];
        saveDemoState(state);
        return { message: 'Librarian created', data: lib };
      }
    ),

  updateLibrarian: async (id, data) =>
    runWithDemoFallback(
      async () => (await api.put(`/admin/librarians/${id}`, data)).data,
      () => {
        const state = loadDemoState();
        state.librarians = state.librarians.map((l) =>
          String(l.id) === String(id) ? { ...l, ...data } : l
        );
        saveDemoState(state);
        return { message: 'Librarian updated' };
      }
    ),

  getMembers: async (params = {}) =>
    runWithDemoFallback(
      async () => (await api.get('/admin/members', { params })).data,
      () => paginateDemoList(loadDemoState().members, params)
    ),

  getMember: async (id) =>
    runWithDemoFallback(
      async () => (await api.get(`/admin/members/${id}`)).data,
      () => {
        const list = loadDemoState().members;
        return { data: list.find((m) => String(m.id) === String(id)) || list[0] };
      }
    ),

  updateUserStatus: async (id, status) =>
    runWithDemoFallback(
      async () => (await api.patch(`/admin/users/${id}/status`, { status })).data,
      () => {
        const state = loadDemoState();
        state.members = state.members.map((m) => (String(m.id) === String(id) ? { ...m, status } : m));
        state.librarians = state.librarians.map((l) => (String(l.id) === String(id) ? { ...l, status } : l));
        saveDemoState(state);
        return { message: `User status updated to ${status}` };
      }
    ),

  getSubscriptions: async (params = {}) =>
    runWithDemoFallback(
      async () => (await api.get('/admin/subscriptions', { params })).data,
      () => paginateDemoList(loadDemoState().subscriptions, params)
    ),

  getSubscription: async (id) =>
    runWithDemoFallback(
      async () => (await api.get(`/admin/subscriptions/${id}`)).data,
      () => {
        const list = loadDemoState().subscriptions;
        return { data: list.find((s) => String(s.id) === String(id)) || list[0] };
      }
    ),

  createSubscription: async (data) =>
    runWithDemoFallback(
      async () => (await api.post('/admin/subscriptions', data)).data,
      () => ({ message: 'Subscription created', data: { id: Date.now(), status: 'active', ...data } })
    ),

  updateSubscription: async (id, data) =>
    runWithDemoFallback(
      async () => (await api.put(`/admin/subscriptions/${id}`, data)).data,
      () => ({ message: 'Subscription updated' })
    ),

  cancelSubscription: async (id) =>
    runWithDemoFallback(
      async () => (await api.post(`/admin/subscriptions/${id}/cancel`)).data,
      () => {
        const state = loadDemoState();
        state.subscriptions = state.subscriptions.map((s) =>
          String(s.id) === String(id) ? { ...s, status: 'cancelled' } : s
        );
        saveDemoState(state);
        return { message: 'Subscription cancelled' };
      }
    ),

  deleteSubscription: async (id) =>
    runWithDemoFallback(
      async () => (await api.delete(`/admin/subscriptions/${id}`)).data,
      () => {
        const state = loadDemoState();
        state.subscriptions = state.subscriptions.filter((s) => String(s.id) !== String(id));
        saveDemoState(state);
        return { message: 'Subscription deleted' };
      }
    ),

  deletePlan: async (id) =>
    runWithDemoFallback(
      async () => (await api.delete(`/admin/plans/${id}`)).data,
      () => {
        const state = loadDemoState();
        state.plans = state.plans.filter((p) => String(p.id) !== String(id));
        saveDemoState(state);
        return { message: 'Plan deleted' };
      }
    ),

  getPayments: async (params = {}) =>
    runWithDemoFallback(
      async () => (await api.get('/admin/payments', { params })).data,
      () => paginateDemoList(loadDemoState().payments, params)
    ),

  getPayment: async (id) =>
    runWithDemoFallback(
      async () => (await api.get(`/admin/payments/${id}`)).data,
      () => {
        const list = loadDemoState().payments;
        return { data: list.find((p) => String(p.id) === String(id)) || list[0] };
      }
    ),

  getNotifications: (params = {}) => memberService.getNotifications(params),
  markNotificationAsRead: (id) => memberService.markNotificationAsRead(id),
  markAllNotificationsAsRead: () => memberService.markAllNotificationsAsRead(),
  deleteNotification: (id) => memberService.deleteNotification(id),
  clearAllNotifications: () => memberService.clearAllNotifications(),

  getProfile: () => memberService.getProfile(),
  updateProfile: (data) => memberService.updateProfile(data),
  updateProfileWithAvatar: (formData) => memberService.updateProfileWithAvatar(formData),
  removeAvatar: () => memberService.removeAvatar(),
  changePassword: (data) => memberService.changePassword(data),

  getPlans: async () =>
    runWithDemoFallback(
      async () => (await api.get('/admin/plans')).data,
      () => ({ data: loadDemoState().plans })
    ),

  createPlan: async (data) =>
    runWithDemoFallback(
      async () => (await api.post('/admin/plans', data)).data,
      () => {
        const state = loadDemoState();
        const plan = { id: Date.now(), ...data };
        state.plans = [...state.plans, plan];
        saveDemoState(state);
        return { message: 'Plan created', data: plan };
      }
    ),

  updatePlan: async (id, data) =>
    runWithDemoFallback(
      async () => (await api.put(`/admin/plans/${id}`, data)).data,
      () => {
        const state = loadDemoState();
        state.plans = state.plans.map((p) => (String(p.id) === String(id) ? { ...p, ...data } : p));
        saveDemoState(state);
        return { message: 'Plan updated' };
      }
    ),

  archivePlan: async (id) =>
    runWithDemoFallback(
      async () => (await api.patch(`/admin/plans/${id}/archive`)).data,
      () => ({ message: 'Plan archived' })
    ),

  getReport: async () =>
    runWithDemoFallback(
      async () => (await api.get('/admin/report')).data,
      () => demoGetAdminDashboard()
    ),
};

export default adminService;
