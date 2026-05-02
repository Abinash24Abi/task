import React from 'react';
import { FaRobot, FaChartLine, FaLeaf } from 'react-icons/fa';

function Navbar({ activeTab, setActiveTab }) {
  return (
    <nav className="navbar navbar-expand-lg">
      <div className="container">
        <a className="navbar-brand" href="#" onClick={(e) => e.preventDefault()}>
          <FaLeaf className="brand-icon" />
          <span>Plant Green AI</span>
        </a>
        <div className="nav-buttons">
          <button
            className={`nav-btn ${activeTab === 'chatbot' ? 'active' : ''}`}
            onClick={() => setActiveTab('chatbot')}
          >
            <FaRobot className="nav-icon" />
            <span>AI Assistant</span>
          </button>
          <button
            className={`nav-btn ${activeTab === 'dashboard' ? 'active' : ''}`}
            onClick={() => setActiveTab('dashboard')}
          >
            <FaChartLine className="nav-icon" />
            <span>Live Dashboard</span>
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;