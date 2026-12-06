import api from '../api/axios';
import memberService from './memberService';
import {
  DEMO_PLANS,
} from './demoFallbackData';
import {
  demoGetBook,
  demoGetBookReviews,
  demoGetBooks,
  demoGetCategories,
  demoGetLibraries,
  demoGetLibrary,
  demoGetLibraryReviews,
  demoRequestBorrowing,
  runWithDemoFallback,
} from './demoStore';

export const publicService = {
  getLibraries: async (params = {}) =>
    runWithDemoFallback(
      async () => (await api.get('/libraries', { params })).data,
      () => demoGetLibraries(params)
    ),

  getLibrary: async (id) =>
    runWithDemoFallback(
      async () => (await api.get(`/libraries/${id}`)).data,
      () => demoGetLibrary(id)
    ),

  getLibraryReviews: async (id) =>
    runWithDemoFallback(
      async () => (await api.get(`/libraries/${id}/reviews`)).data,
      () => demoGetLibraryReviews(id)
    ),

  getBooks: async (params = {}) =>
    runWithDemoFallback(
      async () => (await api.get('/books', { params })).data,
      () => demoGetBooks(params)
    ),

  getBook: async (id) =>
    runWithDemoFallback(
      async () => (await api.get(`/books/${id}`)).data,
      () => demoGetBook(id)
    ),

  getBookReviews: async (id) =>
    runWithDemoFallback(
      async () => (await api.get(`/books/${id}/reviews`)).data,
      () => demoGetBookReviews(id)
    ),

  submitBookReview: (bookId, data) => memberService.submitBookReview(bookId, data),
  submitLibraryReview: (libraryId, data) => memberService.submitLibraryReview(libraryId, data),

  getCategories: async (params = {}) =>
    runWithDemoFallback(
      async () => (await api.get('/public/categories', { params })).data,
      () => demoGetCategories(params)
    ),

  getSubscriptionPlans: async () =>
    runWithDemoFallback(
      async () => (await api.get('/subscription-plans')).data,
      () => ({ data: DEMO_PLANS })
    ),

  requestBorrowing: async (bookId) =>
    runWithDemoFallback(
      async () => (await api.post('/member/borrowings', { book_id: bookId })).data,
      () => demoRequestBorrowing(bookId)
    ),
};

export default publicService;
