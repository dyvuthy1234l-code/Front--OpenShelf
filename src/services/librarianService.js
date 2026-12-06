import api from '../api/axios';
import memberService from './memberService';
import {
  demoCreateBook,
  demoDeleteBook,
  demoGetBook,
  demoGetBooks,
  demoGetBorrowings,
  demoGetCategories,
  demoGetLibrarianReports,
  demoUpdateBorrowingStatus,
  loadDemoState,
  runWithDemoFallback,
  saveDemoState,
} from './demoStore';
import { paginateDemoList } from './demoFallbackData';

export const librarianService = {
  getMyLibrary: async () =>
    runWithDemoFallback(
      async () => (await api.get('/librarian/my-library')).data,
      () => {
        const state = loadDemoState();
        const lib = state.libraries[0];
        return { data: lib, library: lib };
      }
    ),

  getReports: async (params = {}) =>
    runWithDemoFallback(
      async () => (await api.get('/librarian/reports', { params })).data,
      () => demoGetLibrarianReports()
    ),

  getBooks: async (params = {}) =>
    runWithDemoFallback(
      async () => (await api.get('/librarian/books', { params })).data,
      () => demoGetBooks(params)
    ),

  getBorrowings: async (params = {}) =>
    runWithDemoFallback(
      async () => (await api.get('/librarian/borrowings', { params })).data,
      () => demoGetBorrowings(params)
    ),

  getBorrowing: async (id) =>
    runWithDemoFallback(
      async () => (await api.get(`/librarian/borrowings/${id}`)).data,
      () => {
        const state = loadDemoState();
        const found = state.borrowings.find((b) => String(b.id) === String(id)) || state.borrowings[0];
        return { data: found };
      }
    ),

  approveBorrowing: async (id) =>
    runWithDemoFallback(
      async () => (await api.post(`/librarian/borrowings/${id}/approve`)).data,
      () =>
        demoUpdateBorrowingStatus(
          id,
          { status: 'approved', approved_at: new Date().toISOString() },
          -1
        )
    ),

  rejectBorrowing: async (id, rejection_reason) =>
    runWithDemoFallback(
      async () => (await api.post(`/librarian/borrowings/${id}/reject`, { rejection_reason })).data,
      () => demoUpdateBorrowingStatus(id, { status: 'rejected', rejection_reason })
    ),

  pickupBorrowing: async (id) =>
    runWithDemoFallback(
      async () => (await api.post(`/librarian/borrowings/${id}/pickup`)).data,
      () => {
        const now = new Date().toISOString();
        return demoUpdateBorrowingStatus(id, { status: 'borrowed', picked_up_at: now, borrowed_at: now });
      }
    ),

  returnBook: async (id, data = {}) =>
    runWithDemoFallback(
      async () => (await api.post(`/librarian/borrowings/${id}/return`, data)).data,
      () =>
        demoUpdateBorrowingStatus(
          id,
          { status: 'returned', returned_at: new Date().toISOString(), fine_status: 'paid' },
          +1
        )
    ),

  getMembers: async (params = {}) =>
    runWithDemoFallback(
      async () => (await api.get('/librarian/members', { params })).data,
      () => {
        const state = loadDemoState();
        const paged = paginateDemoList(state.members, params);
        return {
          ...paged,
          summary: {
            total_members: state.members.length,
            active_borrowers: state.borrowings.filter((b) => ['approved', 'borrowed'].includes(b.status)).length,
            overdue_borrowers: state.borrowings.filter((b) => b.status === 'overdue').length,
          },
        };
      }
    ),

  getMember: async (id) =>
    runWithDemoFallback(
      async () => (await api.get(`/librarian/members/${id}`)).data,
      () => {
        const state = loadDemoState();
        const member = state.members.find((m) => String(m.id) === String(id)) || state.members[0];
        return { data: member };
      }
    ),

  createLibrary: async (formData) =>
    runWithDemoFallback(
      async () => {
        const isFormData = formData instanceof FormData;
        return (
          await api.post('/librarian/library', formData, {
            headers: isFormData ? { 'Content-Type': 'multipart/form-data' } : {},
          })
        ).data;
      },
      () => ({ message: 'Library saved in demo mode', data: loadDemoState().libraries[0] })
    ),

  updateLibrary: async (formData) =>
    runWithDemoFallback(
      async () => {
        const isFormData = formData instanceof FormData;
        return (
          await api.post('/librarian/library/update', formData, {
            headers: isFormData ? { 'Content-Type': 'multipart/form-data' } : {},
          })
        ).data;
      },
      () => {
        const state = loadDemoState();
        const read = (k, fb) =>
          formData instanceof FormData ? formData.get(k) || fb : formData?.[k] ?? fb;
        state.libraries[0] = {
          ...state.libraries[0],
          name: read('name', state.libraries[0].name),
          address: read('address', state.libraries[0].address),
          phone: read('phone', state.libraries[0].phone),
          description: read('description', state.libraries[0].description),
        };
        saveDemoState(state);
        return { message: 'Library updated', data: state.libraries[0] };
      }
    ),

  toggleLibraryStatus: async (status = null) =>
    runWithDemoFallback(
      async () => (await api.post('/librarian/library/toggle-status', status ? { status } : {})).data,
      () => {
        const state = loadDemoState();
        const next = status || (state.libraries[0].status === 'active' ? 'inactive' : 'active');
        state.libraries[0] = { ...state.libraries[0], status: next };
        saveDemoState(state);
        return { message: `Library status set to ${next}`, data: state.libraries[0] };
      }
    ),

  getCategories: async (params = {}) =>
    runWithDemoFallback(
      async () => (await api.get('/librarian/categories', { params })).data,
      () => demoGetCategories(params)
    ),

  getCategory: async (id) =>
    runWithDemoFallback(
      async () => (await api.get(`/librarian/categories/${id}`)).data,
      () => {
        const state = loadDemoState();
        const cat = state.categories.find((c) => String(c.id) === String(id)) || state.categories[0];
        return { data: cat };
      }
    ),

  createCategory: async (data) =>
    runWithDemoFallback(
      async () => (await api.post('/librarian/categories', data)).data,
      () => {
        const state = loadDemoState();
        const cat = { id: Date.now(), name: data.name || 'New Category', library_id: 1, books_count: 0 };
        state.categories = [cat, ...state.categories];
        saveDemoState(state);
        return { message: 'Category created', data: cat };
      }
    ),

  updateCategory: async (id, data) =>
    runWithDemoFallback(
      async () => (await api.patch(`/librarian/categories/${id}`, data)).data,
      () => {
        const state = loadDemoState();
        state.categories = state.categories.map((c) =>
          String(c.id) === String(id) ? { ...c, ...data } : c
        );
        saveDemoState(state);
        return { message: 'Category updated' };
      }
    ),

  deleteCategory: async (id) =>
    runWithDemoFallback(
      async () => (await api.delete(`/librarian/categories/${id}`)).data,
      () => {
        const state = loadDemoState();
        state.categories = state.categories.filter((c) => String(c.id) !== String(id));
        saveDemoState(state);
        return { message: 'Category deleted' };
      }
    ),

  getBook: async (id) =>
    runWithDemoFallback(
      async () => (await api.get(`/librarian/books/${id}`)).data,
      () => demoGetBook(id)
    ),

  createBook: async (formData) =>
    runWithDemoFallback(
      async () => {
        const isFormData = formData instanceof FormData;
        return (
          await api.post('/librarian/books', formData, {
            headers: isFormData ? { 'Content-Type': 'multipart/form-data' } : {},
          })
        ).data;
      },
      () => demoCreateBook(formData)
    ),

  updateBook: async (id, formData) =>
    runWithDemoFallback(
      async () => {
        const isFormData = formData instanceof FormData;
        return (
          await api.post(`/librarian/books/${id}`, formData, {
            headers: isFormData ? { 'Content-Type': 'multipart/form-data' } : {},
          })
        ).data;
      },
      () => {
        const state = loadDemoState();
        const read = (k, fb) =>
          formData instanceof FormData ? formData.get(k) || fb : formData?.[k] ?? fb;
        state.books = state.books.map((b) =>
          String(b.id) === String(id)
            ? {
                ...b,
                title: read('title', b.title),
                author: read('author', b.author),
                quantity: Number(read('quantity', b.quantity)),
                description: read('description', b.description),
              }
            : b
        );
        saveDemoState(state);
        return { message: 'Book updated', data: demoGetBook(id).data };
      }
    ),

  deleteBook: async (id) =>
    runWithDemoFallback(
      async () => (await api.delete(`/librarian/books/${id}`)).data,
      () => demoDeleteBook(id)
    ),

  getNotificationPreferences: () => memberService.getNotificationPreferences(),
  updateNotificationPreferences: (preferences) => memberService.updateNotificationPreferences(preferences),
  getNotifications: () => memberService.getNotifications(),
  markNotificationAsRead: (id) => memberService.markNotificationAsRead(id),
  markAllNotificationsAsRead: () => memberService.markAllNotificationsAsRead(),
  deleteNotification: (id) => memberService.deleteNotification(id),
  clearAllNotifications: () => memberService.clearAllNotifications(),
};

export default librarianService;
