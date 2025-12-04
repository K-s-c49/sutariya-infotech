import React from "react";
import "./fqa.css";

const FAQ = () => {
  return (
    <section className="faq-wrap global-section" id="faq">
      <div className="faq-container global-inner">

        {/* Header */}
        <div className="text-start mb-4">
          <p className="faq-label">FAQ</p>
          <h2 className="faq-heading">
            Any Questions? Find <br /> Your Answers Here.
          </h2>
        </div>

        <div className="row g-4">

          {/* LEFT SIDE */}
          <div className="col-lg-5">
            <div className="faq-articles">
              <h5 className="faq-articles-title">Popular Articles</h5>

              <div className="faq-article-item">
                <a href="#" target="_blank">
                  What is Graphic Design? (2024 Guide)
                </a>
              </div>

              <div className="faq-article-item">
                <a href="#" target="_blank">
                  Web Development 2024 – How It Works?
                </a>
              </div>

              <div className="faq-article-item">
                <a href="#" target="_blank">
                  How To Create A Unique Logo? Guide 2024
                </a>
              </div>

              <div className="faq-article-item mb-0">
                <a href="#" target="_blank">
                  What Is Difference Between Vector & Raster?
                </a>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE ACCORDION */}
          <div className="col-lg-7">
            <div className="faq-panel">
              <div className="accordion" id="faqAccordion">

                {/* Accordion Item 1 */}
                <div className="accordion-item faq-acc-item">
                  <h2 className="accordion-header">
                    <button className="accordion-button faq-acc-btn" data-bs-toggle="collapse" data-bs-target="#faq1">
                      What is Hire A Developer Service?
                    </button>
                  </h2>
                  <div id="faq1" className="accordion-collapse collapse show">
                    <div className="accordion-body faq-acc-body">
                      It is an outsourcing model where developers work full-time for you.
                    </div>
                  </div>
                </div>

                {/* Accordion Item 2 */}
                <div className="accordion-item faq-acc-item">
                  <h2 className="accordion-header">
                    <button className="accordion-button collapsed faq-acc-btn" data-bs-toggle="collapse" data-bs-target="#faq2">
                      Can I hire more than one programmer?
                    </button>
                  </h2>
                  <div id="faq2" className="accordion-collapse collapse">
                    <div className="accordion-body faq-acc-body">
                      Yes, you can hire multiple developers anytime.
                    </div>
                  </div>
                </div>

                {/* Accordion Item 3 */}
                <div className="accordion-item faq-acc-item">
                  <h2 className="accordion-header">
                    <button className="accordion-button collapsed faq-acc-btn" data-bs-toggle="collapse" data-bs-target="#faq3">
                      Are the developers employees of your company?
                    </button>
                  </h2>
                  <div id="faq3" className="accordion-collapse collapse">
                    <div className="accordion-body faq-acc-body">
                      Yes, all developers are full-time employees of our company.
                    </div>
                  </div>
                </div>

                {/* Accordion Item 4 */}
                <div className="accordion-item faq-acc-item">
                  <h2 className="accordion-header">
                    <button className="accordion-button collapsed faq-acc-btn" data-bs-toggle="collapse" data-bs-target="#faq4">
                      How long does it take to arrange a resource?
                    </button>
                  </h2>
                  <div id="faq4" className="accordion-collapse collapse">
                    <div className="accordion-body faq-acc-body">
                      Usually within 72 hours.
                    </div>
                  </div>
                </div>

                {/* Accordion Item 5 */}
                <div className="accordion-item faq-acc-item">
                  <h2 className="accordion-header">
                    <button className="accordion-button collapsed faq-acc-btn" data-bs-toggle="collapse" data-bs-target="#faq5">
                      What is your time zone?
                    </button>
                  </h2>
                  <div id="faq5" className="accordion-collapse collapse">
                    <div className="accordion-body faq-acc-body">
                      We work in IST (UTC +5:30).
                    </div>
                  </div>
                </div>

              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default FAQ;
