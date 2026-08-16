import React from 'react';
import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { movies } from '../data/mockData';
import MovieCard from '../components/MovieCard';

const WishlistPage = () => {
  const { wishlist } = useApp();

  const wishlistedMovies = movies.filter((m) => wishlist.includes(m.id));

  return (
    <div className="page-container" style={styles.container}>
      <div style={styles.header}>
        <h1 className="section-title">My Wishlist</h1>
        <span style={styles.countBadge}>{wishlistedMovies.length} Saved</span>
      </div>

      {wishlistedMovies.length > 0 ? (
        <div style={styles.grid}>
          {wishlistedMovies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      ) : (
        <div style={styles.emptyCard} className="glass-panel animate-scale">
          <Heart size={44} color="#ec4899" fill="none" style={styles.heartGlow} />
          <h2 style={styles.emptyTitle}>Your Wishlist is Empty</h2>
          <p style={styles.emptyDesc}>Explore the latest movie listings in Cinefills and save your favorites to plan bookings later.</p>
          <Link to="/movies" className="btn-primary" style={styles.exploreBtn}>
            Explore Catalog
          </Link>
        </div>
      )}
    </div>
  );
};

const styles = {
  container: {
    maxWidth: '1200px',
    margin: '80px auto 0 auto',
    padding: '40px 20px',
  },
  header: {
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
    marginBottom: '32px',
  },
  countBadge: {
    fontSize: '0.8rem',
    fontWeight: 700,
    background: 'rgba(255, 255, 255, 0.05)',
    border: '1px solid rgba(255, 255, 255, 0.08)',
    padding: '4px 10px',
    borderRadius: '6px',
    color: '#9ca3af',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
    gap: '24px',
  },
  emptyCard: {
    padding: '80px 40px',
    borderRadius: '24px',
    border: '1px solid rgba(255, 255, 255, 0.08)',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    textAlign: 'center',
    maxWidth: '500px',
    margin: '40px auto 0 auto',
    gap: '12px',
  },
  heartGlow: {
    filter: 'drop-shadow(0 0 10px rgba(236, 72, 153, 0.4))',
    marginBottom: '8px',
  },
  emptyTitle: {
    fontSize: '1.4rem',
    fontWeight: 800,
    color: '#fff',
  },
  emptyDesc: {
    fontSize: '0.9rem',
    color: '#9ca3af',
    lineHeight: '1.6',
  },
  exploreBtn: {
    textDecoration: 'none',
    padding: '12px 28px',
    borderRadius: '12px',
    fontWeight: 600,
    fontSize: '0.88rem',
    marginTop: '10px',
  }
};

export default WishlistPage;
