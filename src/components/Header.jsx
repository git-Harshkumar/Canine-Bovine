import { useState } from "react";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="header">
      <a href="#" className="logo">Dogs Care</a>

      <div
        id="menu-icon"
        className={`bx ${menuOpen ? "bx-x" : "bx-menu"}`}
        onClick={() => setMenuOpen(!menuOpen)}
      ></div>

      <ul className={`navbar ${menuOpen ? "active" : ""}`}>
        <li><a href="/#home" className="active">Home</a></li>
        <li><a href="/#about">About</a></li>
        <li><a href="/#services">Services</a></li>
        <li><a href="/#gallery">Gallery</a></li>
        <li><a href="/#contact">Contact</a></li>
        <li><a href="/login">Login</a></li>
      </ul>

      <div className="top-btn">
        <a href="/login" className="h-btn">Login</a>
      </div>
    </header>
  );
};

export default Header;
