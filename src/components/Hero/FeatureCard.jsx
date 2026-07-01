import React from "react";
import "./HeroSection.css";

const FeatureCard = ({
  title,
  description,
  image,
  reverse,
}) => {
  return (
    <div className={`feature-card ${reverse ? "reverse" : ""}`}>

      <div className="feature-image">
        <img src={image} alt={title} />
      </div>

      <div className="feature-content">

        <h2>{title}</h2>

        <p>{description}</p>

        

      </div>

    </div>
  );
};

export default FeatureCard;