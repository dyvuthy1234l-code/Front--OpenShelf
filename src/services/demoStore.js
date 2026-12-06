import {
  DEMO_BOOKS,
  DEMO_CATEGORIES,
  DEMO_LIBRARIES,
  DEMO_PLANS,
  DEMO_REVIEWS,
  makeBookCoverSvg,
  paginateDemoList,
} from './demoFallbackData.js';

const STORAGE_KEY = 'openshelf_demo_sandbox_v2';

export const DEMO_ACCOUNTS = {
  member: {
    id: 101,
    name: 'Dy Vuthy',
    email: 'member@openshelf.app',
    role: 'member',
    status: 'active',
    phone: '+855 10 000 101',
    address: 'Toul Kork, Phnom Penh',
    avatar_url: null,
    created_at: '2026-01-12T08:00:00Z',
  },
  librarian: {
    id: 102,
    name: 'Sophea Chan',
    email: 'librarian@openshelf.app',
    role: 'librarian',
    status: 'active',
    library_id: 1,
    phone: '+855 12 883 640',
    address: 'Russian Federation Blvd, Phnom Penh',
    avatar_url: null,
    created_at: '2025-11-05T08:00:00Z',
  },
  admin: {
    id: 103,
    name: 'Vuthy Admin',
    email: 'admin@openshelf.app',
    role: 'admin',
    status: 'active',
    phone: '+855 10 000 102',
    address: 'OpenShelf HQ, Phnom Penh',
    avatar_url: null,
    created_at: '2025-09-01T08:00:00Z',
  },
};

export const DEMO_SUBSCRIPTION = {
  id: 501,
  plan_id: 2,
  status: 'active',
  starts_at: '2026-01-01T00:00:00Z',
  ends_at: '2026-12-31T23:59:59Z',
  plan: DEMO_PLANS[1],
};

function hasBrowserStorage() {
  return typeof window !== 'undefined' && typeof window.localStorage !== 'undefined';
}

export function isDemoToken() {
  if (!hasBrowserStorage()) return false;
  const tok = window.localStorage.getItem('token') || '';
  return tok.startsWith('demo-token-');
}

export function shouldUseDemoFallback(error) {
  if (isDemoToken()) return true;
  const status = error?.response?.status;
  return !error?.response || status === 404 || status >= 500 || error?.code === 'ECONNABORTED';
}

export async function runWithDemoFallback(apiCall, fallbackFn) {
  if (isDemoToken()) {
    return fallbackFn();
  }
  try {
    return await apiCall();
  } catch (err) {
    if (shouldUseDemoFallback(err)) {
      return fallbackFn();
    }
    throw err;
  }
}

