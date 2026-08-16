import React, { createContext, useContext, useState, useEffect } from 'react';
import { useToast } from './ToastContext';
import { movies as defaultMovies } from '../data/mockData';

const AppContext = createContext(null);

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};

export const AppProvider = ({ children }) => {
  const { showToast } = useToast();

  // ── Movies (merged: mockData + admin-added/edited, minus deleted) ──
  const [movies, setMovies] = useState(() => {
    try {
      const adminMovies = JSON.parse(localStorage.getItem('cinefills_admin_movies') || '[]');
      const deletedIds = JSON.parse(localStorage.getItem('cinefills_deleted_movies') || '[]');
      // Admin movies override defaults by id; then append new ones
      const adminById = {};
      adminMovies.forEach(m => { adminById[m.id] = m; });
      const merged = defaultMovies
        .filter(m => !deletedIds.includes(m.id))
        .map(m => adminById[m.id] ? adminById[m.id] : m);
      // Append brand-new admin movies (ids not in defaultMovies)
      const defaultIds = new Set(defaultMovies.map(m => m.id));
      adminMovies
        .filter(m => !defaultIds.has(m.id) && !deletedIds.includes(m.id))
        .forEach(m => merged.push(m));
      return merged;
    } catch {
      return defaultMovies;
    }
  });

  // Load from local storage on mount
  const [wishlist, setWishlist] = useState(() => {
    const saved = localStorage.getItem('cinefills_wishlist') || localStorage.getItem('cineverse_wishlist');
    return saved ? JSON.parse(saved) : [];
  });

  const [bookings, setBookings] = useState(() => {
    const saved = localStorage.getItem('cinefills_bookings') || localStorage.getItem('cineverse_bookings');
    return saved ? JSON.parse(saved) : [];
  });

  const [userProfile, setUserProfile] = useState(() => {
    const saved = localStorage.getItem('cinefills_profile') || localStorage.getItem('cineverse_profile');
    return saved ? JSON.parse(saved) : {
      name: "Rahul Sharma",
      email: "rahul@cinefills.com",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop",
      phone: "+91 98765 43210",
      memberSince: "July 2026",
      theme: "dark"
    };
  });

  const [currentBooking, setCurrentBooking] = useState({
    movie: null,
    theatre: null,
    date: null,
    showtime: null,
    selectedSeats: [],
    subtotal: 0,
    discount: 0,
    taxes: 0,
    convenienceFee: 30,
    total: 0,
    promoApplied: null
  });

  // Persist to local storage
  useEffect(() => {
    localStorage.setItem('cinefills_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    localStorage.setItem('cinefills_bookings', JSON.stringify(bookings));
  }, [bookings]);

  useEffect(() => {
    localStorage.setItem('cinefills_profile', JSON.stringify(userProfile));
  }, [userProfile]);

  // Actions
  const addMovie = (movie) => {
    const adminMovies = JSON.parse(localStorage.getItem('cinefills_admin_movies') || '[]');
    const updated = [...adminMovies, movie];
    localStorage.setItem('cinefills_admin_movies', JSON.stringify(updated));
    setMovies(prev => [...prev, movie]);
    showToast(`"${movie.title}" added successfully!`, 'success');
  };

  const updateMovie = (updatedMovie) => {
    const adminMovies = JSON.parse(localStorage.getItem('cinefills_admin_movies') || '[]');
    const idx = adminMovies.findIndex(m => m.id === updatedMovie.id);
    let updated;
    if (idx >= 0) {
      updated = adminMovies.map(m => m.id === updatedMovie.id ? updatedMovie : m);
    } else {
      updated = [...adminMovies, updatedMovie];
    }
    localStorage.setItem('cinefills_admin_movies', JSON.stringify(updated));
    setMovies(prev => prev.map(m => m.id === updatedMovie.id ? updatedMovie : m));
    showToast(`"${updatedMovie.title}" updated!`, 'success');
  };

  const deleteMovie = (movieId, movieTitle) => {
    const deletedIds = JSON.parse(localStorage.getItem('cinefills_deleted_movies') || '[]');
    localStorage.setItem('cinefills_deleted_movies', JSON.stringify([...deletedIds, movieId]));
    const adminMovies = JSON.parse(localStorage.getItem('cinefills_admin_movies') || '[]');
    localStorage.setItem('cinefills_admin_movies', JSON.stringify(adminMovies.filter(m => m.id !== movieId)));
    setMovies(prev => prev.filter(m => m.id !== movieId));
    showToast(`"${movieTitle}" deleted.`, 'info');
  };

  const toggleWishlist = (movieId, movieTitle) => {
    if (wishlist.includes(movieId)) {
      setWishlist(prev => prev.filter(id => id !== movieId));
      showToast(`Removed "${movieTitle}" from wishlist`, 'info');
    } else {
      setWishlist(prev => [...prev, movieId]);
      showToast(`Added "${movieTitle}" to wishlist`, 'success');
    }
  };

  const startBooking = (movie) => {
    setCurrentBooking({
      movie,
      theatre: null,
      date: null,
      showtime: null,
      selectedSeats: [],
      subtotal: 0,
      discount: 0,
      taxes: 0,
      convenienceFee: 30,
      total: 0,
      promoApplied: null
    });
  };

  const updateBookingTheatre = (theatre, date, showtime) => {
    setCurrentBooking(prev => ({
      ...prev,
      theatre,
      date,
      showtime,
      selectedSeats: [],
      subtotal: 0,
      discount: 0,
      taxes: 0,
      total: 0,
      promoApplied: null
    }));
  };

  const updateSelectedSeats = (seats) => {
    const subtotal = seats.reduce((sum, seat) => sum + seat.price, 0);
    const taxes = parseFloat((subtotal * 0.18).toFixed(2)); // 18% GST
    const convFee = seats.length > 0 ? 30 : 0; // ₹30 per booking
    
    let discount = 0;
    if (currentBooking.promoApplied === 'CINEVIP20') {
      discount = parseFloat((subtotal * 0.20).toFixed(2)); // 20% off tickets
    }

    const total = parseFloat((subtotal - discount + taxes + convFee).toFixed(2));

    setCurrentBooking(prev => ({
      ...prev,
      selectedSeats: seats,
      subtotal,
      taxes,
      convenienceFee: convFee,
      discount,
      total
    }));
  };

  const applyPromoCode = (code) => {
    if (code.toUpperCase() === 'CINEVIP20') {
      if (currentBooking.subtotal === 0) {
        showToast("Please select seats before applying a promo code.", 'error');
        return false;
      }
      
      const discount = parseFloat((currentBooking.subtotal * 0.20).toFixed(2));
      const total = parseFloat((currentBooking.subtotal - discount + currentBooking.taxes + currentBooking.convenienceFee).toFixed(2));
      
      setCurrentBooking(prev => ({
        ...prev,
        promoApplied: 'CINEVIP20',
        discount,
        total
      }));
      showToast("Promo code CINEVIP20 applied! 20% ticket discount.", "success");
      return true;
    } else {
      showToast("Invalid promo code. Try CINEVIP20", "error");
      return false;
    }
  };

  const removePromoCode = () => {
    const total = parseFloat((currentBooking.subtotal + currentBooking.taxes + currentBooking.convenienceFee).toFixed(2));
    setCurrentBooking(prev => ({
      ...prev,
      promoApplied: null,
      discount: 0,
      total
    }));
    showToast("Promo code removed", "info");
  };

  const completeBooking = (paymentMethod) => {
    const bookingId = "CV-" + Math.floor(100000 + Math.random() * 90000);
    const newBooking = {
      id: bookingId,
      movie: currentBooking.movie,
      theatre: currentBooking.theatre,
      date: currentBooking.date,
      showtime: currentBooking.showtime,
      seats: currentBooking.selectedSeats.map(s => s.id),
      totalAmount: currentBooking.total,
      paymentMethod,
      timestamp: new Date().toLocaleString(),
      qrCode: `CINEFILLS-${bookingId}-${currentBooking.movie.id}`
    };

    setBookings(prev => [newBooking, ...prev]);
    showToast("Booking Confirmed! Enjoy your movie.", "success");
    return newBooking;
  };

  const updateProfile = (updatedProfile) => {
    setUserProfile(prev => ({
      ...prev,
      ...updatedProfile
    }));
    showToast("Profile settings updated", "success");
  };

  return (
    <AppContext.Provider value={{
      movies,
      wishlist,
      bookings,
      userProfile,
      currentBooking,
      addMovie,
      updateMovie,
      deleteMovie,
      toggleWishlist,
      startBooking,
      updateBookingTheatre,
      updateSelectedSeats,
      applyPromoCode,
      removePromoCode,
      completeBooking,
      updateProfile
    }}>
      {children}
    </AppContext.Provider>
  );
};
