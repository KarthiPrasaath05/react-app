import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./navbar.css";

export default function Navbar() {
  const [menuActive, setMenuActive] = useState(false);

  const toggleMenu = () => setMenuActive(!menuActive);

  return (
    <nav className="navbar-container">
      <div className="logo">Karthi Prasaath</div>
      <div className="hamburger" onClick={toggleMenu}>
        &#9776; {/* Unicode hamburger ☰ */}
      </div>
      <ul className={menuActive ? "active" : ""}>
        <li><Link to="/" onClick={() => setMenuActive(false)}>Home</Link></li>
        <li><Link to="/about" onClick={() => setMenuActive(false)}>About</Link></li>
        <li><Link to="/experience" onClick={() => setMenuActive(false)}>Experience</Link></li>
        <li><Link to="/projects" onClick={() => setMenuActive(false)}>Projects</Link></li>
        <li><Link to="/contact" onClick={() => setMenuActive(false)}>Contact</Link></li>
      </ul>
    </nav>
  );
}
