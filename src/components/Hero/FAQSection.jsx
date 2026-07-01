import React, { useState } from "react";
import "./FAQSection.css";

const FAQSection = () => {

  const [active, setActive] = useState(0);

  const faqData = [
    {
      question: "What is product personalization software?",
      answer:
        "Customers can personalize products before purchasing by adding text, images, colors and other custom options with a live preview."
    },
    {
      question: "Do I need technical skills to use KR Customizer?",
      answer:
        "No. KR Customizer is designed to be user-friendly and requires little or no coding experience."
    },
    {
      question:
        "Does the use of product personalization software have the potential to boost sales?",
      answer:
        "Yes. Personalized products improve customer engagement, increase conversions and reduce product returns."
    },
    {
      question:
        "What types of businesses can use KR Customizer?",
      answer:
        "KR Customizer works with Shopify, WooCommerce, BigCommerce, Magento and many other ecommerce platforms."
    }
  ];

  return (
    <section className="faq-wrapper">

      {/* Heading */}

      <div className="faq-heading">

        <h2>FAQs</h2>

        <p>Product Personalization Software</p>

      </div>

      {/* Accordion */}

      <div className="faq-container">

        {faqData.map((item, index) => (

          <div className="faq-item" key={index}>

            <div
              className="faq-question"
              onClick={() =>
                setActive(active === index ? -1 : index)
              }
            >

              <span>{item.question}</span>

              <span>
                {active === index ? "−" : "+"}
              </span>

            </div>

            {active === index && (

              <div className="faq-answer">

                {item.answer}

              </div>

            )}

          </div>

        ))}

      </div>

      {/* CTA */}

      <div className="cta-box">

        <h2>Get started for free</h2>

        <p>
          Plug and play. Customize and set up your store for free.
          Add your brand and pay when you're ready.
        </p>

        <button>
          Request a Demo
        </button>

      </div>

      {/* Footer */}

      <footer className="footer">

        <div className="footer-grid">

          <div className="footer-column">

            <h3>CUSTOMIZER</h3>

            <p>
              Get tips, new features and exclusive deals.
            </p>

          </div>

          <div className="footer-column">

            <h4>Company</h4>

            <a href="/">About Us</a>
            <a href="/">Showcase</a>
            <a href="/">Case Studies</a>
            <a href="/">Blog</a>
            <a href="/">Become a Partner</a>

          </div>

          <div className="footer-column">

            <h4>Customer</h4>

            <a href="/">Features & Proposal</a>
            <a href="/">Jewelry & Accessories</a>
            <a href="/">Clothing & Occasion-Based</a>

          </div>

          <div className="footer-column">

            <h4>Contact Us</h4>

            <p>📞 +1 800-555-1234</p>

            <p>✉ support@example.com</p>

            <h4 className="social-title">Social</h4>

            <div className="social-icons">

              <a href="/">📷</a>
              <a href="/">🐦</a>
              <a href="/">📘</a>
              <a href="/">💼</a>

            </div>

          </div>

        </div>

        <div className="footer-bottom">

          <span>Privacy policy</span>

          <span>
            © 2025 Customizer. All Rights Reserved.
          </span>

        </div>

      </footer>

    </section>
  );

};

export default FAQSection;