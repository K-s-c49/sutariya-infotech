import React from 'react'
import "./banner.css"

const Banner = () => {
  return (
    
    <section class="custom-banner d-flex align-items-center">
  <div class="container text-center">

    <h1 class="custom-banner-heading mb-2">About Us</h1>

    <nav aria-label="breadcrumb">
      <ol class="breadcrumb custom-breadcrumb justify-content-center d-flex  mb-0">
        <li class="breadcrumb-item">
          <a class="custom-breadcrumb-link" href="#">Home</a>
        </li>
        <li class="breadcrumb-item active custom-breadcrumb-active" aria-current="page">
          About Us
        </li>
      </ol>
    </nav>

  </div>
</section>

  )
}

export default Banner
