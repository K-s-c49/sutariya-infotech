import React from 'react';
import "./recent_project.css";

const Recent_project = () => {
  return (
    <section className="recent-projects global-section">
      <div className="container global-inner">

        {/* Title */}
        <div className="text-center">
          <p className="rp-subtitle">RECENT PROJECTS</p>
          <h2 className="rp-title">
            Check Some of Our Recent <br />
            Successful Projects
          </h2>
        </div>

        {/* Filter Buttons */}
        <div className="rp-buttons">
          <button className="category-btn active">See All</button>
          <button className="category-btn">Branding</button>
          <button className="category-btn">Graphics Designing</button>
          <button className="category-btn">Logo Designing</button>
          <button className="category-btn">UI/UX</button>
          <button className="category-btn">Web Development</button>
        </div>

        {/* Projects Grid */}
        <div className="rp-grid">

          {/* CARD 1 */}
          <div className="rp-card">
            <img src="./images/project1.webp" alt="Ruchi Veda Logo" className="rp-image" />
            <div className="rp-body">
              <h3 className="rp-name">Ruchi Veda Logo</h3>
              <p className="rp-cat">Branding, Logo Designing</p>
            </div>
          </div>

          {/* CARD 2 */}
          <div className="rp-card">
            <img src="./images/process2.webp" alt="Diyasha Label" className="rp-image" />
            <div className="rp-body">
              <h3 className="rp-name">Diyasha Label</h3>
              <p className="rp-cat">Graphics Designing</p>
            </div>
          </div>

          {/* CARD 3 */}
          <div className="rp-card">
            <img src="./images/process3.webp" alt="Grappy Label" className="rp-image" />
            <div className="rp-body">
              <h3 className="rp-name">Grappy Label</h3>
              <p className="rp-cat">Graphics Designing</p>
            </div>
          </div>

          {/* CARD 4 */}
          <div className="rp-card">
            <img src="./images/process4.webp" alt="Biker Barber Logo" className="rp-image" />
            <div className="rp-body">
              <h3 className="rp-name">Biker Barber Logo</h3>
              <p className="rp-cat">Logo Designing</p>
            </div>
          </div>

          {/* CARD 5 */}
          <div className="rp-card">
            <img src="./images/process5.webp" alt="Bee Logo" className="rp-image" />
            <div className="rp-body">
              <h3 className="rp-name">Bee Logo</h3>
              <p className="rp-cat">Logo Designing</p>
            </div>
          </div>

          {/* CARD 6 */}
          <div className="rp-card">
            <img src="./images/project6.webp" alt="Digiinvitation Website" className="rp-image" />
            <div className="rp-body">
              <h3 className="rp-name">Digiinvitation Website</h3>
              <p className="rp-cat">UI/UX, Web Development</p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Recent_project;