function buildInitialState() {
  const now = Date.now();
  const day = 86400000;

  const libraries = DEMO_LIBRARIES.map((lib, idx) => ({
    ...lib,
    status: 'active',
    opening_time: '08:00',
    closing_time: '20:00',
    created_at: new Date(now - (90 - idx * 14) * day).toISOString(),
    owner: {
      id: 102 + idx,
      name: idx === 0 ? 'Sophea Chan' : idx === 1 ? 'Dara Sok' : 'Bopha Meas',
      email: lib.email,
      avatar_url: null,
    },
  }));

  const books = DEMO_BOOKS.map((b) => ({ ...b }));
  const categories = DEMO_CATEGORIES.map((c) => ({ ...c }));

  const borrowings = [
    {
      id: 9001,
      book_id: books[0].id,
      user_id: DEMO_ACCOUNTS.member.id,
      library_id: books[0].library_id,
      status: 'borrowed',
      created_at: new Date(now - 5 * day).toISOString(),
      requested_at: new Date(now - 5 * day).toISOString(),
      approved_at: new Date(now - 4 * day).toISOString(),
      picked_up_at: new Date(now - 4 * day).toISOString(),
      borrowed_at: new Date(now - 4 * day).toISOString(),
      due_date: new Date(now + 9 * day).toISOString(),
      returned_at: null,
      fine_amount: 0,
      fine_status: 'none',
      book: books[0],
      library: libraries.find((l) => l.id === books[0].library_id) || libraries[0],
      user: DEMO_ACCOUNTS.member,
    },
    {
      id: 9002,
      book_id: books[1].id,
      user_id: DEMO_ACCOUNTS.member.id,
      library_id: books[1].library_id,
      status: 'pending',
      created_at: new Date(now - 1 * day).toISOString(),
      requested_at: new Date(now - 1 * day).toISOString(),
      approved_at: null,
      picked_up_at: null,
      borrowed_at: null,
      due_date: new Date(now + 13 * day).toISOString(),
      returned_at: null,
      fine_amount: 0,
      fine_status: 'none',
      book: books[1],
      library: libraries.find((l) => l.id === books[1].library_id) || libraries[0],
      user: DEMO_ACCOUNTS.member,
    },
    {
      id: 9003,
      book_id: books[2].id,
      user_id: 204,
      library_id: books[2].library_id,
      status: 'returned',
      created_at: new Date(now - 18 * day).toISOString(),
      requested_at: new Date(now - 18 * day).toISOString(),
      approved_at: new Date(now - 17 * day).toISOString(),
      picked_up_at: new Date(now - 17 * day).toISOString(),
      borrowed_at: new Date(now - 17 * day).toISOString(),
      due_date: new Date(now - 3 * day).toISOString(),
      returned_at: new Date(now - 4 * day).toISOString(),
      fine_amount: 0,
      fine_status: 'paid',
      book: books[2],
      library: libraries.find((l) => l.id === books[2].library_id) || libraries[0],
      user: {
        id: 204,
        name: 'Kosal Nhem',
        email: 'kosal@rupp.edu.kh',
        role: 'member',
        status: 'active',
      },
    },
  ];

  const notifications = [
    {
      id: 'notif-1',
      title: 'Welcome to OpenShelf Sandbox',
      message: 'All Member, Librarian, and Admin actions persist locally in your browser.',
      type: 'system',
      read_at: null,
      created_at: new Date(now - 3600000).toISOString(),
    },
    {
      id: 'notif-2',
      title: 'Borrowing Request Active',
      message: `"${books[0].title}" is currently checked out — due in 9 days.`,
      type: 'borrowing',
      read_at: null,
      created_at: new Date(now - 2 * day).toISOString(),
    },
  ];

  const members = [
    DEMO_ACCOUNTS.member,
    {
      id: 204,
      name: 'Kosal Nhem',
      email: 'kosal@rupp.edu.kh',
      role: 'member',
      status: 'active',
      phone: '+855 17 552 310',
      address: 'Sen Sok, Phnom Penh',
      created_at: new Date(now - 45 * day).toISOString(),
    },
    {
      id: 205,
      name: 'Maly Sokha',
      email: 'maly@rupp.edu.kh',
      role: 'member',
      status: 'active',
      phone: '+855 89 221 904',
      address: 'Daun Penh, Phnom Penh',
      created_at: new Date(now - 28 * day).toISOString(),
    },
  ];

  const librarians = [
    DEMO_ACCOUNTS.librarian,
    {
      id: 104,
      name: 'Dara Sok',
      email: 'dara@techhub.kh',
      role: 'librarian',
      status: 'active',
      library_id: 2,
      library: libraries[1],
      created_at: new Date(now - 75 * day).toISOString(),
    },
    {
      id: 105,
      name: 'Bopha Meas',
      email: 'bopha@mekonglib.kh',
      role: 'librarian',
      status: 'active',
      library_id: 3,
      library: libraries[2],
      created_at: new Date(now - 60 * day).toISOString(),
    },
  ];

  const payments = [
    {
      id: 7001,
      amount: 49,
      currency: 'USD',
      status: 'completed',
      method: 'KHQR / ABA',
      reference: 'OS-KHQR-2026-001',
      library: libraries[0],
      plan: DEMO_PLANS[1],
      created_at: new Date(now - 22 * day).toISOString(),
    },
    {
      id: 7002,
      amount: 89,
      currency: 'USD',
      status: 'completed',
      method: 'KHQR / ABA',
      reference: 'OS-KHQR-2026-002',
      library: libraries[1],
      plan: DEMO_PLANS[2],
      created_at: new Date(now - 10 * day).toISOString(),
    },
  ];

  return {
    books,
    libraries,
    categories,
    favorites: [books[0].id, books[2].id],
    borrowings,
    bookReviews: {},
    libraryReviews: {},
    notifications,
    members,
    librarians,
    payments,
    plans: [...DEMO_PLANS],
    subscriptions: [
      { ...DEMO_SUBSCRIPTION, library: libraries[0], user: DEMO_ACCOUNTS.librarian },
      {
        id: 502,
        plan_id: 3,
        status: 'active',
        starts_at: '2026-02-01T00:00:00Z',
        ends_at: '2027-02-01T00:00:00Z',
        plan: DEMO_PLANS[2],
        library: libraries[1],
        user: librarians[1],
      },
    ],
    waitlist: [],
    notificationPreferences: {
      email_borrow_updates: true,
      email_due_reminders: true,
      in_app_alerts: true,
    },
  };
}

