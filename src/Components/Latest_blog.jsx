import React from "react";
import "./latest_blog.css";

const LatestBlog = () => {
  return (
    <section className="modern-blog-section global-section">
      <div className="container global-inner">

        {/* Heading */}
        <div className="row mb-4">
  <div className="col-12 text-center d-flex flex-column align-items-center">
    
    <h2 className="modern-blog-title text-center">
      Latest Blogs
    </h2>

    <p className="modern-blog-subtext text-center">
      "Stay informed with our latest insights. Make checking our blogs
      a habit for valuable tips and updates!"
    </p>

  </div>
  <br /><br />
</div>


        {/* Blog Grid */}
        <div className="row g-4 global-inner"  >
          {[
            {
              img: "https://sutariyainfotech.com/wp-content/uploads/2025/07/AI-11111-530x400.png",
              date: "July 28, 2025",
              title: "AI Search Optimization: The Future of Smarter, Faster & More Accurate Search",
              url: "https://sutariyainfotech.com/ai-search-optimization-the-future-of-smarter-faster-and-more-accurate-search/"
            },
            {
              img: "https://sutariyainfotech.com/wp-content/uploads/2025/07/PPC1-530x400.jpg",
              date: "July 7, 2025",
              title: "What is Pay-Per-Click (PPC) Advertising? A Complete Guide for Beginners",
              url: "https://sutariyainfotech.com/what-is-pay-per-click-ppc-advertising-a-complete-guide-for-beginners/"
            },
            {
              img: "https://sutariyainfotech.com/wp-content/uploads/2025/07/SEO1-530x400.webp",
              date: "July 7, 2025",
              title: "The Future of SEO: Trends, Technologies & Strategies for 2025 & Beyond",
              url: "https://sutariyainfotech.com/the-future-of-seo-trends-technologies-and-strategies-to-watch-in-2025-and-beyond/"
            }
          ].map((blog, index) => (
            <div key={index} className="col-12 col-md-6 col-lg-4">
              <div className="modern-blog-card">

                <a href={blog.url}>
                  <img src={blog.img} alt={blog.title} className="modern-blog-img" />
                </a>

                <div className="modern-blog-body">
                  <p className="modern-blog-date">{blog.date}</p>
                  <h3 className="modern-blog-heading">
                    <a href={blog.url}>{blog.title}</a>
                  </h3>
                </div>

                <div className="modern-blog-footer">
                  <a href={blog.url} className="modern-blog-btn">Read More</a>
                </div>

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default LatestBlog;
