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
import Topbar from "../topbar/TopBar";
import ScrollToTop from "../scrolltotop/ScrollToTop";

const MedicinesPartners = () => {
  const causes = [
    {
      img: causeOne,
      tag: "Medicines ",
      title: "Children we work",
    },
    {
      img: causeTwo,
      tag: "Medicines ",
      title: "Help For Education",
    },
    {
      img: causeThree,
      tag: "Medicines ",
      title: "Help For Food",
    },
    {
      img: causeFour,
      tag: "Medicines ",
      title: "Give health support",
    },
    {
      img: causefive,
      tag: "Medicines ",
      title: "Give health support",
    },
    {
      img: causesix,
      tag: "Medicines ",
      title: "Give health support",
    },
    {
      img: causeseven,
      tag: "Medicines ",
      title: "Give health support",
    },
    {
      img: causeThree,
      tag: "Medicines ",
      title: "Help For Food",
    },
  ];

  return (
    <>
      <ScrollToTop />
      <Topbar />
      <Header />
      <section className="common-banner" style={{ marginTop: "-40px" }}>
        <div className="container">
          <div className="row">
            <div className="common-banner__content text-center">
              <span className="sub-title">
                <i className="icon-donation"></i> Medicines
              </span>
              <h2 className="">Medicines </h2>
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
                {/* <span className="sub-title">
                  <i className="icon-donation"></i>Start donating to poor people
                </span> */}
                <h2 className="">
                  Medicines <span> Partners </span> MediCare Connect (Bridging
                  pharmaceuticals and patients)
                </h2>
              </div>
            </div>
          </div>

          <div className="row">
            {causes.map((cause, index) => (
              <div
                key={index}
                className={`col-12 col-md-6 col-xl-3 ${index >= 4 ? "" : ""}`}
              >
                <div className="cause__slider-inner mt-5">
                  <div className="cause__slider-single">
                    <div className="thumb">
                      <Link to="/medicinesdetails">
                        <img src={cause.img} alt="Cause" />
                      </Link>
                      <div className="tag">
                        <Link to="/medicinesdetails">{cause.tag}</Link>
                      </div>
                    </div>
                    <div className="content">
                      <h6>
                        <Link to="/medicinesdetails">{cause.title}</Link>
                      </h6>
                      <p>
                        Lorem ipsum dolor sit amet, consete sadipscing elitr.
                      </p>
                      <p className="fw-bold text-black">Mobile Number</p>
                    </div>
                    <div className="cause__slider-cta">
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

export default MedicinesPartners;
