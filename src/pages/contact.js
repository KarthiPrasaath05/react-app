import React, { useState, useEffect } from "react";
import emailjs from "emailjs-com";
import "aos/dist/aos.css";
import AOS from "aos";
import "./Pages.css";

export default function Contact() {
  const [formData, setFormData] = useState({
    fname: "",
    lname: "",
    email: "",
    subject: "",
    message: "",
  });
  const [statusMessage, setStatusMessage] = useState("");

  useEffect(() => {
    AOS.init({ duration: 900, once: true });
  }, []);

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .send(
        "service_n1inb0f",        // <- your EmailJS service ID
        "template_33trm6i",       // <- your EmailJS template ID
        formData,
        "pQlFgTKHs8ovaXPZ8" // <- your EmailJS public key
      )
      .then(
        () => {
          setStatusMessage("✅ Email sent successfully!");
          setFormData({
            fname: "",
            lname: "",
            email: "",
            subject: "",
            message: "",
          });
        },
        () => setStatusMessage("❌ Failed to send email. Please try again.")
      );
  };

  return (
    <div className="page-container">
      <h1 className="page-title">Contact Me</h1>

      {/* Hero / CTA Box */}
      <div className="glowing-box contact-hero" data-aos="fade-up">
        <div className="contact-hero-left">
          <h3 className="catchline">
            <i className="bi bi-stars"></i> Let’s build something intelligent.
          </h3>
          <p className="typing">AI + Java backend. Fast. Secure. Scalable.</p>

          <div className="contact-lines">
            <p><i className="bi bi-envelope-fill"></i> karthiprasaath@gmail.com</p>
            <p className="ring">
              <i className="bi bi-telephone-outbound-fill"></i> +91 7708551260
            </p>
            <p><i className="bi bi-geo-alt-fill"></i> Chennai, India</p>
          </div>

          <div className="cta-buttons">
            <a href="mailto:karthi@example.com" className="cta-btn">
              <i className="bi bi-envelope-fill"></i> Email Me
            </a>
            <a href="tel:+919876543210" className="cta-btn outline">
              <i className="bi bi-telephone-outbound-fill"></i> Call Now
            </a>
            <a
              href="https://wa.me/919876543210"
              target="_blank"
              rel="noreferrer"
              className="cta-btn outline"
            >
              <i className="bi bi-whatsapp"></i> WhatsApp
            </a>
          </div>
        </div>

        <div className="contact-hero-right">
          <div className="mascot">
            <div className="avatar">
              <i className="bi bi-robot"></i>
            </div>
            <div className="speech">
              <i className="bi bi-chat-dots"></i> “Ping him — he replies fast!”
            </div>
          </div>

          <div className="floating-cta-icons">
            <i className="bi bi-calendar-check"></i>
            <i className="bi bi-chat-dots"></i>
            <i className="bi bi-send-fill"></i>
          </div>
        </div>
      </div>

      {/* Contact Form */}
      <form className="glowing-box contact-form" onSubmit={sendEmail} data-aos="fade-up" data-aos-delay="150">
        <h3 className="form-title"><i className="bi bi-inboxes"></i> Send Me a Message</h3>

        <div className="form-group">
          <input
            type="text"
            name="fname"
            placeholder="First Name"
            value={formData.fname}
            onChange={handleChange}
            required
          />
          <input
            type="text"
            name="lname"
            placeholder="Last Name"
            value={formData.lname}
            onChange={handleChange}
            required
          />
        </div>

        <input
          type="email"
          name="email"
          placeholder="Your Email"
          value={formData.email}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="subject"
          placeholder="Subject"
          value={formData.subject}
          onChange={handleChange}
          required
        />

        <textarea
          name="message"
          placeholder="Tell me about your project, timeline, and goals..."
          rows="5"
          value={formData.message}
          onChange={handleChange}
          required
        ></textarea>

        <button type="submit" className="send-btn">
          <i className="bi bi-send"></i> Send Message
        </button>

        {statusMessage && <p className="status-message">{statusMessage}</p>}
      </form>
    </div>
  );
}
