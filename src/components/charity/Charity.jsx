import React, { useEffect } from "react";
import Swiper from "swiper";
// import "swiper/swiper-bundle.min.css";
import "../dist/css/main.css";
import "../dist/css/responsive.css";
import "../dist/css/default-theme.css";
import "../dist/css/sticky-header.css";
import "../dist/css/box-layout.css";
import "../dist/css/dark-mode.css";
import "../dist/css/rtl.css";
import "../dist/js/bootstrap.bundle.min.js";
import "../dist/js/jquery-3.7.1.min.js";
import "../dist/js/jquery.nice-select.min.js";
import "../dist/js/jquery.magnific-popup.min.js";
import "../dist/js/swiper-bundle.min.js";
import "../dist/js/viewport.jquery.js";
import "../dist/js/odometer.min.js";
import "../dist/js/vanilla-tilt.min.js";
import bgOne from "../dist/images/difference/bg-one.png";
import bgTwo from "../dist/images/difference/bg-two.png";
import bgThree from "../dist/images/difference/bg-three.png";
import shapeHand from "../dist/images/difference/shape-hand.png";

const Charity = () => {
  useEffect(() => {
    new Swiper(".difference__slider", {
      slidesPerView: 3,
      spaceBetween: 30,
      loop: true,
      autoplay: {
        delay: 1000,
        disableOnInteraction: false,
      },
      navigation: {
        nextEl: ".next-difference",
        prevEl: ".prev-difference",
      },
    });
  }, []);

  return (
    <section className="difference">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-12 col-lg-10 col-xl-8">
            <div
              className="section__header text-center"
              data-aos="fade-up"
              data-aos-duration="1000"
            >
              <span className="sub-title">
                <i className="icon-donation"></i> Start donating poor people
              </span>
              <h2 className="title-animation">Charity With Difference</h2>
              <p>
                Join our monthly giving program to provide consistent support to
                our initiatives. Regular contributions, no matter the size, help
                us plan and sustain long-term projects.
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="difference__inner">
        <div className="container">
          <div className="row">
            <div className="col-12">
              <div className="difference__slider swiper">
                <div className="swiper-wrapper">
                  {[
                    {
                      title: "Child Education",
                      img: bgOne,
                      icon: "icon-education",
                    },
                    { title: "Healthy Food", img: bgTwo, icon: "icon-food" },
                    {
                      title: "Medical Care",
                      img: bgThree,
                      icon: "icon-health",
                    },
                  ].map((item, index) => (
                    <div className="swiper-slide" key={index}>
                      <div className="difference__single-wrapper">
                        <div
                          className="difference__single"
                          style={{ backgroundImage: `url(${item.img})` }}
                        >
                          <div className="difference__single-thumb">
                            <i className={item.icon}></i>
                          </div>
                          <div className="difference__single-content">
                            <h5>
                              <a href="cause-details.html">{item.title}</a>
                            </h5>
                            <p>
                              Set up a secure and user-friendly online donation
                              platform that accepts multiple
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="slider-navigation">
          <button
            type="button"
            aria-label="prev slide"
            title="prev slide"
            className="prev-difference slider-btn"
          >
            <i className="fa-solid fa-arrow-left"></i>
          </button>
          <button
            type="button"
            aria-label="next slide"
            title="next slide"
            className="next-difference slider-btn slider-btn-next"
          >
            <i className="fa-solid fa-arrow-right"></i>
          </button>
        </div>
      </div>
      <div
        className="shape-hand"
        data-aos="fade-right"
        data-aos-duration="1000"
        data-aos-delay="300"
      >
        <img src={shapeHand} alt="Shape Hand" />
      </div>
    </section>
  );
};

export default Charity;
