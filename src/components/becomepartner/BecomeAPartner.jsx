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

function BecomeAPartner() {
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
                <i className="icon-donation"></i>Become A Partner
              </span>
              <h2 className="">Become A Partner</h2>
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
                    <i className="icon-donation"></i> Become A Partner
                  </span>
                  <h2 className="title-animation">
                    Join Us in Fighting Hunger and Transform Lives Together!
                  </h2>
                  <h5 className="mt-5">
                    <b>Become a Partner in Healthcare:</b>
                  </h5>
                  <p>
                    At Care Foundation Trust™, we are dedicated to providing
                    affordable medical aid to underprivileged communities
                    grappling with rising healthcare costs. As a respected
                    medical professional, we invite you to join our mission and
                    make a significant impact. Collaborating with Care
                    Foundation Trust™ allows us to explore potential projects
                    and initiatives, and your involvement can enhance our
                    ability to serve those in need. Whether dedicating your time
                    or offering services at a subsidized cost, your contribution
                    can truly transform lives. Our transparent and automated
                    processes make partnership convenient for both you and us,
                    providing access to a broader audience and furthering the
                    reach of our collective efforts
                  </p>
                  <h5 className="mt-5 fw-bold">
                    Make a Difference as a Food Partner:
                  </h5>
                  <p>
                    Join us in the crucial mission to combat hunger and nourish
                    lives! As a valued food partner, we are committed to
                    creating positive change in our community. Every meal
                    enjoyed with us contributes to this meaningful cause.
                  </p>
                  <h5 className="mt-5 fw-bold">
                    Ready to make a change? It’s easy to get started{" "}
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
                  <div className="input-single">
                    <select
                      name="Partner For"
                      required
                      style={{
                        width: "100%",
                        height: "50px",
                        border: "none",
                        outline: "none",
                        backgroundColor: "#efefef",
                      }}
                    >
                      <option value="" disabled selected>
                        Partner For
                      </option>
                      <option value="donation">Healthcare(Doctor)</option>
                      <option value="volunteer">Food Restaurant</option>
                    </select>
                  </div>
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
                        placeholder="Enter here Address of Operation "
                        rows="3"
                        style={{
                          boxShadow: "none",
                        }}
                      ></textarea>
                    </div>
                  </div>

                  <div className="col-md-12 mt-4 ">
                    <div className=" input-single alter-input">
                      <textarea
                        className="form-control"
                        id="exampleFormControlTextarea1"
                        placeholder="Write Your massage"
                        rows="3"
                        style={{
                          boxShadow: "none",
                        }}
                      ></textarea>
                    </div>
                  </div>
                  <div className="form-cta">
                    <button type="submit" className="btn--primary">
                      Request Now <FaArrowRight />
                    </button>
                  </div>
                </form>
              </div>
            </div>
            <div className="text-center mt-5 ">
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

export default BecomeAPartner;
