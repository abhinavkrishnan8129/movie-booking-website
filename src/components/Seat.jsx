import React from 'react';

const Seat = ({ seat, isSelected, onToggle }) => {
  const { id, row, number, category, price, isBooked } = seat;

  // Custom colors based on seat status and category
  const getSeatStyles = () => {
    if (isBooked) {
      return {
        background: '#1f2937',
        border: '1px solid #374151',
        color: '#4b5563',
        cursor: 'not-allowed',
        opacity: 0.35,
      };
    }

    if (isSelected) {
      return {
        background: '#f59e0b',
        border: '1px solid #f59e0b',
        color: '#090d1a',
        boxShadow: '0 0 10px rgba(245, 158, 11, 0.6)',
        transform: 'scale(1.05)',
        cursor: 'pointer',
      };
    }

    // Default categorized available seats
    switch (category) {
      case 'VIP Recliner':
        return {
          background: 'rgba(236, 72, 153, 0.1)',
          border: '1px solid rgba(236, 72, 153, 0.5)',
          color: '#f472b6',
          cursor: 'pointer',
        };
      case 'Premium':
        return {
          background: 'rgba(139, 92, 246, 0.1)',
          border: '1px solid rgba(139, 92, 246, 0.5)',
          color: '#a78bfa',
          cursor: 'pointer',
        };
      default: // Standard
        return {
          background: 'rgba(6, 182, 212, 0.1)',
          border: '1px solid rgba(6, 182, 212, 0.5)',
          color: '#22d3ee',
          cursor: 'pointer',
        };
    }
  };

  const handleSeatClick = () => {
    if (!isBooked) {
      onToggle(seat);
    }
  };

  return (
    <button 
      onClick={handleSeatClick} 
      disabled={isBooked}
      style={{
        ...styles.seatBase,
        ...getSeatStyles()
      }}
      title={`${row}-${number} (${category} - ₹${price})`}
    >
      <span style={styles.seatLabel}>{number}</span>
    </button>
  );
};

const styles = {
  seatBase: {
    width: '32px',
    height: '32px',
    borderRadius: '8px',
    fontFamily: "'Outfit', sans-serif",
    fontSize: '0.72rem',
    fontWeight: 700,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    transition: 'all 0.2s cubic-bezier(0.175, 0.885, 0.32, 1.1)',
    outline: 'none',
  },
  seatLabel: {
    pointerEvents: 'none',
  }
};

export default Seat;
