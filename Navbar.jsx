import React from "react";
import { Link } from "react-router-dom";
import "./NavBar.css";

const NavBar = () => {
  return (
    <nav className="navbar">
      <div className="navbar-logo">Healthy Habits</div>
      <ul className="navbar-links">
        <li>
          <Link to="/">Use Case 1</Link>
        </li>
        <li>
          <Link to="/healthy-habits/usecase">Use Case</Link>
        </li>
        <li>
          <Link to="/healthy-habits/info">Info</Link>
        </li>
        <li>
          <Link to="/healthy-habits/healthy-eating">Healthy Eating</Link>
        </li>
      </ul>
    </nav>
  );
};

export default NavBar;
