import React from "react";
import { Link } from "react-router-dom";
import "../dist/css/main.css";
import "../dist/css/responsive.css";
import "../dist/css/default-theme.css";
import "../dist/css/sticky-header.css";
import "../dist/css/box-layout.css";
import "../dist/css/dark-mode.css";
import "../dist/css/rtl.css";
import "../dist/js/jquery-3.7.1.min.js";
import "../dist/js/jquery.nice-select.min.js";
import "../dist/js/jquery.magnific-popup.min.js";
import "../dist/js/viewport.jquery.js";
import "../dist/js/odometer.min.js";
import "../dist/js/vanilla-tilt.min.js";
import blogOne from "../dist/images/blog/one.png";
import blogTwo from "../dist/images/blog/two.png";
import blogThree from "../dist/images/blog/three.png";
import blogBg from "../dist/images/blog/blog-bg.png";
import spade from "../dist/images/blog/spade-base.png";
import spadeTwo from "../dist/images/blog/spade.png";

const Blog = () => {
  const blogs = [
    { id: 1, img: blogOne, tag: "Health", comments: 3 },
    { id: 2, img: blogTwo, tag: "Education", comments: 8 },
    { id: 3, img: blogThree, tag: "Food", comments: 13 },
  ];

  return (
    <section className="blog">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-12 col-md-8 col-xl-7">
            <div
              className="section__header text-center"
              data-aos="fade-up"
              data-aos-duration="1000"
            >
              <span className="sub-title">
                <i className="icon-donation"></i> Start donating poor people
              </span>
              <h2 className="title-animation">
                Our Latest <span>News</span> & Articles you like
              </h2>
            </div>
          </div>
        </div>

        <div className="row gutter-40">
          {blogs.map((blog, index) => (
            <div key={blog.id} className="col-12 col-lg-6 col-xl-4">
              <div
                className="blog__single-wrapper"
                data-aos="fade-up"
                data-aos-duration="1000"
                data-aos-delay={index * 300}
              >
                <div className="blog__single van-tilt">
                  <div className="blog__single-thumb">
                    <Link to="">
                      <img src={blog.img} alt="Blog" />
                    </Link>
                    <div className="tag">
                      <Link to="">
                        <i className="fa-solid fa-tags"></i> {blog.tag}
                      </Link>
                    </div>
                  </div>
                  <div className="blog__single-inner">
                    <div className="blog__single-meta">
                      <p>
                        <i className="icon-user"></i> Robert Fox
                      </p>
                      <p>
                        <i className="icon-message"></i> Comments (
                        {blog.comments})
                      </p>
                    </div>
                    <div className="blog__single-content">
                      <h5>
                        <Link to="">
                          IT Service Case Studies Accelerate Business Fly
                          Success Tech
                        </Link>
                      </h5>
                    </div>
                    <div className="blog__single-cta">
                      <Link
                        to="#"
                        aria-label="blog details"
                        title="blog details"
                      >
                        Read More{" "}
                        <i className="fa-solid fa-circle-arrow-right"></i>
                      </Link>
                    </div>
                  </div>
                  <img src={spadeTwo} alt="Decoration" className="spade-two" />
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="row">
          <div className="col-12">
            <div className="section__cta cta text-center">
              <Link
                to="/blogviewall"
                aria-label="our blog"
                title="our blog"
                className="btn--primary"
              >
                View All <i className="fa-solid fa-arrow-right"></i>
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="blog-bg">
        <img src={blogBg} alt="Background" />
      </div>
      <div className="spade">
        <img src={spade} alt="Decoration" className="base-img" />
      </div>
    </section>
  );
};

export default Blog;
