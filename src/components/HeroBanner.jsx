import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Play, Ticket, ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react';
import { useApp } from '../context/AppContext';
import Rating from './Rating';
import Modal from './Modal';

const getYouTubeDetails = (url) => {
  if (!url) return { embedUrl: '', watchUrl: '' };
  const match = url.match(/(?:embed\/|v=|vi\/|youtu\.be\/|\/v\/)([^#&?]*)/);
  const videoId = (match && match[1]) ? match[1] : 'dQw4w9WgXcQ';
  return {
    videoId,
    embedUrl: `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0&enablejsapi=1`,
    watchUrl: `https://www.youtube.com/watch?v=${videoId}`
  };
};

const HeroBanner = ({ movies }) => {
  const [activeIdx, setActiveIdx] = useState(0);
  const [isTrailerOpen, setIsTrailerOpen] = useState(false);
  const { startBooking } = useApp();
  const navigate = useNavigate();

  // Auto-slide every 7 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % movies.length);
    }, 7000);

    return () => clearInterval(timer);
  }, [movies.length]);

  if (movies.length === 0) return null;

  const currentMovie = movies[activeIdx];
  const ytDetails = getYouTubeDetails(currentMovie.trailerUrl);

  const handleNext = () => {
    setActiveIdx((prev) => (prev + 1) % movies.length);
  };

  const handlePrev = () => {
    setActiveIdx((prev) => (prev - 1 + movies.length) % movies.length);
  };

  const handleBookClick = () => {
    startBooking(currentMovie);
    navigate(`/book/${currentMovie.id}`);
  };

  return (
    <div style={styles.heroContainer} className="animate-fade">
      {/* Backdrop Image */}
      <div style={styles.backdropWrapper}>
        <div style={styles.darkOverlay} />
        <img 
          src={currentMovie.backdrop} 
          alt={currentMovie.title} 
          style={styles.backdrop} 
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?w=1600&auto=format&fit=crop&q=80";
          }}
        />
      </div>

      {/* Hero Content */}
      <div style={styles.content}>
        <div style={styles.badgeContainer}>
          <span style={styles.featuredBadge} className="badge">Featured</span>
          <span style={styles.genreBadge}>{currentMovie.genre.join(' / ')}</span>
        </div>

        <h1 style={styles.title}>{currentMovie.title}</h1>
        
        <div style={styles.meta}>
          <Rating value={currentMovie.rating} votes={currentMovie.votes} size={15} />
          <span style={styles.divider}>•</span>
          <span style={styles.duration}>{currentMovie.duration}</span>
          <span style={styles.divider}>•</span>
          <span style={styles.lang}>{currentMovie.language}</span>
        </div>

        <p style={styles.synopsis}>{currentMovie.synopsis}</p>

        <div style={styles.actions}>
          <button onClick={handleBookClick} className="btn btn-primary" style={styles.actionBtn}>
            <Ticket size={18} />
            Book Tickets
          </button>
          
          <button onClick={() => setIsTrailerOpen(true)} className="btn btn-secondary" style={styles.actionBtn}>
            <Play size={18} />
            Watch Trailer
          </button>
        </div>
      </div>

      {/* Slider Nav Controls */}
      <button onClick={handlePrev} style={styles.navBtnLeft}>
        <ChevronLeft size={24} />
      </button>
      <button onClick={handleNext} style={styles.navBtnRight}>
        <ChevronRight size={24} />
      </button>

      {/* Indicators Dots */}
      <div style={styles.dots}>
        {movies.map((_, idx) => (
          <span 
            key={idx} 
            onClick={() => setActiveIdx(idx)}
            style={{
              ...styles.dot,
              background: idx === activeIdx ? 'linear-gradient(135deg, #a855f7 0%, #ec4899 100%)' : 'rgba(255, 255, 255, 0.2)',
              width: idx === activeIdx ? '24px' : '8px'
            }}
          />
        ))}
      </div>

      {/* Lightbox Movie Trailer Modal */}
      <Modal 
        isOpen={isTrailerOpen} 
        onClose={() => setIsTrailerOpen(false)} 
        title={`${currentMovie.title} - Official Trailer`}
      >
        <div style={styles.iframeWrapper}>
          <iframe
            src={isTrailerOpen ? ytDetails.embedUrl : ''}
            title={`${currentMovie.title} Trailer`}
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
            style={styles.iframe}
          />
        </div>

        <div style={styles.trailerFooter}>
          <span style={styles.noticeText}>If playback is disabled by YouTube for embeds:</span>
          <a 
            href={ytDetails.watchUrl} 
            target="_blank" 
            rel="noopener noreferrer" 
            style={styles.youtubeBtn}
          >
            <Play size={14} fill="#fff" />
            Watch on YouTube
            <ExternalLink size={13} />
          </a>
        </div>
      </Modal>
    </div>
  );
};

