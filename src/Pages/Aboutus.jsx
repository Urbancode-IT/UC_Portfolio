
import React from "react";
import { motion } from "framer-motion";
import "./Aboutus.css";
import aboutData from "./aboutData";

function AboutUs() {
  return (
    <section id="about" className="about-section">
      <div className="about-container">
        {/* Top Section */}
        <div className="about-row">
          <div className="about-content">
            <h2 className="about-title">{aboutData.topSection.heading}</h2>
            <p className="about-description">
              {aboutData.topSection.description}
            </p>
          </div>
          
          <div className="about-image-wrapper">
            <div className="glow-effect"></div>
            <img 
              src={aboutData.topSection.image} 
              alt="About Urbancode" 
              className="about-image"
            />
          </div>
        </div>

      </div>
    </section>
  );
}

export default AboutUs;
