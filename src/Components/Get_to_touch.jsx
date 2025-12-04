import React from "react";
import "./get_to_touch.css";

const Get_to_touch = () => {
  return (
    <section className="contact-section global-section" >
      <div className="container global-inner">

        {/* Section Title */}
        <h1 className="contact-title">Get In Touch</h1>

        <div className="row g-4 align-items-start">

          {/* LEFT PANEL */}
          <div className="col-lg-4">
            <div className="contact-box">

              {/* Email & Phone */}
              <div className="contact-item">
                <div className="icon-box">
                  <i className="bi bi-envelope"></i>
                </div>
                <div>
                  <h5 className="item-title">Email & Phone</h5>
                  <p className="item-text">info@sutariyainfotech.com</p>
                  <a href="tel:+917435069774" className="item-link">+91 74350 69774</a>
                </div>
              </div>

              <hr className="divider" />

              {/* Location */}
              <div className="contact-item">
                <div className="icon-box">
                  <i className="bi bi-geo-alt"></i>
                </div>
                <div>
                  <h5 className="item-title">Our Location</h5>
                  <p className="item-text">
                    224- Golden Square, Near D-mart,<br />
                    Mota Varachha, Surat, Gujarat-394105
                  </p>
                </div>
              </div>

              <hr className="divider" />

              {/* Contact Us */}
              <div className="contact-item">
                <div className="icon-box">
                  <i className="bi bi-share"></i>
                </div>
                <div>
                  <h5 className="item-title">Get In Touch</h5>
                  <p className="item-text">info@sutariyainfotech.com</p>
                  <a href="tel:+917435069774" className="item-link">+91 74350 69774</a>
                </div>
              </div>

            </div>
          </div>

          {/* RIGHT FORM */}
          <div className="col-lg-8">
            <p className="form-heading">
              If you prefer, you can also use the contact form below to send us a message:
            </p>

            <form>
  <div className="row g-3">

    <div className="col-md-6">
      <input
        type="text"
        className="form-control contact-input"
        placeholder="Name*"
        required
      />
    </div>

    <div className="col-md-6">
      <input
        type="email"
        className="form-control contact-input"
        placeholder="E-mail Address*"
        required
      />
    </div>

    <div className="col-12">
      <input
        type="text"
        className="form-control contact-input"
        placeholder="Subject*"
        required
      />
    </div>

    <div className="col-12">
      <textarea
        className="form-control contact-input"
        rows="5"
        placeholder="Message"
      ></textarea>
    </div>

    <div className="col-12">
      <button type="submit" className="btn btn-gradient w-100 w-md-auto">
        Send Message
      </button>
    </div>

  </div>
</form>

          </div>

        </div>
      </div>
    </section>
  );
};

export default Get_to_touch;
