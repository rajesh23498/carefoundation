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

const CauseSlider = () => {
  return (
    <section className="cause" id="causeSection">
      <div className="container">
        <div className="row gutter-30 align-items-center">
          <div className="col-12 col-md-12 col-xl-12">
            <div className="section__header">
              <span className="sub-title">
                <i className="icon-donation"></i>Start donating to poor people
              </span>
              <h2 className=" pb-3">
                Crowdfunding <span> Campaign </span> HopeFund Initiative
                (Raising support for medical and social causes)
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
              //   navigation
              autoplay={{ delay: 2000 }}
              loop
            >
              {[
                {
                  img: causeOne,
                  tag: "Donate",
                  title: "Children we work",
                  percent: "85%",
                  raised: "$8500",
                  goal: "$10,000",
                },
                {
                  img: causeTwo,
                  tag: "Donate",
                  title: "Help For Education",
                  percent: "90%",
                  raised: "$8500",
                  goal: "$10,000",
                },
                {
                  img: causeThree,
                  tag: "Donate",
                  title: "Help For Food",
                  percent: "75%",
                  raised: "$8500",
                  goal: "$10,000",
                },
                {
                  img: causeFour,
                  tag: "Donate",
                  title: "Give health support",
                  percent: "65%",
                  raised: "$8500",
                  goal: "$10,000",
                },
                {
                  img: causefive,
                  tag: "Donate",
                  title: "Give health support",
                  percent: "65%",
                  raised: "$8500",
                  goal: "$10,000",
                },
                {
                  img: causesix,
                  tag: "Donate",
                  title: "Give health support",
                  percent: "65%",
                  raised: "$8500",
                  goal: "$10,000",
                },
                {
                  img: causeseven,
                  tag: "Donate",
                  title: "Give health support",
                  percent: "85%",
                  raised: "$8500",
                  goal: "$10,000",
                },
              ].map((cause, index) => (
                <SwiperSlide key={index}>
                  <div className="cause__slider-inner">
                    <div className="cause__slider-single">
                      <div className="thumb">
                        <Link to="/detailfundraiser">
                          <img src={cause.img} alt="Cause" />
                        </Link>
                        <div className="tag">
                          <Link to="/detailfundraiser">{cause.tag}</Link>
                        </div>
                      </div>
                      <div className="content">
                        <h6>
                          <Link to="/detailfundraiser">{cause.title}</Link>
                        </h6>
                        <p>
                          Lorem ipsum dolor sit amet, consete sadipscing elitr.
                        </p>
                      </div>
                      <div className="cause__slider-cta">
                        <div className="cause__progress progress-bar-single">
                          <div className="cause-progress__intro">
                            <p>
                              <span>Donation</span>
                              <span className="percent-value">
                                {cause.percent}
                              </span>
                            </p>
                          </div>
                          <div className="cause-progress__bar">
                            <div className="progress">
                              <div
                                className="progress-bar"
                                style={{
                                  width: cause.percent,
                                  backgroundColor: "#ffc107",
                                  height: "14px",
                                }}
                              ></div>
                            </div>
                          </div>
                          <div className="cause-progress__goal">
                            <p>
                              Raised:{" "}
                              <span className="raised">{cause.raised}</span>
                            </p>
                            <p>
                              Goal: <span className="goal">{cause.goal}</span>
                            </p>
                          </div>
                        </div>
                        <div className="cause__cta">
                          <Link to="#" className="btn--secondary ">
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
          <Link to="/crowdfundingviewall" className="btn--secondary ">
            View All
          </Link>
        </div>
      </div>
    </section>
  );
};

export default CauseSlider;
