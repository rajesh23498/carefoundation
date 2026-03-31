import React from "react";
import { Link } from "react-router-dom";
import causeOne from "../dist/images/cause/one.png";
import causeTwo from "../dist/images/cause/two.png";
import causeThree from "../dist/images/cause/three.png";
import causeFour from "../dist/images/cause/four.png";
import causefive from "../dist/images/cause/five.png";
import causesix from "../dist/images/cause/six.png";
import causeseven from "../dist/images/cause/seven.png";
import bannerBg from "../dist/images/banner/banner-bg.png";
import shapeImg from "../dist/images/shape.png";
import spradeBase from "../dist/images/sprade-base.png";
import "../dist/css/main.css";
import "../dist/css/responsive.css";

import Header from "../header/Header";
import Footer from "../footer/Footer";
import TopBar from "../topbar/TopBar";
import ScrollToTop from "../scrolltotop/ScrollToTop";

const CrowdFundingviewall = () => {
  const causes = [
    {
      img: causeOne,
      tag: "Patient",
      title: "Children we work",
      percent: "85%",
      raised: "$8500",
      goal: "$10,000",
    },
    {
      img: causeTwo,
      tag: "Patient",
      title: "Help For Education",
      percent: "90%",
      raised: "$8500",
      goal: "$10,000",
    },
    {
      img: causeThree,
      tag: "Patient",
      title: "Help For Food",
      percent: "75%",
      raised: "$8500",
      goal: "$10,000",
    },
    {
      img: causeFour,
      tag: "Patient",
      title: "Give health support",
      percent: "65%",
      raised: "$8500",
      goal: "$10,000",
    },
    {
      img: causefive,
      tag: "Patient",
      title: "Give health support",
      percent: "65%",
      raised: "$8500",
      goal: "$10,000",
    },
    {
      img: causesix,
      tag: "Patient",
      title: "Give health support",
      percent: "65%",
      raised: "$8500",
      goal: "$10,000",
    },
    {
      img: causeseven,
      tag: "Patient",
      title: "Give health support",
      percent: "85%",
      raised: "$8500",
      goal: "$10,000",
    },
    {
      img: causeThree,
      tag: "Patient",
      title: "Help For Food",
      percent: "75%",
      raised: "$8500",
      goal: "$10,000",
    },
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
                <i className="icon-donation"></i> Crowdfunding
              </span>
              <h2 className="">Crowdfunding</h2>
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
      <section className="cause" id="causeSection">
        <div className="container">
          <div className="row gutter-30 align-items-center">
            <div className="col-12">
              <div className="section__header">
                <span className="sub-title">
                  <i className="icon-donation"></i>Start donating to poor people
                </span>
                <h2 className="pb-4">
                  Crowdfunding <span> Campaign </span> HopeFund Initiative
                  (Raising support for medical and social causes)
                </h2>
              </div>
            </div>
          </div>

          <div className="row ">
            {causes.map((cause, index) => (
              <div
                key={index}
                className={`col-12 col-md-6 col-xl-3 ${index >= 4 ? "" : ""}`}
              >
                <div className="cause__slider-inner mt-5">
                  <div className="cause__slider-single">
                    <div className="thumb">
                      <Link to="/crowdfundingdetails">
                        <img src={cause.img} alt="Cause" />
                      </Link>
                      <div className="tag">
                        <Link to="/crowdfundingdetails">{cause.tag}</Link>
                      </div>
                    </div>
                    <div className="content">
                      <h6>
                        <Link to="/crowdfundingdetails">{cause.title}</Link>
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
              </div>
            ))}
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
};

export default CrowdFundingviewall;
