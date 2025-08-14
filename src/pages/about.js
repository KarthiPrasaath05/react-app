import React, { useEffect } from "react";
import "./Pages.css";
import profilePic from "../assets/profile.jpeg";
import "aos/dist/aos.css";
import AOS from "aos";

export default function About() {
  useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);

  return (
    <div className="page-container about-container">
      {/* Profile Box */}
      <div className="glowing-box" data-aos="fade-up">
        <div className="about-header">
          <img src={profilePic} alt="Karthi Prasaath" className="profile-pic" />
          <div>
            <h1>Karthi Prasaath</h1>
            <p className="tagline">AI Engineer / Java Backend Engineer</p>
            <p>
              Experienced with multiple programming languages and technologies
              around 4 years, including Java Full Stack Development and AI
              Development/Fine Tuning. Skilled in debugging, troubleshooting,
              and problem-solving, with a passion for creating efficient and
              user-friendly applications.
            </p>
            <div className="links-inline">
              <span>
                <i className="bi bi-linkedin"></i>{" "}
                <a
                  href="https://www.linkedin.com/in/karthi-prasaath-752602195"
                  target="_blank"
                  rel="noreferrer"
                >
                  LinkedIn
                </a>
              </span>
              <span>
                <i className="bi bi-globe"></i>{" "}
                <a
                  href="https://karthiprasaath.great-site.net/"
                  target="_blank"
                  rel="noreferrer"
                >
                  Website
                </a>
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Skills Sections */}
      <div className="skills-columns">
        <div className="glowing-box" data-aos="fade-up">
          <h2><i className="bi bi-laptop"></i> Frontend</h2>
          <ul>
            <li>ReactJS</li>
            <li>JavaScript</li>
            <li>Interface (API) Design</li>
            <li>Integration REST API</li>
            <li>JSON and XML Parsing</li>
            <li>Interface Design and Implementation</li>
          </ul>

          <h2><i className="bi bi-robot"></i> AI / ML</h2>
          <ul>
            <li>Supervised, Unsupervised, Reinforcement Learning</li>
            <li>Fine Tuning AI</li>
            <li>Own Model Building</li>
            <li>Python</li>
            <li>Jupyter & Google Colab</li>
            <li>N8N Workflow Automation</li>
            <li>MCP Client and Server</li>
          </ul>
        </div>

        <div className="glowing-box" data-aos="fade-up" data-aos-delay="200">
          <h2><i className="bi bi-server"></i> Backend</h2>
          <ul>
            <li>Java Full Stack Development</li>
            <li>Spring Boot, Spring Security</li>
            <li>Spring MVC Framework</li>
            <li>Java Database Connectivity (JDBC)</li>
            <li>Hibernate</li>
            <li>Oracle 11g, MySQL, Postgres, MongoDB, Clickhouse</li>
            <li>Redis Insights</li>
            <li>Software Customizations</li>
            <li>Data Encryption & Extraction</li>
            <li>Microservices</li>
            <li>Algorithm and Data Structure</li>
          </ul>

          <h2><i className="bi bi-award"></i> Certifications</h2>
          <ul>
            <li>MySQL Database (Thenewboston)</li>
            <li>Web Development for Beginners (Learn Code Academy)</li>
            <li>Python (Thenewboston)</li>
            <li>Fundamentals of Digital Marketing (Google)</li>
            <li>Machine Learning Specialization (DeepLearning.AI)</li>
          </ul>
        </div>

        <div className="glowing-box" data-aos="fade-up" data-aos-delay="400">
          <h2><i className="bi bi-cloud"></i> DevOps / Cloud</h2>
          <ul>
            <li>Kafka, Offset Explorer, Zookeeper</li>
            <li>Kubernetes (Minikube)</li>
            <li>Docker, Docker Compose</li>
            <li>AWS Management Console</li>
            <li>UNIX, Linux, AIX</li>
            <li>JBoss, Tomcat, EC2</li>
            <li>Shell Scripting</li>
            <li>Database Management Software</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
