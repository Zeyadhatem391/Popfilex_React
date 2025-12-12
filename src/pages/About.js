import React from "react";
import "../assets/About.css";
import { Link } from "react-router-dom";
import { FaArrowLeft } from "react-icons/fa";

const About = () => {
  return (
    <div className="container-fluid about-wrapper py-5 animate__animated animate__fadeInUp">
      <div className="container">
   
        <div className="styled-wrapper">
          <Link to="/" className="button" title="Back">
            <span className="button-box">
              <FaArrowLeft className="button-elem" />
            </span>
          </Link>
        </div>

        <div className="row g-5 align-items-center mt-3">
          {/* النص */}
          <div className="col-lg-7 col-md-12">
            <h1 className="mb-3">About Me</h1>
            <h5 className="mb-4">
              I'm Zeyad Hatem, a passionate Web Developer specialized in
              Computer Science.
            </h5>
            <p>
              Since beginning my journey in software development, I've been
              continuously learning and growing to build efficient,
              user-friendly web applications that make a difference. I enjoy
              working with modern web technologies like React, Laravel, and
              APIs.
            </p>
            <p>
              I always aim to deliver scalable and performance-driven web
              solutions while focusing on clean code and elegant UI/UX.
            </p>
            <Link
              to="https://portfolio-88fc5.web.app/"
              className="btn btn-success mt-3"
              target="_blank"
              rel="noopener noreferrer"
            >
              GO Portfolio
            </Link>
          </div>

     
          <div className="col-lg-5 col-md-12">
            <img
              src="./Portfolio.jpeg"
              alt="About"
              className="img-fluid shadow rounded-4"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
