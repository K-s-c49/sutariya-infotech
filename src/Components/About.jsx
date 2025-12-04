import React from "react";
import "./about.css";

const About = () => {
  return (
    <section className="about-section">
      <div className="container about-wrapper">

        {/* LEFT */}
        <div className="about-media">
          <div className="about-bg-shape"></div>

          <div className="about-image-wrapper">
            <img
              src="./images/about-back.webp"
              alt="Sutariya Infotech"
              className="about-image"
            />

            <a href="#" className="about-play-btn">
              <i className="fas fa-play"></i>
            </a>
          </div>
        </div>

        {/* RIGHT */}
        <div className="about-content">
          <p className="about-subtitle">
            Sutariya Infotech : Elevating Your Digital Presence
          </p>

          <h2 className="about-title">Who Are We?</h2>

          <p className="about-text">
            Established in 2020, <strong>Sutariya Infotech</strong> has quickly risen to prominence as a distinguished leader in the IT and software solutions industry, proudly headquartered in India. Our unwavering commitment to innovation and passion for crafting cutting-edge mobile apps, captivating graphics designs, and engaging websites have solidified our reputation as a trailblazer in the field. Our skilled team & our products are engineered to bring growth to your business. We believe in delivering services without compromising on time and quality.
          </p>

          <p className="about-text">
            At <strong>Sutariya Infotech</strong>, we take immense pride in providing world-class design services and cost-effective website and mobile application development solutions that prioritize customer satisfaction above all else.
          </p>

          <a href="#" className="contact-btn">
            Learn More
          </a>
        </div>

      </div>
    </section>
  );
};

export default About;
