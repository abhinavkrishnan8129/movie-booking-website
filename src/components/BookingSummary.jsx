import React, { useState } from 'react';
import { Ticket, ArrowRight, Percent, Tag, Trash2 } from 'lucide-react';
import { useApp } from '../context/AppContext';

const BookingSummary = ({ onActionClick, actionText, showPromo = true }) => {
  const { currentBooking, applyPromoCode, removePromoCode } = useApp();
  const [promoInput, setPromoInput] = useState('');

  const { movie, theatre, date, showtime, selectedSeats, subtotal, taxes, convenienceFee, discount, total, promoApplied } = currentBooking;

  const handleApplyPromo = (e) => {
    e.preventDefault();
    if (promoInput.trim()) {
      applyPromoCode(promoInput.trim());
      setPromoInput('');
    }
  };

  if (!movie || !theatre) {
    return (
      <div style={styles.emptyCard} className="glass-panel">
        <Ticket size={32} color="#4b5563" />
        <p style={styles.emptyText}>No tickets selected yet</p>
      </div>
    );
  }

  return (
    <div style={styles.card} className="glass-panel animate-slide-up">
      <h3 style={styles.summaryTitle}>Booking Summary</h3>

      {/* Mini Movie Banner details */}
      <div style={styles.movieDetails}>
        <img src={movie.poster} alt={movie.title} style={styles.miniPoster} />
        <div style={styles.movieText}>
          <h4 style={styles.movieTitle}>{movie.title}</h4>
          <p style={styles.movieMeta}>{movie.language} • {movie.genre[0]}</p>
          <p style={styles.theatreName}>{theatre.name}</p>
          <p style={styles.datetime}>{date} • <span style={styles.timeBadge}>{showtime}</span></p>
        </div>
      </div>

      <div style={styles.divider} />

      {/* Seats selected */}
      <div style={styles.flexRow}>
        <span style={styles.label}>Selected Seats ({selectedSeats.length})</span>
        <span style={styles.seatsList}>
          {selectedSeats.length > 0 ? selectedSeats.map(s => s.id).join(', ') : 'None'}
        </span>
      </div>

      <div style={styles.divider} />

      {/* Promo Code Section */}
      {showPromo && selectedSeats.length > 0 && (
        <>
          {promoApplied ? (
            <div style={styles.promoAppliedBox}>
              <div style={styles.promoLeft}>
                <Tag size={14} color="#10b981" />
                <span style={styles.promoText}>{promoApplied} Applied</span>
              </div>
              <button onClick={removePromoCode} style={styles.removePromoBtn}>
                <Trash2 size={14} />
              </button>
            </div>
          ) : (
            <form onSubmit={handleApplyPromo} style={styles.promoForm}>
              <input
                type="text"
                placeholder="Enter Promo Code (CINEVIP20)"
                value={promoInput}
                onChange={(e) => setPromoInput(e.target.value)}
                style={styles.promoInput}
              />
              <button type="submit" style={styles.promoBtn}>
                Apply
              </button>
            </form>
          )}
          <div style={styles.divider} />
        </>
      )}

      {/* Bill Details */}
      <div style={styles.billContainer}>
        <div style={styles.billRow}>
          <span>Ticket Subtotal</span>
          <span>₹{subtotal.toFixed(2)}</span>
        </div>
        {discount > 0 && (
          <div style={{ ...styles.billRow, color: '#10b981' }}>
            <span style={styles.discountLabel}>
              <Percent size={12} />
              Promo Discount
            </span>
            <span>-₹{discount.toFixed(2)}</span>
          </div>
        )}
        <div style={styles.billRow}>
          <span>Convenience Fee</span>
          <span>₹{convenienceFee.toFixed(2)}</span>
        </div>
        <div style={styles.billRow}>
          <span>GST (18%)</span>
          <span>₹{taxes.toFixed(2)}</span>
        </div>
      </div>

      <div style={styles.divider} />

      {/* Total Section */}
      <div style={styles.totalRow}>
        <span style={styles.totalLabel}>Total Amount</span>
        <span style={styles.totalVal}>₹{total.toFixed(2)}</span>
      </div>

      {selectedSeats.length > 0 && onActionClick && (
        <button onClick={onActionClick} style={styles.actionBtn} className="btn-primary">
          {actionText}
          <ArrowRight size={16} />
        </button>
      )}
    </div>
  );
};

