import React from "react";
import "./SecondNavbar.css";
import { FiSearch } from "react-icons/fi";  // ✅ REQUIRED

const SecondNavbar = () => {
  return (
  <div className="second-navbar">
  <div className="sec-center">
    <a>Discover Products ▼</a>
    <a>Services ▼</a>
    <a>Better Money Choices®</a>
    <a>Offers ▼</a>
  </div>

  <div className="nav-right">
    <div className="search-box">
      <span className="search-icon">🔍</span>
      <input type="text" placeholder="Search..." />
    </div>

    <button className="login-btn">LOGIN</button>
  </div>
</div>


  );
};

export default SecondNavbar;
