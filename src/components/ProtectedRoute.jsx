import React, { useContext } from 'react';
import { Navigate } from 'react-router-dom';
import { CineverseContext } from '../context/CineverseContext.jsx';

const ProtectedRoute = ({ children, allowedRoles }) => {
  const { currentUser } = useContext(CineverseContext);

  if (!currentUser) {
    // If not logged in, redirect to login page
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(currentUser.role)) {
    // If logged in but doesn't have the required role, redirect to appropriate home
    if (currentUser.role === 'ADMIN') return <Navigate to="/admin" replace />;
    if (currentUser.role === 'THEATRE_OWNER') return <Navigate to="/owner" replace />;
    return <Navigate to="/" replace />;
  }

  // Authorized
  return children;
};

export default ProtectedRoute;
