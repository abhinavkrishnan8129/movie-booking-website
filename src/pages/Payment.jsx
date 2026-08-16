import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ArrowLeft, ShieldAlert, CheckCircle2 } from 'lucide-react';
import { useApp } from '../context/AppContext';
import Loader from '../components/Loader';

const Payment = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { currentBooking, completeBooking } = useApp();
  
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');
  const [cardName, setCardName] = useState('');
  const [upiId, setUpiId] = useState('');
  const [selectedBank, setSelectedBank] = useState('');

  // Extract payment method from search params
  const queryParams = new URLSearchParams(location.search);
  const method = queryParams.get('method') || 'card';

  const { movie, theatre, total } = currentBooking;

  // Safeguard check
  useEffect(() => {
    if (!movie || !theatre || total === 0) {
      navigate('/movies');
    }
  }, [movie, theatre, total, navigate]);

  if (!movie || !theatre || total === 0) return null;

  const handlePayNow = (e) => {
    e.preventDefault();
    setIsProcessing(true);

    // Simulate Payment Processing
    setTimeout(() => {
      setIsProcessing(false);
      setIsSuccess(true);

      // Complete checkout booking logic
      const confirmedBooking = completeBooking(method.toUpperCase());

      // Route to confirmation after success animation
      setTimeout(() => {
        navigate('/confirmation', { state: { booking: confirmedBooking } });
      }, 2500);

    }, 3000);
  };

  return (
    <div className="page-container" style={styles.container}>
      {isProcessing && <Loader type="spinner" />}

      {/* Payment Success Animation Screen */}
      {isSuccess ? (
        <div style={styles.successScreen} className="animate-fade">
          <div style={styles.successBox} className="glass-panel">
            <div style={styles.circleCheck}>
              <CheckCircle2 size={80} color="#10b981" style={styles.checkIcon} />
            </div>
            <h2 style={styles.successTitle}>Payment Successful!</h2>
            <p style={styles.successDesc}>Your transaction has been authorized securely.</p>
            <p style={styles.successSub}>Securing seats and generating tickets...</p>
          </div>
        </div>
      ) : (
        <>
          {/* Main Payment Forms */}
          <div style={styles.header} className="animate-fade">
            <button onClick={() => navigate(-1)} style={styles.backBtn}>
              <ArrowLeft size={16} />
              Back
            </button>
            <h1 style={styles.title}>Secure Payment Gateway</h1>
            <p style={styles.amountNotice}>Paying <span style={styles.amountVal}>₹{total.toFixed(2)}</span> for Cinefills Tickets</p>
          </div>

          <div style={styles.layout}>
            <div style={styles.paymentCard} className="glass-panel animate-slide-up">
              {method === 'card' && (
                <form onSubmit={handlePayNow} style={styles.form}>
                  <h3 style={styles.formTitle}>Enter Card Details</h3>
                  
                  <div style={styles.formGroup}>
                    <label style={styles.label}>Cardholder Name</label>
                    <input 
                      type="text" 
                      required 
                      placeholder="e.g. Rahul Sharma"
                      value={cardName} 
                      onChange={(e) => setCardName(e.target.value)} 
                      style={styles.input} 
                    />
                  </div>

                  <div style={styles.formGroup}>
                    <label style={styles.label}>Card Number</label>
                    <input 
                      type="text" 
                      required 
                      maxLength="19"
                      placeholder="0000 0000 0000 0000"
                      value={cardNumber} 
                      onChange={(e) => setCardNumber(e.target.value.replace(/\s?/g, '').replace(/(\d{4})/g, '$1 ').trim())} 
                      style={styles.input} 
                    />
                  </div>

                  <div style={styles.formRow}>
                    <div style={{ ...styles.formGroup, flexGrow: 1 }}>
                      <label style={styles.label}>Expiry Date</label>
                      <input 
                        type="text" 
                        required 
                        maxLength="5"
                        placeholder="MM/YY"
                        value={cardExpiry} 
                        onChange={(e) => setCardExpiry(e.target.value)} 
                        style={styles.input} 
                      />
                    </div>
                    <div style={{ ...styles.formGroup, width: '100px' }}>
                      <label style={styles.label}>CVV</label>
                      <input 
                        type="password" 
                        required 
                        maxLength="3"
                        placeholder="000"
                        value={cardCvv} 
                        onChange={(e) => setCardCvv(e.target.value)} 
                        style={styles.input} 
                      />
                    </div>
                  </div>

                  <button type="submit" style={styles.payBtn} className="btn-primary">
                    Pay Now (₹{total.toFixed(2)})
                  </button>
                </form>
              )}

              {method === 'upi' && (
                <form onSubmit={handlePayNow} style={styles.form}>
                  <h3 style={styles.formTitle}>Enter UPI ID</h3>
                  <p style={styles.fieldInfo}>Scan or type in your digital payment address to initiate request.</p>
                  
                  <div style={styles.formGroup}>
                    <label style={styles.label}>UPI Address / VPA</label>
                    <input 
                      type="text" 
                      required 
                      placeholder="username@okaxis / username@paytm"
                      value={upiId} 
                      onChange={(e) => setUpiId(e.target.value)} 
                      style={styles.input} 
                    />
                  </div>

                  <div style={styles.qrPlaceholder}>
                    <img 
                      src="https://images.unsplash.com/photo-1618336753974-aae8e04506aa?w=200&auto=format&fit=crop" 
                      alt="UPI QR Code Scan" 
                      style={styles.qrImage} 
                    />
                    <span style={styles.qrText}>Or scan the QR code using Google Pay, PhonePe, or Paytm</span>
                  </div>

                  <button type="submit" style={styles.payBtn} className="btn-primary">
                    Verify & Pay (₹{total.toFixed(2)})
                  </button>
                </form>
              )}

              {method === 'wallet' && (
                <div style={styles.form}>
                  <h3 style={styles.formTitle}>Link E-Wallet</h3>
                  <p style={styles.fieldInfo}>Click pay to redirect and authorize transaction using your wallet credentials.</p>
                  
                  <div style={styles.walletDetails}>
                    <div style={styles.walletBox}>
                      <span style={styles.walletName}>CineCoins Balance</span>
                      <span style={styles.walletBal}>₹1,250.00 available</span>
                    </div>
                  </div>

                  <button onClick={handlePayNow} style={styles.payBtn} className="btn-primary">
                    Authorize Wallet Payment
                  </button>
                </div>
              )}

              {method === 'netbanking' && (
                <form onSubmit={handlePayNow} style={styles.form}>
                  <h3 style={styles.formTitle}>Choose Bank</h3>
                  <div style={styles.banksGrid}>
                    {['State Bank of India', 'HDFC Bank', 'ICICI Bank', 'Axis Bank', 'Federal Bank', 'Canara Bank'].map((bank) => {
                      const isSelected = selectedBank === bank;
                      return (
                        <button
                          key={bank}
                          type="button"
                          onClick={() => setSelectedBank(bank)}
                          style={{
                            ...styles.bankBtn,
                            background: isSelected ? 'rgba(6, 182, 212, 0.15)' : 'rgba(255, 255, 255, 0.02)',
                            borderColor: isSelected ? '#06b6d4' : 'rgba(255, 255, 255, 0.08)',
                            color: isSelected ? '#fff' : '#d1d5db'
                          }}
                        >
                          {bank}
                        </button>
                      );
                    })}
                  </div>

                  <button type="submit" disabled={!selectedBank} style={{ ...styles.payBtn, opacity: selectedBank ? 1 : 0.5 }} className="btn-primary">
                    Proceed to Bank Portal
                  </button>
                </form>
              )}
            </div>

            {/* Securtiy Warning Info */}
            <div style={styles.securePrompt}>
              <ShieldAlert size={20} color="#ec4899" />
              <span>Please do not refresh the page or hit the back button during transaction authorization.</span>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

const styles = {
  container: {
    maxWidth: '600px',
    margin: '80px auto 0 auto',
    padding: '40px 20px',
  },
  header: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
    marginBottom: '24px',
    textAlign: 'center',
    alignItems: 'center',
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
    fontFamily: "'Outfit', sans-serif",
    marginBottom: '10px',
  },
  title: {
    fontSize: '1.8rem',
    fontWeight: 800,
    color: '#fff',
    letterSpacing: '-0.02em',
  },
  amountNotice: {
    fontSize: '0.95rem',
    color: '#9ca3af',
  },
  amountVal: {
    color: '#ec4899',
    fontWeight: 700,
    fontSize: '1.1rem',
  },
  layout: {
    display: 'flex',
    flexDirection: 'column',
    gap: '24px',
  },
  paymentCard: {
    padding: '36px 30px',
    borderRadius: '24px',
    border: '1px solid rgba(255, 255, 255, 0.08)',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
  },
  formTitle: {
    fontSize: '1.15rem',
    fontWeight: 700,
    color: '#fff',
  },
  formGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
  },
  formRow: {
    display: 'flex',
    gap: '16px',
  },
  label: {
    fontSize: '0.85rem',
    fontWeight: 600,
    color: '#9ca3af',
  },
  input: {
    background: 'rgba(9, 13, 26, 0.5)',
    border: '1px solid rgba(255, 255, 255, 0.08)',
    borderRadius: '12px',
    padding: '12px 16px',
    color: '#fff',
    fontFamily: "'Outfit', sans-serif",
    outline: 'none',
    fontSize: '0.9rem',
    transition: 'all 0.3s',
  },
  payBtn: {
    width: '100%',
    padding: '14px',
    borderRadius: '12px',
    fontSize: '0.98rem',
    fontWeight: 700,
    marginTop: '10px',
  },
  fieldInfo: {
    fontSize: '0.8rem',
    color: '#9ca3af',
    lineHeight: '1.4',
  },
  qrPlaceholder: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '12px',
    padding: '20px',
    background: 'rgba(255, 255, 255, 0.02)',
    borderRadius: '16px',
    border: '1px solid rgba(255, 255, 255, 0.05)',
  },
  qrImage: {
    width: '130px',
    height: '130px',
    borderRadius: '8px',
    objectFit: 'cover',
    border: '4px solid #fff',
  },
  qrText: {
    fontSize: '0.78rem',
    color: '#9ca3af',
    textAlign: 'center',
  },
  walletDetails: {
    background: 'rgba(255, 255, 255, 0.02)',
    border: '1px solid rgba(255, 255, 255, 0.05)',
    borderRadius: '16px',
    padding: '20px',
    display: 'flex',
    flexDirection: 'column',
  },
  walletBox: {
    display: 'flex',
    justifyContent: 'space-between',
    fontSize: '0.9rem',
  },
  walletName: {
    color: '#9ca3af',
  },
  walletBal: {
    color: '#10b981',
    fontWeight: 700,
  },
  banksGrid: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '12px',
  },
  bankBtn: {
    padding: '16px 12px',
    borderRadius: '12px',
    border: '1px solid',
    cursor: 'pointer',
    fontSize: '0.82rem',
    fontWeight: 600,
    textAlign: 'center',
    transition: 'all 0.2s',
    fontFamily: "'Outfit', sans-serif",
  },
  securePrompt: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    fontSize: '0.78rem',
    color: '#9ca3af',
    background: 'rgba(236, 72, 153, 0.06)',
    border: '1px solid rgba(236, 72, 153, 0.15)',
    padding: '12px 16px',
    borderRadius: '12px',
    lineHeight: '1.4',
  },
  successScreen: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: '#090d1a',
    zIndex: 9999,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '20px',
  },
  successBox: {
    padding: '50px 40px',
    borderRadius: '30px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    textAlign: 'center',
    maxWidth: '450px',
    width: '100%',
    border: '1px solid rgba(255, 255, 255, 0.08)',
    boxShadow: '0 24px 50px rgba(0, 0, 0, 0.6)',
  },
  circleCheck: {
    marginBottom: '20px',
    animation: 'scaleIn 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards',
  },
  checkIcon: {
    filter: 'drop-shadow(0 0 10px rgba(16, 185, 129, 0.5))',
  },
  successTitle: {
    fontSize: '1.6rem',
    fontWeight: 800,
    color: '#fff',
    marginBottom: '8px',
  },
  successDesc: {
    fontSize: '0.9rem',
    color: '#9ca3af',
    marginBottom: '24px',
  },
  successSub: {
    fontSize: '0.8rem',
    color: '#06b6d4',
    fontWeight: 600,
  }
};

export default Payment;