const styles = {
  heroContainer: {
    position: 'relative',
    height: '75vh',
    minHeight: '480px',
    maxHeight: '650px',
    display: 'flex',
    alignItems: 'center',
    padding: '0 8%',
    overflow: 'hidden',
    borderRadius: '24px',
    marginBottom: '40px',
    border: '1px solid rgba(255, 255, 255, 0.05)',
  },
  backdropWrapper: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: -1,
  },
  backdrop: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    transform: 'scale(1.05)',
  },
  darkOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: 'linear-gradient(90deg, rgba(9, 13, 26, 0.95) 0%, rgba(9, 13, 26, 0.5) 50%, rgba(9, 13, 26, 0.9) 100%), linear-gradient(to top, rgba(9, 13, 26, 1) 0%, rgba(9, 13, 26, 0) 100%)',
    zIndex: 1,
  },
  content: {
    position: 'relative',
    zIndex: 2,
    maxWidth: '550px',
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
  },
  badgeContainer: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
  },
  featuredBadge: {
    background: 'linear-gradient(135deg, #a855f7 0%, #ec4899 100%)',
    color: '#fff',
    borderColor: 'transparent',
  },
  genreBadge: {
    fontSize: '0.8rem',
    fontWeight: 600,
    color: '#06b6d4',
  },
  title: {
    fontSize: '2.8rem',
    fontWeight: 800,
    color: '#fff',
    lineHeight: '1.15',
    letterSpacing: '-0.02em',
  },
  meta: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    fontSize: '0.88rem',
  },
  divider: {
    color: '#4b5563',
  },
  duration: {
    color: '#e5e7eb',
  },
  lang: {
    color: '#e5e7eb',
  },
  synopsis: {
    fontSize: '0.92rem',
    color: '#9ca3af',
    lineHeight: '1.6',
  },
  actions: {
    display: 'flex',
    gap: '16px',
    marginTop: '10px',
  },
  actionBtn: {
    padding: '12px 28px',
  },
  navBtnLeft: {
    position: 'absolute',
    left: '20px',
    top: '50%',
    transform: 'translateY(-50%)',
    background: 'rgba(9, 13, 26, 0.5)',
    border: '1px solid rgba(255, 255, 255, 0.08)',
    width: '44px',
    height: '44px',
    borderRadius: '50%',
    color: '#fff',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    transition: 'all 0.2s',
    zIndex: 3,
  },
  navBtnRight: {
    position: 'absolute',
    right: '20px',
    top: '50%',
    transform: 'translateY(-50%)',
    background: 'rgba(9, 13, 26, 0.5)',
    border: '1px solid rgba(255, 255, 255, 0.08)',
    width: '44px',
    height: '44px',
    borderRadius: '50%',
    color: '#fff',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    transition: 'all 0.2s',
    zIndex: 3,
  },
  dots: {
    position: 'absolute',
    bottom: '24px',
    left: '50%',
    transform: 'translateX(-50%)',
    display: 'flex',
    gap: '8px',
    zIndex: 3,
  },
  dot: {
    height: '8px',
    borderRadius: '4px',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
  },
  iframeWrapper: {
    position: 'relative',
    paddingBottom: '56.25%', // 16:9 Aspect Ratio
    height: 0,
    overflow: 'hidden',
    borderRadius: '12px',
  },
  iframe: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
  },
  trailerFooter: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: '16px',
    padding: '12px 16px',
    background: 'rgba(255, 255, 255, 0.03)',
    borderRadius: '12px',
    border: '1px solid rgba(255, 255, 255, 0.06)',
    gap: '12px',
    flexWrap: 'wrap',
  },
  noticeText: {
    fontSize: '0.82rem',
    color: '#9ca3af',
  },
  youtubeBtn: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px',
    padding: '8px 16px',
    fontSize: '0.85rem',
    fontWeight: 600,
    color: '#fff',
    background: '#ff0000',
    borderRadius: '8px',
    textDecoration: 'none',
    boxShadow: '0 4px 12px rgba(255, 0, 0, 0.3)',
    transition: 'all 0.2s',
  }
};

export default HeroBanner;
