import React, { useMemo } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { Search, Film, AlertTriangle } from 'lucide-react';
import { movies } from '../data/mockData';
import MovieCard from '../components/MovieCard';

const SearchResults = () => {
  const location = useLocation();

  // Extract query query from URL search params
  const query = useMemo(() => {
    const params = new URLSearchParams(location.search);
    return params.get('q') || '';
  }, [location.search]);

  // Find matching items
  const matchedMovies = useMemo(() => {
    if (!query.trim()) return [];
    
    const q = query.toLowerCase().trim();
    return movies.filter(m => 
      m.title.toLowerCase().includes(q) ||
      m.genre.some(g => g.toLowerCase().includes(q)) ||
      m.language.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <div className="page-container" style={styles.container}>
      <div style={styles.header}>
        <div style={styles.headerTitle}>
          <Search size={22} color="#a855f7" />
          <h1 className="section-title" style={{ margin: 0 }}>Search Results</h1>
        </div>
        <p style={styles.queryNotice}>
          Showing results for "<span style={styles.queryText}>{query}</span>"
        </p>
      </div>

      {matchedMovies.length > 0 ? (
        <div style={styles.grid}>
          {matchedMovies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      ) : (
        <div style={styles.noResultsCard} className="glass-panel animate-scale">
          <AlertTriangle size={40} color="#f59e0b" style={styles.alertGlow} />
          <h2 style={styles.noResultsTitle}>No Matches Found</h2>
          <p style={styles.noResultsDesc}>We couldn't find any movie matching your search criteria. Check your spelling or browse the catalog.</p>
          <div style={styles.actions}>
            <Link to="/movies" className="btn-primary" style={styles.browseBtn}>
              Browse Movie Catalog
            </Link>
            <Link to="/" style={styles.homeLink}>
              Back to Home
            </Link>
          </div>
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
    flexDirection: 'column',
    gap: '8px',
    marginBottom: '40px',
  },
  headerTitle: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
  },
  queryNotice: {
    fontSize: '0.95rem',
    color: '#9ca3af',
  },
  queryText: {
    color: '#fff',
    fontWeight: 600,
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
    gap: '24px',
  },
  noResultsCard: {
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
  alertGlow: {
    filter: 'drop-shadow(0 0 8px rgba(245, 158, 11, 0.4))',
    marginBottom: '8px',
  },
  noResultsTitle: {
    fontSize: '1.4rem',
    fontWeight: 800,
    color: '#fff',
  },
  noResultsDesc: {
    fontSize: '0.9rem',
    color: '#9ca3af',
    lineHeight: '1.6',
  },
  actions: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '14px',
    marginTop: '16px',
  },
  browseBtn: {
    textDecoration: 'none',
    padding: '12px 28px',
    borderRadius: '12px',
    fontWeight: 600,
    fontSize: '0.88rem',
  },
  homeLink: {
    color: '#9ca3af',
    textDecoration: 'none',
    fontSize: '0.88rem',
    fontWeight: 500,
    transition: 'color 0.2s',
  }
};

export default SearchResults;