let memoryState = null;

export function loadDemoState() {
  if (memoryState) return memoryState;
  if (hasBrowserStorage()) {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        memoryState = JSON.parse(raw);
        return memoryState;
      }
    } catch {
      // ignore corrupted storage
    }
  }
  memoryState = buildInitialState();
  saveDemoState(memoryState);
  return memoryState;
}

export function saveDemoState(state) {
  memoryState = state;
  if (hasBrowserStorage()) {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore storage quota errors
    }
  }
  return state;
}

export function resetDemoState() {
  memoryState = buildInitialState();
  saveDemoState(memoryState);
  return memoryState;
}

export function getActiveDemoUser() {
  if (hasBrowserStorage()) {
    try {
      const raw = window.localStorage.getItem('user');
      if (raw) return JSON.parse(raw);
    } catch {
      // ignore
    }
  }
  return DEMO_ACCOUNTS.member;
}

export function loginAsDemoRole(role = 'member', customOverrides = {}) {
  const base = DEMO_ACCOUNTS[role] || DEMO_ACCOUNTS.member;
  const user = { ...base, ...customOverrides, role: base.role, status: 'active' };
  const token = `demo-token-${base.role}`;
  if (hasBrowserStorage()) {
    window.localStorage.setItem('token', token);
    window.localStorage.setItem('user', JSON.stringify(user));
  }
  return {
    message: `Signed in to OpenShelf Demo as ${user.name}`,
    token,
    user,
    data: user,
    subscription: base.role === 'librarian' ? DEMO_SUBSCRIPTION : null,
  };
}

// ---------- Public & Catalog Helpers ----------
export function demoGetBooks(params = {}) {
  const state = loadDemoState();
  let list = [...state.books];
  if (params.search) {
    const q = String(params.search).toLowerCase().trim();
    list = list.filter(
      (b) =>
        b.title.toLowerCase().includes(q) ||
        b.author.toLowerCase().includes(q) ||
        (b.category?.name || '').toLowerCase().includes(q) ||
        (b.library?.name || '').toLowerCase().includes(q)
    );
  }
  if (params.category_id) {
    list = list.filter((b) => String(b.category_id) === String(params.category_id));
  }
  if (params.library_id) {
    list = list.filter((b) => String(b.library_id) === String(params.library_id));
  }
  if (params.available === true || params.available === 'true' || params.available === '1') {
    list = list.filter((b) => (b.available_quantity ?? 0) > 0);
  }
  if (params.sort === 'rating' || params.sort === 'highest_rated') {
    list.sort((a, b) => Number(b.reviews_avg_rating || 0) - Number(a.reviews_avg_rating || 0));
  } else if (params.sort === 'title' || params.sort === 'title_asc') {
    list.sort((a, b) => a.title.localeCompare(b.title));
  }
  return paginateDemoList(list, params);
}

export function demoGetBook(id) {
  const state = loadDemoState();
  const found = state.books.find((b) => String(b.id) === String(id)) || state.books[0];
  return { data: found };
}

