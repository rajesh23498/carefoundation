import React from "react";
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

import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/autoplay";
import { Autoplay } from "swiper/modules";

import imgOne from "../dist/images/sponsor/one.png";
import imgTwo from "../dist/images/sponsor/two.png";
import imgThree from "../dist/images/sponsor/three.png";
import imgFour from "../dist/images/sponsor/four.png";
import imgFive from "../dist/images/sponsor/five.png";

const PartnerSlider = () => {
  const sponsors = [imgOne, imgTwo, imgThree, imgFour, imgFive];

  return (
    <div className="partner" style={{ backgroundColor: "#fff" }}>
      <div className="container">
        <div className="row">
          <div className="col-12">
            <Swiper
              modules={[Autoplay]}
              spaceBetween={20}
              slidesPerView={5}
              loop={true}
              autoplay={{ delay: 2000 }}
              breakpoints={{
                320: { slidesPerView: 2 },
                768: { slidesPerView: 3 },
                1024: { slidesPerView: 5 },
              }}
            >
              {sponsors.concat(sponsors).map((img, index) => (
                <SwiperSlide key={index}>
                  <div className="partner__slider-single">
                    <img src={img} alt={`Sponsor ${index + 1}`} />
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PartnerSlider;
