import React from 'react';
import { Link } from 'react-router-dom';
import { Compass, HelpCircle } from 'lucide-react';

const NotFound = () => {
  return (
    <div className="page-container" style={styles.container}>
      <div style={styles.content} className="glass-panel animate-scale">
        <div style={styles.iconWrapper}>
          <HelpCircle size={60} color="#ec4899" style={styles.glowIcon} />
        </div>
        <h1 style={styles.errorCode}>404</h1>
        <h2 style={styles.title}>Lost in Cinefills</h2>
        <p style={styles.desc}>The screen you are trying to view has been decommissioned or moved to another sector. Let's redirect you back to the lobby.</p>
        <Link to="/" style={styles.homeBtn} className="btn-primary">
          <Compass size={16} />
          Return to Lobby
        </Link>
      </div>
    </div>
  );
};

const styles = {
  container: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: '80vh',
    padding: '40px 20px',
  },
  content: {
    padding: '60px 40px',
    borderRadius: '24px',
    border: '1px solid rgba(255, 255, 255, 0.08)',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    textAlign: 'center',
    maxWidth: '500px',
    width: '100%',
    gap: '12px',
    boxShadow: '0 24px 50px rgba(0, 0, 0, 0.5)',
  },
  iconWrapper: {
    marginBottom: '8px',
  },
  glowIcon: {
    filter: 'drop-shadow(0 0 10px rgba(236, 72, 153, 0.4))',
  },
  errorCode: {
    fontSize: '5rem',
    fontWeight: 900,
    background: 'linear-gradient(135deg, #a855f7 0%, #ec4899 100%)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    lineHeight: '1',
    letterSpacing: '-0.05em',
  },
  title: {
    fontSize: '1.4rem',
    fontWeight: 800,
    color: '#fff',
  },
  desc: {
    fontSize: '0.9rem',
    color: '#9ca3af',
    lineHeight: '1.6',
    marginBottom: '12px',
  },
  homeBtn: {
    textDecoration: 'none',
    padding: '12px 28px',
    borderRadius: '12px',
    fontWeight: 600,
    fontSize: '0.88rem',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  }
};

export default NotFound;