export function demoGetLibraries(params = {}) {
  const state = loadDemoState();
  let list = state.libraries.map((lib) => ({
    ...lib,
    books_count: state.books.filter((b) => String(b.library_id) === String(lib.id)).length,
  }));
  if (params.search) {
    const q = String(params.search).toLowerCase().trim();
    list = list.filter(
      (l) =>
        l.name.toLowerCase().includes(q) ||
        (l.city || '').toLowerCase().includes(q) ||
        (l.description || '').toLowerCase().includes(q)
    );
  }
  if (params.status && params.status !== 'all') {
    list = list.filter((l) => l.status === params.status);
  }
  const paged = paginateDemoList(list, params);
  return {
    ...paged,
    summary: {
      total: state.libraries.length,
      active: state.libraries.filter((l) => l.status === 'active').length,
      pending: state.libraries.filter((l) => l.status === 'pending').length,
      inactive: state.libraries.filter((l) => l.status === 'inactive' || l.status === 'suspended').length,
    },
  };
}

export function demoGetLibrary(id) {
  const state = loadDemoState();
  const lib = state.libraries.find((l) => String(l.id) === String(id)) || state.libraries[0];
  const libBooks = state.books.filter((b) => String(b.library_id) === String(lib.id));
  return { data: { ...lib, books_count: libBooks.length, books: libBooks } };
}

export function demoGetCategories(params = {}) {
  const state = loadDemoState();
  let list = state.categories.map((c) => ({
    ...c,
    books_count: state.books.filter((b) => String(b.category_id) === String(c.id)).length,
  }));
  if (params.library_id) {
    list = list.filter((c) => String(c.library_id) === String(params.library_id));
  }
  if (params.search) {
    const q = String(params.search).toLowerCase().trim();
    list = list.filter((c) => c.name.toLowerCase().includes(q));
  }
  return paginateDemoList(list, params);
}

// ---------- Reviews ----------
function summarizeReviews(list) {
  if (!list.length) return { average_rating: 4.8, total_reviews: 0 };
  const sum = list.reduce((acc, r) => acc + Number(r.rating || 5), 0);
  return {
    average_rating: Number((sum / list.length).toFixed(1)),
    total_reviews: list.length,
  };
}

export function demoGetBookReviews(bookId) {
  const state = loadDemoState();
  const custom = state.bookReviews[String(bookId)] || [];
  const all = [...custom, ...DEMO_REVIEWS];
  return { data: all, summary: summarizeReviews(all) };
}

export function demoSubmitBookReview(bookId, payload) {
  const state = loadDemoState();
  const user = getActiveDemoUser();
  const rev = {
    id: Date.now(),
    rating: Number(payload.rating) || 5,
    comment: payload.comment || '',
    created_at: new Date().toISOString(),
    user: { id: user.id, name: user.name, avatar_url: user.avatar_url || null },
  };
  const key = String(bookId);
  state.bookReviews[key] = [rev, ...(state.bookReviews[key] || [])];
  saveDemoState(state);
  return { message: 'Review published', data: rev };
}

export function demoGetLibraryReviews(libraryId) {
  const state = loadDemoState();
  const custom = state.libraryReviews[String(libraryId)] || [];
  const all = [...custom, ...DEMO_REVIEWS];
  return { data: all, summary: summarizeReviews(all) };
}

export function demoSubmitLibraryReview(libraryId, payload) {
  const state = loadDemoState();
  const user = getActiveDemoUser();
  const rev = {
    id: Date.now(),
    rating: Number(payload.rating) || 5,
    comment: payload.comment || '',
    created_at: new Date().toISOString(),
    user: { id: user.id, name: user.name, avatar_url: user.avatar_url || null },
  };
  const key = String(libraryId);
  state.libraryReviews[key] = [rev, ...(state.libraryReviews[key] || [])];
  saveDemoState(state);
  return { message: 'Library review published', data: rev };
}

// ---------- Member Actions ----------
export function demoGetFavorites(params = {}) {
  const state = loadDemoState();
  const items = state.favorites
    .map((bookId) => {
      const book = state.books.find((b) => Number(b.id) === Number(bookId));
      if (!book) return null;
      return { id: book.id, book_id: book.id, book };
    })
    .filter(Boolean);
  if (Number(params.per_page) === -1) {
    return { data: items, meta: { current_page: 1, last_page: 1, per_page: items.length || 12, total: items.length } };
  }
  return paginateDemoList(items, params);
}

export function demoAddFavorite(bookId) {
  const state = loadDemoState();
  const numId = Number(bookId);
  if (!state.favorites.includes(numId)) {
    state.favorites = [numId, ...state.favorites];
    saveDemoState(state);
  }
  return { message: 'Saved to Reading List', data: { book_id: numId } };
}

