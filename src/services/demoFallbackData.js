/* ============================================================================
   OpenShelf Offline / Cloud-Sleep Graceful Demo Fallback Catalog
   Automatically used ONLY when the remote Laravel Cloud API is unreachable/404.
   ============================================================================ */

export function escapeXml(value = '') {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export function makeBookCoverSvg(title, author, accent1, accent2, tag) {
  const safeTitle = escapeXml(title);
  const safeAuthor = escapeXml(author);
  const safeTag = escapeXml(String(tag || 'OPENSHELF').toUpperCase());
  const words = safeTitle.split(' ');
  const line1 = words.slice(0, 2).join(' ');
  const line2 = words.slice(2, 4).join(' ');
  const line3 = words.slice(4, 7).join(' ');

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="420" height="560" viewBox="0 0 420 560">
    <defs>
      <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#071124"/>
        <stop offset="52%" stop-color="${accent1}"/>
        <stop offset="100%" stop-color="#040915"/>
      </linearGradient>
      <linearGradient id="spine" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="rgba(255,255,255,0.22)"/>
        <stop offset="35%" stop-color="rgba(255,255,255,0.03)"/>
        <stop offset="100%" stop-color="rgba(0,0,0,0.32)"/>
      </linearGradient>
      <linearGradient id="bar" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="${accent2}"/>
        <stop offset="100%" stop-color="#fef3c7"/>
      </linearGradient>
    </defs>
    <rect width="420" height="560" fill="url(#bg)"/>
    <rect x="0" y="0" width="26" height="560" fill="url(#spine)"/>
    <line x1="26" y1="0" x2="26" y2="560" stroke="rgba(255,255,255,0.16)" stroke-width="1"/>
    <circle cx="350" cy="120" r="140" fill="${accent2}" opacity="0.16"/>
    <circle cx="110" cy="430" r="150" fill="${accent2}" opacity="0.09"/>
    <rect x="44" y="34" width="342" height="492" rx="16" fill="none" stroke="rgba(255,255,255,0.14)" stroke-width="1.4"/>
    <rect x="64" y="138" width="68" height="5" rx="2.5" fill="url(#bar)"/>
    <text x="64" y="194" fill="#f8fafc" font-family="Inter,system-ui,sans-serif" font-size="33" font-weight="800">${line1}</text>
    ${line2 ? `<text x="64" y="236" fill="#e2e8f0" font-family="Inter,system-ui,sans-serif" font-size="28" font-weight="700">${line2}</text>` : ''}
    ${line3 ? `<text x="64" y="274" fill="#cbd5e1" font-family="Inter,system-ui,sans-serif" font-size="24" font-weight="600">${line3}</text>` : ''}
    <line x1="64" y1="364" x2="356" y2="364" stroke="rgba(255,255,255,0.16)" stroke-width="1"/>
    <text x="64" y="396" fill="#cbd5e1" font-family="Inter,system-ui,sans-serif" font-size="14" font-weight="700" letter-spacing="0.8">BY ${safeAuthor.toUpperCase()}</text>
    <text x="64" y="424" fill="${accent2}" font-family="Inter,system-ui,sans-serif" font-size="12" font-weight="800" letter-spacing="1.6">${safeTag} · COLLECTOR EDITION</text>
  </svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

function makeLibraryCoverSvg(name, subtitle, c1, c2) {
  const safeName = name.replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const safeSub = subtitle.replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="520" viewBox="0 0 1200 520">
    <defs>
      <linearGradient id="lbg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#050a18"/>
        <stop offset="50%" stop-color="${c1}"/>
        <stop offset="100%" stop-color="#09142c"/>
      </linearGradient>
    </defs>
    <rect width="1200" height="520" fill="url(#lbg)"/>
    <circle cx="960" cy="140" r="240" fill="${c2}" opacity="0.18"/>
    <circle cx="240" cy="420" r="220" fill="${c2}" opacity="0.11"/>
    <text x="80" y="255" fill="#f8fafc" font-family="Inter,system-ui,sans-serif" font-size="52" font-weight="800">${safeName}</text>
    <text x="80" y="305" fill="#cbd5e1" font-family="Inter,system-ui,sans-serif" font-size="22" font-weight="500">${safeSub}</text>
  </svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

function makeLibraryLogoSvg(initials, c1, c2) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 200 200">
    <defs>
      <linearGradient id="lg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${c1}"/>
        <stop offset="100%" stop-color="${c2}"/>
      </linearGradient>
    </defs>
    <rect width="200" height="200" rx="40" fill="url(#lg)"/>
    <text x="100" y="118" text-anchor="middle" fill="#ffffff" font-family="Inter,system-ui,sans-serif" font-size="68" font-weight="800">${initials}</text>
  </svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

export const DEMO_LIBRARIES = [
  {
    id: 1,
    name: 'RUPP Digital Commons Library',
    description:
      'Academic engineering and computer science collection supporting university students, researchers, and software developers across Phnom Penh.',
    address: 'Russian Federation Blvd, Toul Kork',
    city: 'Phnom Penh',
    phone: '+855 23 883 640',
    email: 'library@openshelf-demo.local',
    opening_hours: 'Mon - Sat · 07:30 AM – 08:00 PM',
    google_maps_url: 'https://maps.google.com/?q=Royal+University+of+Phnom+Penh',
    image_url: makeLibraryLogoSvg('RD', '#1d4ed8', '#0ea5e9'),
    cover_image_url: makeLibraryCoverSvg(
      'RUPP Digital Commons',
      'Computer Science · Software Engineering · Research',
      '#102657',
      '#38bdf8'
    ),
    borrowing_period_days: 14,
    fine_per_day: 0.5,
    max_books_per_member: 5,
    borrowing_rules:
      'Return books in good condition within 14 days. Up to 1 online renewal is available before due date.',
    books_count: 4,
    rating: 4.9,
    reviews_avg_rating: 4.9,
    average_rating: 4.9,
    reviews_count: 3,
  },
  {
    id: 2,
    name: 'Phnom Penh Tech Hub Library',
    description:
      'Modern developer and UI/UX reading space focused on full-stack web frameworks, cloud architecture, and product design.',
    address: 'Norodom Blvd, Daun Penh',
    city: 'Phnom Penh',
    phone: '+855 23 991 204',
    email: 'techhub@openshelf-demo.local',
    opening_hours: 'Daily · 08:00 AM – 09:00 PM',
    google_maps_url: 'https://maps.google.com/?q=Phnom+Penh+Cambodia',
    image_url: makeLibraryLogoSvg('PT', '#4f46e5', '#38bdf8'),
    cover_image_url: makeLibraryCoverSvg(
      'Phnom Penh Tech Hub',
      'Full-Stack Engineering · Web UI · Cloud Architecture',
      '#1e1b4b',
      '#818cf8'
    ),
    borrowing_period_days: 10,
    fine_per_day: 0.75,
    max_books_per_member: 4,
    borrowing_rules:
      'Members may borrow up to 4 technical titles simultaneously for 10 days.',
    books_count: 3,
    rating: 4.8,
    reviews_avg_rating: 4.8,
    average_rating: 4.8,
    reviews_count: 2,
  },
  {
    id: 3,
    name: 'Mekong Innovation Library',
    description:
      'Community learning center featuring algorithms, database design, game development, and interactive digital media books.',
    address: 'Monivong Blvd, Chamkarmon',
    city: 'Phnom Penh',
    phone: '+855 23 722 815',
    email: 'mekong@openshelf-demo.local',
    opening_hours: 'Tue - Sun · 08:30 AM – 07:30 PM',
    google_maps_url: 'https://maps.google.com/?q=Chamkarmon+Phnom+Penh',
    image_url: makeLibraryLogoSvg('MI', '#0f766e', '#22d3ee'),
    cover_image_url: makeLibraryCoverSvg(
      'Mekong Innovation Library',
      'Algorithms · Databases · Game Engineering',
      '#0b3b3c',
      '#2dd4bf'
    ),
    borrowing_period_days: 14,
    fine_per_day: 0.5,
    max_books_per_member: 3,
    borrowing_rules:
      'Present your OpenShelf member code at pickup. Late returns incur $0.50/day.',
    books_count: 3,
    rating: 4.7,
    reviews_avg_rating: 4.7,
    average_rating: 4.7,
    reviews_count: 2,
  },
];

export const DEMO_CATEGORIES = [
  {
    id: 1,
    name: 'Web Engineering',
    description: 'Modern frontend and full-stack web architecture with React, Vue, and CSS.',
    books_count: 3,
    library_id: 2,
    library: { name: DEMO_LIBRARIES[1].name },
  },
  {
    id: 2,
    name: 'Backend & APIs',
    description: 'Server-side architecture using Java, Spring Boot, PHP, Laravel, and REST APIs.',
    books_count: 3,
    library_id: 1,
    library: { name: DEMO_LIBRARIES[0].name },
  },
  {
    id: 3,
    name: 'Database Systems',
    description: 'Relational data modeling, indexing, SQL optimization, and MySQL internals.',
    books_count: 2,
    library_id: 1,
    library: { name: DEMO_LIBRARIES[0].name },
  },
  {
    id: 4,
    name: 'Game & 3D Graphics',
    description: 'Interactive 3D rendering, Lua gameplay scripting, and real-time graphics pipelines.',
    books_count: 2,
    library_id: 3,
    library: { name: DEMO_LIBRARIES[2].name },
  },
];

export const DEMO_BOOKS = [
  {
    id: 101,
    title: 'Clean Architecture in Practice',
    author: 'Robert C. Martin',
    description:
      'A practical guide to designing modular, testable software systems with clear separation of concerns across frontend, API, and database layers.',
    cover_image_url: makeBookCoverSvg(
      'Clean Architecture Practice',
      'Robert C. Martin',
      '#1e3a8a',
      '#38bdf8',
      'Backend & APIs'
    ),
    isbn: '978-0134494166',
    publisher: 'Pearson Tech Press',
    published_at: '2022-05-14',
    language: 'English',
    pages: 432,
    status: 'available',
    quantity: 6,
    available_quantity: 4,
    category_id: 2,
    library_id: 1,
    category: { id: 2, name: 'Backend & APIs' },
    library: DEMO_LIBRARIES[0],
    reviews_avg_rating: 4.9,
    rating: 4.9,
    reviews_count: 2,
    rating_count: 2,
  },
  {
    id: 102,
    title: 'Modern React & UI Systems',
    author: 'Elena Vance',
    description:
      'Deep dive into React 19 component patterns, state architecture, accessible modals, motion design, and responsive performance engineering.',
    cover_image_url: makeBookCoverSvg(
      'Modern React Systems',
      'Elena Vance',
      '#0f3b5c',
      '#61dafb',
      'Web Engineering'
    ),
    isbn: '978-1492091234',
    publisher: 'Frontend Forge',
    published_at: '2025-01-20',
    language: 'English',
    pages: 388,
    status: 'available',
    quantity: 5,
    available_quantity: 3,
    category_id: 1,
    library_id: 2,
    category: { id: 1, name: 'Web Engineering' },
    library: DEMO_LIBRARIES[1],
    reviews_avg_rating: 4.8,
    rating: 4.8,
    reviews_count: 2,
    rating_count: 2,
  },
  {
    id: 103,
    title: 'High Performance MySQL Design',
    author: 'Silvia Botros',
    description:
      'Master relational schemas, B-tree indexing, query execution plans, transactions, and backup workflows for reliable production systems.',
    cover_image_url: makeBookCoverSvg(
      'High Performance MySQL',
      'Silvia Botros',
      '#172554',
      '#60a5fa',
      'Database Systems'
    ),
    isbn: '978-1492080510',
    publisher: 'DataCore Media',
    published_at: '2023-09-11',
    language: 'English',
    pages: 374,
    status: 'available',
    quantity: 4,
    available_quantity: 4,
    category_id: 3,
    library_id: 1,
    category: { id: 3, name: 'Database Systems' },
    library: DEMO_LIBRARIES[0],
    reviews_avg_rating: 4.9,
    rating: 4.9,
    reviews_count: 1,
    rating_count: 1,
  },
  {
    id: 104,
    title: 'Vue 3 Composition Mastery',
    author: 'Kenji Takahashi',
    description:
      'Build scalable civic portals and enterprise dashboards with Vue 3 Composition API, Vue Router, Tailwind CSS, and reactive composables.',
    cover_image_url: makeBookCoverSvg(
      'Vue 3 Mastery',
      'Kenji Takahashi',
      '#064e3b',
      '#34d399',
      'Web Engineering'
    ),
    isbn: '978-1804615551',
    publisher: 'Emerald Dev Books',
    published_at: '2024-06-08',
    language: 'English',
    pages: 342,
    status: 'available',
    quantity: 5,
    available_quantity: 2,
    category_id: 1,
    library_id: 2,
    category: { id: 1, name: 'Web Engineering' },
    library: DEMO_LIBRARIES[1],
    reviews_avg_rating: 4.7,
    rating: 4.7,
    reviews_count: 1,
    rating_count: 1,
  },
  {
    id: 105,
    title: 'Java & Spring Boot Services',
    author: 'Marcus Holloway',
    description:
      'Production patterns for Java desktop and backend services: JDBC, Spring Boot REST controllers, validation, authentication, and Maven builds.',
    cover_image_url: makeBookCoverSvg(
      'Java Spring Services',
      'Marcus Holloway',
      '#451a03',
      '#fb923c',
      'Backend & APIs'
    ),
    isbn: '978-1617297571',
    publisher: 'JVM Press',
    published_at: '2024-03-19',
    language: 'English',
    pages: 496,
    status: 'available',
    quantity: 4,
    available_quantity: 3,
    category_id: 2,
    library_id: 1,
    category: { id: 2, name: 'Backend & APIs' },
    library: DEMO_LIBRARIES[0],
    reviews_avg_rating: 4.8,
    rating: 4.8,
    reviews_count: 1,
    rating_count: 1,
  },
  {
    id: 106,
    title: 'Laravel & PHP API Engineering',
    author: 'Matt Stauffer',
    description:
      'End-to-end backend development with PHP and Laravel: Eloquent ORM, Sanctum authentication, role-based access control, and automated tests.',
    cover_image_url: makeBookCoverSvg(
      'Laravel API Engineering',
      'Matt Stauffer',
      '#312e81',
      '#a78bfa',
      'Backend & APIs'
    ),
    isbn: '978-1098153267',
    publisher: 'WebCraft Publishing',
    published_at: '2024-11-02',
    language: 'English',
    pages: 520,
    status: 'available',
    quantity: 3,
    available_quantity: 2,
    category_id: 2,
    library_id: 1,
    category: { id: 2, name: 'Backend & APIs' },
    library: DEMO_LIBRARIES[0],
    reviews_avg_rating: 4.9,
    rating: 4.9,
    reviews_count: 2,
    rating_count: 2,
  },
  {
    id: 107,
    title: '3D Worlds & Lua Game AI',
    author: 'Sora Lindqvist',
    description:
      'Design underwater worlds, finite-state creature AI, progression loops, and optimized 3D environments in Roblox Studio and Lua.',
    cover_image_url: makeBookCoverSvg(
      '3D Worlds Lua AI',
      'Sora Lindqvist',
      '#164e63',
      '#22d3ee',
      'Game & 3D Graphics'
    ),
    isbn: '978-1987654321',
    publisher: 'Interactive Studio Press',
    published_at: '2025-02-12',
    language: 'English',
    pages: 310,
    status: 'available',
    quantity: 4,
    available_quantity: 4,
    category_id: 4,
    library_id: 3,
    category: { id: 4, name: 'Game & 3D Graphics' },
    library: DEMO_LIBRARIES[2],
    reviews_avg_rating: 4.8,
    rating: 4.8,
    reviews_count: 1,
    rating_count: 1,
  },
  {
    id: 108,
    title: 'Designing Data-Intensive Apps',
    author: 'Martin Kleppmann',
    description:
      'Foundational concepts behind reliable, scalable, and maintainable data systems, storage engines, replication, and distributed transactions.',
    cover_image_url: makeBookCoverSvg(
      'Data Intensive Apps',
      'Martin Kleppmann',
      '#1e293b',
      '#38bdf8',
      'Database Systems'
    ),
    isbn: '978-1449373320',
    publisher: 'Systems Press',
    published_at: '2021-08-17',
    language: 'English',
    pages: 616,
    status: 'available',
    quantity: 3,
    available_quantity: 1,
    category_id: 3,
    library_id: 3,
    category: { id: 3, name: 'Database Systems' },
    library: DEMO_LIBRARIES[2],
    reviews_avg_rating: 5.0,
    rating: 5.0,
    reviews_count: 2,
    rating_count: 2,
  },
  {
    id: 109,
    title: 'WebGL & Real-Time Shaders',
    author: 'Clara Moreau',
    description:
      'Hands-on guide to Three.js, GLSL Fresnel lighting, procedural planetary atmospheres, and smooth 60fps interactive web graphics.',
    cover_image_url: makeBookCoverSvg(
      'WebGL Real-Time Shaders',
      'Clara Moreau',
      '#0c1e4a',
      '#60a5fa',
      'Game & 3D Graphics'
    ),
    isbn: '978-1789951122',
    publisher: 'ShaderWorks',
    published_at: '2025-04-05',
    language: 'English',
    pages: 364,
    status: 'available',
    quantity: 3,
    available_quantity: 3,
    category_id: 4,
    library_id: 3,
    category: { id: 4, name: 'Game & 3D Graphics' },
    library: DEMO_LIBRARIES[2],
    reviews_avg_rating: 4.9,
    rating: 4.9,
    reviews_count: 1,
    rating_count: 1,
  },
  {
    id: 110,
    title: 'Tailwind & Design Systems',
    author: 'Adam Wathan',
    description:
      'Practical visual hierarchy, typography scales, dark-mode contrast discipline, and component architecture for modern web interfaces.',
    cover_image_url: makeBookCoverSvg(
      'Tailwind Design Systems',
      'Adam Wathan',
      '#082f49',
      '#38bdf8',
      'Web Engineering'
    ),
    isbn: '978-1998877665',
    publisher: 'Interface Craft',
    published_at: '2024-09-22',
    language: 'English',
    pages: 278,
    status: 'available',
    quantity: 5,
    available_quantity: 5,
    category_id: 1,
    library_id: 2,
    category: { id: 1, name: 'Web Engineering' },
    library: DEMO_LIBRARIES[1],
    reviews_avg_rating: 4.8,
    rating: 4.8,
    reviews_count: 1,
    rating_count: 1,
  },
];

export const DEMO_REVIEWS = [
  {
    id: 1,
    rating: 5,
    comment: 'Super clear explanations and practical examples for real full-stack projects.',
    created_at: '2026-02-18T09:30:00Z',
    user: { name: 'Sokha Chan', avatar_url: null },
  },
  {
    id: 2,
    rating: 5,
    comment: 'Easy to reserve through OpenShelf and well-organized catalog metadata.',
    created_at: '2026-03-04T14:15:00Z',
    user: { name: 'Vanna Dara', avatar_url: null },
  },
];

export const DEMO_PLANS = [
  {
    id: 1,
    name: 'Community Starter',
    price: 9,
    duration_days: 30,
    description: 'Ideal for student clubs and small reading rooms managing up to 500 books.',
  },
  {
    id: 2,
    name: 'Campus Pro',
    price: 49,
    duration_days: 180,
    description: 'Full borrowing analytics, member management, and multi-librarian workflows.',
  },
  {
    id: 3,
    name: 'Network Enterprise',
    price: 89,
    duration_days: 365,
    description: 'Unlimited catalog size, custom branding, and annual priority platform support.',
  },
];

export function paginateDemoList(items, params = {}) {
  const page = Math.max(1, Number(params.page) || 1);
  const perPage = Math.max(1, Number(params.per_page) || 12);
  const total = items.length;
  const lastPage = Math.max(1, Math.ceil(total / perPage));
  const start = (page - 1) * perPage;
  return {
    data: items.slice(start, start + perPage),
    meta: {
      current_page: Math.min(page, lastPage),
      last_page: lastPage,
      per_page: perPage,
      total,
    },
  };
}

export function filterDemoBooks(params = {}) {
  let list = [...DEMO_BOOKS];
  if (params.search) {
    const q = String(params.search).toLowerCase().trim();
    list = list.filter(
      (b) =>
        b.title.toLowerCase().includes(q) ||
        b.author.toLowerCase().includes(q) ||
        b.category.name.toLowerCase().includes(q)
    );
  }
  if (params.category_id) {
    list = list.filter((b) => String(b.category_id) === String(params.category_id));
  }
  if (params.library_id) {
    list = list.filter((b) => String(b.library_id) === String(params.library_id));
  }
  if (params.available === true || params.available === 'true' || params.available === '1') {
    list = list.filter((b) => b.available_quantity > 0);
  }
  return paginateDemoList(list, params);
}

export function filterDemoLibraries(params = {}) {
  let list = [...DEMO_LIBRARIES];
  if (params.search) {
    const q = String(params.search).toLowerCase().trim();
    list = list.filter(
      (l) =>
        l.name.toLowerCase().includes(q) ||
        l.city.toLowerCase().includes(q) ||
        l.description.toLowerCase().includes(q)
    );
  }
  return paginateDemoList(list, params);
}

export function filterDemoCategories(params = {}) {
  let list = [...DEMO_CATEGORIES];
  if (params.library_id) {
    list = list.filter((c) => String(c.library_id) === String(params.library_id));
  }
  if (params.search) {
    const q = String(params.search).toLowerCase().trim();
    list = list.filter((c) => c.name.toLowerCase().includes(q));
  }
  return paginateDemoList(list, params);
}
