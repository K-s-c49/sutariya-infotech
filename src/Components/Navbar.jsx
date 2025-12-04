import React, { useState } from "react";
import "./Navbar.css";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <header className="nav-header">
      <div className="nav-wrapper">
        <nav className="nav-bar">

          {/* LOGO */}
          <div className="nav-logo">
            <img src="./images/SI-White.png" alt="Logo" />
          </div>

          {/* RIGHT SIDE */}
          <div className="nav-right">

            {/* MENU */}
            <div className={`nav-menu-box ${open ? "active" : ""}`}>
              <ul className="nav-menu">
                <li><Link to="/">Home</Link></li>
                <li><Link to="/about">About Us</Link></li>
                <li><Link to="/portfolios">Portfolios</Link></li>
                <li><Link to="/services">Services</Link></li>
                <li><Link to="/blog">Blog</Link></li>
                <li><Link to="/contact">Contact</Link></li>
              </ul>
            </div>

            {/* ACTIONS */}
            <div className="nav-actions">
              <button className="nav-search-btn">
                <i className="bi bi-search"></i>
              </button>
              <a className="nav-quote-btn">Get A Quote</a>
            </div>

            {/* HAMBURGER */}
            <button
              className={`nav-toggle ${open ? "open" : ""}`}
              onClick={() => setOpen(!open)}
            >
              <span></span>
              <span></span>
              <span></span>
            </button>

          </div>

        </nav>
      </div>
    </header>
  );
};

export default Navbar;
