import React, { useState } from "react";
import { Menu, X } from "lucide-react";
import "./Navbar.css";
import logo from "../../assets/images/darshan_logo.png";

const Navbar = () => {
  const [activeLink, setActiveLink] = useState("HOME");
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    "HOME",
    "MOVIES",
    "NATAKS",
    "VENTURES",
    "FOUNDER",
    "CONTACT",
  ];

  return (
    <header>
      <div className="main-nav-container">
        {/* Logo */}
        <div className="logo-area">
          <img
            src={logo}
            alt="Darshan Production"
            className="Navbar-logo"
          />

          <div className="logo-text">
            <h1>DARSHAN</h1>
            <p className="subtitle">PRODUCTION</p>
          </div>
        </div>

        {/* Desktop & Mobile Navigation */}
        <nav className={`nav-links ${menuOpen ? "open" : ""}`}>
          {navLinks.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              onClick={() => {
                setActiveLink(link);
                setMenuOpen(false);
              }}
              className={`nav-item ${
                activeLink === link ? "active" : "inactive"
              }`}
            >
              {link}
            </a>
          ))}

          {/* Mobile CTA */}
          <a
            href="#contact"
            className="mobile-cta-button"
            onClick={() => setMenuOpen(false)}
          >
            GET IN TOUCH
          </a>
        </nav>

        {/* Desktop CTA */}
        <a href="#contact" className="cta-button">
          GET IN TOUCH
        </a>

        {/* Hamburger */}
        <button
          className="menu-btn"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>
    </header>
  );
};

export default Navbar;