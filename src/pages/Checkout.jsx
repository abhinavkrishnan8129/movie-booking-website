import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, CreditCard, Wallet, Smartphone, Landmark, ShieldCheck } from 'lucide-react';
import { useApp } from '../context/AppContext';
import BookingSummary from '../components/BookingSummary';

const Checkout = () => {
  const navigate = useNavigate();
  const { currentBooking } = useApp();
  const [paymentMethod, setPaymentMethod] = useState('card');

  const { movie, theatre, selectedSeats } = currentBooking;

  // Safeguard: Redirect if session incomplete
  useEffect(() => {
    if (!movie || !theatre || selectedSeats.length === 0) {
      navigate('/movies');
    }
  }, [movie, theatre, selectedSeats, navigate]);

  if (!movie || !theatre || selectedSeats.length === 0) return null;

  const handleProceedToPayment = () => {
    navigate(`/payment?method=${paymentMethod}`);
  };

  return (
    <div className="page-container" style={styles.container}>
      {/* Header */}
      <div style={styles.header} className="animate-fade">
        <button onClick={() => navigate(-1)} style={styles.backBtn}>
          <ArrowLeft size={16} />
          Change Seats
        </button>
        <h1 style={styles.title}>Review & Checkout</h1>
      </div>

      <div style={styles.layout}>
        {/* Left Column - Payment Selector & Details */}
        <div style={styles.leftCol}>
          {/* Payment Method Selector Card */}
          <div style={styles.billingCard} className="glass-panel animate-slide-up">
            <h2 style={styles.cardHeading}>Select Payment Method</h2>
            <p style={styles.cardDesc}>Choose your preferred method to complete this secure transaction.</p>
            
            <div style={styles.methodsGrid}>
              <button 
                onClick={() => setPaymentMethod('card')}
                style={{
                  ...styles.methodBtn,
                  background: paymentMethod === 'card' ? 'rgba(139, 92, 246, 0.12)' : 'rgba(255, 255, 255, 0.03)',
                  borderColor: paymentMethod === 'card' ? '#8b5cf6' : 'rgba(255, 255, 255, 0.08)',
                }}
              >
                <CreditCard size={22} color={paymentMethod === 'card' ? '#c084fc' : '#9ca3af'} />
                <div style={styles.methodInfo}>
                  <span style={{ ...styles.methodTitle, color: paymentMethod === 'card' ? '#fff' : '#d1d5db' }}>Credit / Debit Card</span>
                  <span style={styles.methodSubtitle}>Visa, MasterCard, Amex</span>
                </div>
              </button>

              <button 
                onClick={() => setPaymentMethod('upi')}
                style={{
                  ...styles.methodBtn,
                  background: paymentMethod === 'upi' ? 'rgba(139, 92, 246, 0.12)' : 'rgba(255, 255, 255, 0.03)',
                  borderColor: paymentMethod === 'upi' ? '#8b5cf6' : 'rgba(255, 255, 255, 0.08)',
                }}
              >
                <Smartphone size={22} color={paymentMethod === 'upi' ? '#c084fc' : '#9ca3af'} />
                <div style={styles.methodInfo}>
                  <span style={{ ...styles.methodTitle, color: paymentMethod === 'upi' ? '#fff' : '#d1d5db' }}>UPI / QR Scan</span>
                  <span style={styles.methodSubtitle}>Google Pay, PhonePe, Paytm</span>
                </div>
              </button>

              <button 
                onClick={() => setPaymentMethod('wallet')}
                style={{
                  ...styles.methodBtn,
                  background: paymentMethod === 'wallet' ? 'rgba(139, 92, 246, 0.12)' : 'rgba(255, 255, 255, 0.03)',
                  borderColor: paymentMethod === 'wallet' ? '#8b5cf6' : 'rgba(255, 255, 255, 0.08)',
                }}
              >
                <Wallet size={22} color={paymentMethod === 'wallet' ? '#c084fc' : '#9ca3af'} />
                <div style={styles.methodInfo}>
                  <span style={{ ...styles.methodTitle, color: paymentMethod === 'wallet' ? '#fff' : '#d1d5db' }}>Digital Wallet</span>
                  <span style={styles.methodSubtitle}>Paytm, Amazon Pay, CineCoins</span>
                </div>
              </button>

              <button 
                onClick={() => setPaymentMethod('netbanking')}
                style={{
                  ...styles.methodBtn,
                  background: paymentMethod === 'netbanking' ? 'rgba(139, 92, 246, 0.12)' : 'rgba(255, 255, 255, 0.03)',
                  borderColor: paymentMethod === 'netbanking' ? '#8b5cf6' : 'rgba(255, 255, 255, 0.08)',
                }}
              >
                <Landmark size={22} color={paymentMethod === 'netbanking' ? '#c084fc' : '#9ca3af'} />
                <div style={styles.methodInfo}>
                  <span style={{ ...styles.methodTitle, color: paymentMethod === 'netbanking' ? '#fff' : '#d1d5db' }}>Net Banking</span>
                  <span style={styles.methodSubtitle}>SBI, HDFC, ICICI, Axis & More</span>
                </div>
              </button>
            </div>
          </div>

          {/* Secure Trust Badge */}
          <div style={styles.securityBox} className="glass-panel animate-slide-up">
            <ShieldCheck size={26} color="#10b981" />
            <div style={styles.securityText}>
              <h4 style={styles.securityTitle}>SSL Encrypted Checkout</h4>
              <p style={styles.securityDesc}>All payments are handled securely using modern banking security practices. Cinefills never stores full credit card details.</p>
            </div>
          </div>
        </div>

        {/* Right Column - BookingSummary Component */}
        <div style={styles.rightCol}>
          <BookingSummary 
            onActionClick={handleProceedToPayment} 
            actionText="Proceed to Payment" 
            showPromo={true} // Enable applying discount coupons here
          />
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: {
    maxWidth: '1050px',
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
  title: {
    fontSize: '2rem',
    fontWeight: 800,
    color: '#fff',
    letterSpacing: '-0.02em',
  },
  layout: {
    display: 'flex',
    gap: '32px',
    flexWrap: 'wrap',
  },
  leftCol: {
    flex: '2 1 550px',
    display: 'flex',
    flexDirection: 'column',
    gap: '24px',
  },
  rightCol: {
    flex: '1 1 320px',
  },
  billingCard: {
    padding: '30px',
    borderRadius: '24px',
    border: '1px solid rgba(255, 255, 255, 0.08)',
  },
  cardHeading: {
    fontSize: '1.2rem',
    fontWeight: 700,
    color: '#fff',
    marginBottom: '6px',
  },
  cardDesc: {
    fontSize: '0.88rem',
    color: '#9ca3af',
    marginBottom: '24px',
  },
  methodsGrid: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '16px',
  },
  methodBtn: {
    border: '1px solid',
    borderRadius: '16px',
    padding: '20px',
    display: 'flex',
    alignItems: 'center',
    gap: '14px',
    cursor: 'pointer',
    textAlign: 'left',
    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
    fontFamily: "'Outfit', sans-serif",
  },
  methodInfo: {
    display: 'flex',
    flexDirection: 'column',
    gap: '2px',
  },
  methodTitle: {
    fontSize: '0.9rem',
    fontWeight: 700,
  },
  methodSubtitle: {
    fontSize: '0.72rem',
    color: '#9ca3af',
  },
  securityBox: {
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
    padding: '20px 24px',
    borderRadius: '16px',
    border: '1px solid rgba(255, 255, 255, 0.08)',
  },
  securityText: {
    display: 'flex',
    flexDirection: 'column',
    gap: '2px',
  },
  securityTitle: {
    fontSize: '0.9rem',
    fontWeight: 700,
    color: '#fff',
  },
  securityDesc: {
    fontSize: '0.78rem',
    color: '#9ca3af',
    lineHeight: '1.5',
  }
};

export default Checkout;
