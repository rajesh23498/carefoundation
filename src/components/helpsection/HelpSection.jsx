import React from "react";
import "../dist/css/bootstrap.min.css";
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

import bgOne from "../dist/images/bg-one.png";
import vLine from "../dist/images/v-line.png";
import poorBoy from "../dist/images/poor-boy.png";
import shapeThree from "../dist/images/shape-three.png";
import parasuit from "../dist/images/parasuit.png";

const HelpSection = () => {
  return (
    <section className="help-three">
      <div className="container">
        <div className="row">
          <div className="col-12">
            <div className="help-three__inner">
              <div
                className="section__header-secondary"
                data-aos="fade-up"
                data-aos-duration="1000"
              >
                <div className="row gutter-30 align-items-center mt-5">
                  <div className="col-12 col-lg-8 col-xxl-7">
                    <div className="section__header mb-0">
                      <h2 className="title-animation">
                        Helping each other can make <span>world</span> better
                      </h2>
                    </div>
                  </div>
                </div>
              </div>

              <div className="help-three__wrapper">
                <div className="row gutter-60">
                  {[
                    {
                      icon: "icon-pack",
                      step: "Step - 01",
                      title: "Select Services",
                      text: "Explore Care Foundation Trust®'s humanitarian services—from medical aid to food and education support. Your first step to hope begins here",
                    },
                    {
                      icon: "icon-credit-card",
                      step: "Step - 02",
                      title: "Percel Information",
                      text: "Share details of the items you wish to donate—be it food, clothes, medicines, or essentials. Every parcel carries a story of care..",
                    },
                    {
                      icon: "icon-ship",
                      step: "Step - 03",
                      title: "Transportation",
                      text: "We ensure your donated items reach safely and on time—delivered with care through our trusted partners",
                    },
                    {
                      icon: "icon-truck",
                      step: "Step - 04",
                      title: "Takeover Products",
                      text: "We carefully receive, verify, and handle your donations to preserve their quality—each item becomes a gift of hope",
                    },
                  ].map((item, index) => (
                    <div key={index} className="col-12 col-md-6 col-xxl-3">
                      <div
                        className="help-three__single"
                        data-aos="fade-up"
                        data-aos-duration="1000"
                        data-aos-delay={index * 300}
                      >
                        <div className="help-three__thumb">
                          <div className="thumb">
                            <i className={item.icon}></i>
                          </div>
                          <div className="help-three__tag">
                            <h6>{item.step}</h6>
                          </div>
                        </div>
                        <div className="help-three__content">
                          <h6>{item.title}</h6>
                          <p>{item.text}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <img
                  src={vLine}
                  alt="Decorative Line"
                  className="v-line d-none d-xxl-block"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Background Section */}
      <div
        className="help-three-bg"
        data-aos="fade-up"
        data-aos-duration="1000"
        data-aos-delay="300"
      >
        <img src={bgOne} alt="Background" className="bg-help" />
        <div className="poor-boy">
          <img src={poorBoy} alt="Poor Boy" className="poor" />
          <img src={shapeThree} alt="Shape Decoration" className="shape" />
        </div>
        <div className="parasuit">
          <img src={parasuit} alt="Parasuit" />
        </div>
      </div>
    </section>
  );
};

export default HelpSection;
