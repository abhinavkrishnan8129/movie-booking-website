import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';

const AuthContext = createContext(null);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

// Default admin account — always seeded
const ADMIN_ACCOUNT = {
  id: 'admin-001',
  name: 'Admin',
  email: 'admin@cinefills.com',
  password: 'admin123',
  isAdmin: true,
  avatar: 'https://ui-avatars.com/api/?name=Admin&background=e50914&color=fff&size=150',
  memberSince: 'January 2024',
};

// Helper: load all registered users from localStorage
const loadUsers = () => {
  try {
    const stored = localStorage.getItem('cinefills_users');
    const users = stored ? JSON.parse(stored) : [];
    // Always ensure admin is present
    const hasAdmin = users.some((u) => u.id === ADMIN_ACCOUNT.id);
    if (!hasAdmin) {
      const withAdmin = [ADMIN_ACCOUNT, ...users];
      localStorage.setItem('cinefills_users', JSON.stringify(withAdmin));
      return withAdmin;
    }
    return users;
  } catch {
    return [ADMIN_ACCOUNT];
  }
};

// Helper: save user list to localStorage
const saveUsers = (users) => {
  localStorage.setItem('cinefills_users', JSON.stringify(users));
};

// Helper: load the current logged-in session
const loadSession = () => {
  try {
    const stored = localStorage.getItem('cinefills_session');
    return stored ? JSON.parse(stored) : null;
  } catch {
    return null;
  }
};

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(() => loadSession());

  // Ensure admin account is always seeded
  useEffect(() => { loadUsers(); }, []);

  const isAuthenticated = !!currentUser;
  const isAdmin = !!currentUser?.isAdmin;

  /**
   * Login with email + password.
   * Returns { success: true } or { success: false, error: '...' }
   */
  const login = useCallback((email, password, requireAdmin = false) => {
    const users = loadUsers();
    const user = users.find(
      (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password
    );

    if (!user) {
      return { success: false, error: 'Invalid email or password. Please try again.' };
    }
    
    if (requireAdmin && !user.isAdmin) {
      return { success: false, error: 'Access denied: This account does not have admin privileges.' };
    }

    const session = {
      id: user.id,
      name: user.name,
      email: user.email,
      avatar: user.avatar,
      memberSince: user.memberSince,
      isAdmin: !!user.isAdmin,
    };

    localStorage.setItem('cinefills_session', JSON.stringify(session));
    setCurrentUser(session);
    return { success: true };
  }, []);

  /**
   * Register a new account.
   * Returns { success: true } or { success: false, error: '...' }
   */
  const register = useCallback((name, email, password) => {
    const users = loadUsers();

    const exists = users.find((u) => u.email.toLowerCase() === email.toLowerCase());
    if (exists) {
      return { success: false, error: 'An account with this email already exists.' };
    }

    const months = ['January', 'February', 'March', 'April', 'May', 'June',
      'July', 'August', 'September', 'October', 'November', 'December'];
    const now = new Date();
    const memberSince = `${months[now.getMonth()]} ${now.getFullYear()}`;

    const avatarSeed = encodeURIComponent(name);
    const newUser = {
      id: 'user-' + Date.now(),
      name: name.trim(),
      email: email.toLowerCase().trim(),
      password,
      avatar: `https://ui-avatars.com/api/?name=${avatarSeed}&background=8b5cf6&color=fff&size=150`,
      memberSince,
    };

    saveUsers([...users, newUser]);

    const session = {
      id: newUser.id,
      name: newUser.name,
      email: newUser.email,
      avatar: newUser.avatar,
      memberSince: newUser.memberSince,
    };

    localStorage.setItem('cinefills_session', JSON.stringify(session));
    setCurrentUser(session);
    return { success: true };
  }, []);

  /**
   * Log out the current user.
   */
  const logout = useCallback(() => {
    localStorage.removeItem('cinefills_session');
    setCurrentUser(null);
  }, []);

  return (
    <AuthContext.Provider value={{ currentUser, isAuthenticated, isAdmin, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
