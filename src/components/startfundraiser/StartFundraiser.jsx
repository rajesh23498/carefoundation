import React, { useEffect } from "react";
import { FaArrowRight } from "react-icons/fa6";
import "aos/dist/aos.css";
import "../dist/css/main.css";
import "../dist/css/responsive.css";
import "../dist/css/default-theme.css";
import "../dist/css/sticky-header.css";
import "../dist/css/box-layout.css";
import "../dist/css/dark-mode.css";
import "../dist/css/rtl.css";
import Become from "../dist/images/Become.png";
import bannerBg from "../dist/images/banner/banner-bg.png";
import shapeImg from "../dist/images/shape.png";
import spradeImg from "../dist/images/sprade-base.png";
import contactThumb from "../dist/images/contact-thumb.png";
import ScrollToTop from "../scrolltotop/ScrollToTop";
import TopBar from "../topbar/TopBar";
import Header from "../header/Header";
import Footer from "../footer/Footer";
import PartnerSlider from "../partnerslider/PartnerSlider";

function StartFundraiser() {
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
                <i className="icon-donation"></i>Start A fundraise
              </span>
              <h2 className="">Start A fundraise</h2>
            </div>
          </div>
        </div>
        <div className="banner-bg">
          <img src={bannerBg} alt="Banner" />
        </div>
        <div className="shape">
          <img src={shapeImg} alt="Shape" />
        </div>
        <div className="sprade" data-aos="zoom-in" data-aos-duration="1000">
          <img src={spradeImg} alt="Sprade" className="base-img" />
        </div>
      </section>

      <section className="contact-main volunteer">
        <div className="container">
          <div className="row gutter-40">
            <div className="col-12 col-xl-6">
              <div className="contact__content">
                <div
                  className="section__content"
                  data-aos="fade-up"
                  data-aos-duration="1000"
                >
                  <span className="sub-title">
                    <i className="icon-donation"></i> Start Now
                  </span>
                  <h2 className="title-animation">Why Fundraise with Us:</h2>
                  <h5 className="mt-5">
                    <b>You are one Form Away</b>
                  </h5>
                  <p>
                    At Care Foundation Trust, our mission is to provide
                    essential support to those in need. From healthcare and
                    education to environmental conservation and disaster relief,
                    we are committed to making a difference in countless lives.
                    When you start your fundraiser with us, you’re directly
                    contributing to our mission and enabling us to extend our
                    reach even further.
                  </p>

                  <h5 className="mt-5 fw-bold">
                    Ready to make a change? It’s easy to get started &nbsp;
                    <i className="fa fa-hand-o-right"></i>
                  </h5>
                </div>
              </div>
            </div>

            <div className="col-12 col-xl-6">
              <div
                className="contact__form volunteer__form checkout__form"
                data-aos="fade-up"
                data-aos-duration="1000"
              >
                <form
                  action="#"
                  method="post"
                  className="cta"
                  style={{ marginTop: "-10px" }}
                >
                  <InputField
                    type="text"
                    name="full-name"
                    placeholder="Enter Name"
                    required
                  />
                  <InputField
                    type="text"
                    name="phone-number"
                    placeholder="Phone Number"
                    required
                  />
                  <InputField
                    type="email"
                    name="c-email"
                    placeholder="Enter Email"
                    required
                  />
                  <div className="col-md-12 ">
                    <div className=" input-single alter-input">
                      <textarea
                        className="form-control"
                        id="exampleFormControlTextarea1"
                        placeholder="Write Your Message "
                        rows="3"
                        style={{
                          boxShadow: "none",
                        }}
                      ></textarea>
                    </div>
                  </div>

                  <div className="form-cta">
                    <button type="submit" className="btn--primary">
                      Start Fundraiser <FaArrowRight />
                    </button>
                  </div>
                </form>
              </div>
            </div>
            <div className="text-center mt-5">
              <img
                src={Become}
                style={{
                  width: "500px",
                  boxShadow: "0px 0px 10px 0px lightgray",
                  borderRadius: "10px",
                  border: "1px solid lightgray ",
                }}
              />
            </div>
          </div>
        </div>
      </section>
      <PartnerSlider />
      <Footer />
    </>
  );
}

const InputField = ({ type, name, placeholder, icon, required }) => (
  <div className="input-single">
    <input
      type={type}
      name={name}
      placeholder={placeholder}
      required={required}
    />
    {icon}
  </div>
);

export default StartFundraiser;
