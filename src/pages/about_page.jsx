import React from "react";
import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import "./about_page.css";
// import About from "../Components/About"; // Remove if not used

const About_page = () => {
  return (
    <>
      <Navbar />

      {/* BANNER SECTION */}
<section className="custom-banner d-flex align-items-center">
  <div className="container text-center">

    <h1 className="custom-banner-heading mb-2">About Us</h1>

    <nav aria-label="breadcrumb">
      <ol className="breadcrumb custom-breadcrumb justify-content-center d-flex mb-0 p-0 flex">

        <li className="breadcrumb-item d-flex align-items-center">
          <a className="custom-breadcrumb-link" href="#">Home</a>
        </li>

        <li className="d-flex align-items-center px-2 breadcrumb-arrow"> 
          <i className="bi bi-arrow-right"></i>
        </li>

        <li className="breadcrumb-item active custom-breadcrumb-active text-white" aria-current="page">
          About Us
        </li>

      </ol>
    </nav>

  </div>
</section>


      {/* ABOUT SECTION */}
      <section className="info-section">
        <div className="containerr">

          {/* LEFT IMAGE */}
          <div className="left_c">
            <img
              src="images/about2.webp"
              alt="About"
            />
          </div>

          {/* RIGHT CONTENT */}
          <div className="right_c">

            <span className="text-uppercase fw-semibold info-title-tag">
              Sutariya Infotech: Elevating Your Digital Presence
            </span>

            <h1 className="fw-bold mt-2 mb-4">Who Are We?</h1>

            <p className="text-muted mb-4">
              Established in 2020, Sutariya Infotech has quickly risen to prominence 
              as a distinguished leader in the IT and software solutions industry, 
              proudly headquartered in India. Our unwavering commitment to innovation 
              and passion for crafting cutting-edge mobile apps, captivating graphic 
              designs, and engaging websites have solidified our reputation. Our 
              skilled team & our products are engineered to bring growth to your business.
            </p>

            <p className="text-muted mb-4">
              At Sutariya Infotech, we take immense pride in providing world-class design 
              services and cost-effective website and mobile application development 
              solutions that prioritize customer satisfaction above all else.
            </p>

            {/* CHECKLIST */}
            <ul className="list-unstyled info-feature-list">
              <li className="d-flex align-items-start">
                <i className="fa-solid fa-check"></i>
                <span>Excellent Design Services</span>
              </li>

              <li className="d-flex align-items-start">
                <i className="fa-solid fa-check"></i>
                <span>World-Class Website & Mobile App Development</span>
              </li>

              <li className="d-flex align-items-start">
                <i className="fa-solid fa-check"></i>
                <span>Cost-Effective Services With Customer Satisfaction</span>
              </li>
            </ul>

            {/* STATS */}
            <div className="abc d-flex gap-2 mt-4">
              <div>
                <h3>119</h3>
                <p>Happy Clients</p>
              </div>
              <div>
                <h3>220</h3>
                <p>Projects Done</p>
              </div>
              <div>
                <h3>1826</h3>
                <p>Days Of Work</p>
              </div>
            </div>

          </div>

        </div>
      </section>

  {/* EXPERIENCE SECTION */}
<section className="exp-section">
  <div className="exp-container">

    {/* LEFT SIDE - IMAGE */}
    <div className="exp-left">
      <img
        src="images/about-back (1).webp"
        className="exp-image"
        alt="Experience"
      />

      <div className="exp-play-btn">
        <svg viewBox="0 0 24 24">
          <path d="M8 5l11 7-11 7z" />
        </svg>
      </div>
    </div>

    {/* RIGHT SIDE - CONTENT */}
    <div className="exp-right">
      <h2 className="fw-bold exp-title">
        We Work With 4 Years Of Experience
      </h2>

      <p className="exp-desc">
        At Sutariya Infotech, we are your comprehensive IT partner, offering a
        diverse range of services committed to your success. We understand the
        digital age requires multifaceted solutions, and we’re here to help you
        thrive.
      </p>

      <div className="exp-lists">
        <ul className="exp-list">
          <li><svg viewBox="0 0 24 24"><path d="M3.5 12.5L9.7 18.7 20.5 6.9" /></svg>Web Design & Development.</li>
          <li><svg viewBox="0 0 24 24"><path d="M3.5 12.5L9.7 18.7 20.5 6.9" /></svg>Graphics Design.</li>
          <li><svg viewBox="0 0 24 24"><path d="M3.5 12.5L9.7 18.7 20.5 6.9" /></svg>Customized Solutions.</li>
          <li><svg viewBox="0 0 24 24"><path d="M3.5 12.5L9.7 18.7 20.5 6.9" /></svg>Digital Marketing.</li>
          <li><svg viewBox="0 0 24 24"><path d="M3.5 12.5L9.7 18.7 20.5 6.9" /></svg>E-commerce Solutions.</li>
        </ul>

        <ul className="exp-list">
          <li><svg viewBox="0 0 24 24"><path d="M3.5 12.5L9.7 18.7 20.5 6.9" /></svg>Mobile App Development.</li>
          <li><svg viewBox="0 0 24 24"><path d="M3.5 12.5L9.7 18.7 20.5 6.9" /></svg>UI/UX Development.</li>
          <li><svg viewBox="0 0 24 24"><path d="M3.5 12.5L9.7 18.7 20.5 6.9" /></svg>Software Development.</li>
          <li><svg viewBox="0 0 24 24"><path d="M3.5 12.5L9.7 18.7 20.5 6.9" /></svg>IT Consulting.</li>
          <li><svg viewBox="0 0 24 24"><path d="M3.5 12.5L9.7 18.7 20.5 6.9" /></svg>Maintenance & Support.</li>
        </ul>
      </div>
    </div>

  </div>
</section>

<section className="team-section">
  <div className="container">

    {/* Section Title */}
    <div className="team-title">
      <small>Team Member</small>
      <h2>Our Dedicated Team</h2>
    </div>

    {/* Team Flex Grid */}
    <div className="team-wrapper">

      <div className="team-card">
        <img src="./images/khushi-520x562.webp" alt="" />
        <div className="team-name">S.S Sutariya</div>
        <div className="team-role">CEO</div>
      </div>

      <div className="team-card">
        <img src="./images/khushi-520x562.webp" alt="" />
        <div className="team-name">Khushi Sutariya</div>
        <div className="team-role">HR</div>
      </div>

      <div className="team-card">
        <img src="./images/khushi-520x562.webp" alt="" />
        <div className="team-name">Jinal Lakhani</div>
        <div className="team-role">Graphic Designer</div>
      </div>

      <div className="team-card">
        <img src="./images/khushi-520x562.webp" alt="" />
        <div className="team-name">Nenshi Gajera</div>
        <div className="team-role">Web Developer</div>
      </div>

      <div className="team-card">
        <img src="./images/khushi-520x562.webp" alt="" />
        <div className="team-name">Alisha Timbadiya</div>
        <div className="team-role">Web Developer</div>
      </div>

      <div className="team-card">
        <img src="./images/khushi-520x562.webp" alt="" />
        <div className="team-name">Fenil Mangukiya</div>
        <div className="team-role">Digital Marketing</div>
      </div>

      <div className="team-card">
        <img src="./images/khushi-520x562.webp" alt="" />
        <div className="team-name">Krinal Madariya</div>
        <div className="team-role">Digital Marketing</div>
      </div>

      <div className="team-card">
        <img src="./images/khushi-520x562.webp" alt="" />
        <div className="team-name">Tanvi Kathiriya</div>
        <div className="team-role">Digital Marketing</div>
      </div>

    </div>
  </div>
</section>

<section className="timeline-section">
  <div className="container">

    {/* Section Header */}
    <div className="timeline-title text-center">
      <small>Our Story</small>
      <h2>The Story of Sutariya Infotech</h2>
    </div>

    <p className="text-center mt-4 col-lg-8 mx-auto">
      Our voyage to becoming the premier IT company in Surat has been marked by a series of triumphs and trials. Each challenge we encountered served as a crucible, refining us into a stronger, wiser, and more resilient entity. Today, with a dedicated team of over 20+ talented professionals, we’ve evolved into a closely-knit family, united by a common mission – to empower startups and established enterprises alike with cutting-edge technological solutions.
    </p>
    <br />
     <p className="text-center mt-4 col-lg-8 mx-auto">
      Our story began with a vision – a vision to make a difference in the world of technology. We started with modest resources and a passionate drive to provide innovative IT solutions that would transform businesses.
    </p>

    {/* Timeline */}
    <div className="timeline-wrapper">

      <div className="timeline-line"></div>

      {/* 2020 */}
      <div className="timeline-item mt-5">
        <div className="timeline-dot"></div>
        <div className="timeline-content left">
          <div className="year">2020</div>
          <div className="timeline-card">
            <h5>Established</h5>
            <p>
              Founded in Surat by <strong>S.S. Sutariya</strong>. Started work
              in Website Designing & Graphics Designing.
            </p>
          </div>
        </div>
      </div>

      {/* 2021 */}
      <div className="timeline-item mt-5">
        <div className="timeline-dot"></div>
        <div className="timeline-content right">
          <div className="year">2021</div>
          <div className="timeline-card">
            <h5>Office Founded</h5>
            <p>We started the office with 3 people from the team.</p>
          </div>
        </div>
      </div>

      {/* 2022 */}
      <div className="timeline-item mt-5">
        <div className="timeline-dot"></div>
        <div className="timeline-content left">
          <div className="year">2022</div>
          <div className="timeline-card">
            <h5>Big Restructuring</h5>
            <p>
             Sutariya Infotech's significant restructuring aims to streamline operations, enhance service delivery, and align with emerging market demands for sustained growth and innovation. We were now 10+ team members.
            </p>
          </div>
        </div>
      </div>

      {/* 2023 */}
      <div className="timeline-item mt-5">
        <div className="timeline-dot"></div>
        <div className="timeline-content right">
          <div className="year">2023</div>
          <div className="timeline-card">
            <h5>New Office Opened</h5>
            <p>We opened a new office in August 2023.</p>
          </div>
        </div>
      </div>

    </div>
  </div>
</section>

<section className="logo-section py-4">
  <div className="container">
    <div className="logo-wrapper">

      <img src="https://sutariyainfotech.com/wp-content/uploads/2023/09/01.png" alt="Logo" />
      <img src="https://sutariyainfotech.com/wp-content/uploads/2023/09/03.png" alt="Logo" />
      <img src="https://sutariyainfotech.com/wp-content/uploads/2023/09/07.png" alt="Logo" />
      <img src="https://sutariyainfotech.com/wp-content/uploads/2023/09/08.png" alt="Logo" />
      <img src="https://sutariyainfotech.com/wp-content/uploads/2023/09/06.png" alt="Logo" />
      <img src="https://sutariyainfotech.com/wp-content/uploads/2023/09/09.png" alt="Logo" />
      <img src="https://sutariyainfotech.com/wp-content/uploads/2023/09/gajera_impex_logo.png" alt="Logo" />
      <img src="https://sutariyainfotech.com/wp-content/uploads/2023/09/grappy_organic_logo.png" alt="Logo" />

    </div>
  </div>
</section>

<section className="stats-section">
  <div className="container">
    <div className="stats-wrapper">

      <div className="stat-box">
        <h3>119</h3>
        <p>Happy Clients</p>
      </div>

      <div className="stat-box">
        <h3>200</h3>
        <p>Projects Done</p>
      </div>

      <div className="stat-box">
        <h3>1269</h3>
        <p>Days Of Work</p>
      </div>

    </div>
  </div>
</section>


      <Footer />
    </>
  );
};

export default About_page;
