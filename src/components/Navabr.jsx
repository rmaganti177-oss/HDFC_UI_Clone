import React from "react";
import logo from "./logo.png";
import "./Navabar.css";

const Navabr = () => {
  return (
    <header className="navbar">
      {/* LEFT */}
      <div className="nav-left">
        <img src={logo} alt="HDFC Logo" className="logo" />
      </div>

      {/* CENTER */}
      <div className="nav-center">
        <a href="#" className="active">Personal</a>
        <span>|</span>
        <a href="#">NRI</a>
        <span>|</span>
        <a href="#">HNI</a>
        <span>|</span>
        <a href="#">Wholesale</a>
        <span>|</span>
        <a href="#">Agri</a>
        <span>|</span>
        <a href="#">MSME</a>
      </div>

      {/* RIGHT */}
      <div className="nav-right">
        <a href="#">About Us ▼</a>
        <a href="#">English ▼</a>
        <span className="divider">|</span>
        <span className="icon">♿</span>
        <span className="icon">🔔</span>
      </div>
    </header>
  );
};

export default Navabr;
