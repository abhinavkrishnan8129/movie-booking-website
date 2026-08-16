import React, { useState } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { Eye, EyeOff, Mail, Lock, User, Film, ArrowRight, Ticket } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Login = () => {
  const { login, register } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  // Where to redirect after login (passed via ProtectedRoute)
  const from = location.state?.from?.pathname || '/';

  const [tab, setTab] = useState('signin'); // 'signin' | 'signup'
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  // Sign In fields
  const [signInEmail, setSignInEmail] = useState('');
  const [signInPassword, setSignInPassword] = useState('');

  // Sign Up fields
  const [signUpName, setSignUpName] = useState('');
  const [signUpEmail, setSignUpEmail] = useState('');
  const [signUpPassword, setSignUpPassword] = useState('');
  const [signUpConfirm, setSignUpConfirm] = useState('');

  const handleSignIn = async (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    // Simulate short network delay for UX feel
    await new Promise((r) => setTimeout(r, 900));

    const result = login(signInEmail, signInPassword);
    setIsLoading(false);

    if (result.success) {
      navigate(from, { replace: true });
    } else {
      setError(result.error);
    }
  };

  const handleSignUp = async (e) => {
    e.preventDefault();
    setError('');

    if (signUpPassword.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }
    if (signUpPassword !== signUpConfirm) {
      setError('Passwords do not match. Please re-enter.');
      return;
    }

    setIsLoading(true);
    await new Promise((r) => setTimeout(r, 900));

    const result = register(signUpName, signUpEmail, signUpPassword);
    setIsLoading(false);

    if (result.success) {
      navigate(from, { replace: true });
    } else {
      setError(result.error);
    }
  };

  const switchTab = (newTab) => {
    setTab(newTab);
    setError('');
  };

  return (
    <div style={styles.page}>
      {/* Animated background orbs */}
      <div style={styles.orb1} />
      <div style={styles.orb2} />
      <div style={styles.orb3} />

      <div style={styles.wrapper} className="animate-scale">
        {/* Left Panel — Branding */}
        <div style={styles.brandPanel}>
          <div style={styles.brandContent}>
            <Link to="/" style={styles.logoLink}>
              <img src="/logo.jpg" alt="Cinefills" style={styles.logoImg} />
              <span style={styles.logoText}>
                Cine<span style={styles.logoAccent}>fills</span>
              </span>
            </Link>

            <h2 style={styles.brandHeading}>
              Book Your Perfect<br />
              <span style={styles.brandGradient}>Cinematic Seat</span>
            </h2>

            <p style={styles.brandDesc}>
              Kerala's premier movie ticket booking platform. Discover blockbusters, pick your seats, and enjoy seamless entry with a digital QR pass.
            </p>

            <div style={styles.featureList}>
              {[
                { icon: <Ticket size={16} />, text: 'Instant digital tickets' },
                { icon: <Film size={16} />, text: '50+ theatres across Kerala' },
                { icon: <ArrowRight size={16} />, text: 'Exclusive promo deals' },
              ].map((feat, i) => (
                <div key={i} style={styles.featureItem}>
                  <span style={styles.featureIcon}>{feat.icon}</span>
                  <span style={styles.featureText}>{feat.text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Decorative ticket shapes */}
          <div style={styles.decorTicket1} />
          <div style={styles.decorTicket2} />
        </div>

        {/* Right Panel — Auth Form */}
        <div style={styles.formPanel}>
          {/* Tab Switcher */}
          <div style={styles.tabRow}>
            <button
              onClick={() => switchTab('signin')}
              style={{
                ...styles.tabBtn,
                color: tab === 'signin' ? '#fff' : '#9ca3af',
                borderBottom: tab === 'signin' ? '3px solid #8b5cf6' : '3px solid transparent',
              }}
            >
              Sign In
            </button>
            <button
              onClick={() => switchTab('signup')}
              style={{
                ...styles.tabBtn,
                color: tab === 'signup' ? '#fff' : '#9ca3af',
                borderBottom: tab === 'signup' ? '3px solid #8b5cf6' : '3px solid transparent',
              }}
            >
              Create Account
            </button>
          </div>

          {/* Error Message */}
          {error && (
            <div style={styles.errorBox} className="animate-slide-up">
              <span style={styles.errorText}>⚠ {error}</span>
            </div>
          )}

          {/* ---- SIGN IN FORM ---- */}
          {tab === 'signin' && (
            <form onSubmit={handleSignIn} style={styles.form} className="animate-slide-up">
              <div style={styles.welcomeHead}>
                <h1 style={styles.formTitle}>Welcome back</h1>
                <p style={styles.formSubtitle}>Sign in to continue to Cinefills</p>
              </div>

              {/* Email */}
              <div style={styles.fieldGroup}>
                <label style={styles.fieldLabel}>Email Address</label>
                <div style={styles.inputWrapper}>
                  <Mail size={16} color="#9ca3af" style={styles.inputIcon} />
                  <input
                    type="email"
                    id="signin-email"
                    required
                    placeholder="you@example.com"
                    value={signInEmail}
                    onChange={(e) => setSignInEmail(e.target.value)}
                    style={styles.input}
                  />
                </div>
              </div>

              {/* Password */}
              <div style={styles.fieldGroup}>
                <label style={styles.fieldLabel}>Password</label>
                <div style={styles.inputWrapper}>
                  <Lock size={16} color="#9ca3af" style={styles.inputIcon} />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    id="signin-password"
                    required
                    placeholder="Enter your password"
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
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                style={{ ...styles.submitBtn, opacity: isLoading ? 0.75 : 1 }}
                className="btn-primary"
              >
                {isLoading ? (
                  <span style={styles.loadingDots}>Signing in<span className="loading-dots" /></span>
                ) : (
                  <>Sign In <ArrowRight size={16} /></>
                )}
              </button>

              <p style={styles.switchHint}>
                New to Cinefills?{' '}
                <button type="button" onClick={() => switchTab('signup')} style={styles.switchLink}>
                  Create an account
                </button>
              </p>
            </form>
          )}

          {/* ---- SIGN UP FORM ---- */}
          {tab === 'signup' && (
            <form onSubmit={handleSignUp} style={styles.form} className="animate-slide-up">
              <div style={styles.welcomeHead}>
                <h1 style={styles.formTitle}>Join Cinefills</h1>
                <p style={styles.formSubtitle}>Create your account to start booking</p>
              </div>

              {/* Full Name */}
              <div style={styles.fieldGroup}>
                <label style={styles.fieldLabel}>Full Name</label>
                <div style={styles.inputWrapper}>
                  <User size={16} color="#9ca3af" style={styles.inputIcon} />
                  <input
                    type="text"
                    id="signup-name"
                    required
                    placeholder="Your full name"
                    value={signUpName}
                    onChange={(e) => setSignUpName(e.target.value)}
                    style={styles.input}
                  />
                </div>
              </div>

              {/* Email */}
              <div style={styles.fieldGroup}>
                <label style={styles.fieldLabel}>Email Address</label>
                <div style={styles.inputWrapper}>
                  <Mail size={16} color="#9ca3af" style={styles.inputIcon} />
                  <input
                    type="email"
                    id="signup-email"
                    required
                    placeholder="you@example.com"
                    value={signUpEmail}
                    onChange={(e) => setSignUpEmail(e.target.value)}
                    style={styles.input}
                  />
                </div>
              </div>

              {/* Password */}
              <div style={styles.fieldGroup}>
                <label style={styles.fieldLabel}>Password</label>
                <div style={styles.inputWrapper}>
                  <Lock size={16} color="#9ca3af" style={styles.inputIcon} />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    id="signup-password"
                    required
                    minLength={6}
                    placeholder="Minimum 6 characters"
                    value={signUpPassword}
                    onChange={(e) => setSignUpPassword(e.target.value)}
                    style={{ ...styles.input, paddingRight: '46px' }}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    style={styles.eyeBtn}
                    tabIndex={-1}
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>

              {/* Confirm Password */}
              <div style={styles.fieldGroup}>
                <label style={styles.fieldLabel}>Confirm Password</label>
                <div style={styles.inputWrapper}>
                  <Lock size={16} color="#9ca3af" style={styles.inputIcon} />
                  <input
                    type={showConfirm ? 'text' : 'password'}
                    id="signup-confirm"
                    required
                    placeholder="Re-enter your password"
                    value={signUpConfirm}
                    onChange={(e) => setSignUpConfirm(e.target.value)}
                    style={{ ...styles.input, paddingRight: '46px' }}
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirm(!showConfirm)}
                    style={styles.eyeBtn}
                    tabIndex={-1}
                  >
                    {showConfirm ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                style={{ ...styles.submitBtn, opacity: isLoading ? 0.75 : 1 }}
                className="btn-primary"
              >
                {isLoading ? (
                  <span>Creating account...</span>
                ) : (
                  <>Create Account <ArrowRight size={16} /></>
                )}
              </button>

              <p style={styles.switchHint}>
                Already have an account?{' '}
                <button type="button" onClick={() => switchTab('signin')} style={styles.switchLink}>
                  Sign in
                </button>
              </p>
            </form>
          )}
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
    position: 'relative',
    overflow: 'hidden',
    background: '#07010a',
  },

  /* Animated gradient orbs */
  orb1: {
    position: 'absolute',
    top: '-120px',
    left: '-80px',
    width: '500px',
    height: '500px',
    borderRadius: '50%',
    background: 'radial-gradient(circle, rgba(139, 92, 246, 0.18) 0%, transparent 70%)',
    filter: 'blur(40px)',
    pointerEvents: 'none',
  },
  orb2: {
    position: 'absolute',
    bottom: '-100px',
    right: '-100px',
    width: '450px',
    height: '450px',
    borderRadius: '50%',
    background: 'radial-gradient(circle, rgba(236, 72, 153, 0.15) 0%, transparent 70%)',
    filter: 'blur(40px)',
    pointerEvents: 'none',
  },
  orb3: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    width: '600px',
    height: '300px',
    borderRadius: '50%',
    background: 'radial-gradient(ellipse, rgba(229, 9, 20, 0.06) 0%, transparent 70%)',
    filter: 'blur(60px)',
    pointerEvents: 'none',
  },

  /* Card wrapper */
  wrapper: {
    display: 'flex',
    width: '100%',
    maxWidth: '920px',
    minHeight: '580px',
    borderRadius: '28px',
    overflow: 'hidden',
    border: '1px solid rgba(255, 255, 255, 0.08)',
    boxShadow: '0 32px 80px rgba(0, 0, 0, 0.7)',
    position: 'relative',
    zIndex: 1,
  },

  /* Left branding panel */
  brandPanel: {
    flex: '0 0 44%',
    background: 'linear-gradient(145deg, rgba(88, 28, 135, 0.55) 0%, rgba(139, 92, 246, 0.2) 50%, rgba(17, 5, 34, 0.9) 100%)',
    borderRight: '1px solid rgba(255, 255, 255, 0.06)',
    padding: '48px 40px',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    position: 'relative',
    overflow: 'hidden',
    backdropFilter: 'blur(20px)',
  },
  brandContent: {
    display: 'flex',
    flexDirection: 'column',
    gap: '28px',
    zIndex: 1,
  },
  logoLink: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    textDecoration: 'none',
    width: 'fit-content',
  },
  logoImg: {
    width: '44px',
    height: '44px',
    borderRadius: '50%',
    objectFit: 'cover',
    border: '2px solid rgba(139, 92, 246, 0.7)',
    boxShadow: '0 0 16px rgba(139, 92, 246, 0.5)',
  },
  logoText: {
    fontSize: '1.5rem',
    fontWeight: 900,
    color: '#fff',
    letterSpacing: '-0.02em',
  },
  logoAccent: {
    background: 'linear-gradient(135deg, #a855f7 0%, #ec4899 100%)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
  },
  brandHeading: {
    fontSize: '1.85rem',
    fontWeight: 800,
    color: '#fff',
    lineHeight: '1.25',
    letterSpacing: '-0.02em',
  },
  brandGradient: {
    background: 'linear-gradient(135deg, #c084fc 0%, #ec4899 100%)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
  },
  brandDesc: {
    fontSize: '0.9rem',
    color: 'rgba(209, 213, 219, 0.75)',
    lineHeight: '1.65',
  },
  featureList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '14px',
    marginTop: '8px',
  },
  featureItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
  },
  featureIcon: {
    width: '32px',
    height: '32px',
    borderRadius: '8px',
    background: 'rgba(139, 92, 246, 0.2)',
    border: '1px solid rgba(139, 92, 246, 0.3)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: '#c084fc',
    flexShrink: 0,
  },
  featureText: {
    fontSize: '0.88rem',
    color: '#d1d5db',
    fontWeight: 500,
  },

  /* Decorative shapes */
  decorTicket1: {
    position: 'absolute',
    bottom: '-40px',
    right: '-40px',
    width: '180px',
    height: '180px',
    borderRadius: '30px',
    border: '2px solid rgba(139, 92, 246, 0.12)',
    transform: 'rotate(25deg)',
    pointerEvents: 'none',
  },
  decorTicket2: {
    position: 'absolute',
    bottom: '30px',
    right: '20px',
    width: '100px',
    height: '100px',
    borderRadius: '20px',
    border: '2px solid rgba(236, 72, 153, 0.1)',
    transform: 'rotate(15deg)',
    pointerEvents: 'none',
  },

  /* Right form panel */
  formPanel: {
    flex: 1,
    background: 'rgba(10, 7, 20, 0.92)',
    padding: '44px 40px',
    display: 'flex',
    flexDirection: 'column',
    gap: '0',
    backdropFilter: 'blur(20px)',
  },

  /* Tab switcher */
  tabRow: {
    display: 'flex',
    borderBottom: '1px solid rgba(255, 255, 255, 0.07)',
    marginBottom: '28px',
    gap: '8px',
  },
  tabBtn: {
    background: 'none',
    border: 'none',
    padding: '10px 16px 14px 16px',
    fontSize: '1rem',
    fontWeight: 700,
    cursor: 'pointer',
    fontFamily: "'Outfit', sans-serif",
    transition: 'all 0.2s',
    letterSpacing: '-0.01em',
  },

  /* Error box */
  errorBox: {
    background: 'rgba(239, 68, 68, 0.1)',
    border: '1px solid rgba(239, 68, 68, 0.3)',
    borderRadius: '12px',
    padding: '12px 16px',
    marginBottom: '16px',
  },
  errorText: {
    fontSize: '0.85rem',
    color: '#fca5a5',
    fontWeight: 500,
  },

  /* Form */
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '18px',
    flex: 1,
  },
  welcomeHead: {
    marginBottom: '4px',
  },
  formTitle: {
    fontSize: '1.55rem',
    fontWeight: 800,
    color: '#fff',
    letterSpacing: '-0.02em',
    marginBottom: '4px',
  },
  formSubtitle: {
    fontSize: '0.88rem',
    color: '#9ca3af',
  },

  /* Fields */
  fieldGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '7px',
  },
  fieldLabel: {
    fontSize: '0.82rem',
    fontWeight: 600,
    color: '#9ca3af',
    letterSpacing: '0.02em',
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
    zIndex: 1,
  },
  input: {
    width: '100%',
    padding: '12px 14px 12px 42px',
    background: 'rgba(255, 255, 255, 0.04)',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    borderRadius: '12px',
    color: '#fff',
    fontSize: '0.9rem',
    fontFamily: "'Outfit', sans-serif",
    outline: 'none',
    transition: 'border-color 0.25s, box-shadow 0.25s',
  },
  eyeBtn: {
    position: 'absolute',
    right: '12px',
    background: 'none',
    border: 'none',
    color: '#6b7280',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    padding: '4px',
    transition: 'color 0.2s',
  },

  /* Submit button */
  submitBtn: {
    width: '100%',
    padding: '13px 20px',
    borderRadius: '12px',
    fontSize: '0.95rem',
    fontWeight: 700,
    marginTop: '4px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
    cursor: 'pointer',
    border: 'none',
    transition: 'all 0.25s',
  },

  /* Switch hint */
  switchHint: {
    textAlign: 'center',
    fontSize: '0.85rem',
    color: '#9ca3af',
    marginTop: '4px',
  },
  switchLink: {
    background: 'none',
    border: 'none',
    color: '#a78bfa',
    fontWeight: 600,
    cursor: 'pointer',
    fontFamily: "'Outfit', sans-serif",
    fontSize: '0.85rem',
    padding: 0,
    transition: 'color 0.2s',
  },
};

export default Login;
