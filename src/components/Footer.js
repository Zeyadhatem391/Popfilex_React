import React, { useContext } from "react";
import { Link } from "react-router-dom";
import "../assets/Footer.css";
import { UserContext } from "../UserContext"; 

const Footer = () => {
  const { user } = useContext(UserContext); 

  return (
    <footer className="footer">
      <div className="footer-nav">
        <Link to="/about">
          <button className="footer-btn">About</button>
        </Link>
        <Link to="/contact">
          <button className="footer-btn">Contact</button>
        </Link>
        {!user && (
          <Link to="/login">
            <button className="footer-btn">Login</button>
          </Link>
        )}
      </div>

      <div className="footer-action">
        <Link to="/">
          <button className="browse-btn">🎬 Movies</button>
        </Link>
      </div>
    </footer>
  );
};

export default Footer;
