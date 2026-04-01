import React from "react";
import { useNavigate } from "react-router-dom"; // ✅ ADD THIS
import "./Header.css";

const Header = () => {
  const navigate = useNavigate(); // ✅ ADD THIS

  return (
    <nav className="header">

      {/* LEFT */}
      <div className="left-section">
        <div className="logo" onClick={() => navigate("/home")}>
          LearnHub
        </div>

        <div className="nav-links">
          <span onClick={() => navigate("/courses")}>
            Find Courses
          </span>

          <span>Get Certified</span>
          <span>Subscribe</span>
        </div>
      </div>

      {/* CENTER SEARCH */}
      <div className="search-box">
        <input type="text" placeholder="Search for anything" />
      </div>

      {/* RIGHT */}
      <div className="right-section">
        <span>LearnHub Business</span>
        <span>Teach LearnHub</span>

        <button className="login" onClick={() => navigate("/")}>
          Log in
        </button>

        <button className="signup" onClick={() => navigate("/signup")}>
          Sign up
        </button>
      </div>

    </nav>
  );
};

export default Header;