export function demoRemoveFavorite(bookId) {
  const state = loadDemoState();
  const numId = Number(bookId);
  state.favorites = state.favorites.filter((id) => Number(id) !== numId);
  saveDemoState(state);
  return { message: 'Removed from Reading List' };
}

export function demoGetBorrowings(params = {}) {
  const state = loadDemoState();
  let list = [...state.borrowings];
  if (params.status && params.status !== 'all') {
    list = list.filter((b) => b.status === params.status);
  }
  if (params.search) {
    const q = String(params.search).toLowerCase().trim();
    list = list.filter(
      (b) =>
        (b.book?.title || '').toLowerCase().includes(q) ||
        (b.user?.name || '').toLowerCase().includes(q)
    );
  }
  return paginateDemoList(list, params);
}

export function demoRequestBorrowing(bookId) {
  const state = loadDemoState();
  const user = getActiveDemoUser();
  const book = state.books.find((b) => String(b.id) === String(bookId));
  if (!book) throw new Error('Book not found');
  const library = state.libraries.find((l) => l.id === book.library_id) || state.libraries[0];
  const now = Date.now();
  const days = library.borrowing_period_days || 14;
  const borrowing = {
    id: Date.now(),
    book_id: book.id,
    user_id: user.id,
    library_id: book.library_id,
    status: 'pending',
    created_at: new Date(now).toISOString(),
    requested_at: new Date(now).toISOString(),
    approved_at: null,
    picked_up_at: null,
    borrowed_at: null,
    due_date: new Date(now + days * 86400000).toISOString(),
    returned_at: null,
    fine_amount: 0,
    fine_status: 'none',
    book,
    library,
    user,
    demo_mode: true,
  };
  state.borrowings = [borrowing, ...state.borrowings];
  state.notifications = [
    {
      id: `notif-${Date.now()}`,
      title: 'Borrow Request Submitted',
      message: `Requested "${book.title}" from ${library.name}.`,
      type: 'borrowing',
      read_at: null,
      created_at: new Date(now).toISOString(),
    },
    ...state.notifications,
  ];
  saveDemoState(state);
  return { message: 'Borrowing request submitted', data: borrowing };
}

export function demoUpdateBorrowingStatus(id, patch, inventoryDelta = 0) {
  const state = loadDemoState();
  let updated = null;
  state.borrowings = state.borrowings.map((b) => {
    if (String(b.id) !== String(id)) return b;
    updated = { ...b, ...patch };
    return updated;
  });
  if (updated && inventoryDelta !== 0) {
    state.books = state.books.map((bk) => {
      if (String(bk.id) !== String(updated.book_id)) return bk;
      const nextAvail = Math.max(0, Math.min(bk.quantity || 5, (bk.available_quantity ?? 0) + inventoryDelta));
      return { ...bk, available_quantity: nextAvail };
    });
  }
  saveDemoState(state);
  return { message: 'Updated', data: updated };
}

// ---------- Librarian Actions & Analytics ----------
export function demoCreateBook(formData) {
  const state = loadDemoState();
  const read = (k, fallback = '') =>
    formData instanceof FormData ? formData.get(k) || fallback : formData?.[k] ?? fallback;
  const title = String(read('title', 'Untitled Edition'));
  const author = String(read('author', 'Unknown Author'));
  const categoryId = Number(read('category_id', state.categories[0]?.id || 1));
  const category = state.categories.find((c) => c.id === categoryId) || state.categories[0];
  const library = state.libraries[0];
  const quantity = Math.max(1, Number(read('quantity', 3)));
  const newBook = {
    id: Date.now(),
    title,
    author,
    isbn: String(read('isbn', `978-999-${Math.floor(1000 + Math.random() * 8999)}`)),
    description: String(read('description', 'Added via OpenShelf Librarian Console.')),
    quantity,
    available_quantity: quantity,
    library_id: library.id,
    library,
    category_id: category.id,
    category,
    publisher: String(read('publisher', 'OpenShelf Press')),
    published_at: String(read('published_at', '2026')),
    language: String(read('language', 'English')),
    pages: Number(read('pages', 320)),
    reviews_avg_rating: 4.8,
    reviews_count: 1,
    cover_image_url: makeBookCoverSvg(title, author, '#143E6B', '#F0B429', category.name),
    created_at: new Date().toISOString(),
  };
  state.books = [newBook, ...state.books];
  saveDemoState(state);
  return { message: 'Book added to catalog', data: newBook };
}

