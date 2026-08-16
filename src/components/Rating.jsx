import React from 'react';
import { Star, Heart } from 'lucide-react';

const Rating = ({ value, votes, showVotes = true, size = 16, type = 'heart' }) => {
  return (
    <div style={styles.container}>
      {type === 'heart' ? (
        <Heart size={size} fill="#ec4899" color="#ec4899" style={styles.glowHeart} />
      ) : (
        <Star size={size} fill="#f59e0b" color="#f59e0b" style={styles.glowStar} />
      )}
      <span style={{ ...styles.ratingValue, fontSize: size > 16 ? '1.1rem' : '0.88rem' }}>
        {type === 'heart' ? `${value}%` : `${(value / 10).toFixed(1)}/10`}
      </span>
      {showVotes && votes > 0 && (
        <span style={styles.votes}>
          ({votes >= 1000 ? `${(votes / 1000).toFixed(1)}k` : votes} votes)
        </span>
      )}
    </div>
  );
};

const styles = {
  container: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '6px',
  },
  ratingValue: {
    fontWeight: 700,
    color: '#fff',
  },
  votes: {
    fontSize: '0.75rem',
    color: '#9ca3af',
  },
  glowHeart: {
    filter: 'drop-shadow(0 0 4px rgba(236, 72, 153, 0.5))',
  },
  glowStar: {
    filter: 'drop-shadow(0 0 4px rgba(245, 158, 11, 0.5))',
  }
};

export default Rating;
