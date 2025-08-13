import React from "react";
import { Link } from "react-router-dom";
import { FaArrowLeft } from "react-icons/fa";
import "../assets/Contact.css";

const Contact = () => {
  return (
    <div className="contact-page">
     
      <div className="styled-wrapper">
        <Link to="/" className="button" title="Back">
          <span className="button-box">
            <FaArrowLeft className="button-elem" />
          </span>
        </Link>
      </div>

      <div className="contact-card">
        <h2 className="contact-title">Get in Touch</h2>
        <form
          action="https://formspree.io/f/mqaevapl"
          method="POST"
          className="contact-form"
        >
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            required
            className="contact-input"
          />
          <input
            type="email"
            name="email"
            placeholder="Your Email"
            required
            className="contact-input"
          />
          <textarea
            name="message"
            placeholder="Your Message"
            rows="5"
            className="contact-textarea"
          ></textarea>
          <button type="submit" className="contact-button">
            Send Message
          </button>
        </form>
      </div>
    </div>
  );
};

export default Contact;
