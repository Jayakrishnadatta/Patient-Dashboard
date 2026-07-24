import React from 'react';
import { Home, Users, Calendar, MessageSquare, CreditCard, Settings, MoreVertical } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="logo-container" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <img src="/logo.svg" alt="Test Logo" className="logo" style={{ display: 'none' }} />
        <div style={{ display: 'flex', alignItems: 'center', gap: '5px', fontWeight: '800', fontSize: '20px', color: '#072635' }}>
          <img src="https://raw.githubusercontent.com/lucide-icons/lucide/main/icons/activity.svg" alt="Logo" width="24" height="24" />
          <span>Tech.Care</span>
        </div>
      </div>

      <div className="nav-links">
        <a href="#" className="nav-item">
          <Home size={20} />
          <span>Overview</span>
        </a>
        <a href="#" className="nav-item active">
          <Users size={20} />
          <span>Patients</span>
        </a>
        <a href="#" className="nav-item">
          <Calendar size={20} />
          <span>Schedule</span>
        </a>
        <a href="#" className="nav-item">
          <MessageSquare size={20} />
          <span>Message</span>
        </a>
        <a href="#" className="nav-item">
          <CreditCard size={20} />
          <span>Transactions</span>
        </a>
      </div>

      <div className="profile-container">
        <div className="doctor-info">
          <img src="https://i.pravatar.cc/150?img=32" alt="Dr. Jose Simmons" className="doctor-avatar" />
          <div className="doctor-text">
            <span className="doctor-name">Dr. Jose Simmons</span>
            <span className="doctor-title">General Practitioner</span>
          </div>
        </div>
        <div className="nav-actions">
          <Settings size={20} className="action-icon" />
          <MoreVertical size={20} className="action-icon" />
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
