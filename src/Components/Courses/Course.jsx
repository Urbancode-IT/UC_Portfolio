import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import "./Courses.css";
import CourseCard from "./CourseCard";
import coursesData from "./CourseData";

const toolsRow1 = [
  "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg",
  "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg",
  "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mongodb/mongodb-original.svg",
  "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/express/express-original.svg",
  "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg",
  "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg",
  "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg",
  "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg",
  "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/angular/angular-original.svg",
];

const toolsRow2 = [
  "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg",
  "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg",
  "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg",
  "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-original.svg",
  "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/amazonwebservices/amazonwebservices-original-wordmark.svg",
  "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nextjs/nextjs-original.svg",
  "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg",
  "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg",
  "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg",
];

function Courses() {
  const [showTools, setShowTools] = useState(false);

  return (
    <section id="courses" className="courses-page">
      <div className="courses-container">
        {/* Header restored */}
        <div className="courses-header">
          <h2 className="courses-title">
            Course <span className="text-green">Categories</span>
          </h2>
          <p className="courses-sub">
            Master the skills that drive today's digital world. Start your learning journey today with Urbancode.
          </p>
        </div>

        {/* Courses List Container */}
        <div className="courses-list">
          {/* Accordion Item: Full Stack Development */}
          <div className="course-accordion">
            <div 
              className={`course-accordion-header ${showTools ? 'active' : ''}`}
              onClick={() => setShowTools(!showTools)}
            >
              <h3>Full Stack Development</h3>
              <div className="accordion-icon">
                <motion.span 
                  animate={{ rotate: showTools ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  ▼
                </motion.span>
              </div>
            </div>

            <AnimatePresence>
              {showTools && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.4, ease: "easeInOut" }}
                  style={{ overflow: "hidden" }}
                >
                  {/* Marquee Container */}
                  <div className="marquee-wrapper">
                    {/* Row 1: Scrolling Left */}
                    <div className="marquee-row">
                      <div className="marquee-track track-left">
                        {[...toolsRow1, ...toolsRow1].map((src, index) => (
                          <div key={`row1-${index}`} className="tool-card">
                            <img src={src} alt="Tool icon" />
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Row 2: Scrolling Right */}
                    <div className="marquee-row">
                      <div className="marquee-track track-right">
                        {[...toolsRow2, ...toolsRow2].map((src, index) => (
                          <div key={`row2-${index}`} className="tool-card">
                            <img src={src} alt="Tool icon" />
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Courses;
