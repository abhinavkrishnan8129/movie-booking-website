import React, { useState, useMemo } from 'react';
import { Search, SlidersHorizontal, RefreshCw } from 'lucide-react';
import { movies } from '../data/mockData';
import MovieCard from '../components/MovieCard';
import FilterSidebar from '../components/FilterSidebar';
import Pagination from '../components/Pagination';

const ITEMS_PER_PAGE = 8;

const MoviesPage = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGenres, setSelectedGenres] = useState([]);
  const [selectedLanguages, setSelectedLanguages] = useState([]);
  const [minRating, setMinRating] = useState(0);
  const [sortBy, setSortBy] = useState('popularity');
  const [currentPage, setCurrentPage] = useState(1);
  const [showFiltersMobile, setShowFiltersMobile] = useState(false);

  const resetFilters = () => {
    setSelectedGenres([]);
    setSelectedLanguages([]);
    setMinRating(0);
    setSortBy('popularity');
    setSearchQuery('');
    setCurrentPage(1);
  };

  // Filter and sort computation
  const filteredAndSortedMovies = useMemo(() => {
    let result = [...movies];

    // Local Search Query filter
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(m => 
        m.title.toLowerCase().includes(q) ||
        m.genre.some(g => g.toLowerCase().includes(q)) ||
        m.language.toLowerCase().includes(q)
      );
    }

    // Genre Filter
    if (selectedGenres.length > 0) {
      result = result.filter(m => 
        selectedGenres.some(g => m.genre.includes(g))
      );
    }

    // Language Filter
    if (selectedLanguages.length > 0) {
      result = result.filter(m => 
        selectedLanguages.includes(m.language)
      );
    }

    // Rating Filter
    if (minRating > 0) {
      result = result.filter(m => m.rating >= minRating || m.status === 'upcoming'); // Don't filter upcoming which have 0 rating
    }

    // Sort Filter
    result.sort((a, b) => {
      if (sortBy === 'rating') {
        return b.rating - a.rating;
      }
      if (sortBy === 'releaseDate') {
        return new Date(b.releaseDate) - new Date(a.releaseDate);
      }
      // Default: popularity (votes)
      return b.votes - a.votes;
    });

    return result;
  }, [searchQuery, selectedGenres, selectedLanguages, minRating, sortBy]);

  // Pagination bounds
  const totalPages = Math.ceil(filteredAndSortedMovies.length / ITEMS_PER_PAGE);
  const paginatedMovies = useMemo(() => {
    const startIdx = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredAndSortedMovies.slice(startIdx, startIdx + ITEMS_PER_PAGE);
  }, [filteredAndSortedMovies, currentPage]);

  const handlePageChange = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="page-container" style={styles.container}>
      <h1 className="section-title" style={styles.pageTitle}>Explore Movies</h1>

      {/* Mobile filter toggle */}
      <div style={styles.mobileBar} className="mobile-toggle-button">
        <button 
          onClick={() => setShowFiltersMobile(!showFiltersMobile)} 
          style={styles.mobileFilterBtn}
        >
          <SlidersHorizontal size={16} />
          {showFiltersMobile ? 'Hide Filters' : 'Show Filters'}
        </button>
      </div>

      <div style={styles.layout}>
        {/* Sidebar Left Column */}
        <div style={{
          ...styles.sidebarCol,
          display: showFiltersMobile ? 'block' : 'none'
        }} className="mobile-filters-override">
          <FilterSidebar
            selectedGenres={selectedGenres}
            setSelectedGenres={(val) => { setSelectedGenres(val); setCurrentPage(1); }}
            selectedLanguages={selectedLanguages}
            setSelectedLanguages={(val) => { setSelectedLanguages(val); setCurrentPage(1); }}
            minRating={minRating}
            setMinRating={(val) => { setMinRating(val); setCurrentPage(1); }}
            sortBy={sortBy}
            setSortBy={(val) => { setSortBy(val); setCurrentPage(1); }}
            onReset={resetFilters}
          />
        </div>

        {/* Content Right Column */}
        <div style={styles.contentCol}>
          {/* Internal search */}
          <div style={styles.searchRow}>
            <div style={styles.searchBox} className="glass-panel">
              <Search size={18} color="#9ca3af" />
              <input
                type="text"
                placeholder="Search movies in catalog..."
                value={searchQuery}
                onChange={(e) => { setSearchQuery(e.target.value); setCurrentPage(1); }}
                style={styles.searchInput}
              />
            </div>
            <span style={styles.resultsCount}>
              {filteredAndSortedMovies.length} movies found
            </span>
          </div>

          {/* Catalog grid */}
          {paginatedMovies.length > 0 ? (
            <>
              <div style={styles.grid}>
                {paginatedMovies.map((movie) => (
                  <MovieCard key={movie.id} movie={movie} />
                ))}
              </div>
              <Pagination 
                currentPage={currentPage} 
                totalPages={totalPages} 
                onPageChange={handlePageChange} 
              />
            </>
          ) : (
            <div style={styles.noResults} className="glass-panel">
              <RefreshCw size={36} color="#8b5cf6" style={styles.noResultsIcon} />
              <h3>No Movies Match Your Criteria</h3>
              <p>Try resetting filters or checking your search spelling.</p>
              <button onClick={resetFilters} className="btn btn-primary" style={{ marginTop: '16px' }}>
                Reset All Filters
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: {
    maxWidth: '1280px',
    margin: '80px auto 0 auto',
    padding: '40px 20px',
  },
  pageTitle: {
    marginBottom: '32px',
  },
  mobileBar: {
    display: 'none',
    marginBottom: '20px',
  },
  mobileFilterBtn: {
    background: 'rgba(255, 255, 255, 0.03)',
    border: '1px solid rgba(255, 255, 255, 0.08)',
    borderRadius: '10px',
    color: '#fff',
    padding: '12px 20px',
    fontSize: '0.9rem',
    fontWeight: 600,
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    width: '100%',
    justifyContent: 'center',
    fontFamily: "'Outfit', sans-serif",
  },
  layout: {
    display: 'flex',
    gap: '32px',
    position: 'relative',
  },
  sidebarCol: {
    flex: '0 0 280px',
    width: '280px',
  },
  contentCol: {
    flexGrow: 1,
    display: 'flex',
    flexDirection: 'column',
  },
  searchRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '24px',
    flexWrap: 'wrap',
    gap: '16px',
  },
  searchBox: {
    display: 'flex',
    alignItems: 'center',
    padding: '10px 16px',
    borderRadius: '12px',
    width: '100%',
    maxWidth: '380px',
    border: '1px solid rgba(255, 255, 255, 0.08)',
    gap: '10px',
  },
  searchInput: {
    background: 'none',
    border: 'none',
    outline: 'none',
    color: '#fff',
    fontSize: '0.9rem',
    width: '100%',
    fontFamily: "'Outfit', sans-serif",
  },
  resultsCount: {
    fontSize: '0.9rem',
    color: '#9ca3af',
    fontWeight: 500,
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
    gap: '24px',
  },
  noResults: {
    padding: '60px 40px',
    borderRadius: '24px',
    border: '1px solid rgba(255, 255, 255, 0.08)',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    textAlign: 'center',
    gap: '8px',
  },
  noResultsIcon: {
    marginBottom: '12px',
  }
};

// Injecting CSS directly to handle desktop display block
// We will write media queries into index.css or use a small global hook. 
// Adding media queries in index.css is much better. Let's make sure our media query in index.css overrides this style.
export default MoviesPage;
