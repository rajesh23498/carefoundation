import React from "react";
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
import spradeBase from "../dist/images/sprade-base.png";
import contactThumb from "../dist/images/contact-thumb.png";
import ScrollToTop from "../scrolltotop/ScrollToTop";
import TopBar from "../topbar/TopBar";
import Header from "../header/Header";
import Footer from "../footer/Footer";
import PartnerSlider from "../partnerslider/PartnerSlider";

const Contact = () => {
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
                <i className="icon-donation"></i>Contact Us
              </span>
              <h2 className="title-animation">Contact Us</h2>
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

      <section className="contact-main volunteer">
        <div className="container">
          <div className="row gutter-40">
            <div className="col-12 col-xl-6">
              <div className="contact__content">
                <div
                  className="section__content"
                  data-aos=""
                  data-aos-duration="1000"
                >
                  <span className="sub-title">
                    <i className="icon-donation"></i> Contact Us
                  </span>
                </div>
                <div className="contact-main__inner cta">
                  <div className="contact-main__single">
                    <div className="thumb">
                      <i className="fa-solid fa-location-dot"></i>
                    </div>
                    <div className="content">
                      <h6>Location</h6>
                      <p>
                        <a
                          href="https://www.google.com/maps/place/Care+Foundation+Trust%C2%AE%EF%B8%8F+-+Est+Since+1997/@18.9602087,72.687346,12z/data=!4m10!1m2!2m1!1scare+foundation+trust!3m6!1s0x3be7cfa809c6d48b:0xf529d86297cac05d!8m2!3d18.9602087!4d72.8315416!15sChVjYXJlIGZvdW5kYXRpb24gdHJ1c3RaFyIVY2FyZSBmb3VuZGF0aW9uIHRydXN0kgEQZG9uYXRpb25zX2NlbnRlcuABAA!16s%2Fg%2F11vqgz56sk?entry=ttu&g_ep=EgoyMDI1MDMzMC4wIKXMDSoASAFQAw%3D%3D "
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          AL-EZZ building (SBUT) , Ibrahim rehmatullah Road ,
                          Bhendi bazaar , Mumbai – 400003 .
                        </a>
                      </p>
                    </div>
                  </div>
                  <div className="contact-main__single">
                    <div className="thumb">
                      <i className="fa-solid fa-phone"></i>
                    </div>
                    <div className="content">
                      <h6>Phone</h6>
                      <p>
                        <a href="tel:+919867491052">+919867491052</a>
                      </p>
                    </div>
                  </div>
                  <div className="contact-main__single">
                    <div className="thumb">
                      <i className="fa-solid fa-envelope"></i>
                    </div>
                    <div className="content">
                      <h6>Email</h6>
                      <p>
                        <a
                          href="https://carefoundationtrustorg@gmail.com"
                          target="blank"
                        >
                          carefoundationtrustorg@gmail.com
                        </a>
                      </p>
                    </div>
                  </div>
                  <div className="contact-main__single">
                    <div className="thumb">
                      <i className="fa-solid fa-share-nodes"></i>
                    </div>
                    <div className="content">
                      <h6>Social</h6>
                      <div className="social">
                        <a
                          href="https://www.facebook.com/carefoundationtrustorg"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <i className="fa-brands fa-facebook-f"></i>
                        </a>
                        <a
                          href="https://www.youtube.com/@CareFoundationTrust"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <i className="fa-brands fa-youtube"></i>
                        </a>
                        <a
                          href="https://instagram.com/carefoundationtrust"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <i className="fa-brands fa-instagram"></i>
                        </a>
                        <a
                          href="https://x.com/carefoundationm"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <i className="fa-brands fa-twitter"></i>
                        </a>
                        <a
                          href="https://www.linkedin.com/in/care-foundation-trust-org"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <i className="fa-brands fa-linkedin-in"></i>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
                {/* <div className="contact-main__thumb cta">
                  <img src={contactThumb} alt="Contact Thumb" />
                </div> */}
              </div>
            </div>
            <div className="col-12 col-xl-6">
              <div
                className="contact__form volunteer__form checkout__form"
                data-aos=""
                data-aos-duration="1000"
              >
                <form
                  action="#"
                  method="post"
                  className="cta"
                  style={{ marginTop: "-15px" }}
                >
                  <div className="input-single">
                    <input
                      type="text"
                      name="full-name"
                      id="fullName"
                      placeholder="Enter Name"
                      required
                    />
                  </div>

                  <div className="input-single">
                    <input
                      type="text"
                      name="phone-number"
                      id="phoneNumber"
                      placeholder="Phone Number"
                      required
                    />
                  </div>
                  <div className="input-single">
                    <input
                      type="text"
                      name="text"
                      id="text"
                      placeholder=" Subject"
                      required
                    />
                  </div>
                  <div className="col-md-12 mt-4 ">
                    <div className=" input-single alter-input">
                      <textarea
                        className="form-control"
                        id="exampleFormControlTextarea1"
                        placeholder=" Massage"
                        rows="3"
                        style={{
                          boxShadow: "none",
                        }}
                      ></textarea>
                    </div>
                  </div>
                  <div className="form-cta">
                    <button type="submit" className="btn--primary">
                      Send Massage <i className="fa-solid fa-arrow-right"></i>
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
};

export default Contact;
