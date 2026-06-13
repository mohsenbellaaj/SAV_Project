import React, { useState, useEffect } from 'react';
import { api } from '../api';
import { Sun, Moon, LogOut, LayoutDashboard, Wrench, FileText, Settings, Package, User } from 'lucide-react';

export default function Navbar({ onThemeToggle, isDark }) {
  const user = api.auth.getCurrentUser();
  const isAdmin = api.auth.isAdmin();

  const handleLogout = () => {
    api.auth.logout();
    window.location.href = '/login';
  };

  if (!user) return null;

  return (
    <nav className="glass-panel" style={{
      margin: '1rem',
      padding: '0.75rem 1.5rem',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      position: 'sticky',
      top: '1rem',
      zIndex: 100,
      borderRadius: 'var(--radius-md)'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
        <div style={{
          background: 'linear-gradient(135deg, var(--primary), var(--accent))',
          width: '36px',
          height: '36px',
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'white',
          fontWeight: 'bold',
          fontFamily: 'var(--font-display)',
          fontSize: '1.2rem',
          boxShadow: '0 4px 10px var(--primary-glow)'
        }}>
          A
        </div>
        <span style={{
          fontFamily: 'var(--font-display)',
          fontWeight: 800,
          fontSize: '1.25rem',
          background: 'linear-gradient(135deg, var(--primary), var(--accent))',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent'
        }}>
          AquaTherm SAV
        </span>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <span style={{
            fontSize: '0.85rem',
            padding: '0.25rem 0.75rem',
            background: isAdmin ? 'var(--accent-light)' : 'var(--primary-light)',
            color: isAdmin ? 'var(--accent)' : 'var(--primary)',
            borderRadius: 'var(--radius-full)',
            fontWeight: 'bold',
            display: 'flex',
            alignItems: 'center',
            gap: '0.25rem'
          }}>
            <User size={12} /> {isAdmin ? 'Admin' : 'Client'}
          </span>
          <span style={{ fontSize: '0.9rem', fontWeight: 600 }}>
            {user.username}
          </span>
        </div>

        <button 
          onClick={onThemeToggle} 
          className="btn btn-ghost" 
          style={{ padding: '0.5rem', borderRadius: '50%', width: '40px', height: '40px' }}
          title="Toggle Theme"
        >
          {isDark ? <Sun size={18} /> : <Moon size={18} />}
        </button>

        <button 
          onClick={handleLogout} 
          className="btn btn-danger" 
          style={{ padding: '0.5rem 1rem', fontSize: '0.85rem', gap: '0.4rem' }}
        >
          <LogOut size={16} />
          <span>Déconnexion</span>
        </button>
      </div>
    </nav>
  );
}
