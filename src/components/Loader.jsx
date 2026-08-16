import React from 'react';

const Loader = ({ type = 'spinner', count = 8 }) => {
  if (type === 'grid') {
    return (
      <div style={styles.grid}>
        {Array.from({ length: count }).map((_, index) => (
          <div key={index} style={styles.cardSkeleton} className="skeleton">
            <div style={styles.posterSkeleton} />
            <div style={styles.titleSkeleton} />
            <div style={styles.metaSkeleton} />
          </div>
        ))}
      </div>
    );
  }

  if (type === 'list') {
    return (
      <div style={styles.list}>
        {Array.from({ length: count }).map((_, index) => (
          <div key={index} style={styles.itemSkeleton} className="skeleton">
            <div style={styles.leftCol} />
            <div style={styles.rightCol} />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div style={styles.spinnerOverlay} className="animate-fade">
      <div style={styles.spinnerContainer} className="glass-panel">
        <div className="loader-ring" style={styles.ring}>
          <div style={styles.ringInner} />
        </div>
        <p style={styles.text}>Entering Cinefills...</p>
      </div>
    </div>
  );
};

const styles = {
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
    gap: '24px',
    width: '100%',
  },
  cardSkeleton: {
    height: '380px',
    borderRadius: '16px',
    padding: '16px',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'flex-end',
    gap: '12px',
    boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.3)',
    border: '1px solid rgba(255, 255, 255, 0.05)',
  },
  posterSkeleton: {
    flexGrow: 1,
    borderRadius: '8px',
    background: 'rgba(255, 255, 255, 0.05)',
  },
  titleSkeleton: {
    height: '20px',
    width: '70%',
    borderRadius: '4px',
    background: 'rgba(255, 255, 255, 0.05)',
  },
  metaSkeleton: {
    height: '14px',
    width: '40%',
    borderRadius: '4px',
    background: 'rgba(255, 255, 255, 0.05)',
  },
  list: {
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
    width: '100%',
  },
  itemSkeleton: {
    height: '120px',
    borderRadius: '16px',
    padding: '24px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    border: '1px solid rgba(255, 255, 255, 0.05)',
  },
  leftCol: {
    width: '40%',
    height: '24px',
    borderRadius: '4px',
    background: 'rgba(255, 255, 255, 0.05)',
  },
  rightCol: {
    width: '20%',
    height: '36px',
    borderRadius: '8px',
    background: 'rgba(255, 255, 255, 0.05)',
  },
  spinnerOverlay: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 9999,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'rgba(9, 13, 26, 0.8)',
    backdropFilter: 'blur(8px)',
  },
  spinnerContainer: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '40px 60px',
    borderRadius: '24px',
    gap: '20px',
    border: '1px solid rgba(255, 255, 255, 0.08)',
  },
  ring: {
    position: 'relative',
    width: '60px',
    height: '60px',
    borderRadius: '50%',
    background: 'linear-gradient(135deg, #a855f7 0%, #ec4899 100%)',
  },
  ringInner: {
    position: 'absolute',
    top: '4px',
    left: '4px',
    right: '4px',
    bottom: '4px',
    borderRadius: '50%',
    background: '#090d1a',
  },
  text: {
    fontSize: '0.95rem',
    fontWeight: 600,
    color: '#f3f4f6',
    letterSpacing: '0.05em',
  }
};

export default Loader;
