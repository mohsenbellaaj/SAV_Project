import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Chatbot from './components/Chatbot';
import Login from './pages/Login';
import Register from './pages/Register';
import ClientDashboard from './pages/ClientDashboard';
import AdminDashboard from './pages/AdminDashboard';
import { api } from './api';

export default function App() {
  const [page, setPage] = useState('login');
  const [isDark, setIsDark] = useState(true); // Default dark mode

  // Manage body class for theme
  useEffect(() => {
    if (isDark) {
      document.body.classList.add('dark');
    } else {
      document.body.classList.remove('dark');
    }
  }, [isDark]);

  // Auth routing check on launch
  useEffect(() => {
    if (api.auth.isAuthenticated()) {
      setPage('dashboard');
    } else {
      setPage('login');
    }
  }, []);

  const handleThemeToggle = () => {
    setIsDark(!isDark);
  };

  const renderPage = () => {
    switch (page) {
      case 'login':
        return <Login onNavigate={setPage} />;
      case 'register':
        return <Register onNavigate={setPage} />;
      case 'dashboard':
        return api.auth.isAdmin() ? <AdminDashboard /> : <ClientDashboard />;
      default:
        return <Login onNavigate={setPage} />;
    }
  };

  const showNavbarAndChatbot = page === 'dashboard' && api.auth.isAuthenticated();
  const isClientUser = showNavbarAndChatbot && !api.auth.isAdmin();

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {showNavbarAndChatbot && (
        <Navbar onThemeToggle={handleThemeToggle} isDark={isDark} />
      )}
      
      <main style={{ flex: 1 }}>
        {renderPage()}
      </main>

      {isClientUser && <Chatbot />}
    </div>
  );
}
