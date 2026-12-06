import api from '../api/axios';
import {
  demoAddFavorite,
  demoGetBorrowings,
  demoGetFavorites,
  demoRemoveFavorite,
  demoRequestBorrowing,
  demoSubmitBookReview,
  demoSubmitLibraryReview,
  demoUpdateBorrowingStatus,
  getActiveDemoUser,
  loadDemoState,
  runWithDemoFallback,
  saveDemoState,
} from './demoStore';

export const memberService = {
  getProfile: async () =>
    runWithDemoFallback(
      async () => (await api.get('/me')).data,
      () => {
        const user = getActiveDemoUser();
        return { data: user, user };
      }
    ),

  updateProfile: async (data) =>
    runWithDemoFallback(
      async () => (await api.put('/profile', data)).data,
      () => {
        const next = { ...getActiveDemoUser(), ...data };
        localStorage.setItem('user', JSON.stringify(next));
        return { message: 'Profile updated', data: next, user: next };
      }
    ),

  updateProfileWithAvatar: async (formData) =>
    runWithDemoFallback(
      async () =>
        (
          await api.post('/profile/update', formData, {
            headers: { 'Content-Type': 'multipart/form-data' },
          })
        ).data,
      () => {
        const current = getActiveDemoUser();
        const next = {
          ...current,
          name: formData.get('name') || current.name,
          phone: formData.get('phone') || current.phone,
          address: formData.get('address') || current.address,
        };
        localStorage.setItem('user', JSON.stringify(next));
        return { message: 'Profile updated', data: next, user: next };
      }
    ),

  removeAvatar: async () =>
    runWithDemoFallback(
      async () => (await api.post('/profile/remove-avatar')).data,
      () => {
        const next = { ...getActiveDemoUser(), avatar_url: null };
        localStorage.setItem('user', JSON.stringify(next));
        return { message: 'Avatar removed', data: next };
      }
    ),

  changePassword: async (data) =>
    runWithDemoFallback(
      async () => (await api.post('/change-password', data)).data,
      () => ({ message: 'Password updated in demo session' })
    ),

  getBorrowings: async (params = {}) =>
    runWithDemoFallback(
      async () => (await api.get('/member/borrowings', { params })).data,
      () => demoGetBorrowings(params)
    ),

  getBorrowingDetails: async (id) =>
    runWithDemoFallback(
      async () => (await api.get(`/member/borrowings/${id}`)).data,
      () => {
        const state = loadDemoState();
        const item = state.borrowings.find((b) => String(b.id) === String(id)) || state.borrowings[0];
        return { data: item };
      }
    ),

  requestBorrowing: async (bookId) =>
    runWithDemoFallback(
      async () => (await api.post('/member/borrowings', { book_id: bookId })).data,
      () => demoRequestBorrowing(bookId)
    ),

  payFine: async (id) =>
    runWithDemoFallback(
      async () => (await api.post(`/member/borrowings/${id}/pay-fine`)).data,
      () => demoUpdateBorrowingStatus(id, { fine_status: 'paid', fine_amount: 0 })
    ),

  extendBorrowing: async (id) =>
    runWithDemoFallback(
      async () => (await api.post(`/member/borrowings/${id}/extend`)).data,
      () => {
        const state = loadDemoState();
        const item = state.borrowings.find((b) => String(b.id) === String(id));
        const baseTime = item?.due_date ? new Date(item.due_date).getTime() : Date.now();
        return demoUpdateBorrowingStatus(id, {
          due_date: new Date(baseTime + 7 * 86400000).toISOString(),
        });
      }
    ),

  requestReturn: async (id) =>
    runWithDemoFallback(
      async () => (await api.post(`/member/borrowings/${id}/request-return`)).data,
      () => demoUpdateBorrowingStatus(id, { status: 'return_requested' })
    ),

  getFavorites: async (params = {}) =>
    runWithDemoFallback(
      async () => (await api.get('/member/favorites', { params })).data,
      () => demoGetFavorites(params)
    ),

  addFavorite: async (bookId) =>
    runWithDemoFallback(
      async () => (await api.post('/member/favorites', { book_id: bookId })).data,
      () => demoAddFavorite(bookId)
    ),

  removeFavorite: async (bookId) =>
    runWithDemoFallback(
      async () => (await api.delete(`/member/favorites/${bookId}`)).data,
      () => demoRemoveFavorite(bookId)
    ),

  joinWaitlist: async (bookId) =>
    runWithDemoFallback(
      async () => (await api.post(`/member/books/${bookId}/waitlist`)).data,
      () => {
        const state = loadDemoState();
        if (!state.waitlist.includes(Number(bookId))) {
          state.waitlist.push(Number(bookId));
          saveDemoState(state);
        }
        return { message: 'Joined waitlist', data: { position: 1 } };
      }
    ),

  leaveWaitlist: async (bookId) =>
    runWithDemoFallback(
      async () => (await api.delete(`/member/books/${bookId}/waitlist`)).data,
      () => {
        const state = loadDemoState();
        state.waitlist = state.waitlist.filter((id) => Number(id) !== Number(bookId));
        saveDemoState(state);
        return { message: 'Removed from waitlist' };
      }
    ),

  getWaitlistPosition: async (bookId) =>
    runWithDemoFallback(
      async () => (await api.get(`/member/books/${bookId}/waitlist-position`)).data,
      () => {
        const state = loadDemoState();
        const idx = state.waitlist.indexOf(Number(bookId));
        return { data: idx >= 0 ? { position: idx + 1 } : null };
      }
    ),

  submitBookReview: async (bookId, data) =>
    runWithDemoFallback(
      async () => (await api.post(`/books/${bookId}/reviews`, data)).data,
      () => demoSubmitBookReview(bookId, data)
    ),

  submitLibraryReview: async (libraryId, data) =>
    runWithDemoFallback(
      async () => (await api.post(`/libraries/${libraryId}/reviews`, data)).data,
      () => demoSubmitLibraryReview(libraryId, data)
    ),

  getNotifications: async (params = {}) =>
    runWithDemoFallback(
      async () => (await api.get('/notifications', { params })).data,
      () => {
        const state = loadDemoState();
        return { data: state.notifications, meta: { total: state.notifications.length } };
      }
    ),

  markNotificationAsRead: async (id) =>
    runWithDemoFallback(
      async () => (await api.post(`/notifications/${id}/read`)).data,
      () => {
        const state = loadDemoState();
        state.notifications = state.notifications.map((n) =>
          String(n.id) === String(id) ? { ...n, read_at: new Date().toISOString() } : n
        );
        saveDemoState(state);
        return { message: 'Marked as read' };
      }
    ),

  markAllNotificationsAsRead: async () =>
    runWithDemoFallback(
      async () => (await api.post('/notifications/read-all')).data,
      () => {
        const state = loadDemoState();
        const now = new Date().toISOString();
        state.notifications = state.notifications.map((n) => ({ ...n, read_at: now }));
        saveDemoState(state);
        return { message: 'All marked as read' };
      }
    ),

  deleteNotification: async (id) =>
    runWithDemoFallback(
      async () => (await api.delete(`/notifications/${id}`)).data,
      () => {
        const state = loadDemoState();
        state.notifications = state.notifications.filter((n) => String(n.id) !== String(id));
        saveDemoState(state);
        return { message: 'Deleted' };
      }
    ),

  clearAllNotifications: async () =>
    runWithDemoFallback(
      async () => (await api.delete('/notifications')).data,
      () => {
        const state = loadDemoState();
        state.notifications = [];
        saveDemoState(state);
        return { message: 'Cleared' };
      }
    ),

  getNotificationPreferences: async () =>
    runWithDemoFallback(
      async () => (await api.get('/notification-preferences')).data,
      () => ({ data: loadDemoState().notificationPreferences })
    ),

  updateNotificationPreferences: async (preferences) =>
    runWithDemoFallback(
      async () => (await api.put('/notification-preferences', { preferences })).data,
      () => {
        const state = loadDemoState();
        state.notificationPreferences = { ...state.notificationPreferences, ...preferences };
        saveDemoState(state);
        return { data: state.notificationPreferences };
      }
    ),
};

export default memberService;
