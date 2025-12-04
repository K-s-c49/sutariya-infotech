import React from 'react'
import Navbar from '../Components/Navbar'
import Footer from '../Components/Footer'
import "./about_page.css"
import Get_to_touch from '../Components/Get_to_touch'
import ScrollToTop from '../Components/Scrolltotop'

const Contact_page = () => {
  return (
    <div>
      <Navbar/>
      <ScrollToTop/>
     {/* BANNER SECTION */}
<section className="custom-banner d-flex align-items-center">
  <div className="container text-center">

    <h1 className="custom-banner-heading mb-2">Contact</h1>

    <nav aria-label="breadcrumb">
      <ol className="breadcrumb custom-breadcrumb justify-content-center d-flex mb-0 p-0 flex">

        <li className="breadcrumb-item d-flex align-items-center">
          <a className="custom-breadcrumb-link" href="/">Home</a>
        </li>

        <li className="d-flex align-items-center px-2 breadcrumb-arrow"> 
          <i className="bi bi-arrow-right"></i>
        </li>

        <li className="breadcrumb-item active custom-breadcrumb-active text-white" aria-current="page">
          Contact
        </li>

      </ol>
    </nav>

  </div>
</section>

 <section className="contact-area bg-light" id="contact">
  <div className="container">

    {/* Section Title */}
    <h1 className="contact-heading">Get In Touch</h1>

    <div className="row g-4 align-items-start">

      {/* LEFT PANEL */}
      <div className="col-lg-4">
        <div className="info-card">

          {/* Email / Phone */}
          <div className="info-item">
            <div className="info-icon">
              <i className="bi bi-envelope"></i>
            </div>
            <div>
              <h5 className="info-title">Email & Phone</h5>
              <p className="info-text">info@sutariyainfotech.com</p>
              <a href="tel:+917435069774" className="info-link">+91 74350 69774</a>
            </div>
          </div>

          <hr className="info-divider" />

          {/* Location */}
          <div className="info-item">
            <div className="info-icon">
              <i className="bi bi-geo-alt"></i>
            </div>
            <div>
              <h5 className="info-title">Our Location</h5>
              <p className="info-text">
                224- Golden Square, Near D-mart,<br />
                Mota Varachha, Surat, Gujarat-394105
              </p>
            </div>
          </div>

          <hr className="info-divider" />

          {/* Contact Us */}
          <div className="info-item">
            <div className="info-icon">
              <i className="bi bi-share"></i>
            </div>
            <div>
              <h5 className="info-title">Get In Touch</h5>
              <p className="info-text">info@sutariyainfotech.com</p>
              <a href="tel:+917435069774" className="info-link">+91 74350 69774</a>
            </div>
          </div>

        </div>
      </div>

      {/* RIGHT FORM */}
      <div className="col-lg-8">
        <p className="form-title">
          If you prefer, you can also use the contact form below to send us a message:
        </p>

        <form className="contact-form">
          <div className="row g-3">

            <div className="col-md-6">
              <input type="text" className="form-control input-field" placeholder="Name*" required />
            </div>
                <br />
            <div className="col-md-6">
              <input type="email" className="form-control input-field" placeholder="E-mail Address*" required />
            </div>
                <br />
            <div className="col-12">
              <input type="text" className="form-control input-field" placeholder="Subject*" required />
            </div>
                    <br />
            <div className="col-12">
              <textarea className="form-control input-field" rows="5" placeholder="Message"></textarea>
            </div>
            <br />
            <div className="col-12">
              <button type="submit" className="btn contact-btn">Send Message</button>
            </div>
        
          </div>
        </form>
      </div>

    </div>
  </div>
</section>

<style>
    {`
   /* Parent Section */
.contact-area {
  padding: 80px 0;
}


/* Title */
.contact-heading {
  text-align: center;
  font-size: 36px;
  font-weight: 700;
  margin-bottom: 40px;
}

/* Left Info Card */
.info-card {
  background: #fff;
  padding: 25px;
  border-radius: 12px;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.05);
}

.info-item {
  display: flex;
  gap: 15px;
  align-items: flex-start;
}

.info-icon {
  width: 45px;
  height: 45px;
  background: #061a3c;
  color: #fff;
  border-radius: 50%;
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 20px;
}

.info-title {
  font-weight: 700;
}

.info-text {
  color: #6c757d;
  margin: 5px 0;
}

.info-link {
  color: #061a3c;
  font-weight: 600;
  text-decoration: none;
  transition: 0.3s;
}

.info-link:hover {
  color: #ffa500;
}

.info-divider {
  margin: 20px 0;
}

/* Right Panel (Form) */
.form-title {
  font-size: 16px;
  margin-bottom: 20px;
  color: #555;
}

/* Inputs */
.input-field {
  border-radius: 10px;
  border: 2px solid #dcdcdc;
  padding: 12px 15px;
  transition: 0.3s;
  width: 100%;
  max-width: 400px;      /* PERFECT width on large screens */
  display: block;
}

.input-field:focus {
  border-color: #061a3c;
  box-shadow: none;
}

/* Remove <br> spacing problem */
.contact-form br {
  display: none !important;   /* FIXED */
}



/* Submit Button */
.contact-btn {
  padding: 12px 30px;
  background: #061a3c;
  color: white;
  font-weight: 600;
  border-radius: 10px;
  transition: 0.3s;
  border: none;
  width: auto;
}

.contact-btn:hover {
  background: #183b72;
  transform: translateY(-3px);
}

/* RESPONSIVE */
@media (max-width: 991px) {
  .input-field {
    width: 100% !important;
  }
}

@media (max-width: 768px) {
  .contact-heading {
    font-size: 30px;
  }

  .info-card {
    padding: 20px;
  }

  .input-field {
    padding: 10px;
  }

  .contact-btn {
    width: 100%;
  }
}
`}
</style>

<div class="custom-map-container">
    <iframe
        class="custom-map-iframe"
        src="https://maps.google.com/maps?q=6VRC%2B6J2%20Besides%20DMart%2C%20Golden%20Square%2C%20Golden%20City%20Rd%2C%20Mota%20Varachha%2C%20Surat%2C%20Gujarat%20394105&t=m&z=14&output=embed&iwloc=near"
        loading="lazy"
        allowfullscreen
        referrerpolicy="no-referrer-when-downgrade">
    </iframe>
</div>



<style>
  {`
  /* Wrapper */
.custom-map-container {
    position: relative;
    width: 100%;
    overflow: hidden;
    border-radius: 18px;
    box-shadow: 0 10px 40px rgba(0, 0, 0, 0.15);
    background: #f8f9fa;
}

/* Iframe inside */
.custom-map-iframe {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    border: 0;
    border-radius: inherit;
}

/* -------------------------------
   Responsive Aspect Ratios
   ------------------------------- */

/* Mobile → 1:1 */
.custom-map-container {
    aspect-ratio: 1 / 1;
}

/* Tablets → 4:3 */
@media (min-width: 576px) {
    .custom-map-container {
        aspect-ratio: 4 / 3;
    }
}

/* Medium devices → 16:9 */
@media (min-width: 768px) {
    .custom-map-container {
        aspect-ratio: 16 / 9;
    }
}

/* Large desktops → 21:9 (ULTRA cinematic) */
@media (min-width: 1200px) {
    .custom-map-container {
        aspect-ratio: 21 / 9;
    }
}

/* Extra-large desktops → Wider but stable */
@media (min-width: 1600px) {
    .custom-map-container {
        max-width: 1600px;
        margin-inline: auto;
    }
}

`}
</style>

<section class="si-connect-wrapper">
    <div class="si-connect-container">
        <div class="si-connect-row">
            <div class="si-connect-col">

                <h3 class="si-connect-title">
                    Stay Connected with Sutariya Infotech:–
                </h3>

                <div class="si-connect-content">

                    <p class="si-connect-paragraph">
                        <span class="si-icon si-icon-sun"></span>
                        <span class="si-text-block">
                            Join the Conversation: Follow us on our social media profiles to stay in the loop with the latest news,
                            exclusive promotions, and exciting updates. We cherish our vibrant community and want to keep you fully immersed
                            in the world of <strong>Sutariya Infotech</strong>.
                        </span>
                    </p>

                    <p class="si-connect-paragraph">
                        <span class="si-icon si-icon-stars"></span>
                        <span class="si-text-block">
                            Your Window to Our World: Dive into the heart of <strong>Sutariya Infotech</strong> and explore what makes us unique.
                            Our social media platforms are your key to discovering the essence of our brand.
                        </span>
                    </p>

                    <p class="si-connect-paragraph">
                        <span class="si-icon si-icon-rocket"></span>
                        <span class="si-text-block">
                            Elevate Your Experience: At <strong>Sutariya Infotech</strong>, your satisfaction is our unwavering commitment.
                            We eagerly anticipate your feedback, inquiries, and interactions. Let’s embark on this journey together!
                        </span>
                    </p>

                    <p class="si-connect-ending">
                        <strong>Choose to connect with us today, and we can’t wait to embark on this exciting adventure with you.</strong>
                        Thank you for choosing <strong>Sutariya Infotech</strong> – where your satisfaction is our ultimate destination.
                    </p>

                </div>

            </div>
        </div>
    </div>
</section>

<style>
  {`
  /* Section Wrapper */
.si-connect-wrapper {
    padding: 60px 0;
    background: #ffffff;
}

/* Container */
.si-connect-container {
    max-width: 1140px;
    margin: 0 auto;
    padding: 0 20px;
}

/* Row */
.si-connect-row {
    display: flex;
    justify-content: center;
}

/* Column */
.si-connect-col {
    width: 100%;
    max-width: 900px;
}

/* Heading */
.si-connect-title {
    font-size: 2rem;
    font-weight: 600;
    margin-bottom: 28px;
    color: #1a1a1a;
}

/* Content */
.si-connect-content {
    line-height: 1.7;
    color: #333;
}

/* Paragraph layout */
.si-connect-paragraph {
    display: flex;
    align-items: flex-start;
    gap: 14px;
    margin-bottom: 24px;
}

/* Ensures text stays inline and prevents strong from breaking */
.si-text-block {
    display: inline-block;
    width: 100%;
    word-break: normal;
    white-space: normal;
}

/* Ending paragraph */
.si-connect-ending {
    margin-top: 30px;
    font-weight: 600;
    color: #111;
    line-height: 1.6;
}

/* Icons */
.si-icon {
    font-size: 32px;
    line-height: 1;
    color: #f4b400; /* soft golden */
}

/* Custom icon content */
.si-icon-sun::before {
    content: "☀️";
}
.si-icon-stars::before {
    content: "✨";
}
.si-icon-rocket::before {
    content: "🚀";
}

/* Responsive Typography */
@media (max-width: 768px) {
    .si-connect-title {
        font-size: 1.7rem;
    }
}

@media (max-width: 576px) {
    .si-connect-title {
        font-size: 1.5rem;
    }
    .si-connect-paragraph {
        flex-direction: column;
        gap: 6px;
    }
}

  
  `}
</style>

      <Footer/>
    </div>
  )
}

export default Contact_page
