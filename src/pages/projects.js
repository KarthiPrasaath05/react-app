// src/pages/Projects.js
import React from "react";
import "./Pages.css";

export default function Projects() {
  return (
    <div className="page-container">
      <h1>Projects</h1>
      <div className="project-grid">

        {/* AI Chatbot */}
        <div className="project-card">
          <h3><i className="bi bi-chat-dots"></i> AI Chatbot</h3>
          <ul>
            <li>Developed a domain-specific conversational AI system.</li>
            <li>Trained on custom datasets for precise responses.</li>
            <li>Integrated with REST APIs for live data fetching.</li>
            <li>Improved response accuracy and natural tone.</li>
          </ul>
        </div>

        {/* Recommender System */}
        <div className="project-card">
          <h3><i className="bi bi-stars"></i> Recommender System</h3>
          <p>
            Developed a recommendation engine integrating OpenAI and Gemini APIs
            for content and product suggestions, with rationale generation for
            transparency. Optimized ranking algorithms and personalized outputs
            using real-time behavioral analytics.
          </p>
        </div>

        {/* Backend API Hub */}
        <div className="project-card">
          <h3><i className="bi bi-hdd-network"></i> Backend API Hub</h3>
          <ul>
            <li>Microservices-based architecture in Spring Boot.</li>
            <li>Handled over 1M+ API requests per day.</li>
            <li>Implemented rate limiting and caching for performance.</li>
            <li>Deployed on AWS with Docker & Kubernetes.</li>
          </ul>
        </div>

        {/* Finacle Customization */}
        <div className="project-card">
          <h3><i className="bi bi-bank"></i> Finacle Customization</h3>
          <ul>
            <li>Customized Finacle banking software for client-specific needs.</li>
            <li>Developed cron jobs & shell scripts for automation.</li>
            <li>Created Java-based modules for charges and Aadhaar Vault.</li>
            <li>Optimized workflows for large-scale banking operations.</li>
          </ul>
        </div>

        {/* Vahan */}
        <div className="project-card">
          <h3><i className="bi bi-truck"></i> Vahan – Vehicle Loan API</h3>
          <ul>
            <li>Built REST APIs for add/update/verify/delete operations.</li>
            <li>Integrated with government APIs for verification.</li>
            <li>Ensured data encryption and compliance with regulations.</li>
            <li>Automated loan processing pipeline.</li>
          </ul>
        </div>

        {/* ASBA */}
        <div className="project-card">
          <h3><i className="bi bi-currency-rupee"></i> ASBA – IPO System</h3>
          <ul>
            <li>Integrated with NSE for IPO purchase and trade data handling.</li>
            <li>Implemented SEBI-compliant ASBA processing.</li>
            <li>Enabled blocked-amount mechanism for secure transactions.</li>
            <li>Automated fund release after IPO allotment finalization.</li>
          </ul>
        </div>

        {/* EBG */}
        <div className="project-card">
          <h3><i className="bi bi-shield-check"></i> Electronic Bank Guarantee</h3>
          <ul>
            <li>Built API to digitalize bank guarantee process.</li>
            <li>Automated e-signing, e-stamping, and beneficiary intimation.</li>
            <li>Enabled secure document upload & callback retrieval.</li>
            <li>Reduced processing time from days to hours.</li>
          </ul>
        </div>

        {/* Backoffice Development */}
        <div className="project-card">
          <h3><i className="bi bi-building"></i> Backoffice Development – Rakuten Trade</h3>
          <ul>
            <li>Developed backoffice systems for customer & account management.</li>
            <li>Optimized data handling for high-frequency trading operations.</li>
            <li>Built microservices for account updates & verification.</li>
            <li>Integrated secure authentication and auditing mechanisms.</li>
          </ul>
        </div>

        {/* Egg Shop Digitalization */}
        <div className="project-card">
          <h3><i className="bi bi-cart4"></i> Day-to-Day Egg Shop Digitalization</h3>
          <ul>
            <li>Transformed a local offline egg shop into an online business.</li>
            <li>Developed an order tracking and inventory management system.</li>
            <li>Implemented payment gateway for online orders.</li>
            <li>Increased sales & reduced manual errors.</li>
          </ul>
        </div>

        {/* Trading App Streamer */}
        <div className="project-card">
          <h3><i className="bi bi-lightning-charge"></i> Trading App Streamer</h3>
          <ul>
            <li>Built a real-time market data streamer in Java 21.</li>
            <li>Used Caffeine Cache for high-speed tick processing.</li>
            <li>Integrated with third-party vendor APIs.</li>
            <li>Handled thousands of market updates per second.</li>
          </ul>
        </div>

      </div>
    </div>
  );
}
