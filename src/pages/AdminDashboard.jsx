import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { Plus, Edit2, Trash2, LogOut, X, Users, Video } from 'lucide-react';

const INITIAL_FORM_STATE = {
  id: '',
  title: '',
  genre: '',
  language: '',
  duration: '',
  releaseDate: '',
  status: 'upcoming',
  poster: '',
  backdrop: '',
  trailerUrl: '',
  synopsis: '',
  cast: [],
  crew: []
};

const AdminDashboard = () => {
  const { movies, addMovie, updateMovie, deleteMovie } = useApp();
  const { logout } = useAuth();
  const navigate = useNavigate();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState(INITIAL_FORM_STATE);
  const [isEditing, setIsEditing] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const handleOpenModal = (movie = null) => {
    if (movie) {
      setFormData({
        ...movie,
        genre: Array.isArray(movie.genre) ? movie.genre.join(', ') : movie.genre,
        cast: movie.cast || [],
        crew: movie.crew || []
      });
      setIsEditing(true);
    } else {
      setFormData(INITIAL_FORM_STATE);
      setIsEditing(false);
    }
    setIsModalOpen(true);
  };

  const handleDelete = (id, title) => {
    if (window.confirm(`Are you sure you want to delete "${title}"?`)) {
      deleteMovie(id, title);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleArrayChange = (type, index, field, value) => {
    const updatedArray = [...formData[type]];
    updatedArray[index][field] = value;
    setFormData(prev => ({ ...prev, [type]: updatedArray }));
  };

  const handleAddArrayItem = (type) => {
    setFormData(prev => ({
      ...prev,
      [type]: [...prev[type], { name: '', role: '', image: '' }]
    }));
  };

  const handleRemoveArrayItem = (type, index) => {
    const updatedArray = formData[type].filter((_, i) => i !== index);
    setFormData(prev => ({ ...prev, [type]: updatedArray }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const movieData = {
      ...formData,
      id: isEditing ? formData.id : `mv-${Date.now()}`,
      genre: formData.genre.split(',').map(g => g.trim()).filter(g => g),
      rating: isEditing ? formData.rating : 0,
      imdbRating: isEditing ? formData.imdbRating : 0,
      votes: isEditing ? formData.votes : 0
    };

    if (isEditing) {
      updateMovie(movieData);
    } else {
      addMovie(movieData);
    }
    setIsModalOpen(false);
  };

  return (
    <div style={styles.container}>
      <div style={styles.contentWrapper}>
        <header style={styles.header}>
          <div>
            <h1 style={styles.title}>System Admin</h1>
            <p style={styles.subtitle}>Movie Content Management System</p>
          </div>
          <div style={styles.headerActions}>
            <button style={styles.primaryBtn} onClick={() => handleOpenModal()}>
              <Plus size={18} style={{ marginRight: '6px' }} /> Add Movie
            </button>
            <button style={styles.logoutBtn} onClick={handleLogout}>
              <LogOut size={18} style={{ marginRight: '6px' }} /> Logout
            </button>
          </div>
        </header>

        <div style={styles.tableContainer}>
          <table style={styles.table}>
            <thead>
              <tr>
                <th style={styles.th}>Movie Title</th>
                <th style={styles.th}>Release Date</th>
                <th style={styles.th}>Status</th>
                <th style={styles.th}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {movies.map(movie => (
                <tr key={movie.id} style={styles.tr}>
                  <td style={styles.td}>
                    <div style={styles.movieInfo}>
                      <img src={movie.poster} alt={movie.title} style={styles.posterThumb} />
                      <span>{movie.title}</span>
                    </div>
                  </td>
                  <td style={styles.td}>{movie.releaseDate}</td>
                  <td style={styles.td}>
                    <span style={{
                      ...styles.statusBadge,
                      backgroundColor: movie.status === 'now-showing' ? '#dcfce7' : '#fef9c3',
                      color: movie.status === 'now-showing' ? '#166534' : '#854d0e'
                    }}>
                      {movie.status === 'now-showing' ? 'Now Showing' : 'Upcoming'}
                    </span>
                  </td>
                  <td style={styles.td}>
                    <div style={styles.actions}>
                      <button style={styles.iconBtn} onClick={() => handleOpenModal(movie)} title="Edit">
                        <Edit2 size={16} />
                      </button>
                      <button style={{...styles.iconBtn, color: '#dc2626', backgroundColor: '#fef2f2', borderColor: '#fecaca'}} onClick={() => handleDelete(movie.id, movie.title)} title="Delete">
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {isModalOpen && (
        <div style={styles.modalOverlay}>
          <div style={styles.modalContent}>
            <div style={styles.modalHeader}>
              <h3 style={styles.modalTitle}>{isEditing ? "Edit Movie Details" : "Add New Movie"}</h3>
              <button style={styles.closeBtn} onClick={() => setIsModalOpen(false)}>
                <X size={20} />
              </button>
            </div>
            
            <div style={styles.modalBody}>
              <form onSubmit={handleSubmit} style={styles.form}>
                
                {/* Basic Info Section */}
                <h4 style={styles.sectionTitle}>Basic Information</h4>
                <div style={styles.formGroup}>
                  <label style={styles.label}>Title</label>
                  <input required type="text" name="title" value={formData.title} onChange={handleInputChange} style={styles.input} />
                </div>
                
                <div style={styles.formRow}>
                  <div style={styles.formGroup}>
                    <label style={styles.label}>Genre (comma separated)</label>
                    <input required type="text" name="genre" value={formData.genre} onChange={handleInputChange} style={styles.input} placeholder="Action, Comedy" />
                  </div>
                  <div style={styles.formGroup}>
                    <label style={styles.label}>Language</label>
                    <input required type="text" name="language" value={formData.language} onChange={handleInputChange} style={styles.input} placeholder="Malayalam/Tamil" />
                  </div>
                </div>

                <div style={styles.formRow}>
                  <div style={styles.formGroup}>
                    <label style={styles.label}>Release Date</label>
                    <input required type="text" name="releaseDate" value={formData.releaseDate} onChange={handleInputChange} style={styles.input} placeholder="15 Aug 2026" />
                  </div>
                  <div style={styles.formGroup}>
                    <label style={styles.label}>Duration</label>
                    <input required type="text" name="duration" value={formData.duration} onChange={handleInputChange} style={styles.input} placeholder="2h 30m" />
                  </div>
                </div>

                <div style={styles.formGroup}>
                  <label style={styles.label}>Status</label>
                  <select name="status" value={formData.status} onChange={handleInputChange} style={styles.select}>
                    <option value="upcoming">Upcoming</option>
                    <option value="now-showing">Now Showing</option>
                  </select>
                </div>

                {/* Media Section */}
                <h4 style={styles.sectionTitle}>Media</h4>
                <div style={styles.formGroup}>
                  <label style={styles.label}>Poster URL</label>
                  <input required type="url" name="poster" value={formData.poster} onChange={handleInputChange} style={styles.input} />
                </div>

                <div style={styles.formGroup}>
                  <label style={styles.label}>Backdrop URL</label>
                  <input required type="url" name="backdrop" value={formData.backdrop} onChange={handleInputChange} style={styles.input} />
                </div>

                <div style={styles.formGroup}>
                  <label style={styles.label}>Trailer Embed URL</label>
                  <input type="url" name="trailerUrl" value={formData.trailerUrl} onChange={handleInputChange} style={styles.input} placeholder="https://www.youtube.com/embed/..." />
                </div>

                <div style={styles.formGroup}>
                  <label style={styles.label}>Synopsis</label>
                  <textarea required name="synopsis" value={formData.synopsis} onChange={handleInputChange} style={styles.textarea} rows="4"></textarea>
                </div>

                {/* Cast Section */}
                <div style={styles.sectionHeader}>
                  <h4 style={styles.sectionTitle}><Users size={16} /> Cast Members</h4>
                  <button type="button" style={styles.addSmallBtn} onClick={() => handleAddArrayItem('cast')}>
                    + Add Actor
                  </button>
                </div>
                {formData.cast.length === 0 && <p style={styles.emptyText}>No cast members added yet.</p>}
                {formData.cast.map((member, index) => (
                  <div key={`cast-${index}`} style={styles.arrayRow}>
                    <input type="text" placeholder="Actor Name" value={member.name} onChange={(e) => handleArrayChange('cast', index, 'name', e.target.value)} style={styles.arrayInput} required />
                    <input type="text" placeholder="Role / Character" value={member.role} onChange={(e) => handleArrayChange('cast', index, 'role', e.target.value)} style={styles.arrayInput} required />
                    <input type="url" placeholder="Photo URL" value={member.image} onChange={(e) => handleArrayChange('cast', index, 'image', e.target.value)} style={styles.arrayInput} />
                    <button type="button" style={styles.removeRowBtn} onClick={() => handleRemoveArrayItem('cast', index)} title="Remove Actor"><Trash2 size={14}/></button>
                  </div>
                ))}

                {/* Crew Section */}
                <div style={styles.sectionHeader}>
                  <h4 style={styles.sectionTitle}><Video size={16} /> Crew Members</h4>
                  <button type="button" style={styles.addSmallBtn} onClick={() => handleAddArrayItem('crew')}>
                    + Add Crew
                  </button>
                </div>
                {formData.crew.length === 0 && <p style={styles.emptyText}>No crew members added yet.</p>}
                {formData.crew.map((member, index) => (
                  <div key={`crew-${index}`} style={styles.arrayRow}>
                    <input type="text" placeholder="Crew Name" value={member.name} onChange={(e) => handleArrayChange('crew', index, 'name', e.target.value)} style={styles.arrayInput} required />
                    <input type="text" placeholder="Role (e.g. Director)" value={member.role} onChange={(e) => handleArrayChange('crew', index, 'role', e.target.value)} style={styles.arrayInput} required />
                    <input type="url" placeholder="Photo URL (Optional)" value={member.image} onChange={(e) => handleArrayChange('crew', index, 'image', e.target.value)} style={styles.arrayInput} />
                    <button type="button" style={styles.removeRowBtn} onClick={() => handleRemoveArrayItem('crew', index)} title="Remove Crew"><Trash2 size={14}/></button>
                  </div>
                ))}

                <div style={styles.formActions}>
                  <button type="button" onClick={() => setIsModalOpen(false)} style={styles.cancelBtn}>Cancel</button>
                  <button type="submit" style={styles.submitBtn}>{isEditing ? "Save Changes" : "Create Movie"}</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const styles = {
  container: {
    backgroundColor: '#0f172a',
    color: '#e2e8f0',
    minHeight: '100vh',
    width: '100%',
    fontFamily: "'Inter', 'Outfit', sans-serif",
    padding: '0',
  },
  contentWrapper: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '40px 20px',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '32px',
    background: 'linear-gradient(135deg, #1e3a8a 0%, #1e40af 50%, #7f1d1d 100%)',
    padding: '28px 40px',
    margin: '0 0 0 0',
    borderBottom: '4px solid #dc2626',
  },
  title: {
    fontSize: '2rem',
    fontWeight: 800,
    margin: '0 0 4px 0',
    color: '#ffffff',
    letterSpacing: '-0.5px',
  },
  subtitle: {
    color: '#93c5fd',
    margin: 0,
    fontSize: '0.95rem',
    fontWeight: 500,
  },
  headerActions: {
    display: 'flex',
    gap: '12px',
  },
  primaryBtn: {
    display: 'flex',
    alignItems: 'center',
    background: 'linear-gradient(135deg, #2563eb, #1d4ed8)',
    color: '#ffffff',
    border: 'none',
    padding: '11px 20px',
    borderRadius: '10px',
    cursor: 'pointer',
    fontWeight: 700,
    fontSize: '0.9rem',
    boxShadow: '0 4px 12px rgba(37, 99, 235, 0.5)',
    transition: 'transform 0.15s, box-shadow 0.15s',
    letterSpacing: '0.02em',
  },
  logoutBtn: {
    display: 'flex',
    alignItems: 'center',
    background: 'linear-gradient(135deg, #dc2626, #b91c1c)',
    color: '#ffffff',
    border: 'none',
    padding: '11px 20px',
    borderRadius: '10px',
    cursor: 'pointer',
    fontWeight: 700,
    fontSize: '0.9rem',
    boxShadow: '0 4px 12px rgba(220, 38, 38, 0.4)',
    transition: 'transform 0.15s, box-shadow 0.15s',
  },
  tableContainer: {
    backgroundColor: '#1e293b',
    border: '1px solid #334155',
    borderRadius: '16px',
    overflow: 'hidden',
    boxShadow: '0 8px 24px rgba(0, 0, 0, 0.3)',
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse',
  },
  th: {
    textAlign: 'left',
    padding: '16px 24px',
    color: '#93c5fd',
    fontWeight: 700,
    fontSize: '0.8rem',
    textTransform: 'uppercase',
    letterSpacing: '0.08em',
    borderBottom: '2px solid #dc2626',
    backgroundColor: '#0f172a',
  },
  tr: {
    borderBottom: '1px solid #1e293b',
    transition: 'background 0.15s',
  },
  td: {
    padding: '16px 24px',
    verticalAlign: 'middle',
    fontSize: '0.95rem',
    color: '#cbd5e1',
  },
  movieInfo: {
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
    fontWeight: 600,
    color: '#f1f5f9',
  },
  posterThumb: {
    width: '44px',
    height: '66px',
    objectFit: 'cover',
    borderRadius: '6px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
  },
  statusBadge: {
    padding: '5px 14px',
    borderRadius: '20px',
    fontSize: '0.78rem',
    fontWeight: 700,
    letterSpacing: '0.04em',
  },
  actions: {
    display: 'flex',
    gap: '8px',
  },
  iconBtn: {
    backgroundColor: '#1e40af',
    border: '1px solid #2563eb',
    color: '#93c5fd',
    width: '34px',
    height: '34px',
    borderRadius: '8px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    transition: 'all 0.2s',
  },
  
  // Custom Modal Styles
  modalOverlay: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(15, 23, 42, 0.6)',
    backdropFilter: 'blur(4px)',
    zIndex: 1000,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '20px',
  },
  modalContent: {
    backgroundColor: '#1e293b',
    width: '100%',
    maxWidth: '740px',
    borderRadius: '16px',
    boxShadow: '0 25px 60px rgba(0, 0, 0, 0.6)',
    overflow: 'hidden',
    display: 'flex',
    flexDirection: 'column',
    maxHeight: '90vh',
    border: '1px solid #334155',
  },
  modalHeader: {
    padding: '20px 32px',
    borderBottom: '2px solid #dc2626',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    background: 'linear-gradient(135deg, #1e3a8a, #1e40af)',
  },
  modalTitle: {
    margin: 0,
    fontSize: '1.2rem',
    fontWeight: 700,
    color: '#ffffff',
  },
  closeBtn: {
    background: 'rgba(255,255,255,0.1)',
    border: '1px solid rgba(255,255,255,0.2)',
    color: '#ffffff',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '6px',
    borderRadius: '8px',
    transition: 'background-color 0.2s',
  },
  modalBody: {
    padding: '28px 32px',
    overflowY: 'auto',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
  },
  sectionHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: '16px',
    borderBottom: '2px solid #1e40af',
    paddingBottom: '10px',
  },
  sectionTitle: {
    fontSize: '1rem',
    fontWeight: 700,
    color: '#93c5fd',
    margin: 0,
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    textTransform: 'uppercase',
    letterSpacing: '0.05em',
  },
  addSmallBtn: {
    background: 'linear-gradient(135deg, #2563eb, #1d4ed8)',
    border: 'none',
    color: '#ffffff',
    padding: '5px 12px',
    borderRadius: '6px',
    fontSize: '0.8rem',
    fontWeight: 700,
    cursor: 'pointer',
    boxShadow: '0 2px 8px rgba(37, 99, 235, 0.4)',
  },
  formRow: {
    display: 'flex',
    gap: '20px',
  },
  formGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '6px',
    flex: 1,
  },
  label: {
    color: '#93c5fd',
    fontSize: '0.8rem',
    fontWeight: 700,
    textTransform: 'uppercase',
    letterSpacing: '0.05em',
  },
  input: {
    backgroundColor: '#0f172a',
    border: '1px solid #334155',
    color: '#e2e8f0',
    padding: '10px 14px',
    borderRadius: '8px',
    outline: 'none',
    fontSize: '0.95rem',
    fontFamily: 'inherit',
    transition: 'border-color 0.2s',
  },
  select: {
    backgroundColor: '#0f172a',
    border: '1px solid #334155',
    color: '#e2e8f0',
    padding: '10px 14px',
    borderRadius: '8px',
    outline: 'none',
    fontSize: '0.95rem',
    fontFamily: 'inherit',
  },
  textarea: {
    backgroundColor: '#0f172a',
    border: '1px solid #334155',
    color: '#e2e8f0',
    padding: '10px 14px',
    borderRadius: '8px',
    outline: 'none',
    fontSize: '0.95rem',
    fontFamily: 'inherit',
    resize: 'vertical',
  },
  arrayRow: {
    display: 'flex',
    gap: '10px',
    alignItems: 'center',
    backgroundColor: '#0f172a',
    padding: '12px',
    borderRadius: '10px',
    border: '1px solid #1e3a8a',
  },
  arrayInput: {
    flex: 1,
    backgroundColor: '#1e293b',
    border: '1px solid #334155',
    color: '#e2e8f0',
    padding: '8px 12px',
    borderRadius: '6px',
    outline: 'none',
    fontSize: '0.85rem',
    fontFamily: 'inherit',
  },
  removeRowBtn: {
    background: 'rgba(220, 38, 38, 0.15)',
    border: '1px solid #dc2626',
    color: '#f87171',
    cursor: 'pointer',
    padding: '6px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: '6px',
    transition: 'background-color 0.2s',
  },
  emptyText: {
    fontSize: '0.85rem',
    color: '#475569',
    fontStyle: 'italic',
    margin: 0,
  },
  formActions: {
    display: 'flex',
    justifyContent: 'flex-end',
    gap: '12px',
    marginTop: '12px',
    paddingTop: '24px',
    borderTop: '1px solid #1e3a8a',
  },
  cancelBtn: {
    backgroundColor: 'transparent',
    color: '#94a3b8',
    border: '1px solid #334155',
    padding: '10px 24px',
    borderRadius: '8px',
    cursor: 'pointer',
    fontWeight: 600,
    fontSize: '0.9rem',
  },
  submitBtn: {
    background: 'linear-gradient(135deg, #2563eb, #1d4ed8)',
    color: '#ffffff',
    border: 'none',
    padding: '10px 28px',
    borderRadius: '8px',
    cursor: 'pointer',
    fontWeight: 700,
    fontSize: '0.9rem',
    boxShadow: '0 4px 12px rgba(37, 99, 235, 0.4)',
    letterSpacing: '0.03em',
  }
};

export default AdminDashboard;
