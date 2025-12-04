import React from "react";
import "./review.css";

const Review = () => {
  return (
    <>
      {/* ===========================
          TESTIMONIAL SECTION
      ============================ */}
      <section className="rv-section-wrapper global-section py-5">
        <div className="container global-inner">
          {/* Title */}
          <div className="rv-title-box text-center mb-5">
            <h2 className="rv-title">What Our Happy Clients Say</h2>
          </div>

          {/* Carousel */}
          <div
            id="rvTestimonialCarousel"
            className="carousel slide"
            data-bs-ride="carousel"
          >
            <div className="carousel-inner">
              {/* Slide 1 */}
              <div className="carousel-item active">
                <div className="row justify-content-center">
                  <div className="col-md-10 col-lg-8">
                    <div className="rv-testimonial-card shadow-sm">
                      <div className="rv-card-body">
                        <div className="rv-user-box d-flex align-items-center mb-3">
                          <img
                            src="https://sutariyainfotech.com/wp-content/uploads/2020/01/testimonial1.png"
                            alt="Client"
                            className="rv-user-img"
                          />
                          <div>
                            <h5 className="rv-user-name">Jayshankar Morya</h5>
                            <small className="rv-user-role">
                              Owner (Jayshankar Ayurved)
                            </small>
                          </div>
                        </div>

                        <p className="rv-text">
                          “We are extremely happy with the website Sutariya
                          Infotech developed for us.”
                        </p>

                        <div className="rv-quote-icon">
                          <i className="fa fa-quote-right"></i>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Controls */}
            <button
              className="rv-arrow-btn rv-prev"
              type="button"
              data-bs-target="#rvTestimonialCarousel"
              data-bs-slide="prev"
            >
              <i className="fa-solid fa-chevron-left"></i>
            </button>

            <button
              className="rv-arrow-btn rv-next"
              type="button"
              data-bs-target="#rvTestimonialCarousel"
              data-bs-slide="next"
            >
              <i className="fa-solid fa-chevron-right"></i>
            </button>
          </div>
        </div>
      </section>
      <br />

      {/* =====================================
           LOGO STRIP
      ====================================== */}
      <section className="rv-logo-section py-5">
        <div className="container">
          <div className="rv-logo-grid">
            {[
              "01.png",
              "03.png",
              "07.png",
              "08.png",
              "06.png",
              "09.png",
              "gajera_impex_logo.png",
              "grappy_organic_logo.png",
            ].map((logo, index) => (
              <div key={index} className="rv-logo-item">
                <img
                  src={`https://sutariyainfotech.com/wp-content/uploads/2023/09/${logo}`}
                  alt={`logo ${index}`}
                />
              </div>
            ))}
          </div>
        </div>
      </section>
      <br />
      <br />

      {/* =====================================
           STAT COUNTERS
      ====================================== */}
      <section className="rv-stats-wrapper py-5">
        <div className="container">
          <div className="rv-stats-row">
            {[
              { icon: "fa-diagram-project", num: 200, label: "Projects Done" },
              { icon: "fa-face-smile", num: 119, label: "Happy Clients" },
              { icon: "fa-star", num: 86, label: "Ratings Given" },
              { icon: "fa-award", num: 39, label: "Awards Won" },
            ].map((item, index) => (
              <div key={index} className="rv-stat-card">
                <div className="rv-stat-icon">
                  <i className={`fa ${item.icon}`}></i>
                </div>
                <div className="rv-stat-number">{item.num}+</div>
                <div className="rv-stat-label">{item.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Review;
