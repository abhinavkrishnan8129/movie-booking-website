import React, { useState } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { Eye, EyeOff, Mail, Lock, Shield, ArrowRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const AdminLogin = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from?.pathname || '/admin';

  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const [signInEmail, setSignInEmail] = useState('admin@cinefills.com');
  const [signInPassword, setSignInPassword] = useState('admin123');

  const handleSignIn = async (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    await new Promise((r) => setTimeout(r, 600));

    const result = login(signInEmail, signInPassword, true);
    setIsLoading(false);

    if (result.success) {
      navigate(from, { replace: true });
    } else {
      setError(result.error);
    }
  };

  return (
    <div style={styles.page}>
      {/* Animated background blobs */}
      <div style={styles.bgBlob1} />
      <div style={styles.bgBlob2} />

      <div style={styles.wrapper}>
        {/* Top red accent bar */}
        <div style={styles.accentBar} />

        <div style={styles.formPanel}>
          <div style={styles.brandContainer}>
            <div style={styles.shieldWrap}>
              <Shield size={36} color="#ffffff" />
            </div>
            <h1 style={styles.brandTitle}>Admin Portal</h1>
            <p style={styles.brandSubtitle}>Cinefills Content Management</p>
          </div>

          {error && (
            <div style={styles.errorBox}>
              <span style={styles.errorText}>⚠ {error}</span>
            </div>
          )}

          <form onSubmit={handleSignIn} style={styles.form}>
            <div style={styles.fieldGroup}>
              <label style={styles.fieldLabel}>Admin Email</label>
              <div style={styles.inputWrapper}>
                <Mail size={18} color="#2563eb" style={styles.inputIcon} />
                <input
                  type="email"
                  required
                  placeholder="admin@cinefills.com"
                  value={signInEmail}
                  onChange={(e) => setSignInEmail(e.target.value)}
                  style={styles.input}
                />
              </div>
            </div>

            <div style={styles.fieldGroup}>
              <label style={styles.fieldLabel}>Password</label>
              <div style={styles.inputWrapper}>
                <Lock size={18} color="#2563eb" style={styles.inputIcon} />
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  placeholder="Enter admin password"
                  value={signInPassword}
                  onChange={(e) => setSignInPassword(e.target.value)}
                  style={{ ...styles.input, paddingRight: '46px' }}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  style={styles.eyeBtn}
                  tabIndex={-1}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              style={{ ...styles.submitBtn, opacity: isLoading ? 0.8 : 1 }}
            >
              {isLoading ? (
                <span>Authenticating...</span>
              ) : (
                <>Secure Sign In <ArrowRight size={18} /></>
              )}
            </button>

            <Link to="/" style={styles.backLink}>
              ← Return to main site
            </Link>
          </form>
        </div>
      </div>
    </div>
  );
};

const styles = {
  page: {
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '20px',
    background: 'linear-gradient(135deg, #0f172a 0%, #1e1b4b 50%, #0f172a 100%)',
    fontFamily: "'Inter', 'Outfit', sans-serif",
    position: 'relative',
    overflow: 'hidden',
  },
  bgBlob1: {
    position: 'absolute',
    top: '-100px',
    left: '-100px',
    width: '500px',
    height: '500px',
    borderRadius: '50%',
    background: 'radial-gradient(circle, rgba(37, 99, 235, 0.25) 0%, transparent 70%)',
    pointerEvents: 'none',
  },
  bgBlob2: {
    position: 'absolute',
    bottom: '-120px',
    right: '-80px',
    width: '450px',
    height: '450px',
    borderRadius: '50%',
    background: 'radial-gradient(circle, rgba(220, 38, 38, 0.2) 0%, transparent 70%)',
    pointerEvents: 'none',
  },
  wrapper: {
    width: '100%',
    maxWidth: '440px',
    backgroundColor: '#ffffff',
    borderRadius: '20px',
    boxShadow: '0 30px 60px -15px rgba(0, 0, 0, 0.5)',
    overflow: 'hidden',
    position: 'relative',
    zIndex: 1,
  },
  accentBar: {
    height: '6px',
    background: 'linear-gradient(90deg, #1d4ed8, #2563eb 40%, #dc2626 70%, #b91c1c)',
  },
  formPanel: {
    padding: '48px 40px',
    display: 'flex',
    flexDirection: 'column',
    gap: '24px',
  },
  brandContainer: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    textAlign: 'center',
    marginBottom: '8px',
  },
  shieldWrap: {
    width: '72px',
    height: '72px',
    borderRadius: '20px',
    background: 'linear-gradient(135deg, #2563eb, #1d4ed8)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: '0 8px 24px rgba(37, 99, 235, 0.4)',
    marginBottom: '16px',
  },
  brandTitle: {
    fontSize: '1.85rem',
    fontWeight: 800,
    color: '#0f172a',
    marginTop: '0',
    marginBottom: '6px',
    letterSpacing: '-0.5px',
  },
  brandSubtitle: {
    fontSize: '0.9rem',
    color: '#64748b',
    fontWeight: 500,
  },
  errorBox: {
    backgroundColor: '#fef2f2',
    border: '1px solid #fca5a5',
    borderLeft: '4px solid #dc2626',
    borderRadius: '8px',
    padding: '12px 16px',
  },
  errorText: {
    fontSize: '0.85rem',
    color: '#dc2626',
    fontWeight: 600,
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
  },
  fieldGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
  },
  fieldLabel: {
    fontSize: '0.85rem',
    fontWeight: 700,
    color: '#1e3a8a',
    textTransform: 'uppercase',
    letterSpacing: '0.05em',
  },
  inputWrapper: {
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
  },
  inputIcon: {
    position: 'absolute',
    left: '14px',
    pointerEvents: 'none',
  },
  input: {
    width: '100%',
    padding: '13px 14px 13px 44px',
    backgroundColor: '#f0f6ff',
    border: '2px solid #bfdbfe',
    borderRadius: '10px',
    color: '#0f172a',
    fontSize: '0.95rem',
    fontFamily: 'inherit',
    outline: 'none',
    transition: 'border-color 0.2s, box-shadow 0.2s',
    boxSizing: 'border-box',
  },
  eyeBtn: {
    position: 'absolute',
    right: '12px',
    background: 'none',
    border: 'none',
    color: '#94a3b8',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    padding: '4px',
  },
  submitBtn: {
    width: '100%',
    padding: '14px 20px',
    background: 'linear-gradient(135deg, #2563eb 0%, #1d4ed8 50%, #dc2626 150%)',
    color: '#ffffff',
    borderRadius: '10px',
    fontSize: '1rem',
    fontWeight: 700,
    marginTop: '8px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
    cursor: 'pointer',
    border: 'none',
    boxShadow: '0 6px 20px rgba(37, 99, 235, 0.4)',
    transition: 'transform 0.15s, box-shadow 0.15s',
    letterSpacing: '0.03em',
  },
  backLink: {
    textAlign: 'center',
    display: 'block',
    color: '#64748b',
    textDecoration: 'none',
    fontSize: '0.85rem',
    marginTop: '4px',
    fontWeight: 500,
    transition: 'color 0.2s',
  }
};

export default AdminLogin;
