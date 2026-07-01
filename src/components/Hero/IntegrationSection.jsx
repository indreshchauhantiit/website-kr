import React, { useState } from "react";
import "./Integration.css";

import customerImg from "../../assets/customer.png";

import custom from "../../assets/custom.png";
import bigcommerce from "../../assets/bigcommerce.png";
import magento from "../../assets/magento.png";
import woocommerce from "../../assets/woocommerce.png";
import wordpress from "../../assets/wordpress.png";
import shopify from "../../assets/shopify.png";

const IntegrationSection = () => {

  const [open, setOpen] = useState(0);

  const faq = [
    {
      title: "Real-Time Customization that Shoppers Enjoy",
      content:
        "KR Customizer lets shoppers personalize products instantly with live previews, color changes, text and image uploads. It creates an engaging shopping experience that helps improve conversions.",
    },
    {
      title: "Easy Integration for Store Owners",
      content:
        "Integrate easily with Shopify, WooCommerce, BigCommerce, Magento and WordPress. No coding experience is required.",
    },
    {
      title: "Scalable Solution for Growing Stores",
      content:
        "Whether you have a small business or a large enterprise, KR Customizer scales with your business and product catalog.",
    },
  ];

  return (
    <section className="integration-section">

      {/* Customer Confidence */}

      <div className="confidence-card">

        <div className="confidence-image">
          <img src={customerImg} alt="Customer Confidence" />
        </div>

        <div className="confidence-content">

          <h2>
            Customer Confidence
            <br />
            Comes Naturally
          </h2>

          <p>
            Customers see exactly what they create before buying.
            Checkout feels easier, returns happen less often,
            and shoppers trust personalized products.
          </p>

          <button>GET STARTED FREE</button>

        </div>

      </div>

      {/* Integration */}

      <div className="integration-wrapper">

        <div className="integration-left">

          <h2>Seamless Integration With</h2>

          <p>
            Integrate KR Customizer with your ecommerce platform
            in just a few clicks. Everything is optimized for
            modern online stores.
          </p>

          <ul>
            <li>BigCommerce product configurator →</li>
            <li>Shopify product configurator →</li>
            <li>WordPress product configurator →</li>
          </ul>

        </div>

        <div className="integration-grid">

          <div className="logo-box">
            <img src={custom} alt="Custom" />
          </div>

          <div className="logo-box">
            <img src={bigcommerce} alt="BigCommerce" />
          </div>

          <div className="logo-box">
            <img src={magento} alt="Magento" />
          </div>

          <div className="logo-box">
            <img src={woocommerce} alt="WooCommerce" />
          </div>

          <div className="logo-box">
            <img src={wordpress} alt="WordPress" />
          </div>

          <div className="logo-box">
            <img src={shopify} alt="Shopify" />
          </div>

        </div>

      </div>

      {/* FAQ */}

      <div className="faq-section">

        <div className="faq-left">

          <h2>
            How Does KR Customizer Stand Out
            From Other Product Customizers?
          </h2>

          <p>
            KR Customizer supports Shopify, WooCommerce,
            BigCommerce and Magento with fast live previews,
            flexible customization and easy setup.
          </p>

        </div>

        <div className="faq-right">

          {faq.map((item, index) => (

            <div className="faq-item" key={index}>

              <div
                className="faq-title"
                onClick={() => setOpen(open === index ? -1 : index)}
              >
                <span>{item.title}</span>

                <span>{open === index ? "-" : "+"}</span>

              </div>

              {open === index && (
                <div className="faq-content">
                  {item.content}
                </div>
              )}

            </div>

          ))}

        </div>

      </div>

    </section>
  );
};

export default IntegrationSection;