import React from 'react'
import "./about_page.css";
import Navbar from '../Components/Navbar';
import Footer from '../Components/Footer';
import Service from '../Components/Service';
import Review from '../Components/Review';
import ScrollToTop from '../Components/Scrolltotop';


const Service_page = () => {
  return (
    <div>
      <Navbar/>
      <ScrollToTop/>      <section className="custom-banner d-flex align-items-center">
  <div className="container text-center">

    <h1 className="custom-banner-heading mb-2">Services</h1>

    <nav aria-label="breadcrumb">
      <ol className="breadcrumb custom-breadcrumb justify-content-center d-flex mb-0 p-0 flex">

        <li className="breadcrumb-item d-flex align-items-center">
          <a className="custom-breadcrumb-link" href="#">Home</a>
        </li>

        <li className="d-flex align-items-center px-2 breadcrumb-arrow"> 
          <i className="bi bi-arrow-right"></i>
        </li>

        <li className="breadcrumb-item active custom-breadcrumb-active text-white" aria-current="page">
          Services
        </li>

      </ol>
    </nav>

  </div>
</section>
   <Service/>
   <Review/>

      <Footer/>
    </div>
  )
}

export default Service_page
