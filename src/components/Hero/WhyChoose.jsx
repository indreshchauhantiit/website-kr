import React from "react";
import FeatureCard from "./FeatureCard";
import "./Hero.css";

import image1 from "../../assets/image1.png";
import image2 from "../../assets/image2.png";

const WhyChoose = () => {
  return (
    <section className="why">
      <h2>Why Do Brands Trust KR Customizer?</h2>

      <p className="subtitle">
        Brands trust KR Customizer because it simplifies product
        personalization while keeping everything fast and easy.
      </p>

      <FeatureCard
        title="Reliable Performance That Scales"
        description="Fast rendering, smooth previews, optimized loading and real-time product personalization make online shopping more engaging."
        image={image1}
      />

      <FeatureCard
        reverse
        title="Simple Control for Store Teams"
        description="Manage personalized products without coding. Teams can update options, pricing and previews in minutes."
        image={image2}
      />
    </section>
  );
};

export default WhyChoose;