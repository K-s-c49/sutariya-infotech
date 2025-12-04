import React from 'react';
import "./service.css";

const Service = () => {
  return (
    <section className="svc-section">
      <div className="container svc-container">

        {/* Heading */}
        <div className="svc-header">
          <h6 className="svc-tagline">What we can do</h6>
          <h1 className="svc-title">Services We Can Help You</h1>
        </div>

        {/* GRID */}
        <div className="svc-grid">

          {/* Card 1 */}
          <article className="svc-card">
            <div className="svc-icon">
              <img src="./images/grapic designer.png" alt="Graphics Designing" />
            </div>
            <h3 className="svc-card-title">Graphics Designing</h3>
            <p className="svc-card-text">
              We have experienced designers who create the best aesthetics and promise to deliver success by driving traffic to your site with a potential growth.
            </p>
            <a href="#" className="svc-link">
              Read More <i className="bi bi-arrow-right"></i>
            </a>
          </article>

          {/* Card 2 */}
          <article className="svc-card">
            <div className="svc-icon">
              <img src="http://sutariyainfotech.com/wp-content/uploads/2023/12/uiux.svg" alt="UI/UX Development" />
            </div>
            <h3 className="svc-card-title">UI/UX Development</h3>
            <p className="svc-card-text">
             Our UI/UX services are designed to help our clients achieve their business objectives by creating digital products that are easy to use, visually appealing and engaging
            </p>
            <a href="#" className="svc-link">
              Read More <i className="bi bi-arrow-right"></i>
            </a>
          </article>

          {/* Card 3 */}
          <article className="svc-card">
            <div className="svc-icon">
              <img src="./images/web developer.png" alt="Web Design & Development" />
            </div>
            <h3 className="svc-card-title">Web Design & Development</h3>
            <p className="svc-card-text">
             Our synergic team conceptualize the strategy and create a remarkable website that attracts the targeted demographics to deliver the utmost user experience.
            </p>
            <a href="#" className="svc-link">
              Read More <i className="bi bi-arrow-right"></i>
            </a>
          </article>

          {/* Card 4 */}
          <article className="svc-card">
            <div className="svc-icon">
              <img src="./images/imp5.png" alt="Customized Solutions" />
            </div>
            <h3 className="svc-card-title">Customized Solutions</h3>
            <p className="svc-card-text">
             Sutariya Infotech specializes in providing tailored, customized solutions to meet the unique needs and objectives of each client, ensuring maximum effectiveness and satisfaction.
            </p>
            <a href="#" className="svc-link">
              Read More <i className="bi bi-arrow-right"></i>
            </a>
          </article>

          {/* Card 5 */}
          <article className="svc-card">
            <div className="svc-icon">
              <img src="./images/mobile-responsive.png" alt="Mobile App Development" />
            </div>
            <h3 className="svc-card-title">Mobile App Development</h3>
            <p className="svc-card-text">
             With an intuitive UI and quality features, we offer an immense business growth with a responsive mobile development to reach beyond global horizon.
            </p>
            <a href="#" className="svc-link">
              Read More <i className="bi bi-arrow-right"></i>
            </a>
          </article>

          {/* Card 6 */}
          <article className="svc-card">
            <div className="svc-icon">
              <img src="./images/social media.png" alt="Social Media Marketing" />
            </div>
            <h3 className="svc-card-title">Social Media Marketing</h3>
            <p className="svc-card-text">
              "Crafting impactful social media strategies, we elevate the brand presence and drive engagement for lasting digital success."
            </p>
            <a href="#" className="svc-link">
              Read More <i className="bi bi-arrow-right"></i>
            </a>
          </article>

        </div>

        {/* BUTTON */}
        <div className="svc-btn-wrap">
          <a href="#" className="svc-btn">
            See All Services <i className="bi bi-arrow-right-circle"></i>
          </a>
        </div>

      </div>
    </section>
  );
};

export default Service;
