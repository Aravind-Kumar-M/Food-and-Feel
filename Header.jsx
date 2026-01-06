import React from 'react';
import { Link } from 'react-router-dom';
import './Header.css';

function Header() {
  return (
    <nav className="header">
      <div className="logo">Good Habits for Kids</div>
      <ul className="nav-links">
        <li><Link to="/">Use Case</Link></li>
        <li><Link to="/info">Info</Link></li>
        <li><Link to="/healthy">Healthy Eating</Link></li>
      </ul>
    </nav>
  );
}

export default Header;
