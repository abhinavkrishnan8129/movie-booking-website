import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Play, Calendar, Clock, Heart, Award, ArrowLeft, Ticket, ExternalLink } from 'lucide-react';
import { movies } from '../data/mockData';
import { useApp } from '../context/AppContext';
import Rating from '../components/Rating';
import Modal from '../components/Modal';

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

const MovieDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { wishlist, toggleWishlist, startBooking } = useApp();
  const [isTrailerOpen, setIsTrailerOpen] = useState(false);

  const movie = movies.find(m => m.id === id);

  if (!movie) {
    return (
      <div className="page-container" style={styles.notFound}>
        <h2>Movie Not Found</h2>
        <button onClick={() => navigate('/movies')} className="btn btn-primary" style={{ marginTop: '20px' }}>
          Back to Catalog
        </button>
      </div>
    );
  }

  const isWishlisted = wishlist.includes(movie.id);

  const handleBookClick = () => {
    startBooking(movie);
    navigate(`/book/${movie.id}`);
  };

  const ytDetails = getYouTubeDetails(movie ? movie.trailerUrl : '');

  return (
    <div style={styles.wrapper}>
      {/* Blurred Backdrop Hero */}
      <div style={styles.hero}>
        <div style={styles.backdropBlur} />
        <img src={movie.backdrop} alt={movie.title} style={styles.backdropImg} />
        
        {/* Floating Content Box */}
        <div style={styles.heroContent}>
          <button onClick={() => navigate(-1)} style={styles.backBtn}>
            <ArrowLeft size={16} />
            Back
          </button>
          
          <div style={styles.infoLayout}>
            {/* Poster column */}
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
              
              <button 
                onClick={() => toggleWishlist(movie.id, movie.title)}
                style={{
                  ...styles.wishlistFloat,
                  background: isWishlisted ? 'rgba(236, 72, 153, 0.2)' : 'rgba(17, 24, 45, 0.6)',
                  borderColor: isWishlisted ? 'rgba(236, 72, 153, 0.5)' : 'rgba(255, 255, 255, 0.08)'
                }}
              >
                <Heart size={18} fill={isWishlisted ? "#ec4899" : "none"} color={isWishlisted ? "#ec4899" : "#fff"} />
              </button>
            </div>

            {/* Text details column */}
            <div style={styles.textCol}>
              <div style={styles.metaRow}>
                {movie.status === 'now-showing' ? (
                  <span className="badge badge-success" style={styles.statusBadge}>Now Showing</span>
                ) : (
                  <span className="badge badge-primary" style={styles.statusBadge}>Upcoming</span>
                )}
                <span style={styles.duration}>
                  <Clock size={14} color="#9ca3af" />
                  {movie.duration}
                </span>
              </div>

              <h1 style={styles.title}>{movie.title}</h1>
              
              <p style={styles.genres}>{movie.genre.join(', ')} • {movie.language}</p>

              {movie.status === 'now-showing' && (
                <div style={styles.ratingRow}>
                  <Rating value={movie.rating} votes={movie.votes} size={18} />
                  <span style={styles.divider}>|</span>
                  <div style={styles.imdb}>
                    <Award size={16} color="#f59e0b" />
                    <span>IMDb {movie.imdbRating}/10</span>
                  </div>
                </div>
              )}

              <div style={styles.actionsRow}>
                {movie.status === 'now-showing' ? (
                  <button onClick={handleBookClick} style={styles.bookCTA} className="btn-primary">
                    <Ticket size={18} />
                    Book Tickets
                  </button>
                ) : (
                  <div style={styles.releaseNotice}>
                    <Calendar size={16} />
                    <span>Releasing on {movie.releaseDate}</span>
                  </div>
                )}
                
                <button onClick={() => setIsTrailerOpen(true)} className="btn btn-secondary" style={styles.trailerBtn}>
                  <Play size={18} />
                  Play Trailer
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Details Body (Synopsis, Cast, Crew) */}
      <div style={styles.bodyContainer}>
        <div style={styles.bodyGrid}>
          {/* Left Column (Synopsis & Cast) */}
          <div style={styles.mainCol}>
            <div style={styles.infoCard} className="glass-panel">
              <h2 style={styles.sectionTitle}>Synopsis</h2>
              <p style={styles.synopsisText}>{movie.synopsis}</p>
            </div>

            <div style={styles.infoCard} className="glass-panel">
              <h2 style={styles.sectionTitle}>Featured Cast</h2>
              <div style={styles.castScroll}>
                {movie.cast.map((actor, idx) => (
                  <div key={idx} style={styles.castCard}>
                    <div style={styles.castAvatarWrapper}>
                      <img 
                        src={actor.image} 
                        alt={actor.name} 
                        style={styles.castAvatar} 
                        onError={(e) => {
                          e.target.onerror = null;
                          e.target.src = "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop";
                        }}
                      />
                    </div>
                    <h4 style={styles.actorName}>{actor.name}</h4>
                    <p style={styles.actorRole}>{actor.role}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column (Crew & Details) */}
          <div style={styles.sideCol}>
            <div style={styles.infoCard} className="glass-panel">
              <h2 style={styles.sectionTitle}>Crew Details</h2>
              <div style={styles.crewList}>
                {movie.crew.map((member, idx) => (
                  <div key={idx} style={styles.crewItem}>
                    <span style={styles.crewRole}>{member.role}</span>
                    <span style={styles.crewName}>{member.name}</span>
                  </div>
                ))}
              </div>
            </div>

            <div style={styles.infoCard} className="glass-panel">
              <h2 style={styles.sectionTitle}>Show Info</h2>
              <div style={styles.showInfoGrid}>
                <div style={styles.infoItem}>
                  <span style={styles.infoLabel}>Language</span>
                  <span style={styles.infoValue}>{movie.language}</span>
                </div>
                <div style={styles.infoItem}>
                  <span style={styles.infoLabel}>Run Time</span>
                  <span style={styles.infoValue}>{movie.duration}</span>
                </div>
                <div style={styles.infoItem}>
                  <span style={styles.infoLabel}>Release Date</span>
                  <span style={styles.infoValue}>{movie.releaseDate}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Lightbox Movie Trailer Modal */}
      <Modal 
        isOpen={isTrailerOpen} 
        onClose={() => setIsTrailerOpen(false)} 
        title={`${movie.title} - Official Trailer`}
      >
        <div style={styles.iframeWrapper}>
          <iframe
            src={isTrailerOpen ? ytDetails.embedUrl : ''}
            title={`${movie.title} Trailer`}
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
  wrapper: {
    marginTop: '80px',
  },
  notFound: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '100px 20px',
  },
  hero: {
    position: 'relative',
    height: '60vh',
    minHeight: '450px',
    maxHeight: '580px',
    display: 'flex',
    alignItems: 'flex-end',
    overflow: 'hidden',
  },
  backdropImg: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    zIndex: -2,
  },
  backdropBlur: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: 'linear-gradient(180deg, rgba(9, 13, 26, 0.4) 0%, rgba(9, 13, 26, 0.95) 100%)',
    zIndex: -1,
  },
  heroContent: {
    width: '100%',
    maxWidth: '1280px',
    margin: '0 auto',
    padding: '0 5% 40px 5%',
    zIndex: 10,
  },
  backBtn: {
    background: 'rgba(9, 13, 26, 0.6)',
    border: '1px solid rgba(255, 255, 255, 0.08)',
    borderRadius: '10px',
    padding: '8px 16px',
    color: '#fff',
    fontSize: '0.85rem',
    fontWeight: 600,
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    cursor: 'pointer',
    marginBottom: '24px',
    width: 'fit-content',
    fontFamily: "'Outfit', sans-serif",
  },
  infoLayout: {
    display: 'flex',
    gap: '40px',
    alignItems: 'flex-end',
    flexWrap: 'wrap',
  },
  posterWrapper: {
    position: 'relative',
    width: '200px',
    height: '290px',
    borderRadius: '16px',
    overflow: 'hidden',
    boxShadow: '0 12px 40px rgba(0, 0, 0, 0.6)',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    flexShrink: 0,
  },
  poster: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
  },
  wishlistFloat: {
    position: 'absolute',
    top: '12px',
    right: '12px',
    border: '1px solid',
    borderRadius: '10px',
    width: '36px',
    height: '36px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    zIndex: 3,
    backdropFilter: 'blur(8px)',
  },
  textCol: {
    flexGrow: 1,
    flex: '1 1 350px',
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
  },
  statusBadge: {
    width: 'fit-content',
    fontSize: '0.75rem',
    fontWeight: 700,
  },
  metaRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
  },
  duration: {
    display: 'flex',
    alignItems: 'center',
    gap: '4px',
    fontSize: '0.88rem',
    color: '#9ca3af',
    fontWeight: 500,
  },
  title: {
    fontSize: '2.5rem',
    fontWeight: 800,
    color: '#fff',
    letterSpacing: '-0.02em',
    lineHeight: '1.2',
  },
  genres: {
    fontSize: '0.95rem',
    color: '#06b6d4',
    fontWeight: 600,
  },
  ratingRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
    background: 'rgba(255, 255, 255, 0.03)',
    border: '1px solid rgba(255, 255, 255, 0.05)',
    padding: '8px 16px',
    borderRadius: '12px',
    width: 'fit-content',
  },
  divider: {
    color: 'rgba(255, 255, 255, 0.1)',
  },
  imdb: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    fontSize: '0.88rem',
    fontWeight: 600,
    color: '#f59e0b',
  },
  actionsRow: {
    display: 'flex',
    gap: '16px',
    marginTop: '12px',
    flexWrap: 'wrap',
  },
  bookCTA: {
    padding: '12px 32px',
    borderRadius: '12px',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    fontSize: '0.95rem',
    fontWeight: 700,
  },
  releaseNotice: {
    background: 'rgba(168, 85, 247, 0.12)',
    border: '1px solid rgba(168, 85, 247, 0.25)',
    padding: '12px 24px',
    borderRadius: '12px',
    color: '#c084fc',
    fontSize: '0.9rem',
    fontWeight: 600,
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  },
  trailerBtn: {
    padding: '12px 24px',
    borderRadius: '12px',
  },
  bodyContainer: {
    maxWidth: '1280px',
    margin: '40px auto 0 auto',
    padding: '0 20px',
  },
  bodyGrid: {
    display: 'flex',
    gap: '32px',
    flexWrap: 'wrap',
  },
  mainCol: {
    flex: '2 1 600px',
    display: 'flex',
    flexDirection: 'column',
    gap: '24px',
  },
  sideCol: {
    flex: '1 1 300px',
    display: 'flex',
    flexDirection: 'column',
    gap: '24px',
  },
  infoCard: {
    padding: '30px',
    borderRadius: '20px',
    border: '1px solid rgba(255, 255, 255, 0.08)',
  },
  sectionTitle: {
    fontSize: '1.2rem',
    fontWeight: 700,
    color: '#fff',
    marginBottom: '16px',
    position: 'relative',
    display: 'inline-block',
  },
  synopsisText: {
    fontSize: '0.95rem',
    color: '#9ca3af',
    lineHeight: '1.7',
  },
  castScroll: {
    display: 'flex',
    gap: '20px',
    overflowX: 'auto',
    paddingBottom: '10px',
  },
  castCard: {
    flex: '0 0 100px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    textAlign: 'center',
    gap: '8px',
  },
  castAvatarWrapper: {
    width: '74px',
    height: '74px',
    borderRadius: '50%',
    overflow: 'hidden',
    border: '2px solid rgba(139, 92, 246, 0.3)',
    boxShadow: '0 4px 10px rgba(0, 0, 0, 0.3)',
  },
  castAvatar: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
  },
  actorName: {
    fontSize: '0.85rem',
    fontWeight: 600,
    color: '#fff',
    whiteSpace: 'nowrap',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    width: '100px',
  },
  actorRole: {
    fontSize: '0.75rem',
    color: '#9ca3af',
    whiteSpace: 'nowrap',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    width: '100px',
  },
  crewList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
  },
  crewItem: {
    display: 'flex',
    flexDirection: 'column',
    gap: '4px',
  },
  crewRole: {
    fontSize: '0.8rem',
    color: '#9ca3af',
    fontWeight: 500,
    textTransform: 'uppercase',
    letterSpacing: '0.05em',
  },
  crewName: {
    fontSize: '0.95rem',
    fontWeight: 600,
    color: '#fff',
  },
  showInfoGrid: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '20px',
  },
  infoItem: {
    display: 'flex',
    flexDirection: 'column',
    gap: '4px',
  },
  infoLabel: {
    fontSize: '0.8rem',
    color: '#9ca3af',
    fontWeight: 500,
  },
  infoValue: {
    fontSize: '0.95rem',
    fontWeight: 600,
    color: '#fff',
  },
  iframeWrapper: {
    position: 'relative',
    paddingBottom: '56.25%',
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

export default MovieDetails;
