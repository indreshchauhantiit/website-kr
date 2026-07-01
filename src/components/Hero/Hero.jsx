import React from "react";
import "./Hero.css";
import heroImg from "../../assets/hero.png";
import shoe from "../../assets/shoe.png";

function Hero() {
  return (
    <>
      {/* ================= Navbar ================= */}

      <header className="navbar">

        <div className="logo">

          <div className="logo-icon">
            KR
          </div>

          <div className="logo-text">
            <h2>KR CUSTOMIZER</h2>
            
          </div>

        </div>

        <ul className="nav-links">
          <li><a href="/">Home</a></li>
          <li><a href="/">Features</a></li>
          <li><a href="/">Pricing</a></li>
          <li><a href="/">FAQ</a></li>
          <li><a href="/">Contact</a></li>
        </ul>

        <button className="nav-btn">
          GET STARTED
        </button>

      </header>

      {/* ================= Hero ================= */}

      <section className="hero">

        <div className="hero-left">

          <h1>
            KR Customizer Product
            <br />
            Personalizer Software
            <br />
            for eCommerce Growth
          </h1>

          <p>
            KR Customizer makes product personalization simple and engaging
            for online stores. Shoppers can customize products in real time
            and see every change instantly.
          </p>

          <div className="hero-btns">
            <button className="primary-btn">
              GET STARTED FREE
            </button>

            <button className="secondary-btn">
              BOOK FREE DEMO
            </button>
          </div>

        </div>

        <div className="hero-right">
          <img src={heroImg} alt="Hero" />
        </div>

      </section>

      {/* ================= Highlights ================= */}

      <section className="highlights">

        <div className="heading">

          <h2>Key Highlights</h2>

          <p>
            KR Customizer helps online stores offer smooth product
            personalization. It turns simple products into interactive
            experiences that customers enjoy and remember.
          </p>

        </div>

        <div className="highlight-container">

          <div className="left">

            <h2>Live Customization Example</h2>

            <p>
              Customers can personalize their products in real time.
              Every change appears instantly. This removes doubt and
              builds trust.
            </p>

          </div>

          <div className="right">
            <img src={shoe} alt="shoe" />
          </div>

        </div>

      </section>

    </>
  );
}

export default Hero;