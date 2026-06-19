import React, { useContext } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { CineverseContext } from './context/CineverseContext.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';

// Auth Pages
import Login from './pages/auth/Login.jsx';
import Register from './pages/auth/Register.jsx';

// User (Customer) Pages
import Dashboard from './pages/user/Dashboard.jsx';
import MovieDetails from './pages/user/MovieDetails.jsx';
import SelectShowtime from './pages/user/SelectShowtime.jsx';
import SeatSelection from './pages/user/SeatSelection.jsx';
import BookingSummary from './pages/user/BookingSummary.jsx';

// Theatre Owner Pages
import OwnerDashboard from './pages/owner/OwnerDashboard.jsx';
import AddMovie from './pages/owner/AddMovie.jsx';

// Admin Pages
import AdminDashboard from './pages/admin/AdminDashboard.jsx';

function App() {
  const { currentUser, logoutUser } = useContext(CineverseContext);

  return (
    <Router>
      <div className="min-h-screen bg-slate-900 text-slate-100 antialiased">
        {/* Global Navigation Header */}
        <header className="bg-slate-800/50 backdrop-blur-md sticky top-0 z-50 border-b border-slate-800 p-4">
          <div className="max-w-7xl mx-auto flex justify-between items-center">
            <Link to={currentUser?.role === 'ADMIN' ? '/admin' : currentUser?.role === 'THEATRE_OWNER' ? '/owner' : '/'} className="text-2xl font-black text-blue-500 tracking-wider hover:text-blue-400 transition-colors">
              CINEVERSE
            </Link>
            <nav className="flex items-center space-x-5">
              
              {!currentUser && (
                <>
                  <Link to="/" className="text-sm font-medium text-slate-300 hover:text-white transition-colors">
                    Catalog
                  </Link>
                  <Link to="/login" className="text-sm font-medium text-slate-300 hover:text-white transition-colors">
                    Login
                  </Link>
                  <Link to="/register" className="bg-blue-600 px-4 py-2 rounded-lg text-sm font-bold hover:bg-blue-500 transition-colors shadow-md shadow-blue-600/10">
                    Sign Up
                  </Link>
                </>
              )}

              {currentUser && currentUser.role === 'ADMIN' && (
                <Link to="/admin" className="text-sm font-bold text-purple-400 hover:text-purple-300 transition-colors">
                  Admin Dashboard
                </Link>
              )}

              {currentUser && currentUser.role === 'THEATRE_OWNER' && (
                <Link to="/owner" className="text-sm font-bold text-yellow-500 hover:text-yellow-400 transition-colors">
                  Partner Dashboard
                </Link>
              )}

              {currentUser && currentUser.role === 'USER' && (
                <Link to="/" className="text-sm font-medium text-slate-300 hover:text-white transition-colors">
                  Catalog
                </Link>
              )}

              {currentUser && (
                <button onClick={logoutUser} className="text-sm font-medium text-red-400 hover:text-red-300 transition-colors ml-4">
                  Logout ({currentUser.name})
                </button>
              )}
            </nav>
          </div>
        </header>

        {/* Main Content Viewport */}
        <main className="py-6">
          <Routes>
            {/* Public/Auth Routes */}
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            
            {/* User Routes (also accessible to unauthenticated guests to view catalog) */}
            <Route path="/" element={<Dashboard />} />
            <Route path="/movie/:id" element={<MovieDetails />} />
            
            {/* Protected User Routes */}
            <Route path="/book/:id" element={
              <ProtectedRoute allowedRoles={['USER']}>
                <SelectShowtime />
              </ProtectedRoute>
            } />
            <Route path="/seats" element={
              <ProtectedRoute allowedRoles={['USER']}>
                <SeatSelection />
              </ProtectedRoute>
            } />
            <Route path="/summary" element={
              <ProtectedRoute allowedRoles={['USER']}>
                <BookingSummary />
              </ProtectedRoute>
            } />
            
            {/* Theatre Owner Routes */}
            <Route path="/owner" element={
              <ProtectedRoute allowedRoles={['THEATRE_OWNER']}>
                <OwnerDashboard />
              </ProtectedRoute>
            } />
            <Route path="/owner/add-movie" element={
              <ProtectedRoute allowedRoles={['THEATRE_OWNER']}>
                <AddMovie />
              </ProtectedRoute>
            } />

            {/* Admin Routes */}
            <Route path="/admin" element={
              <ProtectedRoute allowedRoles={['ADMIN']}>
                <AdminDashboard />
              </ProtectedRoute>
            } />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;