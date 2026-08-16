import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Monitor } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { generateSeatLayout } from '../data/mockData';
import Seat from '../components/Seat';
import BookingSummary from '../components/BookingSummary';

const SeatSelection = () => {
  const navigate = useNavigate();
  const { currentBooking, updateSelectedSeats } = useApp();
  const [seats, setSeats] = useState([]);

  const { movie, theatre, date, showtime } = currentBooking;

  // Re-generate layout on mount
  useEffect(() => {
    if (movie && theatre) {
      setSeats(generateSeatLayout());
    }
  }, [movie, theatre]);

  // Safeguard: Redirect if transaction detail is missing
  useEffect(() => {
    if (!movie || !theatre) {
      navigate('/movies');
    }
  }, [movie, theatre, navigate]);

  if (!movie || !theatre) return null;

  const handleSeatToggle = (seat) => {
    const updatedSeats = seats.map(s => {
      if (s.id === seat.id) {
        return { ...s, isSelected: !s.isSelected };
      }
      return s;
    });

    setSeats(updatedSeats);

    // Sync context selected seats
    const selected = updatedSeats.filter(s => s.isSelected);
    updateSelectedSeats(selected);
  };

  const handleProceedToCheckout = () => {
    navigate('/checkout');
  };

  // Group seats by row for cleaner layout
  const rows = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J'];

  return (
    <div className="page-container" style={styles.container}>
      {/* Header */}
      <div style={styles.header} className="animate-fade">
        <button onClick={() => navigate(`/book/${movie.id}`)} style={styles.backBtn}>
          <ArrowLeft size={16} />
          Change Time
        </button>
        <div style={styles.movieInfo}>
          <h1 style={styles.title}>Select Seats</h1>
          <p style={styles.metaText}>{movie.title} • {theatre.name} • {date} @ {showtime}</p>
        </div>
      </div>

      {/* Main Layout Grid */}
      <div style={styles.layout}>
        {/* Seating Grid Left Column */}
        <div style={styles.seatingCol} className="glass-panel animate-fade">
          {/* Virtual Screen Indicator */}
          <div style={styles.screenWrapper}>
            <div style={styles.screenGlow} />
            <div style={styles.screenLine}>
              <Monitor size={14} color="#06b6d4" />
              <span>SCREEN THIS WAY</span>
            </div>
          </div>

          {/* Interactive Seats Grid */}
          <div style={styles.gridContainer}>
            {rows.map((row) => (
              <div key={row} style={styles.seatRow}>
                {/* Row label left */}
                <span style={styles.rowLabel}>{row}</span>
                
                {/* Seats columns */}
                <div style={styles.seatsLine}>
                  {seats
                    .filter((s) => s.row === row)
                    .map((seat) => (
                      <Seat
                        key={seat.id}
                        seat={seat}
                        isSelected={seat.isSelected}
                        onToggle={handleSeatToggle}
                      />
                    ))}
                </div>

                {/* Row label right */}
                <span style={styles.rowLabel}>{row}</span>
              </div>
            ))}
          </div>

          {/* Seating Categories Legend */}
          <div style={styles.legendContainer}>
            <div style={styles.legendItem}>
              <span style={{ ...styles.legendBox, background: 'rgba(6, 182, 212, 0.1)', border: '1px solid rgba(6, 182, 212, 0.5)' }} />
              <span>Standard (₹150)</span>
            </div>
            <div style={styles.legendItem}>
              <span style={{ ...styles.legendBox, background: 'rgba(139, 92, 246, 0.1)', border: '1px solid rgba(139, 92, 246, 0.5)' }} />
              <span>Premium (₹250)</span>
            </div>
            <div style={styles.legendItem}>
              <span style={{ ...styles.legendBox, background: 'rgba(236, 72, 153, 0.1)', border: '1px solid rgba(236, 72, 153, 0.5)' }} />
              <span>VIP Recliner (₹400)</span>
            </div>
            <div style={styles.legendItem}>
              <span style={{ ...styles.legendBox, background: '#f59e0b', border: '1px solid #f59e0b' }} />
              <span>Selected</span>
            </div>
            <div style={styles.legendItem}>
              <span style={{ ...styles.legendBox, background: '#1f2937', border: '1px solid #374151', opacity: 0.35 }} />
              <span>Booked</span>
            </div>
          </div>
        </div>

        {/* Invoice Summary Right Column */}
        <div style={styles.summaryCol}>
          <BookingSummary 
            onActionClick={handleProceedToCheckout} 
            actionText="Proceed to Checkout"
            showPromo={false} // Don't show promo input here yet
          />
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
  header: {
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
    marginBottom: '32px',
    borderBottom: '1px solid rgba(255, 255, 255, 0.06)',
    paddingBottom: '20px',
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
    width: 'fit-content',
    fontFamily: "'Outfit', sans-serif",
  },
  movieInfo: {
    display: 'flex',
    flexDirection: 'column',
    gap: '6px',
  },
  title: {
    fontSize: '2rem',
    fontWeight: 800,
    color: '#fff',
    letterSpacing: '-0.02em',
  },
  metaText: {
    fontSize: '0.9rem',
    color: '#06b6d4',
    fontWeight: 600,
  },
  layout: {
    display: 'flex',
    gap: '32px',
    flexWrap: 'wrap',
  },
  seatingCol: {
    flex: '2 1 650px',
    padding: '40px 24px',
    borderRadius: '24px',
    border: '1px solid rgba(255, 255, 255, 0.08)',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '40px',
    overflowX: 'auto',
  },
  summaryCol: {
    flex: '1 1 320px',
  },
  screenWrapper: {
    width: '80%',
    textAlign: 'center',
    position: 'relative',
    marginBottom: '20px',
  },
  screenGlow: {
    height: '6px',
    background: 'linear-gradient(90deg, transparent 5%, #06b6d4 50%, transparent 95%)',
    borderRadius: '50%',
    filter: 'blur(3px)',
    boxShadow: '0 4px 20px rgba(6, 182, 212, 0.6)',
  },
  screenLine: {
    marginTop: '12px',
    color: '#9ca3af',
    fontSize: '0.72rem',
    fontWeight: 700,
    letterSpacing: '0.2em',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '6px',
  },
  gridContainer: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
    minWidth: '550px',
  },
  seatRow: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '20px',
  },
  rowLabel: {
    width: '20px',
    fontSize: '0.85rem',
    fontWeight: 700,
    color: '#4b5563',
    textAlign: 'center',
  },
  seatsLine: {
    display: 'flex',
    gap: '8px',
  },
  legendContainer: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '20px',
    justifyContent: 'center',
    paddingTop: '20px',
    borderTop: '1px solid rgba(255, 255, 255, 0.06)',
    width: '100%',
  },
  legendItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    fontSize: '0.8rem',
    color: '#9ca3af',
    fontWeight: 600,
  },
  legendBox: {
    width: '18px',
    height: '18px',
    borderRadius: '4px',
  }
};

export default SeatSelection;
