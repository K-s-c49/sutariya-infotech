import React from "react";
import "./hero.css";

const Hero = () => {
  return (
    <div>
      {/* HERO */}
      <section className="hero-section  py-5">
        <div className="container">
          <div className="row align-items-center">

            <div className="hero">
              {/* Left Image */}
               <div className="col-lg-6 mb-4">
              <img
                src="./images/illustration3.webp"
                className="img-fluid hero-image"
                alt="Illustration"
              />
            </div>

              {/* Right Content */}
              <div className="col-lg-6">
                <h1 className="display-5 fw-bold mb-3">
                  Welcome to</h1>
                   <h1><strong>Sutariya Infotech</strong></h1> 
                

                <p className="lead mb-4">
                  Your trusted partner in technology solutions.
                </p>

                <p>
                  We provide modern web and software services to help your business
                  grow and stay ahead in the digital world. Lorem ipsum dolor sit amet,
                  consectetur adipisicing elit. Rem eum, laborum nobis repellendus quis
                  iste, qui autem magni iure reiciendis.lorem
                </p>

                <a href="#" className="contact-btn mt-2 px-4 py-2">
                  Contact Us
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Hero;