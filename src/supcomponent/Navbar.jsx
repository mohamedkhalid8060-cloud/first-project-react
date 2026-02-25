import React from "react";
import { NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg fixed-top"
         style={{ backgroundColor: "#2C3E50" }}>

      <div className="container">

        {/* Logo + Title */}
        <NavLink 
          to="/" 
          className="navbar-brand text-white fw-bold fs-3"
        >
          <i className="fa-solid fa-star me-2"></i>
          START FRAMEWORK
        </NavLink>

        {/* Toggle Button */}
        <button
          className="navbar-toggler bg-white"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Links */}
        <div className="collapse navbar-collapse justify-content-end" id="navbarNav">
          <ul className="navbar-nav">

            <li className="nav-item mx-2">
              <NavLink
                to="/about"
                className={({ isActive }) =>
                  isActive
                    ? "nav-link text-white fw-bold active"
                    : "nav-link text-white"
                }
              >
                ABOUT
              </NavLink>
            </li>

            <li className="nav-item mx-2">
              <NavLink
                to="/portfolio"
                className={({ isActive }) =>
                  isActive
                    ? "nav-link text-white fw-bold active"
                    : "nav-link text-white"
                }
              >
                PORTFOLIO
              </NavLink>
            </li>

            <li className="nav-item mx-2">
              <NavLink
                to="/contact"
                className={({ isActive }) =>
                  isActive
                    ? "nav-link text-white fw-bold active"
                    : "nav-link text-white"
                }
              >
                CONTACT
              </NavLink>
            </li>

          </ul>
        </div>

      </div>
    </nav>
  );
}
  
  

    

