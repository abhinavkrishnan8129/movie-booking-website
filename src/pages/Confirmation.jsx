import React, { useEffect } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import { Home, Download, Share2, Ticket, CheckCircle2 } from 'lucide-react';
import { useToast } from '../context/ToastContext';

const Confirmation = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { showToast } = useToast();

  const booking = location.state?.booking;

  // Safeguard redirection if direct URL entered without context transaction
  useEffect(() => {
    if (!booking) {
      navigate('/');
    }
  }, [booking, navigate]);

  if (!booking) return null;

  const handleDownload = () => {
    showToast("Ticket PDF download started!", "success");
  };

  const handleShare = () => {
    // Web Share API simulator
    if (navigator.share) {
      navigator.share({
        title: `Cinefills Ticket: ${booking.movie.title}`,
        text: `I booked seats ${booking.seats.join(', ')} for ${booking.movie.title} @ ${booking.theatre.name}!`,
        url: window.location.origin
      })
      .then(() => showToast("Shared successfully!", "success"))
      .catch(() => showToast("Share cancelled", "info"));
    } else {
      showToast("Link copied to clipboard for sharing!", "success");
    }
  };

  return (
    <div className="page-container" style={styles.container}>
      {/* Banner */}
      <div style={styles.successHeading} className="animate-fade">
        <CheckCircle2 size={36} color="#10b981" />
        <h1 style={styles.title}>Booking Confirmed!</h1>
        <p style={styles.subtitle}>Your digital ticket is ready. Show this QR code at the venue entryway.</p>
      </div>

      {/* Ticket Wrapper */}
      <div style={styles.ticketCard} className="glass-panel animate-scale">
        
        {/* Ticket Header Artwork background */}
        <div style={styles.ticketHeader}>
          <img src={booking.movie.backdrop} alt={booking.movie.title} style={styles.backdropImg} />
          <div style={styles.ticketHeaderOverlay} />
          <div style={styles.headerInfo}>
            <div style={styles.badge} className="badge badge-primary">Cinefills Pass</div>
            <h2 style={styles.movieTitle}>{booking.movie.title}</h2>
            <p style={styles.movieMeta}>{booking.movie.duration} • {booking.movie.language}</p>
          </div>
        </div>

        {/* Ticket Body */}
        <div style={styles.ticketBody}>
          <div style={styles.detailsGrid}>
            <div style={styles.detailCol}>
              <span style={styles.label}>Theatre</span>
              <span style={styles.value}>{booking.theatre.name}</span>
              <span style={styles.subvalue}>{booking.theatre.location}</span>
            </div>
            
            <div style={styles.detailCol}>
              <span style={styles.label}>Date & Showtime</span>
              <span style={styles.value}>{booking.date}</span>
              <span style={styles.valueAccent}>{booking.showtime}</span>
            </div>

            <div style={styles.detailCol}>
              <span style={styles.label}>Seats Booked</span>
              <span style={styles.valueWarning}>{booking.seats.join(', ')}</span>
            </div>

            <div style={styles.detailCol}>
              <span style={styles.label}>Booking ID</span>
              <span style={styles.valueCode}>{booking.id}</span>
            </div>
          </div>

          <div style={styles.dividerDotBorder}>
            <div style={styles.leftCutout} />
            <div style={styles.rightCutout} />
          </div>

          {/* QR Code and Pricing Bottom part */}
          <div style={styles.ticketFooter}>
            <div style={styles.qrCol}>
              {/* Simulated QR Code SVG */}
              <div style={styles.qrWrapper}>
                <svg width="120" height="120" viewBox="0 0 100 100" style={styles.qrSvg}>
                  <rect width="100" height="100" fill="#ffffff" />
                  <rect x="8" y="8" width="20" height="20" fill="#000" />
                  <rect x="12" y="12" width="12" height="12" fill="#fff" />
                  <rect x="72" y="8" width="20" height="20" fill="#000" />
                  <rect x="76" y="12" width="12" height="12" fill="#fff" />
                  <rect x="8" y="72" width="20" height="20" fill="#000" />
                  <rect x="12" y="76" width="12" height="12" fill="#fff" />
                  {/* Random pixels for QR simulation */}
                  <rect x="36" y="12" width="8" height="16" fill="#000" />
                  <rect x="52" y="8" width="12" height="8" fill="#000" />
                  <rect x="36" y="36" width="16" height="8" fill="#000" />
                  <rect x="16" y="36" width="8" height="20" fill="#000" />
                  <rect x="40" y="52" width="20" height="20" fill="#000" />
                  <rect x="72" y="36" width="16" height="16" fill="#000" />
                  <rect x="72" y="60" width="8" height="24" fill="#000" />
                  <rect x="84" y="76" width="8" height="8" fill="#000" />
                </svg>
              </div>
              <span style={styles.qrLabel}>Scan at Screen Entry</span>
            </div>

            <div style={styles.totalCol}>
              <span style={styles.label}>Paid Amount</span>
              <span style={styles.priceVal}>₹{booking.totalAmount.toFixed(2)}</span>
              <span style={styles.paymentMethod}>via {booking.paymentMethod}</span>
              <span style={styles.timestamp}>{booking.timestamp}</span>
            </div>
          </div>

        </div>
      </div>

      {/* Ticket Actions buttons */}
      <div style={styles.actionsRow} className="animate-fade">
        <button onClick={handleDownload} className="btn btn-secondary" style={styles.actionBtn}>
          <Download size={16} />
          Download Pass
        </button>

        <button onClick={handleShare} className="btn btn-secondary" style={styles.actionBtn}>
          <Share2 size={16} />
          Share Ticket
        </button>

        <Link to="/" style={styles.homeBtn} className="btn-primary">
          <Home size={16} />
          Back to Home
        </Link>
      </div>
    </div>
  );
};

