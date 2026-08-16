import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { ToastProvider } from './context/ToastContext';
import { AuthProvider } from './context/AuthContext';

// Components
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Toast from './components/Toast';
import ProtectedRoute from './components/ProtectedRoute';

// Pages
import LandingPage from './pages/LandingPage';
import MoviesPage from './pages/MoviesPage';
import MovieDetails from './pages/MovieDetails';
import TheatreSelection from './pages/TheatreSelection';
import SeatSelection from './pages/SeatSelection';
import Checkout from './pages/Checkout';
import Payment from './pages/Payment';
import Confirmation from './pages/Confirmation';
import UserDashboard from './pages/UserDashboard';
import WishlistPage from './pages/WishlistPage';
import SearchResults from './pages/SearchResults';
import Login from './pages/Login';
import AdminDashboard from './pages/AdminDashboard';
import AdminLogin from './pages/AdminLogin';
import NotFound from './pages/NotFound';

// Scroll to top helper on route change
const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);

  return null;
};

// Layout wrapper — hides Navbar/Footer on the login and admin pages
const AppLayout = () => {
  const { pathname } = useLocation();
  const hideChrome = pathname === '/login' || pathname === '/admin-login' || pathname.startsWith('/admin');

  return (
    <div style={styles.appContainer}>
      {/* Header Navbar — hidden on login/admin */}
      {!hideChrome && <Navbar />}

      {/* Main Content Pages */}
      <main style={styles.mainContent}>
        <Routes>
          {/* Public routes */}
          <Route path="/" element={<LandingPage />} />
          <Route path="/movies" element={<MoviesPage />} />
          <Route path="/movie/:id" element={<MovieDetails />} />
          <Route path="/search" element={<SearchResults />} />
          <Route path="/login" element={<Login />} />

          {/* Protected booking flow */}
          <Route path="/book/:id" element={
            <ProtectedRoute><TheatreSelection /></ProtectedRoute>
          } />
          <Route path="/seat-selection" element={
            <ProtectedRoute><SeatSelection /></ProtectedRoute>
          } />
          <Route path="/checkout" element={
            <ProtectedRoute><Checkout /></ProtectedRoute>
          } />
          <Route path="/payment" element={
            <ProtectedRoute><Payment /></ProtectedRoute>
          } />
          <Route path="/confirmation" element={
            <ProtectedRoute><Confirmation /></ProtectedRoute>
          } />

          {/* Protected user pages */}
          <Route path="/dashboard" element={
            <ProtectedRoute><UserDashboard /></ProtectedRoute>
          } />
          <Route path="/wishlist" element={
            <ProtectedRoute><WishlistPage /></ProtectedRoute>
          } />

          {/* Admin route — admin users only */}
          <Route path="/admin-login" element={<AdminLogin />} />
          <Route path="/admin" element={
            <ProtectedRoute adminOnly><AdminDashboard /></ProtectedRoute>
          } />

          {/* 404 */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      {/* Toast Notifications Box */}
      <Toast />

      {/* Footer — hidden on login/admin */}
      {!hideChrome && <Footer />}
    </div>
  );
};

function App() {
  return (
    <ToastProvider>
      <AuthProvider>
        <AppProvider>
          <Router>
            <ScrollToTop />
            <AppLayout />
          </Router>
        </AppProvider>
      </AuthProvider>
    </ToastProvider>
  );
}

const styles = {
  appContainer: {
    display: 'flex',
    flexDirection: 'column',
    minHeight: '100vh',
    background: '#090d1a',
  },
  mainContent: {
    flexGrow: 1,
  }
};

export default App;
