import api from '../api/axios';
import { memberService } from './memberService';
import {
  DEMO_BOOKS,
  DEMO_LIBRARIES,
  DEMO_PLANS,
  DEMO_REVIEWS,
  filterDemoBooks,
  filterDemoCategories,
  filterDemoLibraries,
} from './demoFallbackData';

let useDemoFallback = false;

async function withDemoFallback(apiCall, fallbackFactory) {
  if (useDemoFallback) {
    return fallbackFactory();
  }
  try {
    const response = await apiCall();
    return response.data;
  } catch (error) {
    const status = error?.response?.status;
    // Automatically fall back to local Demo Catalog if remote cloud backend is sleeping / 404 / unreachable
    if (!status || status === 404 || status >= 500 || error.code === 'ECONNABORTED') {
      useDemoFallback = true;
      return fallbackFactory();
    }
    throw error;
  }
}

const FAST_CFG = { timeout: 5500 };

export const publicService = {
  getLibraries: (params = {}) =>
    withDemoFallback(
      () => api.get('/libraries', { ...FAST_CFG, params }),
      () => filterDemoLibraries(params)
    ),

  getLibrary: (id) =>
    withDemoFallback(
      () => api.get(`/libraries/${id}`, FAST_CFG),
      () => ({
        data:
          DEMO_LIBRARIES.find((l) => String(l.id) === String(id)) ||
          DEMO_LIBRARIES[0],
      })
    ),

  getLibraryReviews: (id) =>
    withDemoFallback(
      () => api.get(`/libraries/${id}/reviews`, FAST_CFG),
      () => ({
        data: DEMO_REVIEWS,
        summary: { average_rating: 4.9, total_reviews: DEMO_REVIEWS.length },
      })
    ),

  getBooks: (params = {}) =>
    withDemoFallback(
      () => api.get('/books', { ...FAST_CFG, params }),
      () => filterDemoBooks(params)
    ),

  getBook: (id) =>
    withDemoFallback(
      () => api.get(`/books/${id}`, FAST_CFG),
      () => ({
        data: DEMO_BOOKS.find((b) => String(b.id) === String(id)) || DEMO_BOOKS[0],
      })
    ),

  getBookReviews: (id) =>
    withDemoFallback(
      () => api.get(`/books/${id}/reviews`, FAST_CFG),
      () => ({
        data: DEMO_REVIEWS,
        summary: { average_rating: 4.9, total_reviews: DEMO_REVIEWS.length },
      })
    ),

  submitBookReview: memberService.submitBookReview,
  submitLibraryReview: memberService.submitLibraryReview,

  getCategories: (params = {}) =>
    withDemoFallback(
      () => api.get('/public/categories', { ...FAST_CFG, params }),
      () => filterDemoCategories(params)
    ),

  getSubscriptionPlans: () =>
    withDemoFallback(
      () => api.get('/subscription-plans', FAST_CFG),
      () => ({ data: DEMO_PLANS })
    ),

  requestBorrowing: (bookId) =>
    withDemoFallback(
      () => api.post('/member/borrowings', { book_id: bookId }, FAST_CFG),
      () => ({
        data: {
          id: Date.now(),
          book_id: bookId,
          status: 'pending',
          demo_mode: true,
        },
      })
    ),
};

export default publicService;
