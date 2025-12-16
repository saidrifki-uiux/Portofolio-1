// components/Footer.jsx
import React from "react";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        
        {/* MAIN BRANDING */}
        <div className="footer-brand">
          <h2 className="footer-title">SAID RIFKY</h2>
          <p className="footer-tagline">
            UI Designer & Frontend Enthusiast crafting modern web experiences.
          </p>
        </div>

        {/* LINKS SECTION */}
        <div className="footer-sections">
          <div className="footer-section">
            <h4 className="section-title">Navigation</h4>
            <div className="links-grid">
              <a href="#home" className="footer-link">Home</a>
              <a href="#about" className="footer-link">About</a>
              <a href="#projects" className="footer-link">Projects</a>
              <a href="#contact" className="footer-link">Contact</a>
            </div>
          </div>

          <div className="footer-section">
            <h4 className="section-title">Connect</h4>
            <div className="links-grid">
              <a href="#" className="footer-link">Instagram</a>
              <a href="#" className="footer-link">LinkedIn</a>
              <a href="#" className="footer-link">GitHub</a>
              <a href="mailto:said.rifky@example.com" className="footer-link">Email</a>
            </div>
          </div>
        </div>

      </div>

      {/* COPYRIGHT */}
      <div className="footer-bottom">
        <div className="copyright">
          © {new Date().getFullYear()} SAID RIFKY — Built with Personality
        </div>
      </div>
    </footer>
  );
}