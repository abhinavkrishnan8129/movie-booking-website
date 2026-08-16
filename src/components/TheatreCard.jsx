import React from 'react';
import { Star, MapPin, Coffee, Volume2, Shield } from 'lucide-react';

const TheatreCard = ({ theatre, onTimeSelect }) => {
  // Simple helper to assign icons to common facilities
  const getFacilityIcon = (facility) => {
    switch (facility.toLowerCase()) {
      case 'dolby atmos': return <Volume2 size={12} />;
      case 'gourmet dining': return <Coffee size={12} />;
      case 'safety measures': return <Shield size={12} />;
      default: return null;
    }
  };

  return (
    <div style={styles.card} className="glass-panel animate-slide-up">
      {/* Theatre Info Header */}
      <div style={styles.header}>
        <div style={styles.left}>
          <h3 style={styles.name}>{theatre.name}</h3>
          <div style={styles.locationWrapper}>
            <MapPin size={14} color="#9ca3af" />
            <span style={styles.location}>{theatre.location}</span>
            <span style={styles.dot}>•</span>
            <span style={styles.distance}>{theatre.distance} km away</span>
          </div>
        </div>

        <div style={styles.right}>
          <div style={styles.ratingBadge}>
            <Star size={14} fill="#f59e0b" color="#f59e0b" />
            <span>{theatre.rating}</span>
          </div>
        </div>
      </div>

      {/* Facilities Row */}
      <div style={styles.facilities}>
        {theatre.facilities.map((fac, idx) => (
          <span key={idx} style={styles.facBadge} className="badge">
            {getFacilityIcon(fac)}
            {fac}
          </span>
        ))}
      </div>

      {/* Showtimes grid */}
      <div style={styles.showtimesContainer}>
        <span style={styles.label}>Select Showtime:</span>
        <div style={styles.showtimeGrid}>
          {theatre.showtimes.map((time, idx) => (
            <button 
              key={idx} 
              onClick={() => onTimeSelect(theatre, time)} 
              style={styles.timeBadge}
            >
              {time}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

const styles = {
  card: {
    padding: '24px',
    borderRadius: '20px',
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
    border: '1px solid rgba(255, 255, 255, 0.08)',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: '20px',
  },
  left: {
    display: 'flex',
    flexDirection: 'column',
    gap: '4px',
  },
  name: {
    fontSize: '1.15rem',
    fontWeight: 700,
    color: '#fff',
  },
  locationWrapper: {
    display: 'flex',
    alignItems: 'center',
    gap: '4px',
    fontSize: '0.85rem',
    color: '#9ca3af',
  },
  location: {
    whiteSpace: 'nowrap',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    maxWidth: '250px',
  },
  dot: {
    color: '#4b5563',
  },
  distance: {
    color: '#06b6d4',
    fontWeight: 600,
  },
  right: {
    display: 'flex',
    alignItems: 'center',
  },
  ratingBadge: {
    background: 'rgba(245, 158, 11, 0.12)',
    border: '1px solid rgba(245, 158, 11, 0.25)',
    color: '#f59e0b',
    padding: '4px 10px',
    borderRadius: '8px',
    display: 'flex',
    alignItems: 'center',
    gap: '4px',
    fontSize: '0.85rem',
    fontWeight: 700,
  },
  facilities: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '8px',
  },
  facBadge: {
    display: 'flex',
    alignItems: 'center',
    gap: '4px',
    background: 'rgba(255, 255, 255, 0.03)',
    border: '1px solid rgba(255, 255, 255, 0.05)',
    padding: '4px 10px',
    fontSize: '0.75rem',
    color: '#d1d5db',
    borderRadius: '6px',
  },
  showtimesContainer: {
    marginTop: '4px',
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
  },
  label: {
    fontSize: '0.8rem',
    fontWeight: 600,
    color: '#9ca3af',
    textTransform: 'uppercase',
    letterSpacing: '0.05em',
  },
  showtimeGrid: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '10px',
  },
  timeBadge: {
    background: 'rgba(9, 13, 26, 0.6)',
    border: '1px solid rgba(255, 255, 255, 0.08)',
    borderRadius: '10px',
    padding: '10px 20px',
    color: '#06b6d4',
    fontSize: '0.88rem',
    fontWeight: 600,
    cursor: 'pointer',
    fontFamily: "'Outfit', sans-serif",
    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
  }
};

export default TheatreCard;
