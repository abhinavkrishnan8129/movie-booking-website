import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Play, Flame, Film, Compass, Ticket, ArrowRight } from 'lucide-react';
import { movies } from '../data/mockData';
import HeroBanner from '../components/HeroBanner';
import MovieCard from '../components/MovieCard';

const LandingPage = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const navigate = useNavigate();

  // Featured movies for the slider
  const featuredMovies = movies.filter(m => m.status === 'now-showing').slice(0, 3);
  
  // Now Showing movies
  const nowShowingMovies = movies.filter(m => m.status === 'now-showing');

  // Upcoming movies
  const upcomingMovies = movies.filter(m => m.status === 'upcoming').slice(0, 6);

  // Category filter list
  const categories = ['All', 'Sci-Fi', 'Action', 'Drama', 'Thriller', 'Romance'];

  const filteredMovies = activeCategory === 'All' 
    ? nowShowingMovies 
    : nowShowingMovies.filter(m => m.genre.includes(activeCategory));

  return (
    <div className="page-container" style={styles.container}>
      {/* Sliding Hero Banner */}
      <HeroBanner movies={featuredMovies} />

      {/* Quick Category Selection */}
      <section style={styles.section} className="animate-fade">
        <div style={styles.sectionHeader}>
          <div style={styles.titleWrapper}>
            <Compass size={22} color="#a855f7" />
            <h2 style={styles.sectionHeading}>Categories</h2>
          </div>
          <Link to="/movies" style={styles.viewAll}>
            View All Movies
            <ArrowRight size={14} />
          </Link>
        </div>
        <div style={styles.categoriesRow}>
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              style={{
                ...styles.categoryPill,
                background: activeCategory === cat ? 'linear-gradient(135deg, #a855f7 0%, #ec4899 100%)' : 'rgba(255, 255, 255, 0.03)',
                borderColor: activeCategory === cat ? 'transparent' : 'rgba(255, 255, 255, 0.08)',
                color: activeCategory === cat ? '#fff' : '#9ca3af'
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Dynamic Category movies */}
        <div style={styles.grid}>
          {filteredMovies.slice(0, 4).map(movie => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      </section>

      {/* Member Discount Promo Banner */}
      <section style={styles.promoBanner} className="glass-panel animate-fade">
        <div style={styles.promoTextWrapper}>
          <div style={styles.promoBadge} className="badge badge-primary">Kerala Special Perks</div>
          <h2 style={styles.promoHeading}>20% Off Your First Malayalam Ticket</h2>
          <p style={styles.promoDesc}>Use the promo code <span style={styles.promoCodeText}>CINEVIP20</span> at checkout to get 20% discount on any movie playing at local Kerala screens.</p>
        </div>
        <button onClick={() => navigate('/movies')} style={styles.promoBtn} className="btn-primary">
          <Ticket size={18} />
          Book Now
        </button>
      </section>

      {/* Now Showing Section */}
      <section style={styles.section}>
        <div style={styles.sectionHeader}>
          <div style={styles.titleWrapper}>
            <Flame size={22} color="#ec4899" style={styles.glowFlame} />
            <h2 style={styles.sectionHeading}>Trending in Cinefills</h2>
          </div>
        </div>
        <div style={styles.grid}>
          {nowShowingMovies.slice(4, 8).map(movie => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      </section>

      {/* Upcoming Section */}
      <section style={styles.section}>
        <div style={styles.sectionHeader}>
          <div style={styles.titleWrapper}>
            <Film size={22} color="#06b6d4" />
            <h2 style={styles.sectionHeading}>Upcoming Releases</h2>
          </div>
        </div>
        <div style={styles.grid}>
          {upcomingMovies.map(movie => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      </section>
    </div>
  );
};

const styles = {
  container: {
    maxWidth: '1280px',
    margin: '80px auto 0 auto',
    padding: '40px 20px',
  },
  section: {
    marginBottom: '60px',
  },
  sectionHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '24px',
  },
  titleWrapper: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
  },
  sectionHeading: {
    fontSize: '1.6rem',
    fontWeight: 700,
    color: '#fff',
    letterSpacing: '-0.02em',
  },
  viewAll: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    color: '#a855f7',
    textDecoration: 'none',
    fontSize: '0.9rem',
    fontWeight: 600,
    transition: 'color 0.2s',
  },
  categoriesRow: {
    display: 'flex',
    gap: '12px',
    overflowX: 'auto',
    paddingBottom: '16px',
    marginBottom: '16px',
  },
  categoryPill: {
    padding: '10px 24px',
    borderRadius: '12px',
    border: '1px solid',
    fontSize: '0.9rem',
    fontWeight: 600,
    cursor: 'pointer',
    fontFamily: "'Outfit', sans-serif",
    transition: 'all 0.25s ease',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))',
    gap: '24px',
    marginTop: '16px',
  },
  promoBanner: {
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '40px',
    borderRadius: '24px',
    border: '1px solid rgba(255, 255, 255, 0.08)',
    marginBottom: '60px',
    gap: '30px',
  },
  promoTextWrapper: {
    flex: '1 1 500px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
    gap: '12px',
  },
  promoBadge: {
    padding: '4px 10px',
    borderRadius: '6px',
    fontSize: '0.75rem',
  },
  promoHeading: {
    fontSize: '1.8rem',
    fontWeight: 800,
    color: '#fff',
    lineHeight: '1.2',
  },
  promoDesc: {
    fontSize: '0.95rem',
    color: '#9ca3af',
    lineHeight: '1.5',
  },
  promoCodeText: {
    color: '#f59e0b',
    fontWeight: 700,
    fontSize: '1.05rem',
    textShadow: '0 0 10px rgba(245, 158, 11, 0.3)',
  },
  promoBtn: {
    padding: '14px 32px',
    borderRadius: '14px',
    flexShrink: 0,
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  },
  glowFlame: {
    filter: 'drop-shadow(0 0 5px rgba(236, 72, 153, 0.5))',
  }
};

export default LandingPage;
