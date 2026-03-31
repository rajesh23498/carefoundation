import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "../dist/css/main.css";
import "../dist/css/responsive.css";
import "../dist/css/default-theme.css";
import "../dist/css/sticky-header.css";
import "../dist/css/box-layout.css";
import "../dist/css/dark-mode.css";
import "../dist/css/rtl.css";

import fiveImg from "../dist/images/cause/five.png";
import sixImg from "../dist/images/cause/six.png";
import sevenImg from "../dist/images/cause/seven.png";

const Gallery = () => {
  const slides = [fiveImg, sixImg, sevenImg, fiveImg, sixImg, sevenImg];
  return (
    <section className="cause-two" id="eventSection">
      <div className="container-fluid">
        <div className="row">
          <div className="col-12">
            <div className="cause-two__inner">
              <div className="slider-navigation">
                <button
                  className="prev-cause-two slider-btn"
                  title="prev slide"
                >
                  <i className="fa-solid fa-arrow-left"></i>
                </button>
                <button
                  className="next-cause-two slider-btn slider-btn-next"
                  title="next slide"
                >
                  <i className="fa-solid fa-arrow-right"></i>
                </button>
              </div>
              <Swiper
                modules={[Navigation, Autoplay]}
                spaceBetween={20}
                slidesPerView={3}
                navigation={{
                  nextEl: ".next-cause-two",
                  prevEl: ".prev-cause-two",
                }}
                autoplay={{ delay: 3000 }}
                loop
              >
                {slides.map((img, index) => (
                  <SwiperSlide key={index}>
                    <div className="cause-two__slider-single">
                      <div className="cause-thumb">
                        <img src={img} alt="Cause" />
                        <a href="#">
                          <i className="fa-solid fa-arrow-right"></i>
                        </a>
                      </div>
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
            <div className="cause-two__content-slider">
              <Swiper modules={[Autoplay]} autoplay={{ delay: 3000 }} loop>
                {Array(6).fill(
                  <SwiperSlide>
                    <div className="cause-content">
                      <h3 className="pb-3">
                        <strong> Our Gallery </strong>
                      </h3>
                      <p></p>
                      <p></p>
                    </div>
                  </SwiperSlide>
                )}
              </Swiper>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Gallery;
