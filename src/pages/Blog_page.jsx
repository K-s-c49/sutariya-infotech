import React from 'react'
import Navbar from '../Components/Navbar'
import Footer from '../Components/Footer'
import "./about_page.css"
import LatestBlog from '../Components/Latest_blog'
import ScrollToTop from '../Components/Scrolltotop'

const Blog_page = () => {
  return (
    <div>
      <Navbar/>
      <ScrollToTop/>
        {/* BANNER SECTION */}
<section className="custom-banner d-flex align-items-center">
  <div className="container text-center">

    <h1 className="custom-banner-heading mb-2">Blog</h1>

    <nav aria-label="breadcrumb">
      <ol className="breadcrumb custom-breadcrumb justify-content-center d-flex mb-0 p-0 flex">

        <li className="breadcrumb-item d-flex align-items-center">
          <a className="custom-breadcrumb-link" href="#">Home</a>
        </li>

        <li className="d-flex align-items-center px-2 breadcrumb-arrow"> 
          <i className="bi bi-arrow-right"></i>
        </li>

        <li className="breadcrumb-item active custom-breadcrumb-active text-white" aria-current="page">
          Blog
        </li>

      </ol>
    </nav>

  </div>
</section>
<LatestBlog/>

 <div class="container global-inner mb-5 d-flex justify-content-center">
  <nav aria-label="Page navigation">
    <ul class="pagination custom-pagination">
      <li class="page-item">
        <a class="page-link" href="#" aria-label="Previous">
          <span aria-hidden="true">&laquo;</span>
        </a>
      </li>
      <li class="page-item"><a class="page-link" href="#">1</a></li>
      <li class="page-item"><a class="page-link" href="#">2</a></li>
      <li class="page-item"><a class="page-link" href="#">3</a></li>
      <li class="page-item">
        <a class="page-link" href="#" aria-label="Next">
          <span aria-hidden="true">&raquo;</span>
        </a>
      </li>
    </ul>
  </nav>
</div>

<style>
    {
        `/* Pagination container centered with flexbox */
.custom-pagination {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 10px; /* spacing between items */
  padding: 0;
}

/* Pagination items */
.custom-pagination .page-item .page-link {
  border-radius: 10px;
  padding: 10px 18px;
  font-size: 16px;
  font-weight: 600;
  color: #061a3c;
  background: #ffffff;
  border: 2px solid #d9d9d9;
  transition: all 0.3s ease;
}

/* Hover effect */
.custom-pagination .page-item .page-link:hover {
  background: #061a3c;
  color: #fff;
  border-color: #061a3c;
  transform: translateY(-2px);
}

/* Active state */
.custom-pagination .page-item.active .page-link {
  background: #061a3c;
  color: #fff;
  border-color: #061a3c;
}

/* Remove focus glow */
.custom-pagination .page-link:focus {
  box-shadow: none;
}

/* Make it fully responsive */
@media (max-width: 768px) {
  .custom-pagination .page-item .page-link {
    padding: 8px 14px;
    font-size: 14px;
  }
}

@media (max-width: 480px) {
  .custom-pagination {
    gap: 6px;
  }

  .custom-pagination .page-item .page-link {
    padding: 6px 10px;
    font-size: 13px;
  }
}

`
    }
</style>

      <Footer/>
    </div>
  )
}

export default Blog_page

