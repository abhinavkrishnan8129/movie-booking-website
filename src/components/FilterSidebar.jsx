import React from 'react';
import { Filter, RotateCcw } from 'lucide-react';
import { genres, languages } from '../data/mockData';

const FilterSidebar = ({
  selectedGenres,
  setSelectedGenres,
  selectedLanguages,
  setSelectedLanguages,
  minRating,
  setMinRating,
  sortBy,
  setSortBy,
  onReset
}) => {
  const toggleGenre = (genre) => {
    if (selectedGenres.includes(genre)) {
      setSelectedGenres(prev => prev.filter(g => g !== genre));
    } else {
      setSelectedGenres(prev => [...prev, genre]);
    }
  };

  const toggleLanguage = (lang) => {
    if (selectedLanguages.includes(lang)) {
      setSelectedLanguages(prev => prev.filter(l => l !== lang));
    } else {
      setSelectedLanguages(prev => [...prev, lang]);
    }
  };

  return (
    <div style={styles.sidebar} className="glass-panel animate-fade">
      <div style={styles.header}>
        <div style={styles.titleWrapper}>
          <Filter size={18} color="#a855f7" />
          <h3 style={styles.title}>Filters</h3>
        </div>
        <button onClick={onReset} style={styles.resetBtn}>
          <RotateCcw size={14} />
          Reset
        </button>
      </div>

      {/* Sort Section */}
      <div style={styles.section}>
        <h4 style={styles.sectionTitle}>Sort By</h4>
        <select 
          value={sortBy} 
          onChange={(e) => setSortBy(e.target.value)} 
          style={styles.select}
        >
          <option value="popularity">Popularity (Votes)</option>
          <option value="rating">Rating (Highest First)</option>
          <option value="releaseDate">Release Date (Newest)</option>
        </select>
      </div>

      {/* Genres Section */}
      <div style={styles.section}>
        <h4 style={styles.sectionTitle}>Genres</h4>
        <div style={styles.pillsGrid}>
          {genres.map((genre) => {
            const isSelected = selectedGenres.includes(genre);
            return (
              <button
                key={genre}
                onClick={() => toggleGenre(genre)}
                style={{
                  ...styles.pill,
                  background: isSelected ? 'linear-gradient(135deg, #a855f7 0%, #ec4899 100%)' : 'rgba(255, 255, 255, 0.03)',
                  borderColor: isSelected ? 'transparent' : 'rgba(255, 255, 255, 0.08)',
                  color: isSelected ? '#fff' : '#d1d5db'
                }}
              >
                {genre}
              </button>
            );
          })}
        </div>
      </div>

      {/* Languages Section */}
      <div style={styles.section}>
        <h4 style={styles.sectionTitle}>Languages</h4>
        <div style={styles.pillsGrid}>
          {languages.map((lang) => {
            const isSelected = selectedLanguages.includes(lang);
            return (
              <button
                key={lang}
                onClick={() => toggleLanguage(lang)}
                style={{
                  ...styles.pill,
                  background: isSelected ? 'linear-gradient(135deg, #06b6d4 0%, #3b82f6 100%)' : 'rgba(255, 255, 255, 0.03)',
                  borderColor: isSelected ? 'transparent' : 'rgba(255, 255, 255, 0.08)',
                  color: isSelected ? '#fff' : '#d1d5db'
                }}
              >
                {lang}
              </button>
            );
          })}
        </div>
      </div>

      {/* Rating Filter Section */}
      <div style={styles.section}>
        <h4 style={styles.sectionTitle}>Minimum Rating</h4>
        <div style={styles.rangeWrapper}>
          <input 
            type="range" 
            min="0" 
            max="95" 
            step="5"
            value={minRating}
            onChange={(e) => setMinRating(Number(e.target.value))}
            style={styles.slider}
          />
          <div style={styles.rangeLabels}>
            <span>Any</span>
            <span style={styles.activeRating}>{minRating}% Likes+</span>
          </div>
        </div>
      </div>
    </div>
  );
};

const styles = {
  sidebar: {
    padding: '24px',
    borderRadius: '20px',
    border: '1px solid rgba(255, 255, 255, 0.08)',
    display: 'flex',
    flexDirection: 'column',
    gap: '24px',
    height: 'fit-content',
    width: '100%',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingBottom: '16px',
    borderBottom: '1px solid rgba(255, 255, 255, 0.06)',
  },
  titleWrapper: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  },
  title: {
    fontSize: '1.1rem',
    fontWeight: 700,
    color: '#fff',
  },
  resetBtn: {
    background: 'none',
    border: 'none',
    color: '#ec4899',
    fontSize: '0.8rem',
    fontWeight: 600,
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    gap: '4px',
    transition: 'opacity 0.2s',
  },
  section: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
  },
  sectionTitle: {
    fontSize: '0.85rem',
    fontWeight: 700,
    color: '#9ca3af',
    textTransform: 'uppercase',
    letterSpacing: '0.05em',
  },
  select: {
    width: '100%',
    padding: '12px',
    background: 'rgba(9, 13, 26, 0.6)',
    border: '1px solid rgba(255, 255, 255, 0.08)',
    borderRadius: '10px',
    color: '#fff',
    fontFamily: "'Outfit', sans-serif",
    fontSize: '0.88rem',
    outline: 'none',
  },
  pillsGrid: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '8px',
  },
  pill: {
    padding: '6px 12px',
    borderRadius: '8px',
    border: '1px solid',
    fontSize: '0.8rem',
    fontWeight: 500,
    cursor: 'pointer',
    transition: 'all 0.2s ease',
    fontFamily: "'Outfit', sans-serif",
  },
  rangeWrapper: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
  },
  slider: {
    width: '100%',
    accentColor: '#8b5cf6',
    cursor: 'pointer',
    background: 'rgba(255, 255, 255, 0.1)',
    height: '4px',
    borderRadius: '2px',
  },
  rangeLabels: {
    display: 'flex',
    justifyContent: 'space-between',
    fontSize: '0.8rem',
    color: '#9ca3af',
  },
  activeRating: {
    color: '#a855f7',
    fontWeight: 700,
  }
};

export default FilterSidebar;
