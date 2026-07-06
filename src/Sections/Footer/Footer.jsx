import React, { useState } from "react";
import "./Footer.css";
import { Mail, Phone } from "lucide-react";
import {
  FaInstagram,
  FaYoutube,
  FaFacebookF,
  FaLinkedinIn,
} from "react-icons/fa";

import logo from "../../assets/images/darshan_logo.png";

const Footer = () => {
  const [email, setEmail] = useState("");

  const handleSubscribe = (e) => {
    e.preventDefault();
    alert(`Subscribed with: ${email}`);
    setEmail("");
  };

  return (
    <footer className="footer-section">
      {/* Divider */}
      <div className="footer-divider-main"></div>

      {/* Footer Grid */}
      <div className="footer-grid">
        {/* ================= Brand Column ================= */}
        <div className="footer-col brand-col">
          <div className="footer-logo-box">
            <div className="logo-area">
              <img
                src={logo}
                alt="Darshan Production"
                className="Navbar-logo"
              />
            </div>

            <div>
              <h3 className="brand-title">DARSHAN</h3>
              <p className="brand-subtitle">PRODUCTION</p>
            </div>
          </div>
        </div>

        {/* ================= Quick Links ================= */}
        <div className="footer-col">
          <h4 className="col-heading">QUICK LINKS</h4>

          <div className="split-links-wrapper">
            <ul className="footer-links">
              <li>
                <a href="#home">Home</a>
              </li>

              <li>
                <a href="#movies">Movies</a>
              </li>

              <li>
                <a href="#nataks">Nataks</a>
              </li>
            </ul>

            <ul className="footer-links">
              <li>
                <a href="#ventures">Ventures</a>
              </li>

              <li>
                <a href="#contact">Contact</a>
              </li>
            </ul>
          </div>
        </div>

        {/* ================= Follow Us ================= */}
        <div className="footer-col contact-col">
          <h4 className="col-heading">FOLLOW US</h4>

          <div className="footer-social-icons">
            <a
              href="https://www.facebook.com/DarshanProductions/photos/"
              className="social-icon-circle"
              aria-label="Facebook"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaFacebookF size={14} />
            </a>

            <a
              href="https://www.instagram.com/darshan_production/"
              className="social-icon-circle"
              aria-label="Instagram"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaInstagram size={14} />
            </a>

            <a
              href="https://www.youtube.com/channel/UCBYe0BD-hgI5jSFL3ufhjWQ"
              className="social-icon-circle"
              aria-label="YouTube"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaYoutube size={14} />
            </a>

            <a
              href="https://in.linkedin.com/in/aashish-jain-5a3662170"
              className="social-icon-circle"
              aria-label="LinkedIn"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaLinkedinIn size={14} />
            </a>
          </div>

          {/* Contact Information */}
          <div className="contact-meta">
            <a
              href="mailto:info@darshanproduction.com"
              className="contact-meta-item"
            >
              <span className="contact-icon">
                <Mail size={14} />
              </span>
              info@darshanproduction.com
            </a>

            <a
              href="tel:+919876543210"
              className="contact-meta-item"
            >
              <span className="contact-icon">
                <Phone size={14} />
              </span>
              +91 98765 43210
            </a>
          </div>
        </div>
      </div>

      {/* ================= Bottom Bar ================= */}
      <div className="footer-bottom-bar">
        <div className="footer-bottom-container">
          <p className="copyright-text">
            © 2026 Darshan Production. All Rights Reserved.
          </p>

          <div className="legal-links">
            <a href="#privacy">Privacy Policy</a>
            <span className="legal-divider">|</span>
            <a href="#terms">Terms & Conditions</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;