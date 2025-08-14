// src/pages/Experience.js
import React from "react";
import "./Pages.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import "aos/dist/aos.css";
import AOS from "aos";

// Importing logos (make sure they are inside src/assets/)
import samcoLogo from "../assets/samco.jpg";
import finforzLogo from "../assets/finforz.webp";
import inspirisysLogo from "../assets/inspirisys.png";

export default function Experience() {
  React.useEffect(() => {
    AOS.init({ duration: 800, once: true });
  }, []);

  const experiences = [
    {
      company: "Samco Securities Limited",
      logo: samcoLogo,
      role: "Senior Software Developer",
      period: "Oct 2024 - Present",
      projects: [
        {
          title: "AI Development/Tuning (Internal Product)",
          details: [
            "Basic Model building in Supervised, Unsupervised and Reinforcement Learning and Fine Tuning Models.",
            "AI Agent Development & MCP Architecture",
            "Working with advanced AI agents using Mistral, Claude, Gemini, OpenAI, and OpenRouter APIs.",
            "Building MCP clients and servers for multi-agent collaboration.",
            "Developing scalable APIs using Python, FastAPI, and UV.",
            "Designing automated workflows with n8n."
          ]
        },
        {
          title: "Samco 3.0 (Internal Product)",
          details: [
            "Java 21 and Spring MVC high-performance trading apps.",
            "GraphQL & RESTful API design.",
            "MongoDB & MySQL performance tuning.",
            "Redis Master-Slave architecture.",
            "Docker, Kubernetes deployments.",
            "CI/CD with Bitbucket."
          ]
        }
      ]
    },
    {
      company: "Finforz Technologies",
      logo: finforzLogo,
      role: "Senior Software Developer",
      period: "Jan 2024 - Sep 2024",
      projects: [
        {
          title: "RTSG (Rakuten Trade, Singapore)",
          details: [
            "Developed back-office trading account system.",
            "Used DDD & Hexagonal Architecture.",
            "AWS EventBridge, SQS, SNS, RDS, S3.",
            "CQRS pattern for efficient operations.",
            "Spring Reactive, Java 21, Spring Security."
          ]
        },
        {
          title: "OpenProject (Internal)",
          details: [
            "Integrated OpenProject with PostgreSQL.",
            "Docker & Docker-compose deployments.",
            "ZIPKIN tracing, Microservices, Hibernate ORM."
          ]
        }
      ]
    },
    {
      company: "Inspirisys Solutions Limited",
      logo: inspirisysLogo,
      role: "Software Engineer",
      period: "Sept 2021 - Dec 2023",
      projects: [
        {
          title: "Banking Development (Kerala Bank)",
          details: [
            "Java 8, JSP, JavaScript, HTML5, Shell scripting.",
            "Developed REST APIs.",
            "UNIX deployment, IBM WebSphere config.",
            "CRON Jobs & schedulers."
          ]
        },
        {
          title: "Banking Development (Tamilnad Mercantile Bank Ltd)",
          details: [
            "Government module integrations: VAHAN, ASBA, EBG.",
            "AES, RSA, TripleDES encryption.",
            "Three-factor authorization with DigiSign.",
            "CRM development with AJAX."
          ]
        }
      ]
    }
  ];

  return (
    <div className="page-container">
      <h1>Experience</h1>
      <div className="experience-grid">
        {experiences.map((exp, i) => (
          <div
            key={i}
            className="experience-card"
            data-aos="fade-up"
            data-aos-delay={i * 100}
          >
            <div className="experience-header">
              <img src={exp.logo} alt={exp.company} className="company-logo" />
              <div className="company-info">
                <h3>{exp.company}</h3>
                <p className="role">{exp.role}</p>
                <p className="period">{exp.period}</p>
              </div>
            </div>
            {exp.projects.map((proj, idx) => (
              <div key={idx} className="project-section">
                <h4>📌 {proj.title}</h4>
                <ul>
                  {proj.details.map((d, di) => (
                    <li key={di}>{d}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
