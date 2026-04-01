import React from "react";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <h3>LearnHub</h3>
      <p>Learn anything, anytime, anywhere 🚀</p>

      <div className="footer-links">
        <span>About</span>
        <span>Contact</span>
        <span>Privacy</span>
      </div>

      <p className="copyright">
        © 2026 LearnHub. All rights reserved.
      </p>
    </footer>
  );
};

export default Footer;