import React from "react";
import "./CourseCard.css";

function CourseCard({ image, title, desc, count, hoverColor }) {
  return (
    <div className="cc-card" style={{ "--hover-bg": hoverColor }}>
      <div className="cc-image-box">
        <img src={image} alt={title} className="cc-image" />
      </div>
      <div className="cc-content">
        <h3 className="cc-title">{title}</h3>
        <p className="cc-desc">{desc}</p>
        <div className="cc-footer">
          <span className="cc-count">{count}</span>
        </div>
      </div>
    </div>
  );
}

export default CourseCard;
