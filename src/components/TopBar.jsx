import React from 'react';
import { Link } from 'react-router-dom';

const TopBar = () => {
  return (
    <div className="top-bar">
      <div className="container top-bar-inner">
        <div className="top-bar-left">
          <span className="date">6 MAR 2026</span>
          <Link to="/advertise">MD Brand Connect</Link>
          <Link to="/webinars">Webinars</Link>
          <Link to="/vaccine-hub">Vaccine Hub</Link>
          <a href="#">MDTV</a>
          <a href="#" className="fact-check-badge">Fact Check</a>
          <Link to="/health-dialogues">Health Dialogues</Link>
        </div>
        <div className="top-bar-right">
          <Link to="/register">Register</Link>
          <Link to="/login">Login</Link>
        </div>
      </div>
    </div>
  );
};

export default TopBar;