const styles = {
  container: {
    maxWidth: '550px',
    margin: '80px auto 0 auto',
    padding: '40px 20px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
  },
  successHeading: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '12px',
    textAlign: 'center',
    marginBottom: '32px',
  },
  title: {
    fontSize: '1.8rem',
    fontWeight: 800,
    color: '#fff',
    letterSpacing: '-0.02em',
  },
  subtitle: {
    fontSize: '0.88rem',
    color: '#9ca3af',
    lineHeight: '1.5',
    maxWidth: '420px',
  },
  ticketCard: {
    width: '100%',
    borderRadius: '24px',
    overflow: 'hidden',
    border: '1px solid rgba(255, 255, 255, 0.08)',
    boxShadow: '0 24px 50px rgba(0, 0, 0, 0.5)',
    background: 'rgba(15, 21, 45, 0.55)',
  },
  ticketHeader: {
    position: 'relative',
    height: '140px',
    overflow: 'hidden',
    display: 'flex',
    alignItems: 'flex-end',
    padding: '24px',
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
  ticketHeaderOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: 'linear-gradient(180deg, rgba(9, 13, 26, 0.2) 0%, rgba(9, 13, 26, 0.95) 100%)',
    zIndex: -1,
  },
  headerInfo: {
    zIndex: 1,
    display: 'flex',
    flexDirection: 'column',
    gap: '6px',
  },
  badge: {
    width: 'fit-content',
    fontSize: '0.65rem',
  },
  movieTitle: {
    fontSize: '1.3rem',
    fontWeight: 800,
    color: '#fff',
  },
  movieMeta: {
    fontSize: '0.78rem',
    color: '#9ca3af',
  },
  ticketBody: {
    padding: '24px',
    background: 'rgba(9, 13, 26, 0.4)',
  },
  detailsGrid: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '20px',
    marginBottom: '24px',
  },
  detailCol: {
    display: 'flex',
    flexDirection: 'column',
    gap: '4px',
  },
  label: {
    fontSize: '0.75rem',
    color: '#9ca3af',
    fontWeight: 600,
    textTransform: 'uppercase',
    letterSpacing: '0.05em',
  },
  value: {
    fontSize: '0.9rem',
    fontWeight: 600,
    color: '#fff',
  },
  subvalue: {
    fontSize: '0.75rem',
    color: '#9ca3af',
  },
  valueAccent: {
    fontSize: '0.95rem',
    fontWeight: 700,
    color: '#06b6d4',
  },
  valueWarning: {
    fontSize: '0.95rem',
    fontWeight: 700,
    color: '#f59e0b',
  },
  valueCode: {
    fontSize: '0.9rem',
    fontFamily: 'monospace',
    fontWeight: 700,
    color: '#fff',
    letterSpacing: '0.05em',
  },
  dividerDotBorder: {
    position: 'relative',
    height: '2px',
    borderTop: '2px dashed rgba(255, 255, 255, 0.08)',
    margin: '8px -24px 24px -24px',
  },
  leftCutout: {
    position: 'absolute',
    left: '-8px',
    top: '-9px',
    width: '16px',
    height: '16px',
    borderRadius: '50%',
    background: '#090d1a',
    borderRight: '1px solid rgba(255, 255, 255, 0.08)',
  },
  rightCutout: {
    position: 'absolute',
    right: '-8px',
    top: '-9px',
    width: '16px',
    height: '16px',
    borderRadius: '50%',
    background: '#090d1a',
    borderLeft: '1px solid rgba(255, 255, 255, 0.08)',
  },
  ticketFooter: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: '20px',
    flexWrap: 'wrap',
  },
  qrCol: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '8px',
  },
  qrWrapper: {
    padding: '8px',
    background: '#fff',
    borderRadius: '12px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  qrSvg: {
    display: 'block',
  },
  qrLabel: {
    fontSize: '0.7rem',
    color: '#9ca3af',
    fontWeight: 600,
  },
  totalCol: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-end',
    textAlign: 'right',
    gap: '4px',
  },
  priceVal: {
    fontSize: '1.6rem',
    fontWeight: 800,
    color: '#ec4899',
    textShadow: '0 0 10px rgba(236, 72, 153, 0.3)',
  },
  paymentMethod: {
    fontSize: '0.75rem',
    color: '#9ca3af',
    fontWeight: 500,
  },
  timestamp: {
    fontSize: '0.7rem',
    color: '#4b5563',
  },
  actionsRow: {
    display: 'flex',
    gap: '12px',
    marginTop: '32px',
    width: '100%',
    justifyContent: 'center',
    flexWrap: 'wrap',
  },
  actionBtn: {
    padding: '10px 18px',
    fontSize: '0.85rem',
  },
  homeBtn: {
    textDecoration: 'none',
    padding: '10px 18px',
    fontSize: '0.85rem',
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    borderRadius: '12px',
  }
};

export default Confirmation;
