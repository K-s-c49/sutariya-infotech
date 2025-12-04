import React from "react";
import "./footer.css";

const Footer = () => {
  return (
    <footer className="site-footer">
      <div className="container global-inner">
        <div className="row footer-main-row">

          {/* Column 1: Logo + contact + social */}
          <div className="col-lg-3 col-md-6 footer-col">
            <img
              src="./images/Logo.webp"
              alt="Sutariya Infotech"
              className="footer-logo"
            />

            <ul className="footer-contact list-unstyled">
              <li>
                <i className="bi bi-geo-alt-fill"></i>
                224- Golden square, Near D-mart, Surat, Gujarat-394105
              </li>

              <li>
                <i className="bi bi-telephone-fill"></i>
                <a href="tel:+917435069774"> +91 74350 69774</a>
              </li>

              <li>
                <i className="bi bi-envelope-fill"></i>
                <a href="mailto:info@sutariyainfotech.com">
                  info@sutariyainfotech.com
                </a>
              </li>
            </ul>

            <ul className="footer-social list-unstyled">
              <li><a href="#"><i className="bi bi-facebook"></i></a></li>
              <li><a href="#"><i className="bi bi-twitter-x"></i></a></li>
              <li><a href="#"><i className="bi bi-youtube"></i></a></li>
              <li><a href="#"><i className="bi bi-instagram"></i></a></li>
              <li><a href="#"><i className="bi bi-linkedin"></i></a></li>
            </ul>
          </div>

          {/* Column 2: Our Services */}
          <div className="col-lg-3 col-md-6 footer-col">
            <h5 className="footer-title">Our Services</h5>
            <ul className="footer-links list-unstyled">
              <li><a href="#">Web Development</a></li>
              <li><a href="#">Graphics Designing</a></li>
              <li><a href="#">Social Media Marketing</a></li>
              <li><a href="#">Mobile App Development</a></li>
              <li><a href="#">UI/UX Development</a></li>
              <li><a href="#">E-Commerce Solutions</a></li>
              <li><a href="#">SEO</a></li>
              <li><a href="#">IT Consulting</a></li>
            </ul>
          </div>

          {/* Column 3: Important Links */}
          <div className="col-lg-3 col-md-6 footer-col">
            <h5 className="footer-title">Important Links</h5>
            <ul className="footer-links list-unstyled">
              <li><a href="#">Home</a></li>
              <li><a href="#">About Us</a></li>
              <li><a href="#">Services</a></li>
              <li><a href="#">Portfolios</a></li>
              <li><a href="#">Our Media</a></li>
              <li><a href="#">Contact Us</a></li>
              <li><a href="#">Privacy Policy</a></li>
            </ul>
          </div>

          {/* Column 4: Recent Posts */}
          <div className="col-lg-3 col-md-6 footer-col">
            <h5 className="footer-title">Recent Posts</h5>

            <ul className="footer-posts list-unstyled">
              <li>
                <a href="#">
                  AI Search Optimization: The Future of Smarter, Faster, More Accurate Search
                </a>
                <span className="post-date">July 28, 2025</span>
              </li>

              <li>
                <a href="#">
                  What is Pay-Per-Click (PPC) Advertising? Complete Beginner Guide
                </a>
                <span className="post-date">July 7, 2025</span>
              </li>
            </ul>
          </div>

        </div>
      </div>

      {/* Bottom Bar */}
      <div className="footer-bottom">
        <div className="container">
          <div className="footer-bottom-row">

            {/* Left side links */}
            <ul className="footer-bottom-links list-unstyled">
              <li><a href="#">About Us</a></li>
              <li><a href="#">Portfolio</a></li>
              <li><a href="#">Contact</a></li>
            </ul>

            {/* Right side copyright */}
            <div className="footer-copy">
              © 2025 Sutariya Infotech | Powered by Sutariya Group
            </div>

          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
