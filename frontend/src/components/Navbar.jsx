// Navbar.jsx - TODO: Implement functionality
import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { 
  LayoutDashboard, PenTool, Clock, LogOut, 
  Menu, X, Sparkles, User 
} from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
    setMobileOpen(false);
  };

  const navLinks = [
    { path: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { path: '/editor', label: 'New Diagram', icon: PenTool },
    { path: '/history', label: 'History', icon: Clock },
  ];

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <Link to={user ? '/dashboard' : '/'} className="navbar-brand">
          <Sparkles size={24} />
          <span>UML<strong>AI</strong></span>
        </Link>

        {user && (
          <>
            <div className={`navbar-links ${mobileOpen ? 'open' : ''}`}>
              {navLinks.map(({ path, label, icon: Icon }) => (
                <Link
                  key={path}
                  to={path}
                  className={`nav-link ${location.pathname === path ? 'active' : ''}`}
                  onClick={() => setMobileOpen(false)}
                >
                  <Icon size={18} />
                  <span>{label}</span>
                </Link>
              ))}
              <div className="nav-divider" />
              <div className="nav-user">
                <User size={16} />
                <span>{user.name}</span>
              </div>
              <button className="btn btn-ghost btn-sm" onClick={handleLogout}>
                <LogOut size={16} />
                <span>Logout</span>
              </button>
            </div>

            <button
              className="mobile-toggle"
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </>
        )}

        {!user && (
          <div className="navbar-links">
            <Link to="/login" className="btn btn-ghost btn-sm">Log in</Link>
            <Link to="/register" className="btn btn-primary btn-sm">Sign up</Link>
          </div>
        )}
      </div>

      <style>{`
        .navbar {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          height: 70px;
          background: rgba(15, 23, 42, 0.9);
          backdrop-filter: blur(12px);
          border-bottom: 1px solid var(--border);
          z-index: 1000;
        }
        .navbar-inner {
          max-width: 1400px;
          margin: 0 auto;
          height: 100%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 24px;
        }
        .navbar-brand {
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: 20px;
          color: var(--text-primary);
        }
        .navbar-brand svg { color: var(--primary); }
        .navbar-brand strong { color: var(--primary); }
        .navbar-links {
          display: flex;
          align-items: center;
          gap: 8px;
        }
        .nav-link {
          display: flex;
          align-items: center;
          gap: 6px;
          padding: 8px 14px;
          border-radius: var(--radius-sm);
          font-size: 14px;
          font-weight: 500;
          color: var(--text-secondary);
          transition: all 0.2s;
        }
        .nav-link:hover { color: var(--text-primary); background: var(--bg-tertiary); }
        .nav-link.active { color: var(--primary); background: rgba(99,102,241,0.1); }
        .nav-divider {
          width: 1px;
          height: 24px;
          background: var(--border);
          margin: 0 8px;
        }
        .nav-user {
          display: flex;
          align-items: center;
          gap: 6px;
          padding: 6px 12px;
          font-size: 13px;
          color: var(--text-secondary);
          background: var(--bg-tertiary);
          border-radius: 20px;
        }
        .mobile-toggle {
          display: none;
          background: none;
          color: var(--text-primary);
        }
        @media (max-width: 768px) {
          .navbar { height: 60px; }
          .mobile-toggle { display: block; }
          .navbar-links {
            display: none;
            position: absolute;
            top: 60px;
            left: 0;
            right: 0;
            flex-direction: column;
            padding: 16px;
            background: var(--bg-secondary);
            border-bottom: 1px solid var(--border);
            gap: 4px;
          }
          .navbar-links.open { display: flex; }
          .nav-link { width: 100%; padding: 12px 16px; }
          .nav-divider { width: 100%; height: 1px; margin: 8px 0; }
        }
      `}</style>
    </nav>
  );
};

export default Navbar;