import React from 'react';
import { Link } from 'react-router-dom';
import { Film, Globe, Send, Camera, Mail } from 'lucide-react';

const Footer = () => {
  return (
    <footer style={styles.footer} className="glass-panel">
      <div style={styles.topSection}>
        <div style={styles.brandCol}>
          <Link to="/" style={styles.logo}>
            <img 
              src="/logo.jpg" 
              alt="Cinefills Logo" 
              style={styles.logoImg} 
            />
            <span style={styles.logoText}>Cine<span style={styles.gradientText}>fills</span></span>
          </Link>
          <p style={styles.brandDesc}>
            Experience Malayalam cinema like never before. Cinefills offers premium seat booking, movie trailer viewings, and contactless entry in luxury theatres across Kerala.
          </p>
          <div style={styles.socials}>
            <a href="https://github.com" target="_blank" rel="noreferrer" style={styles.socialIcon}><Globe size={18} /></a>
            <a href="https://twitter.com" target="_blank" rel="noreferrer" style={styles.socialIcon}><Send size={18} /></a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer" style={styles.socialIcon}><Camera size={18} /></a>
          </div>
        </div>

        <div style={styles.linksCol}>
          <h4 style={styles.colTitle}>Discover</h4>
          <Link to="/movies" style={styles.footerLink}>Explore Movies</Link>
          <Link to="/wishlist" style={styles.footerLink}>My Wishlist</Link>
          <Link to="/dashboard" style={styles.footerLink}>User Dashboard</Link>
        </div>

        <div style={styles.linksCol}>
          <h4 style={styles.colTitle}>Support</h4>
          <span style={styles.footerLinkText}>Help Center</span>
          <span style={styles.footerLinkText}>Terms of Service</span>
          <span style={styles.footerLinkText}>Privacy Policy</span>
        </div>

        <div style={styles.newsletterCol}>
          <h4 style={styles.colTitle}>Stay Updated</h4>
          <p style={styles.newsletterDesc}>Subscribe to our newsletter for exclusive coupons and upcoming trailers.</p>
          <div style={styles.subscribeInputWrapper}>
            <input 
              type="email" 
              placeholder="Enter email address" 
              style={styles.subscribeInput} 
            />
            <button style={styles.subscribeBtn}>
              <Mail size={16} />
            </button>
          </div>
        </div>
      </div>

      <div style={styles.bottomSection}>
        <p style={styles.copyright}>&copy; 2026 Cinefills Inc. Developed for Next-Gen Cinematic Experiences.</p>
      </div>
    </footer>
  );
};

const styles = {
  footer: {
    borderTop: '1px solid rgba(255, 255, 255, 0.08)',
    background: 'rgba(9, 13, 26, 0.95)',
    padding: '60px 5% 20px 5%',
    marginTop: '60px',
  },
  topSection: {
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: '40px',
    marginBottom: '40px',
  },
  brandCol: {
    flex: '1 1 300px',
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
  },
  logo: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    textDecoration: 'none',
  },
  logoImg: {
    width: '38px',
    height: '38px',
    borderRadius: '50%',
    objectFit: 'cover',
    border: '2px solid #a855f7',
    boxShadow: '0 0 10px rgba(168, 85, 247, 0.4)',
  },
  logoText: {
    fontSize: '1.25rem',
    fontWeight: 800,
    color: '#fff',
  },
  gradientText: {
    background: 'linear-gradient(135deg, #a855f7 0%, #ec4899 100%)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
  },
  brandDesc: {
    fontSize: '0.88rem',
    color: '#9ca3af',
    lineHeight: '1.6',
    maxWidth: '360px',
  },
  socials: {
    display: 'flex',
    gap: '12px',
    marginTop: '8px',
  },
  socialIcon: {
    color: '#9ca3af',
    background: 'rgba(255, 255, 255, 0.03)',
    border: '1px solid rgba(255, 255, 255, 0.05)',
    width: '36px',
    height: '36px',
    borderRadius: '8px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    transition: 'all 0.2s',
  },
  linksCol: {
    flex: '1 1 120px',
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
  },
  colTitle: {
    fontSize: '0.95rem',
    fontWeight: 600,
    color: '#fff',
    textTransform: 'uppercase',
    letterSpacing: '0.05em',
    marginBottom: '8px',
  },
  footerLink: {
    fontSize: '0.88rem',
    color: '#9ca3af',
    textDecoration: 'none',
    transition: 'color 0.2s',
  },
  footerLinkText: {
    fontSize: '0.88rem',
    color: '#9ca3af',
    cursor: 'pointer',
    transition: 'color 0.2s',
  },
  newsletterCol: {
    flex: '1 1 250px',
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
  },
  newsletterDesc: {
    fontSize: '0.88rem',
    color: '#9ca3af',
    lineHeight: '1.5',
  },
  subscribeInputWrapper: {
    display: 'flex',
    marginTop: '8px',
  },
  subscribeInput: {
    background: 'rgba(255, 255, 255, 0.03)',
    border: '1px solid rgba(255, 255, 255, 0.08)',
    borderRight: 'none',
    borderTopLeftRadius: '8px',
    borderBottomLeftRadius: '8px',
    padding: '10px 14px',
    color: '#fff',
    fontSize: '0.88rem',
    fontFamily: "'Outfit', sans-serif",
    outline: 'none',
    flexGrow: 1,
  },
  subscribeBtn: {
    background: 'linear-gradient(135deg, #a855f7 0%, #ec4899 100%)',
    border: 'none',
    borderTopRightRadius: '8px',
    borderBottomRightRadius: '8px',
    padding: '0 16px',
    color: '#fff',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  bottomSection: {
    borderTop: '1px solid rgba(255, 255, 255, 0.05)',
    paddingTop: '24px',
    display: 'flex',
    justifyContent: 'center',
  },
  copyright: {
    fontSize: '0.8rem',
    color: '#4b5563',
    textAlign: 'center',
  }
};

export default Footer;
