// src/pages/Home.js
import React from "react";
import { useNavigate } from "react-router-dom";
import "./home.css";

export default function Home() {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate("/contact"); // Directs to the contact page
  };

  return (
    <div className="home-container">
      <div className="intro">
        <h1>Hi, I'm <span>Karthi Prasaath</span></h1>
        <h2>AI Engineer & Java Backend Specialist</h2>
        <p>Crafting intelligent solutions and scalable backend architectures.</p>
        <button className="btn-glow" onClick={handleClick}>
          <i className="bi bi-lightning-charge-fill"></i> Let's Build
        </button>
      </div>
      <div className="floating-icons">
        <i className="bi bi-cpu"></i>
        <i className="bi bi-braces"></i>
        <i className="bi bi-code-slash"></i>
        <i className="bi bi-rocket-takeoff-fill"></i>
        <i className="bi bi-layers-fill"></i>
      </div>
    </div>
  );
}