export function demoDeleteBook(id) {
  const state = loadDemoState();
  state.books = state.books.filter((b) => String(b.id) !== String(id));
  saveDemoState(state);
  return { message: 'Book removed' };
}

export function demoGetLibrarianReports() {
  const state = loadDemoState();
  const totalBooks = state.books.reduce((s, b) => s + Number(b.quantity || 1), 0);
  const availableBooks = state.books.reduce((s, b) => s + Number(b.available_quantity || 0), 0);
  const pending = state.borrowings.filter((b) => b.status === 'pending').length;
  const active = state.borrowings.filter((b) => ['approved', 'borrowed', 'picked_up'].includes(b.status)).length;
  const overdue = state.borrowings.filter((b) => b.status === 'overdue').length;

  const categoryDistribution = state.categories.map((c) => {
    const count = state.books.filter((b) => b.category_id === c.id).length;
    return { id: c.id, name: c.name, count, books_count: count };
  });

  const monthlyCirculation = [
    { month: 'Jan', Requests: 14, Approved: 12, Borrowed: 11, Returns: 9 },
    { month: 'Feb', Requests: 18, Approved: 16, Borrowed: 15, Returns: 13 },
    { month: 'Mar', Requests: 24, Approved: 21, Borrowed: 19, Returns: 17 },
    { month: 'Apr', Requests: 21, Approved: 19, Borrowed: 18, Returns: 16 },
    { month: 'May', Requests: 29, Approved: 26, Borrowed: 24, Returns: 21 },
    { month: 'Jun', Requests: 32 + pending, Approved: 28, Borrowed: 26 + active, Returns: 23 },
  ];

  return {
    data: {
      total_books: totalBooks,
      available_books: availableBooks,
      total_members: state.members.length,
      active_borrowers: Math.max(1, active),
      pending_requests: pending,
      active_borrowings: active,
      borrowed_books: active,
      overdue_books: overdue,
      collected_fines: 14.5,
      unpaid_fines: 2.0,
      outstanding_fines: 2.0,
      category_distribution: categoryDistribution,
      monthly_circulation: monthlyCirculation,
      borrowing_history: state.borrowings,
    },
  };
}

export function demoGetAdminDashboard() {
  const state = loadDemoState();
  const activeLibs = state.libraries.filter((l) => l.status === 'active').length;
  const pendingLibs = state.libraries.filter((l) => l.status === 'pending').length;
  const inactiveLibs = state.libraries.length - activeLibs - pendingLibs;
  const subRev = state.payments.reduce((s, p) => s + Number(p.amount || 0), 0);

  return {
    data: {
      total_libraries: state.libraries.length,
      active_librarians: state.librarians.length,
      total_members: state.members.length,
      active_borrowings: state.borrowings.filter((b) => ['approved', 'borrowed', 'picked_up'].includes(b.status)).length,
      platform_revenue: subRev + 14.5,
      subscription_revenue: subRev,
      fine_revenue: 14.5,
      library_status: {
        active: activeLibs,
        pending: pendingLibs,
        inactive: inactiveLibs,
      },
      activity_trend: [
        { month: 'Jan', Libraries: 2, Members: 18, Borrowings: 24 },
        { month: 'Feb', Libraries: 2, Members: 26, Borrowings: 35 },
        { month: 'Mar', Libraries: 3, Members: 38, Borrowings: 49 },
        { month: 'Apr', Libraries: 3, Members: 51, Borrowings: 62 },
        { month: 'May', Libraries: 3, Members: 64, Borrowings: 78 },
        { month: 'Jun', Libraries: state.libraries.length, Members: 79, Borrowings: 94 },
      ],
      pending_actions: state.borrowings.filter((b) => b.status === 'pending').slice(0, 5),
      recent_libraries: state.libraries.slice(0, 5),
    },
  };
}
