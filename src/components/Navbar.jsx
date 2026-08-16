import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Heart, Search, LogIn, LogOut, ChevronDown, Shield } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { wishlist } = useApp();
  const { isAuthenticated, currentUser, logout, isAdmin } = useAuth();
  const [searchQuery, setSearchQuery] = useState('');
  const [showUserMenu, setShowUserMenu] = useState(false);
  const navigate = useNavigate();

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery('');
    }
  };

  const handleLogout = () => {
    setShowUserMenu(false);
    logout();
    navigate('/');
  };

  return (
    <nav style={styles.nav} className="glass-panel">
      {/* Brand Logo */}
      <div style={styles.brandContainer}>
        <Link to="/" style={styles.logo}>
          <img
            src="/logo.jpg"
            alt="Cinefills Logo"
            style={styles.logoImg}
          />
          <span style={styles.logoText}>Cine<span style={styles.gradientText}>fills</span></span>
        </Link>
      </div>

      {/* Search Bar */}
      <form onSubmit={handleSearchSubmit} style={styles.searchForm}>
        <div style={styles.searchContainer}>
          <Search size={16} color="#9ca3af" style={styles.searchIcon} />
          <input
            type="text"
            placeholder="Search movies, genres, languages..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={styles.searchInput}
          />
        </div>
      </form>

      {/* Right links */}
      <div style={styles.linksContainer}>
        <Link to="/movies" style={styles.navLink}>
          Explore
        </Link>

        {/* Wishlist icon — only when logged in */}
        {isAuthenticated && (
          <Link to="/wishlist" style={styles.navIconLink} title="Wishlist">
            <Heart size={20} />
            {wishlist.length > 0 && (
              <span style={styles.badge}>{wishlist.length}</span>
            )}
          </Link>
        )}

        {/* Auth state: Login button OR user dropdown */}
        {isAuthenticated ? (
          <div style={styles.userMenuWrapper}>
            <button
              onClick={() => setShowUserMenu(!showUserMenu)}
              style={styles.profileBtn}
            >
              <div style={styles.avatarWrapper}>
                <img
                  src={currentUser.avatar}
                  alt={currentUser.name}
                  style={styles.avatar}
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(currentUser.name)}&background=8b5cf6&color=fff&size=80`;
                  }}
                />
              </div>
              <span style={styles.profileText}>{currentUser.name.split(' ')[0]}</span>
              <ChevronDown
                size={14}
                color="#9ca3af"
                style={{
                  transition: 'transform 0.2s',
                  transform: showUserMenu ? 'rotate(180deg)' : 'rotate(0deg)'
                }}
              />
            </button>

            {/* Dropdown menu */}
            {showUserMenu && (
              <div style={styles.dropdown} className="animate-scale">
                <div style={styles.dropdownHeader}>
                  <p style={styles.dropdownName}>{currentUser.name}</p>
                  <p style={styles.dropdownEmail}>{currentUser.email}</p>
                </div>
                <div style={styles.dropdownDivider} />
                <Link
                  to="/dashboard"
                  style={styles.dropdownItem}
                  onClick={() => setShowUserMenu(false)}
                >
                  My Dashboard
                </Link>
                <Link
                  to="/wishlist"
                  style={styles.dropdownItem}
                  onClick={() => setShowUserMenu(false)}
                >
                  My Wishlist
                </Link>
                {isAdmin && (
                  <>
                    <div style={styles.dropdownDivider} />
                    <Link
                      to="/admin"
                      style={{ ...styles.dropdownItem, color: '#f87171', display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 600 }}
                      onClick={() => setShowUserMenu(false)}
                    >
                      <Shield size={14} />
                      Admin Panel
                    </Link>
                  </>
                )}
                <div style={styles.dropdownDivider} />
                <button onClick={handleLogout} style={styles.logoutItem}>
                  <LogOut size={14} />
                  Sign Out
                </button>
              </div>
            )}
          </div>
        ) : (
          <div style={{ display: 'flex', gap: '12px' }}>
            <Link to="/admin-login" style={styles.adminNavBtn}>
              <Shield size={16} />
              Admin Panel
            </Link>
            <Link to="/login" style={styles.loginBtn}>
              <LogIn size={16} />
              Sign In
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
};

const styles = {
  nav: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    height: '80px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '0 5%',
    zIndex: 999,
    borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
  },
  brandContainer: {
    display: 'flex',
    alignItems: 'center',
  },
  logo: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    textDecoration: 'none',
  },
  logoImg: {
    width: '42px',
    height: '42px',
    borderRadius: '50%',
    objectFit: 'cover',
    border: '2px solid #e50914',
    boxShadow: '0 0 14px rgba(229, 9, 20, 0.6)',
    transition: 'transform 0.3s ease',
  },
  logoText: {
    fontSize: '1.4rem',
    fontWeight: 900,
    color: '#e50914',
    letterSpacing: '-0.02em',
    textShadow: '0 0 10px rgba(229, 9, 20, 0.5)',
  },
  gradientText: {
    color: '#ffffff',
    textShadow: 'none',
  },
  searchForm: {
    flexGrow: 0,
    width: '35%',
    maxWidth: '450px',
  },
  searchContainer: {
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
  },
  searchIcon: {
    position: 'absolute',
    left: '14px',
    pointerEvents: 'none',
  },
  searchInput: {
    width: '100%',
    padding: '10px 14px 10px 42px',
    background: 'rgba(9, 13, 26, 0.5)',
    border: '1px solid rgba(255, 255, 255, 0.08)',
    borderRadius: '20px',
    color: '#fff',
    fontSize: '0.9rem',
    fontFamily: "'Outfit', sans-serif",
    outline: 'none',
    transition: 'all 0.3s ease',
  },
  linksContainer: {
    display: 'flex',
    alignItems: 'center',
    gap: '24px',
  },
  navLink: {
    color: '#9ca3af',
    textDecoration: 'none',
    fontSize: '0.95rem',
    fontWeight: 500,
    transition: 'color 0.2s',
  },
  navIconLink: {
    color: '#9ca3af',
    textDecoration: 'none',
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    transition: 'color 0.2s',
  },
  badge: {
    position: 'absolute',
    top: '-8px',
    right: '-8px',
    background: '#e50914',
    color: '#fff',
    fontSize: '0.65rem',
    fontWeight: 700,
    width: '16px',
    height: '16px',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: '0 2px 8px rgba(229, 9, 20, 0.6)',
  },

  /* Login button */
  loginBtn: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    background: 'linear-gradient(135deg, #8b5cf6 0%, #ec4899 100%)',
    color: '#fff',
    textDecoration: 'none',
    padding: '9px 18px',
    borderRadius: '12px',
    fontSize: '0.88rem',
    fontWeight: 700,
    transition: 'all 0.2s',
    boxShadow: '0 4px 14px rgba(139, 92, 246, 0.35)',
  },
  adminNavBtn: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    background: 'rgba(239, 68, 68, 0.1)',
    border: '1px solid rgba(239, 68, 68, 0.3)',
    color: '#f87171',
    textDecoration: 'none',
    padding: '9px 18px',
    borderRadius: '12px',
    fontSize: '0.88rem',
    fontWeight: 700,
    transition: 'all 0.2s',
  },

  /* User dropdown */
  userMenuWrapper: {
    position: 'relative',
  },
  profileBtn: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    background: 'rgba(255, 255, 255, 0.03)',
    border: '1px solid rgba(139, 92, 246, 0.3)',
    padding: '6px 14px 6px 6px',
    borderRadius: '30px',
    cursor: 'pointer',
    fontFamily: "'Outfit', sans-serif",
    transition: 'all 0.2s',
  },
  avatarWrapper: {
    width: '32px',
    height: '32px',
    borderRadius: '50%',
    overflow: 'hidden',
    border: '2px solid #8b5cf6',
    flexShrink: 0,
  },
  avatar: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
  },
  profileText: {
    color: '#f3f4f6',
    fontSize: '0.88rem',
    fontWeight: 600,
  },
  dropdown: {
    position: 'absolute',
    top: 'calc(100% + 10px)',
    right: 0,
    background: 'rgba(12, 8, 28, 0.98)',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    borderRadius: '16px',
    padding: '8px',
    minWidth: '220px',
    boxShadow: '0 20px 50px rgba(0, 0, 0, 0.6)',
    backdropFilter: 'blur(20px)',
    zIndex: 100,
  },
  dropdownHeader: {
    padding: '10px 12px 12px 12px',
  },
  dropdownName: {
    fontSize: '0.9rem',
    fontWeight: 700,
    color: '#fff',
  },
  dropdownEmail: {
    fontSize: '0.78rem',
    color: '#9ca3af',
    marginTop: '2px',
  },
  dropdownDivider: {
    height: '1px',
    background: 'rgba(255, 255, 255, 0.06)',
    margin: '4px 0',
  },
  dropdownItem: {
    display: 'block',
    padding: '10px 12px',
    fontSize: '0.88rem',
    color: '#d1d5db',
    textDecoration: 'none',
    borderRadius: '10px',
    transition: 'all 0.15s',
    fontWeight: 500,
  },
  logoutItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    width: '100%',
    padding: '10px 12px',
    fontSize: '0.88rem',
    color: '#f87171',
    background: 'none',
    border: 'none',
    borderRadius: '10px',
    cursor: 'pointer',
    fontFamily: "'Outfit', sans-serif",
    fontWeight: 600,
    transition: 'all 0.15s',
    textAlign: 'left',
  },
};

export default Navbar;
