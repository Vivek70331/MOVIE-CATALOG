import React, { createContext, useState, useEffect } from 'react';
import { mockMovies, mockTheatres } from '../utils/mockData.js';

export const CineverseContext = createContext();

export const CineverseProvider = ({ children }) => {
  // --- Core Data ---
  const [movies, setMovies] = useState(() => {
    try {
      const saved = localStorage.getItem('cineverse_movies');
      return saved ? JSON.parse(saved) : mockMovies;
    } catch { return mockMovies; }
  });

  const [theatres, setTheatres] = useState(() => {
    try {
      const saved = localStorage.getItem('cineverse_theatres');
      return saved ? JSON.parse(saved) : mockTheatres;
    } catch { return mockTheatres; }
  });

  const [bookings, setBookings] = useState(() => {
    try {
      const saved = localStorage.getItem('cineverse_bookings');
      return saved ? JSON.parse(saved) : [];
    } catch { return []; }
  });

  // --- Auth Data ---
  const [users, setUsers] = useState(() => {
    try {
      const saved = localStorage.getItem('cineverse_users');
      return saved ? JSON.parse(saved) : [];
    } catch { return []; }
  });

  const [currentUser, setCurrentUser] = useState(() => {
    try {
      const saved = localStorage.getItem('cineverse_current_user');
      return saved ? JSON.parse(saved) : null;
    } catch { return null; }
  });

  // --- Effects for LocalStorage ---
  useEffect(() => {
    localStorage.setItem('cineverse_movies', JSON.stringify(movies));
  }, [movies]);

  useEffect(() => {
    localStorage.setItem('cineverse_theatres', JSON.stringify(theatres));
  }, [theatres]);

  useEffect(() => {
    localStorage.setItem('cineverse_bookings', JSON.stringify(bookings));
  }, [bookings]);

  useEffect(() => {
    localStorage.setItem('cineverse_users', JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('cineverse_current_user', JSON.stringify(currentUser));
    } else {
      localStorage.removeItem('cineverse_current_user');
    }
  }, [currentUser]);

  // --- Methods ---
  const addMovie = (movie) => {
    setMovies([...movies, { ...movie, id: Date.now().toString() }]);
  };

  const removeMovie = (id) => {
    setMovies(movies.filter(m => m.id !== id));
  };

  const addBooking = (booking) => {
    setBookings([...bookings, { ...booking, id: Date.now().toString() }]);
  };

  // Auth Methods
  const registerUser = (userData) => {
    const cleanEmail = userData.email?.trim().toLowerCase();
    const userExists = users.find(u => u.email === cleanEmail);
    if (userExists) {
      return { success: false, message: 'Email already registered' };
    }
    const newUser = { ...userData, email: cleanEmail, id: Date.now().toString() };
    setUsers(prev => [...prev, newUser]);
    return { success: true };
  };

  const loginUser = (email, password) => {
    const cleanEmail = email?.trim().toLowerCase();
    const user = users.find(u => u.email?.trim().toLowerCase() === cleanEmail && u.password === password);
    if (user) {
      setCurrentUser(user);
      return { success: true, role: user.role };
    }
    return { success: false, message: 'invalid id or pass error' };
  };

  const logoutUser = () => {
    setCurrentUser(null);
  };

  return (
    <CineverseContext.Provider value={{ 
      movies, setMovies, addMovie, removeMovie, 
      theatres, setTheatres, 
      bookings, addBooking,
      users, currentUser, registerUser, loginUser, logoutUser
    }}>
      {children}
    </CineverseContext.Provider>
  );
};

