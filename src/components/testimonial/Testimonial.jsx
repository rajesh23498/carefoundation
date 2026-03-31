import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";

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
import "../dist/js/swiper-bundle.min.js";
import "../dist/js/viewport.jquery.js";
import "../dist/js/odometer.min.js";
import "../dist/js/vanilla-tilt.min.js";

import bgOne from "../dist/images/bg-one.png";
import authorImg from "../dist/images/author.png";
import quoteImg from "../dist/images/quote.png";
import shapeImg from "../dist/images/community/shape.png";

const testimonials = [
  {
    name: "Michel Smith",
    role: "Cloth Store Inc.",
    review:
      "Charity is the voluntary act of giving help, typically in the form of money, time, or resources, to those in need. Charitable organizations aim to solve social, environmental, and economic challenges by addressing issues like poverty.",
  },
  {
    name: "Ruby Klara",
    role: "Cloth Store Inc.",
    review:
      "Charity is the voluntary act of giving help, typically in the form of money, time, or resources, to those in need. Charitable organizations aim to solve social, environmental, and economic challenges by addressing issues like poverty.",
  },
  {
    name: "Bishu Kiev",
    role: "Cloth Store Inc.",
    review:
      "Charity is the voluntary act of giving help, typically in the form of money, time, or resources, to those in need. Charitable organizations aim to solve social, environmental, and economic challenges by addressing issues like poverty.",
  },
];

const Testimonial = () => {
  return (
    <section
      className="testimonial"
      style={{ backgroundImage: `url(${bgOne})` }}
    >
      <div className="container" style={{ marginTop: "-70px" }}>
        <div className="row justify-content-center">
          <div className="col-12 col-md-8 col-xl-7">
            <div
              className="section__header text-center"
              data-aos="fade-up"
              data-aos-duration="1000"
            >
              <span className="sub-title">
                <i className="icon-donation"></i>Start donating to poor people
              </span>
              <h2 className="title-animation">
                Our valuable <span>customers'</span> Awesome Feedback
              </h2>
            </div>
          </div>
        </div>
      </div>
      <div className="testimonial__inner">
        <div className="container">
          <Swiper
            modules={[Autoplay, Navigation]}
            spaceBetween={20}
            slidesPerView={2}
            loop={true}
            autoplay={{ delay: 3000, disableOnInteraction: false }}
            navigation={{
              nextEl: ".next-testimonial",
              prevEl: ".prev-testimonial",
            }}
            breakpoints={{
              320: { slidesPerView: 1 },
              768: { slidesPerView: 2 },
              1024: { slidesPerView: 2 },
            }}
            style={{ padding: "20px 0" }}
          >
            {testimonials.map((testimonial, index) => (
              <SwiperSlide key={index}>
                <div className="testimonial__slider-single">
                  <div className="review">
                    <i className="icon-star"></i>
                    <i className="icon-star"></i>
                    <i className="icon-star"></i>
                    <i className="icon-star"></i>
                    <i className="icon-star"></i>
                  </div>
                  <div className="content">
                    <blockquote>
                      <q>{testimonial.review}</q>
                    </blockquote>
                  </div>
                  <div className="author-info">
                    <div className="author-thumb">
                      <img src={authorImg} alt="Author" />
                    </div>
                    <div className="author-content">
                      <h6>{testimonial.name}</h6>
                      <p>{testimonial.role}</p>
                    </div>
                  </div>
                  <div className="quote">
                    <img src={quoteImg} alt="Quote" />
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          <div className="slider-navigation">
            <button
              type="button"
              aria-label="prev slide"
              className="prev-testimonial slider-btn"
            >
              <i className="fa-solid fa-arrow-left"></i>
            </button>
            <button
              type="button"
              aria-label="next slide"
              className="next-testimonial slider-btn slider-btn-next"
            >
              <i className="fa-solid fa-arrow-right"></i>
            </button>
          </div>
        </div>
      </div>
      <div
        className="shape"
        data-aos="fade-right"
        data-aos-duration="1000"
        data-aos-delay="200"
      >
        {/* <img src={shapeImg} alt="Shape" className="base-img" /> */}
      </div>
    </section>
  );
};

export default Testimonial;
