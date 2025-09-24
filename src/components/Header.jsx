import React from "react";
import { NavLink } from "react-router-dom";
import "../App.css"

export const Header = () => {
  return (
    <header className="header">
      <div className="container">
        <nav className="navbar">
          <ul className="nav-list">
            <li className="nav-item">
              <NavLink to="/">Home</NavLink>
            </li>
            <li className="nav-item">
              <NavLink to="/aboutus">AboutUs</NavLink>
            </li>
            <li className="nav-item">
              <NavLink to="/Domestic">Domestic</NavLink>
            </li>
            <li className="nav-item">
              <NavLink to="/International">International</NavLink>
            </li>
            <li className="nav-item">
              <NavLink to="/Place">Place</NavLink>
            </li>
            <li className="nav-item">
              <NavLink to="/Packages">Packages</NavLink>
            </li>
            <li className="nav-item">
              <NavLink to="/ContactUs">ContactUs</NavLink>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
};