<div align="center">

<br />

# OpenShelf `v2.0`

### Multi-Library Digital Network & Operations Platform

*Connect readers with community libraries across Cambodia — featuring a 4-role architecture (Public, Member, Librarian, Admin), an interactive local-first Demo Sandbox, collector hardcover book covers, `⌘K` instant search, analytics dashboards, and English / ខ្មែរ bilingual UX.*

<br />

[![Live Demo](https://img.shields.io/badge/LIVE_DEMO-Open_OpenShelf-f0b429?style=for-the-badge&logo=githubpages&logoColor=07172b)](https://dyvuthy1234l-code.github.io/Front--OpenShelf/#/)
[![React 19](https://img.shields.io/badge/React-19.1-0f172a?style=for-the-badge&logo=react&logoColor=38bdf8)](https://react.dev/)
[![Vite 8](https://img.shields.io/badge/Vite-8.2-0f172a?style=for-the-badge&logo=vite&logoColor=a78bfa)](https://vite.dev/)
[![Tailwind CSS v4](https://img.shields.io/badge/Tailwind-v4.3-0f172a?style=for-the-badge&logo=tailwindcss&logoColor=38bdf8)](https://tailwindcss.com/)
[![TanStack Query](https://img.shields.io/badge/TanStack_Query-v5-0f172a?style=for-the-badge&logo=reactquery&logoColor=f43f5e)](https://tanstack.com/query)
[![Bilingual](https://img.shields.io/badge/Languages-EN_%7C_%E1%9E%81%E1%9F%92%E1%9E%98%E1%9F%82%E1%9E%9A-10b981?style=for-the-badge)](./src/constants/i18n.js)

<br />

<img src="./docs/screenshots/home.png" alt="OpenShelf v2.0 — Multi-Library Discovery Portal" width="100%" />

</div>

---

## Why OpenShelf?

**OpenShelf** bridges the gap between physical community libraries and modern digital discovery across Cambodia. Built with a clean **React 19 + Laravel REST API** separation — and backed by a **Local-First Interactive Demo Sandbox** (`src/services/demoStore.js`) — every single role works seamlessly even on static GitHub Pages when the cloud PHP backend is asleep:

- **4 Complete Role Portals** — Explore as a Guest, borrow/bookmark as a **Member**, manage inventory & approve loans as a **Librarian**, or monitor network-wide branches & revenue as an **Admin**.
- **1-Click Instant Role Sandbox** — Switch instantly between **Member**, **Librarian**, and **Admin** directly from the Login page or Navbar Settings dropdown with persistent `localStorage` state.
- **Collector-Grade Catalogue UI** — Crisp WCAG AA dark/light theme system, XML-safe dynamic SVG hardcover book art, interactive 3D stacked Library Card Deck, and instant `Ctrl+K` / `⌘K` live search.
- **Bilingual `EN | ខ្មែរ` Experience** — Smooth English and Khmer (`Kantumruy Pro`) switching across navigation, hero discovery, catalogue filters, and role controls.

---

## Visual Tour

<table>
  <tr>
    <td width="50%" valign="top">
      <h4>Book Catalogue &amp; Collector Covers</h4>
      <p>Multi-library book explorer with live search, branch &amp; dependent category filters, real-time availability badges, 1-click bookmarking, and collector hardcover SVG artwork.</p>
      <img src="./docs/screenshots/catalogue.png" alt="OpenShelf Book Catalogue" width="100%" />
    </td>
    <td width="50%" valign="top">
      <h4>Auth Portal &amp; 1-Click Role Sandbox</h4>
      <p>Validated Sign In / Registration (React Hook Form + Zod) paired with instant 1-click <strong>Member</strong>, <strong>Librarian</strong>, and <strong>Admin</strong> demo entry.</p>
      <img src="./docs/screenshots/login-sandbox.png" alt="OpenShelf Auth and Instant Demo Sandbox" width="100%" />
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <h4>Librarian Operations &amp; Analytics</h4>
      <p>Full branch workspace featuring live KPIs, monthly borrowing activity charts, popular titles, category distribution donut, book CRUD, borrow approvals, and return confirmation.</p>
      <img src="./docs/screenshots/librarian-dashboard.png" alt="OpenShelf Librarian Dashboard" width="100%" />
    </td>
    <td width="50%" valign="top">
      <h4>Network Admin Overview &amp; Revenue</h4>
      <p>Platform-wide governance dashboard tracking active branches, verified librarians, registered readers, growth momentum charts, subscriptions, and KHQR/fine revenue streams.</p>
      <img src="./docs/screenshots/admin-dashboard.png" alt="OpenShelf Admin Dashboard" width="100%" />
    </td>
  </tr>
</table>

---

## Role Capabilities Matrix

| Portal | Capabilities |
| :--- | :--- |
| **Public Discovery** | Angkor-inspired hero showcase, interactive 3D `LibraryCardDeck`, `⌘K` instant search modal, multi-filter book catalogue, library profiles, categories, and book reviews. |
| **Member Portal** | 1-click Reading List bookmarks, physical borrow request workflow, due-date extensions, return requests, fine tracking, waitlist position, and real-time notifications. |
| **Librarian Workspace** | Branch analytics KPIs & circulation charts, Book & Category CRUD, Approve/Reject borrow requests with automatic stock updates, Pickup & Return confirmations, Member directory, and Reports. |
| **Admin Portal** | Multi-branch network governance, Library approval/status toggles, Librarian & Member management, Subscription plans, KHQR payment tracking, and platform growth telemetry. |

---

## System Architecture

```mermaid
flowchart LR
  UI["4-Role React 19 UI\nPublic · Member · Librarian · Admin"] --> CTX["Contexts\nAuthContext · ThemeContext · LanguageContext (EN/KH)"]
  UI --> RQ["TanStack Query v5\nCaching · Background Sync · Optimistic UI"]
  RQ --> SVC["Service Layer\npublic · auth · member · librarian · admin"]
  SVC -->|Online API| API["Laravel PHP REST API\nMySQL · Sanctum Auth"]
  SVC -->|Offline / Demo Token| DEMO["Local-First Demo Sandbox\nsrc/services/demoStore.js (localStorage)"]
```

---

## Local Development

```bash
# 1. Clone repository
git clone https://github.com/dyvuthy1234l-code/Front--OpenShelf.git
cd Front--OpenShelf

# 2. Install dependencies
npm install

# 3. Start Vite dev server
npm run dev

# 4. Build for production
npm run build
```

> **Backend API Configuration:** Set `VITE_API_URL` in `.env.local` to connect to a live Laravel backend. When unreachable (or when using the 1-Click Role Sandbox), OpenShelf automatically activates its persistent browser sandbox.

---

## Project Structure

```text
src/
├── api/                 # Configured Axios instance & Sanctum interceptors
├── components/
│   ├── common/          # ErrorBoundary, OpenShelfBrand, Pagination, Loaders
│   ├── public/          # Navbar (EN/KH + Demo Switcher), LibraryCardDeck, BookCard, SearchModal
│   ├── member/          # BorrowingCard & member widgets
│   ├── librarian/       # Analytics charts, Books/Categories/Borrowings/Returns CRUD modals
│   └── admin/           # Admin governance widgets & pagination
├── constants/
│   ├── i18n.js          # Bilingual EN / ខ្មែរ dictionary
│   └── motionTokens.js  # Shared Framer Motion variants
├── context/
│   ├── AuthContext.jsx      # Auth, favorites & 1-click demoLogin
│   ├── LanguageContext.jsx  # EN | ខ្មែរ language state
│   └── ThemeContext.jsx     # Light / Night mode state
├── hooks/queries/       # TanStack Query hooks across Public, Librarian & Admin
├── layouts/             # AuthLayout, LibrarianLayout, AdminLayout
├── pages/
│   ├── public/          # Home, BooksList, BookDetail, LibrariesList, LibraryDetail, Categories
│   ├── member/          # MemberBorrowings, MemberFavorites, MemberNotifications, MemberProfile
│   ├── librarian/       # Dashboard, Books, Categories, BorrowRequests, Returns, Members, Reports
│   └── admin/           # AdminDashboard, AdminLibraries, AdminLibrarians, AdminMembers, Payments
├── routes/              # HashRouter, ProtectedRoute & GuestRoute guards
└── services/
    ├── demoFallbackData.js  # Curated Cambodian libraries, books & XML-safe SVG cover generator
    ├── demoStore.js         # Persistent localStorage sandbox powering all 4 portals offline
    └── *Service.js          # auth, public, member, librarian, admin & notification API clients
```

---

<div align="center">
  Crafted by <b>DY VUTHY</b> · Computer Science (Year 3, RUPP) · OpenShelf Digital Library Network
</div>
