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

function Fundraised() {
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
                <i className="icon-donation"></i> Fundraised
              </span>
              <h2 className="">Fundraised</h2>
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

      <section className="contact-main volunteer ">
        <div className="container">
          <div className="row gutter-40">
            <div className="col-12 col-xl-12 text-center">
              <div className="contact__content ">
                <div
                  className="section__content"
                  data-aos=""
                  data-aos-duration="1000"
                >
                  <span className="sub-title">
                    <i className="icon-donation"></i> Completed Campaign
                  </span>
                  <h2 className="title-animation">
                    Fundraising is at the heart of what we do
                  </h2>
                </div>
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

export default Fundraised;