const styles = {
  card: {
    padding: '24px',
    borderRadius: '20px',
    border: '1px solid rgba(255, 255, 255, 0.08)',
    display: 'flex',
    flexDirection: 'column',
    height: 'fit-content',
    width: '100%',
  },
  summaryTitle: {
    fontSize: '1.15rem',
    fontWeight: 700,
    color: '#fff',
    marginBottom: '20px',
  },
  movieDetails: {
    display: 'flex',
    gap: '16px',
  },
  miniPoster: {
    width: '64px',
    height: '92px',
    borderRadius: '8px',
    objectFit: 'cover',
    border: '1px solid rgba(255, 255, 255, 0.05)',
  },
  movieText: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    gap: '4px',
  },
  movieTitle: {
    fontSize: '0.98rem',
    fontWeight: 700,
    color: '#fff',
  },
  movieMeta: {
    fontSize: '0.78rem',
    color: '#9ca3af',
  },
  theatreName: {
    fontSize: '0.8rem',
    fontWeight: 600,
    color: '#06b6d4',
  },
  datetime: {
    fontSize: '0.8rem',
    color: '#d1d5db',
  },
  timeBadge: {
    color: '#a855f7',
    fontWeight: 600,
  },
  divider: {
    height: '1px',
    background: 'rgba(255, 255, 255, 0.06)',
    margin: '16px 0',
  },
  flexRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: '12px',
  },
  label: {
    fontSize: '0.88rem',
    color: '#9ca3af',
  },
  seatsList: {
    fontSize: '0.9rem',
    fontWeight: 700,
    color: '#f59e0b',
    maxWidth: '180px',
    textAlign: 'right',
    wordWrap: 'break-word',
  },
  promoForm: {
    display: 'flex',
    gap: '8px',
  },
  promoInput: {
    flexGrow: 1,
    background: 'rgba(9, 13, 26, 0.4)',
    border: '1px solid rgba(255, 255, 255, 0.08)',
    borderRadius: '10px',
    padding: '8px 12px',
    color: '#fff',
    fontSize: '0.8rem',
    outline: 'none',
    fontFamily: "'Outfit', sans-serif",
  },
  promoBtn: {
    background: 'rgba(168, 85, 247, 0.15)',
    border: '1px solid rgba(168, 85, 247, 0.3)',
    color: '#c084fc',
    padding: '8px 16px',
    borderRadius: '10px',
    fontSize: '0.8rem',
    fontWeight: 600,
    cursor: 'pointer',
    fontFamily: "'Outfit', sans-serif",
    transition: 'all 0.2s',
  },
  promoAppliedBox: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    background: 'rgba(16, 185, 129, 0.08)',
    border: '1px solid rgba(16, 185, 129, 0.2)',
    padding: '8px 12px',
    borderRadius: '10px',
  },
  promoLeft: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
  },
  promoText: {
    fontSize: '0.8rem',
    fontWeight: 600,
    color: '#34d399',
  },
  removePromoBtn: {
    background: 'none',
    border: 'none',
    color: '#ef4444',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
  },
  billContainer: {
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
  },
  billRow: {
    display: 'flex',
    justifyContent: 'space-between',
    fontSize: '0.85rem',
    color: '#9ca3af',
  },
  discountLabel: {
    display: 'flex',
    alignItems: 'center',
    gap: '4px',
  },
  totalRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '20px',
  },
  totalLabel: {
    fontSize: '1rem',
    fontWeight: 600,
    color: '#fff',
  },
  totalVal: {
    fontSize: '1.4rem',
    fontWeight: 800,
    color: '#ec4899',
    textShadow: '0 0 15px rgba(236, 72, 153, 0.3)',
  },
  actionBtn: {
    width: '100%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
  },
  emptyCard: {
    padding: '40px 24px',
    borderRadius: '20px',
    border: '1px solid rgba(255, 255, 255, 0.08)',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '12px',
  },
  emptyText: {
    color: '#4b5563',
    fontSize: '0.9rem',
    fontWeight: 600,
  }
};

export default BookingSummary;
