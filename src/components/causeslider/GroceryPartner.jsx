import React from "react";
import { Link } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import causeOne from "../dist/images/cause/one.png";
import causeTwo from "../dist/images/cause/two.png";
import causeThree from "../dist/images/cause/three.png";
import causeFour from "../dist/images/cause/four.png";
import causefive from "../dist/images/cause/five.png";
import causesix from "../dist/images/cause/six.png";
import causeseven from "../dist/images/cause/seven.png";

import "../dist/css/main.css";
import "../dist/css/responsive.css";

const GroceryPartner = () => {
  return (
    <section className="cause" id="causeSection">
      <div className="container">
        <div className="row gutter-30 align-items-center">
          <div className="col-12 col-md-12 col-xl-12">
            <div className="section__header">
              <h2 className=" pb-3">
                Food <span> Partners </span> Hunger-Free India (Providing meals
                for the needy)
              </h2>
            </div>
          </div>
        </div>
        <div className="row">
          <div className="col-12">
            <Swiper
              modules={[Navigation, Autoplay]}
              spaceBetween={20}
              slidesPerView={4}
              breakpoints={{
                1024: { slidesPerView: 4 },
                768: { slidesPerView: 2 },
                0: { slidesPerView: 1 },
              }}
              autoplay={{ delay: 2000 }}
              loop
            >
              {[
                {
                  img: causeOne,
                  tag: "Restuarant",
                  title: "Dr Sailee Patil",
                  contact: "9699011115",
                  address:
                    " shop No - 4 Swami sadan bldg ,S J marg lower parel west mumbai - 400013",
                },
                {
                  img: causeTwo,
                  tag: "Restuarant",
                  title: "Dr Nimish S Narkar",
                  contact: " 7709600637",
                  address:
                    " Dr Narkar's clinic, Safalya, Curry Road, Lower Parel (east) , Mumbai - 400013",
                },
                {
                  img: causeThree,
                  tag: "Restuarant",
                  title: "Dr Sonam Devlekar",
                  contact: "9892766347",
                  address:
                    " SAIKRUPA RAHIWASHI SANGH, R. P. MARG, Teacher's Colony, Vijay Nagar, Government Colony, Bandra East, Mumbai, Maharashtra 400051.",
                },
                {
                  img: causeFour,
                  tag: "Restuarant",
                  title: " Dr Sheetal Goyal",
                  contact: "7338439363",
                  address:
                    "  Wockhardt Hospitals, Police Station, 1877, Dr Anandrao Nair Marg, near Agripada, Mumbai Central, Mumbai, Maharashtra 400011",
                },
                {
                  img: causefive,
                  tag: "Restuarant",
                  title: "DR FATEMA PALGHARWALA",
                  contact: "9762688352",
                  address:
                    " Kapadia Complex, 206, Sarang St, Khokha Bazar, Chippi Chawl, Marine Lines, Mumbai, Maharashtra 400003.",
                },
                {
                  img: causesix,
                  tag: "Restuarant",
                  title: " Dr Abizer Manked",
                  contact: "2269515253",
                  address:
                    " Saifee Hospital, Maharshi Karve Rd, opp. Charni Road, Charni Road East, Opera House, Girgaon, Mumbai, Maharashtra 400004.",
                },
                {
                  img: causeseven,
                  tag: "Restuarant",
                  title: "Dr Hozefa Lokhandwala",
                  contact: "9699370755",
                  address:
                    " 2nd floor, Royal Care Medical Centre, Vishal Trinity, Sapna Sangeeta Rd, above Yes Bank, Sarvoday Nagar, Indore, Madhya Pradesh 452001.",
                },
              ].map((cause, index) => (
                <SwiperSlide key={index}>
                  <div className="cause__slider-inner">
                    <div className="cause__slider-single">
                      <div className="thumb">
                        <Link to="/fooddetails">
                          <img src={cause.img} alt="Cause" />
                        </Link>
                        <div className="tag">
                          <Link to="/fooddetails">{cause.tag}</Link>
                        </div>
                      </div>
                      <div className="content ">
                        <p>
                          <Link to="">
                            <strong className="text-black fw-bold">
                              Name:
                            </strong>{" "}
                            {cause.title}
                          </Link>
                        </p>
                        <p className="">
                          <strong className="text-black fw-bold">
                            Contact:
                          </strong>{" "}
                          {cause.contact}
                        </p>
                        <p className="mb-2">
                          <strong className="text-black fw-bold">
                            Address:
                          </strong>{" "}
                          {cause.address}
                        </p>
                      </div>
                      <div className="cause__slider-cta">
                        <div className="cause__progress progress-bar-single"></div>
                        <div className="cause__cta">
                          <Link to="#" className="btn--secondary">
                            View Map
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>
        <div className="cause__cta text-center pt-5">
          <Link to="/foodpartnerviewall" className="btn--secondary ">
            View All
          </Link>
        </div>
      </div>
    </section>
  );
};

export default GroceryPartner;
