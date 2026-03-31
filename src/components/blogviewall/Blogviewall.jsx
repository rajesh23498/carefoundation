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
import bannerBg from "../dist/images/banner/banner-bg.png";
import shapeImg from "../dist/images/shape.png";
import spradeBase from "../dist/images/sprade-base.png";
import ScrollToTop from "../scrolltotop/ScrollToTop.jsx";
import Header from "../header/Header.jsx";
import TopBar from "../topbar/TopBar.jsx";
import Footer from "../footer/Footer.jsx";

const Blogviewall = () => {
  const blogs = [
    { id: 1, img: blogOne, tag: "Health", comments: 3 },
    { id: 2, img: blogTwo, tag: "Education", comments: 8 },
    { id: 3, img: blogThree, tag: "Food", comments: 13 },
    { id: 4, img: blogOne, tag: "Health", comments: 3 },
    { id: 5, img: blogTwo, tag: "Education", comments: 8 },
    { id: 6, img: blogThree, tag: "Food", comments: 13 },
  ];

  return (
    <>
      <ScrollToTop />
      <TopBar />
      <Header />
      <section className="common-banner" style={{ marginTop: "-40px" }}>
        <div className="container">
          <div className="row">
            <div className="common-banner__content text-center">
              <span className="sub-title">
                <i className="icon-donation"></i> Our Latest News
              </span>
              <h2 className="">Our Latest News</h2>
            </div>
          </div>
        </div>
        <div className="banner-bg">
          <img src={bannerBg} alt="Banner Background" />
        </div>
        <div className="shape">
          <img src={shapeImg} alt="Shape" />
        </div>
        <div className="sprade" data-aos="zoom-in" data-aos-duration="1000">
          <img src={spradeBase} alt="Sprade Base" className="base-img" />
        </div>
      </section>
      <section className="blog">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-12 col-md-8 col-xl-7">
              <div
                className="section__header text-center"
                data-aos=""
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
                  data-aos=""
                  data-aos-duration="1000"
                  data-aos-delay={index * 300}
                >
                  <div className="blog__single van-tilt">
                    <div className="blog__single-thumb">
                      <Link to="/blogdetails">
                        <img src={blog.img} alt="Blog" />
                      </Link>
                      <div className="tag">
                        <Link to="/blogdetails">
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
                          <Link to="/blogdetails">
                            IT Service Case Studies Accelerate Business Fly
                            Success Tech
                          </Link>
                        </h5>
                      </div>
                      <div className="blog__single-cta">
                        <Link
                          to="/blogdetails"
                          aria-label="blog details"
                          title="blog details"
                        >
                          Read More{" "}
                          <i className="fa-solid fa-circle-arrow-right"></i>
                        </Link>
                      </div>
                    </div>
                    <img
                      src={spadeTwo}
                      alt="Decoration"
                      className="spade-two"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        {/* 
        <div className="blog-bg ">
          <img src={blogBg} alt="Background" style={{ height: "1600px" }} />
        </div> */}
        <div className="spade">
          <img src={spade} alt="Decoration" className="base-img" />
        </div>
      </section>
      <Footer />
    </>
  );
};

export default Blogviewall;
