import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { auth } from './firebase';
import Login from './components/Login';
import Dashboard from './components/Dashboard';

// Sign Out Button Component
const SignOutButton = ({ onSignOut }) => (
  <button
    onClick={onSignOut}
    style={{
      position: 'fixed',
      top: '20px',
      right: '20px',
      background: 'rgba(255, 255, 255, 0.9)',
      color: '#333',
      border: '2px solid #667eea',
      borderRadius: '10px',
      padding: '10px 20px',
      fontSize: '0.9rem',
      fontWeight: '600',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      zIndex: 1000,
      backdropFilter: 'blur(10px)'
    }}
    onMouseOver={(e) => {
      e.target.style.background = '#667eea';
      e.target.style.color = 'white';
      e.target.style.transform = 'translateY(-2px)';
    }}
    onMouseOut={(e) => {
      e.target.style.background = 'rgba(255, 255, 255, 0.9)';
      e.target.style.color = '#333';
      e.target.style.transform = 'translateY(0)';
    }}
  >
    Sign Out
  </button>
);

// Loading Component
const LoadingScreen = () => (
  <div style={{
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    height: '100vh',
    fontSize: '1.2rem',
    color: '#666'
  }}>
    Loading...
  </div>
);

// Dashboard Page Component
const DashboardPage = ({ user, onSignOut }) => (
  <div style={{ position: 'relative' }}>
    <Dashboard user={user} />
    <SignOutButton onSignOut={onSignOut} />
  </div>
);

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const handleSignOut = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      console.error('Error signing out:', error);
    }
  };

  if (loading) {
    return <LoadingScreen />;
  }

  return (
    <Router>
      <Routes>
        <Route 
          path="/" 
          element={<Login />} 
        />
        <Route 
          path="/dashboard" 
          element={
            <DashboardPage 
              user={user} 
              onSignOut={handleSignOut} 
            />
          } 
        />
        <Route 
          path="*" 
          element={<Navigate to="/" replace />} 
        />
      </Routes>
    </Router>
  );
}

export default App;