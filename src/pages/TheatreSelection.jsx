import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Calendar, MapPin, Clock } from 'lucide-react';
import { movies, theatres } from '../data/mockData';
import { useApp } from '../context/AppContext';
import TheatreCard from '../components/TheatreCard';

const TheatreSelection = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { currentBooking, updateBookingTheatre } = useApp();
  const [selectedDate, setSelectedDate] = useState('');
  const [dateList, setDateList] = useState([]);

  const movie = movies.find(m => m.id === id);

  // Generate 7 booking dates starting from today
  useEffect(() => {
    const dates = [];
    const weekdays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    
    for (let i = 0; i < 7; i++) {
      const d = new Date();
      d.setDate(d.getDate() + i);
      
      const dayName = weekdays[d.getDay()];
      const dateNum = d.getDate();
      const monthName = months[d.getMonth()];
      
      // format: "YYYY-MM-DD"
      const year = d.getFullYear();
      const month = String(d.getMonth() + 1).padStart(2, '0');
      const dateString = String(dateNum).padStart(2, '0');
      const idString = `${year}-${month}-${dateString}`;
      
      dates.push({
        id: idString,
        displayDay: dayName,
        displayDate: `${dateNum} ${monthName}`,
        raw: d
      });
    }

    setDateList(dates);
    if (dates.length > 0) {
      setSelectedDate(dates[0].id); // default to today
    }
  }, []);

  if (!movie) {
    return (
      <div className="page-container" style={styles.notFound}>
        <h2>Movie Not Found</h2>
        <button onClick={() => navigate('/movies')} className="btn btn-primary" style={{ marginTop: '20px' }}>
          Back to Movies
        </button>
      </div>
    );
  }

  const handleTimeSelect = (theatre, time) => {
    const formattedDate = dateList.find(d => d.id === selectedDate);
    const dateLabel = formattedDate ? `${formattedDate.displayDay}, ${formattedDate.displayDate}` : selectedDate;

    updateBookingTheatre(theatre, dateLabel, time);
    navigate('/seat-selection');
  };

  return (
    <div className="page-container" style={styles.container}>
      {/* Header */}
      <div style={styles.header} className="animate-fade">
        <button onClick={() => navigate(`/movie/${movie.id}`)} style={styles.backBtn}>
          <ArrowLeft size={16} />
          Back to Details
        </button>
        
        <div style={styles.movieHeader}>
          <h1 style={styles.title}>{movie.title}</h1>
          <p style={styles.metaText}>{movie.language} • {movie.genre.join(', ')} • {movie.duration}</p>
        </div>
      </div>

      {/* Date Selector */}
      <div style={styles.dateSection} className="animate-fade">
        <h3 style={styles.sectionLabel}>
          <Calendar size={16} />
          Select Booking Date
        </h3>
        
        <div style={styles.datesRow}>
          {dateList.map((d) => {
            const isSelected = selectedDate === d.id;
            return (
              <button
                key={d.id}
                onClick={() => setSelectedDate(d.id)}
                style={{
                  ...styles.dateCard,
                  background: isSelected ? 'linear-gradient(135deg, #a855f7 0%, #ec4899 100%)' : 'rgba(255, 255, 255, 0.03)',
                  borderColor: isSelected ? 'transparent' : 'rgba(255, 255, 255, 0.08)',
                }}
              >
                <span style={{ ...styles.dateDay, color: isSelected ? '#fff' : '#9ca3af' }}>{d.displayDay}</span>
                <span style={{ ...styles.dateNum, color: isSelected ? '#fff' : '#e5e7eb' }}>{d.displayDate}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Theatres Listing */}
      <div style={styles.theatreSection}>
        <div style={styles.theatresHeader}>
          <h2 style={styles.sectionTitle}>Available Theatres</h2>
          <span style={styles.theatreCount}>{theatres.length} venues found</span>
        </div>

        <div style={styles.theatreGrid}>
          {theatres.map((theatre) => (
            <TheatreCard 
              key={theatre.id} 
              theatre={theatre} 
              onTimeSelect={handleTimeSelect} 
            />
          ))}
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: {
    maxWidth: '1000px',
    margin: '80px auto 0 auto',
    padding: '40px 20px',
  },
  notFound: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '100px 20px',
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
  movieHeader: {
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
  dateSection: {
    marginBottom: '40px',
  },
  sectionLabel: {
    fontSize: '0.9rem',
    fontWeight: 700,
    color: '#9ca3af',
    textTransform: 'uppercase',
    letterSpacing: '0.05em',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    marginBottom: '16px',
  },
  datesRow: {
    display: 'flex',
    gap: '12px',
    overflowX: 'auto',
    paddingBottom: '10px',
  },
  dateCard: {
    flex: '0 0 100px',
    padding: '12px',
    borderRadius: '12px',
    border: '1px solid',
    cursor: 'pointer',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '4px',
    transition: 'all 0.2s',
    fontFamily: "'Outfit', sans-serif",
  },
  dateDay: {
    fontSize: '0.78rem',
    fontWeight: 600,
  },
  dateNum: {
    fontSize: '0.9rem',
    fontWeight: 700,
  },
  theatreSection: {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
  },
  theatresHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  sectionTitle: {
    fontSize: '1.4rem',
    fontWeight: 700,
    color: '#fff',
  },
  theatreCount: {
    fontSize: '0.85rem',
    color: '#9ca3af',
  },
  theatreGrid: {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
  }
};

export default TheatreSelection;
