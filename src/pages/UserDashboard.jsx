import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { User, Ticket, Heart, Settings, ShieldCheck, Mail, Phone, Calendar } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { movies } from '../data/mockData';
import MovieCard from '../components/MovieCard';

const UserDashboard = () => {
  const navigate = useNavigate();
  const { bookings, wishlist, userProfile, updateProfile } = useApp();
  const [activeTab, setActiveTab] = useState('bookings');
  
  // Local form states
  const [name, setName] = useState(userProfile.name);
  const [email, setEmail] = useState(userProfile.email);
  const [phone, setPhone] = useState(userProfile.phone);

  const favMovies = movies.filter(m => wishlist.includes(m.id));

  const handleProfileSave = (e) => {
    e.preventDefault();
    updateProfile({ name, email, phone });
  };

  return (
    <div className="page-container" style={styles.container}>
      {/* Profile Header Card */}
      <div style={styles.profileHeader} className="glass-panel animate-fade">
        <div style={styles.avatarWrapper}>
          <img src={userProfile.avatar} alt={userProfile.name} style={styles.avatar} />
        </div>
        <div style={styles.profileMeta}>
          <h1 style={styles.profileName}>{userProfile.name}</h1>
          <p style={styles.profileEmail}>{userProfile.email}</p>
          <span style={styles.sinceBadge}>Member Since: {userProfile.memberSince}</span>
        </div>
      </div>

      {/* Tabs Row */}
      <div style={styles.tabsRow} className="animate-fade">
        <button 
          onClick={() => setActiveTab('bookings')}
          style={{
            ...styles.tabBtn,
            borderBottom: activeTab === 'bookings' ? '3px solid #8b5cf6' : '3px solid transparent',
            color: activeTab === 'bookings' ? '#fff' : '#9ca3af'
          }}
        >
          <Ticket size={18} />
          Booking History ({bookings.length})
        </button>

        <button 
          onClick={() => setActiveTab('favorites')}
          style={{
            ...styles.tabBtn,
            borderBottom: activeTab === 'favorites' ? '3px solid #8b5cf6' : '3px solid transparent',
            color: activeTab === 'favorites' ? '#fff' : '#9ca3af'
          }}
        >
          <Heart size={18} />
          My Wishlist ({favMovies.length})
        </button>

        <button 
          onClick={() => setActiveTab('settings')}
          style={{
            ...styles.tabBtn,
            borderBottom: activeTab === 'settings' ? '3px solid #8b5cf6' : '3px solid transparent',
            color: activeTab === 'settings' ? '#fff' : '#9ca3af'
          }}
        >
          <Settings size={18} />
          Account Settings
        </button>
      </div>

      {/* Tab Panels */}
      <div style={styles.panelContainer}>
        {activeTab === 'bookings' && (
          <div style={styles.bookingsPanel} className="animate-slide-up">
            {bookings.length > 0 ? (
              <div style={styles.bookingsList}>
                {bookings.map((booking) => (
                  <div key={booking.id} style={styles.bookingCard} className="glass-panel">
                    <img src={booking.movie.poster} alt={booking.movie.title} style={styles.bookingPoster} />
                    <div style={styles.bookingInfo}>
                      <div style={styles.bookingRowHeader}>
                        <h3 style={styles.bookingMovieTitle}>{booking.movie.title}</h3>
                        <span style={styles.bookingIdBadge}>{booking.id}</span>
                      </div>
                      <p style={styles.bookingVenue}>{booking.theatre.name}</p>
                      <p style={styles.bookingDatetime}>{booking.date} • <span style={{ color: '#06b6d4' }}>{booking.showtime}</span></p>
                      <p style={styles.bookingSeats}>Seats: <span style={{ color: '#f59e0b', fontWeight: 600 }}>{booking.seats.join(', ')}</span></p>
                      <p style={styles.bookingTotal}>Total Paid: <span style={{ color: '#ec4899', fontWeight: 700 }}>₹{booking.totalAmount.toFixed(2)}</span></p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div style={styles.emptyState} className="glass-panel">
                <Ticket size={40} color="#4b5563" />
                <h3>No Bookings Yet</h3>
                <p>Explore our trending catalog to purchase ticket passes.</p>
                <Link to="/movies" className="btn-primary" style={styles.emptyLink}>Book Tickets Now</Link>
              </div>
            )}
          </div>
        )}

        {activeTab === 'favorites' && (
          <div style={styles.favoritesPanel} className="animate-slide-up">
            {favMovies.length > 0 ? (
              <div style={styles.grid}>
                {favMovies.map(movie => (
                  <MovieCard key={movie.id} movie={movie} />
                ))}
              </div>
            ) : (
              <div style={styles.emptyState} className="glass-panel">
                <Heart size={40} color="#4b5563" />
                <h3>Wishlist Empty</h3>
                <p>Save movies here to review them easily before booking.</p>
                <Link to="/movies" className="btn-primary" style={styles.emptyLink}>Browse Movies</Link>
              </div>
            )}
          </div>
        )}

        {activeTab === 'settings' && (
          <form onSubmit={handleProfileSave} style={styles.settingsForm} className="glass-panel animate-slide-up">
            <h2 style={styles.formTitle}>Edit Profile Settings</h2>
            
            <div style={styles.formGroup}>
              <label style={styles.formLabel}>
                <User size={14} style={{ marginRight: '6px' }} />
                Full Name
              </label>
              <input 
                type="text" 
                value={name} 
                onChange={(e) => setName(e.target.value)} 
                style={styles.formInput} 
                required 
              />
            </div>

            <div style={styles.formGroup}>
              <label style={styles.formLabel}>
                <Mail size={14} style={{ marginRight: '6px' }} />
                Email Address
              </label>
              <input 
                type="email" 
                value={email} 
                onChange={(e) => setEmail(e.target.value)} 
                style={styles.formInput} 
                required 
              />
            </div>

            <div style={styles.formGroup}>
              <label style={styles.formLabel}>
                <Phone size={14} style={{ marginRight: '6px' }} />
                Phone Number
              </label>
              <input 
                type="text" 
                value={phone} 
                onChange={(e) => setPhone(e.target.value)} 
                style={styles.formInput} 
                required 
              />
            </div>

            <button type="submit" className="btn-primary" style={styles.saveBtn}>
              Save Profile Details
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

const styles = {
  container: {
    maxWidth: '900px',
    margin: '80px auto 0 auto',
    padding: '40px 20px',
  },
  profileHeader: {
    padding: '30px',
    borderRadius: '24px',
    border: '1px solid rgba(255, 255, 255, 0.08)',
    display: 'flex',
    alignItems: 'center',
    gap: '30px',
    flexWrap: 'wrap',
    marginBottom: '40px',
  },
  avatarWrapper: {
    width: '100px',
    height: '100px',
    borderRadius: '50%',
    overflow: 'hidden',
    border: '3px solid #8b5cf6',
    boxShadow: '0 8px 24px rgba(139, 92, 246, 0.3)',
  },
  avatar: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
  },
  profileMeta: {
    display: 'flex',
    flexDirection: 'column',
    gap: '6px',
  },
  profileName: {
    fontSize: '1.8rem',
    fontWeight: 800,
    color: '#fff',
    letterSpacing: '-0.02em',
  },
  profileEmail: {
    fontSize: '0.95rem',
    color: '#9ca3af',
  },
  sinceBadge: {
    fontSize: '0.78rem',
    fontWeight: 600,
    color: '#c084fc',
    background: 'rgba(168, 85, 247, 0.12)',
    padding: '4px 10px',
    borderRadius: '6px',
    marginTop: '6px',
    width: 'fit-content',
  },
  tabsRow: {
    display: 'flex',
    gap: '24px',
    borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
    marginBottom: '32px',
    overflowX: 'auto',
  },
  tabBtn: {
    background: 'none',
    border: 'none',
    padding: '12px 6px',
    fontSize: '0.95rem',
    fontWeight: 600,
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    fontFamily: "'Outfit', sans-serif",
    transition: 'all 0.2s',
  },
  panelContainer: {
    minHeight: '280px',
  },
  bookingsList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
  },
  bookingCard: {
    display: 'flex',
    padding: '20px',
    borderRadius: '20px',
    border: '1px solid rgba(255, 255, 255, 0.06)',
    gap: '20px',
    flexWrap: 'wrap',
  },
  bookingPoster: {
    width: '74px',
    height: '110px',
    borderRadius: '10px',
    objectFit: 'cover',
    border: '1px solid rgba(255, 255, 255, 0.05)',
  },
  bookingInfo: {
    flexGrow: 1,
    display: 'flex',
    flexDirection: 'column',
    gap: '4px',
    justifyContent: 'center',
  },
  bookingRowHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '12px',
  },
  bookingMovieTitle: {
    fontSize: '1.1rem',
    fontWeight: 700,
    color: '#fff',
  },
  bookingIdBadge: {
    fontSize: '0.8rem',
    fontFamily: 'monospace',
    background: 'rgba(255, 255, 255, 0.04)',
    border: '1px solid rgba(255, 255, 255, 0.08)',
    padding: '4px 10px',
    borderRadius: '6px',
    color: '#9ca3af',
  },
  bookingVenue: {
    fontSize: '0.88rem',
    fontWeight: 600,
    color: '#d1d5db',
  },
  bookingDatetime: {
    fontSize: '0.85rem',
    color: '#9ca3af',
  },
  bookingSeats: {
    fontSize: '0.85rem',
    color: '#e5e7eb',
  },
  bookingTotal: {
    fontSize: '0.9rem',
    color: '#fff',
    marginTop: '4px',
  },
  emptyState: {
    padding: '60px 40px',
    borderRadius: '24px',
    border: '1px solid rgba(255, 255, 255, 0.08)',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    textAlign: 'center',
    gap: '12px',
  },
  emptyLink: {
    padding: '10px 24px',
    borderRadius: '10px',
    fontSize: '0.88rem',
    fontWeight: 600,
    marginTop: '10px',
    textDecoration: 'none',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
    gap: '24px',
  },
  settingsForm: {
    padding: '30px',
    borderRadius: '24px',
    border: '1px solid rgba(255, 255, 255, 0.08)',
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
    maxWidth: '500px',
  },
  formTitle: {
    fontSize: '1.25rem',
    fontWeight: 700,
    color: '#fff',
    marginBottom: '6px',
  },
  formGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
  },
  formLabel: {
    fontSize: '0.85rem',
    fontWeight: 600,
    color: '#9ca3af',
    display: 'flex',
    alignItems: 'center',
  },
  formInput: {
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
  saveBtn: {
    width: '100%',
    padding: '12px',
    borderRadius: '12px',
    fontSize: '0.9rem',
    fontWeight: 600,
    cursor: 'pointer',
    border: 'none',
    marginTop: '10px',
  }
};

export default UserDashboard;
