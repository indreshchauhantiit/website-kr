import React from "react";
import shoe1 from "../../assets/shoe1.png";
import "./Hero.css";

const HeroSection = () => {
  return (
    <section className="hero">

      {/* Left Side */}
      <div className="hero-left">
        <div className="product-card">

          <div className="colors">
            <span className="color black"></span>
            <span className="color blue"></span>
            <span className="color green"></span>
            <span className="color orange"></span>
            <span className="color yellow"></span>
          </div>

          <div className="shoe-image">
            <img src={shoe1} alt="KR Customizer Shoe" />
          </div>

        </div>
      </div>

      {/* Right Side */}
      <div className="hero-right">

        <div className="hero-title">
          <h1>KR Customizer</h1>

          <h1>
            Product Personalizer <br />
            for Modern eCommerce
          </h1><br />
        

        <p>
          KR Customizer brings personalization into everyday online shopping.
          It allows shoppers to customize products in real-time with text,
          images, and color options.
        </p><br />

        <p>
          Businesses can offer unique products while keeping the buying
          experience simple and engaging.
        </p>
        <div className="hero-btns">
            <button className="primary-btn">
              GET STARTED FREE
            </button>
            </div>
        </div>

      </div>

    </section>
  );
};

export default HeroSection;