import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Heart, Calendar, Clock, Ticket } from 'lucide-react';
import { useApp } from '../context/AppContext';
import Rating from './Rating';

const MovieCard = ({ movie }) => {
  const { wishlist, toggleWishlist, startBooking } = useApp();
  const navigate = useNavigate();
  const isWishlisted = wishlist.includes(movie.id);

  const handleWishlistClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(movie.id, movie.title);
  };

  const handleBookClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    startBooking(movie);
    navigate(`/book/${movie.id}`);
  };

  return (
    <Link to={`/movie/${movie.id}`} style={styles.card} className="glass-card animate-slide-up">
      {/* Poster Image */}
      <div style={styles.posterWrapper}>
        <img 
          src={movie.poster} 
          alt={movie.title} 
          style={styles.poster}
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=600&auto=format&fit=crop&q=80";
          }}
        />
        
        {/* Wishlist Button */}
        <button 
          onClick={handleWishlistClick} 
          style={{
            ...styles.wishlistBtn,
            background: isWishlisted ? 'rgba(236, 72, 153, 0.2)' : 'rgba(17, 24, 45, 0.6)',
            borderColor: isWishlisted ? 'rgba(236, 72, 153, 0.5)' : 'rgba(255, 255, 255, 0.08)'
          }}
          title={isWishlisted ? "Remove from Wishlist" : "Save to Wishlist"}
        >
          <Heart size={16} fill={isWishlisted ? "#ec4899" : "none"} color={isWishlisted ? "#ec4899" : "#fff"} />
        </button>

        {/* Rating Floating Tag */}
        {movie.status === 'now-showing' && (
          <div style={styles.ratingBadge}>
            <Rating value={movie.rating} showVotes={false} size={13} />
          </div>
        )}
      </div>

      {/* Info Block */}
      <div style={styles.info}>
        <h3 style={styles.title}>{movie.title}</h3>
        
        <div style={styles.meta}>
          <span style={styles.metaItem}>
            <Clock size={12} color="#9ca3af" />
            {movie.duration}
          </span>
          <span style={styles.metaDivider}>•</span>
          <span style={styles.genreText}>
            {movie.genre[0]}
          </span>
        </div>

        {movie.status === 'now-showing' ? (
          <button onClick={handleBookClick} style={styles.bookBtn} className="btn-primary">
            <Ticket size={14} />
            Book Tickets
          </button>
        ) : (
          <div style={styles.upcomingTag}>
            <Calendar size={12} color="#a855f7" />
            <span>Releasing {movie.releaseDate}</span>
          </div>
        )}
      </div>
    </Link>
  );
};

const styles = {
  card: {
    display: 'flex',
    flexDirection: 'column',
    overflow: 'hidden',
    textDecoration: 'none',
    cursor: 'pointer',
  },
  posterWrapper: {
    position: 'relative',
    height: '300px',
    overflow: 'hidden',
    background: '#111827',
  },
  poster: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    transition: 'transform 0.5s ease',
  },
  wishlistBtn: {
    position: 'absolute',
    top: '12px',
    right: '12px',
    border: '1px solid',
    borderRadius: '10px',
    width: '34px',
    height: '34px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    zIndex: 2,
    backdropFilter: 'blur(8px)',
  },
  ratingBadge: {
    position: 'absolute',
    bottom: '12px',
    left: '12px',
    background: 'rgba(9, 13, 26, 0.75)',
    border: '1px solid rgba(255, 255, 255, 0.08)',
    padding: '4px 8px',
    borderRadius: '8px',
    backdropFilter: 'blur(8px)',
    zIndex: 2,
  },
  info: {
    padding: '16px',
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
    flexGrow: 1,
  },
  title: {
    fontSize: '1rem',
    fontWeight: 700,
    color: '#fff',
    whiteSpace: 'nowrap',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
  },
  meta: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    fontSize: '0.8rem',
    color: '#9ca3af',
  },
  metaItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '4px',
  },
  metaDivider: {
    color: '#4b5563',
  },
  genreText: {
    color: '#06b6d4',
    fontWeight: 600,
  },
  bookBtn: {
    width: '100%',
    padding: '8px 12px',
    fontSize: '0.8rem',
    borderRadius: '10px',
    marginTop: '6px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '6px',
    border: 'none',
    cursor: 'pointer',
  },
  upcomingTag: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    fontSize: '0.8rem',
    fontWeight: 600,
    color: '#c084fc',
    background: 'rgba(168, 85, 247, 0.1)',
    border: '1px solid rgba(168, 85, 247, 0.15)',
    padding: '8px',
    borderRadius: '10px',
    marginTop: '6px',
    justifyContent: 'center',
  }
};

export default MovieCard;
