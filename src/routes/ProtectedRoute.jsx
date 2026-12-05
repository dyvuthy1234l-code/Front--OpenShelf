import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import LoadingScreen from '../components/LoadingScreen';

export default function ProtectedRoute({ allowedRoles = [], publicWebsite = false }) {
  const { user, subscription, isAuthenticated, loading, initialCheckDone } = useAuth();
  const location = useLocation();

  // 1. Allow public catalogue website routes immediately (guests & members)
  if (publicWebsite) {
    return <Outlet />;
  }

  // 2. Do NOT redirect while auth is still loading/checking
  if (loading || !initialCheckDone) {
    return <LoadingScreen message="Verifying authentication..." />;
  }

  // 3. Unauthenticated users MUST login first before accessing protected role routes
  if (!isAuthenticated || !user) {
    const requestedUrl = `${location.pathname}${location.search}${location.hash}`;
    const redirectQuery = requestedUrl !== '/' && requestedUrl !== '' && requestedUrl !== '/login'
      ? `?redirect=${encodeURIComponent(requestedUrl)}`
      : '';
    return <Navigate to={`/login${redirectQuery}`} replace />;
  }

  const isLibrarianSubActive = subscription && subscription.status === 'active';

  // 4. Special Guard for Librarian Workspace (/librarian/*)
  if (allowedRoles.length === 1 && allowedRoles.includes('librarian')) {
    if (user.role !== 'librarian') {
      if (user.role === 'admin') return <Navigate to="/admin" replace />;
      return <Navigate to="/become-librarian" replace />;
    }

    // Role is librarian -> Allow /librarian/subscription even if subscription is inactive or expired!
    if (location.pathname === '/librarian/subscription') {
      return <Outlet />;
    }

    // Role is librarian -> Check active subscription for all other workspace routes!
    if (!isLibrarianSubActive) {
      return <Navigate to="/librarian/subscription" replace />;
    }

    // Role is librarian -> If user has not created a library yet, redirect to /librarian/library
    const hasLibrary = Boolean(user.library || user.library_id);
    const isLibrarySetupPath = location.pathname === '/librarian/library' || location.pathname === '/librarian/profile';
    if (!hasLibrary && !isLibrarySetupPath) {
      return <Navigate to="/librarian/library" replace />;
    }

    return <Outlet />;
  }

  // 5. Role protection for general routes
  if (allowedRoles.length > 0 && !allowedRoles.includes(user.role)) {
    switch (user.role) {
      case 'admin':
        return <Navigate to="/admin" replace />;
      case 'librarian':
        return isLibrarianSubActive
          ? <Navigate to="/librarian" replace />
          : <Navigate to="/librarian/subscription" replace />;
      case 'member':
      default:
        return <Navigate to="/" replace />;
    }
  }

  return <Outlet />;
}
