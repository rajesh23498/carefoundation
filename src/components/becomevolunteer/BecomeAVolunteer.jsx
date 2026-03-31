import React, { useEffect } from "react";

import AOS from "aos";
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

function BecomeAVolunteer() {
  useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);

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
                <i className="icon-donation"></i>Become A Volunteer
              </span>
              <h2 className="">Become A Volunteer</h2>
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

      {/* Contact Section */}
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
                    <i className="icon-donation"></i>Join Us
                  </span>
                  <h2 className="title-animation">
                    Become a Volunteer and Make a Difference with Care
                    Foundation Trust!
                  </h2>
                  <h5 className="mt-5 fw-bold">You are one Form Away</h5>
                  <p>
                    At Care Foundation Trust, we believe that every act of
                    kindness and support has the power to transform lives. We
                    invite you to join our dedicated team of volunteers and be a
                    part of our mission to bring positive change to those in
                    need. Your commitment and passion can make a real difference
                    in the lives of individuals and communities we serve.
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
                    Fill Out The Form <i className="fa fa-hand-o-right"></i>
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
                  style={{ marginTop: "-20px" }}
                >
                  <div className="row">
                    <div className="col-md-12 mt-3">
                      <div className="input-single">
                        <input
                          type="text"
                          name="name"
                          id="name"
                          placeholder="Your Name"
                          required
                        />
                      </div>
                    </div>
                    <div className="col-md-12 mt-3">
                      <div className="input-single">
                        <input
                          type="text"
                          name="name"
                          id="name"
                          placeholder="Father's Name"
                          required
                        />
                      </div>
                    </div>
                    <div className="col-md-12 mt-3">
                      <div className="input-single">
                        <input
                          type="text"
                          name="name"
                          id="name"
                          placeholder="Mother's Name"
                          required
                        />
                      </div>
                    </div>
                    <div className="col-md-12 mt-3">
                      <div className="input-single">
                        <input
                          type="date"
                          name="date"
                          id="date"
                          className="form-control"
                          required
                          onFocus={(e) => (e.target.type = "date")}
                          onBlur={(e) =>
                            (e.target.type = e.target.value ? "date" : "text")
                          }
                          placeholder="DD/MM/YYYY"
                          style={{ boxShadow: "none" }}
                        />
                      </div>
                    </div>
                    <div className="col-md-12 mt-3">
                      <div className="input-single">
                        <input
                          type="number"
                          name="number"
                          id="Number"
                          placeholder="Phone Number"
                          required
                        />
                      </div>
                    </div>
                    <div className="col-md-12 mt-4">
                      <div className="input-single">
                        <input
                          type="email"
                          name="email"
                          id="email"
                          placeholder="Email Id"
                          required
                        />
                      </div>
                    </div>
                    <div className="col-md-12 mt-4">
                      <div className="input-single">
                        <input
                          type="text"
                          name="Qualification"
                          id="Qualification"
                          placeholder="Enter Your Academic Qualification"
                          required
                        />
                      </div>
                    </div>
                    <div className="col-md-12 mt-4">
                      <div className="input-single">
                        <input
                          type="text"
                          name="Specialization"
                          id="Specialization"
                          placeholder="Enter Your Professional Qualification"
                          required
                        />
                      </div>
                    </div>

                    <div className="col-md-12 mt-4">
                      <div className="input-single">
                        <input
                          type="text"
                          name="Nationalityr"
                          id="Nationalityr"
                          placeholder="Enter Nationalityr"
                          required
                        />
                      </div>
                    </div>
                    <div className="col-md-12 mt-4">
                      <div className="input-single">
                        <input
                          type="text"
                          name="text"
                          id="text"
                          placeholder="Enter Communication Address"
                          required
                        />
                      </div>
                    </div>

                    <div className="col-md-12 mt-4">
                      <div className="input-single">
                        <input
                          type="text"
                          name="text"
                          id="text"
                          placeholder="Enter Your Permanent Address"
                          required
                        />
                      </div>
                    </div>
                    <div className="col-md-12 mt-4">
                      <div className="input-single">
                        <input
                          type="text"
                          name="text"
                          id="text"
                          placeholder="Enter Your Occupation"
                          required
                        />
                      </div>
                    </div>
                    <div className="col-md-12 mt-4">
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
                            Select Your Designation
                          </option>
                          <option value="donation">Volunteer CFT</option>
                          <option value="volunteer">Member CFT</option>
                          <option value="volunteer">Empower Her</option>
                          <option value="volunteer">Doctor</option>
                          <option value="volunteer">Food Partner</option>
                          <option value="volunteer">Food grain Partner</option>
                          <option value="volunteer">Employee CFT</option>
                          <option value="volunteer">Administrator</option>
                        </select>
                      </div>
                    </div>
                    <div className="col-md-12 mt-4">
                      <div className="input-single">
                        <input
                          type="text"
                          name="text"
                          id="text"
                          placeholder="Enter Your Hobbies"
                          required
                        />
                      </div>
                    </div>
                    <div className="col-md-12 mt-3">
                      <label className="">Upload Your Profile Image</label>
                      <div className="input-group">
                        <input
                          type="file"
                          name="file"
                          id="file"
                          className="form-control"
                          required
                          style={{
                            height: "50px",
                            border: "none",
                            outline: "none",
                            backgroundColor: "#efefef",
                            padding: "12px",
                          }}
                        />
                      </div>
                    </div>

                    <div className="col-md-12" style={{ marginTop: "-15px" }}>
                      <label className="">Upload Your Identity Proof</label>
                      <div className="input-group">
                        <input
                          type="file"
                          name="file"
                          id="file"
                          className="form-control"
                          required
                          style={{
                            height: "50px",
                            border: "none",
                            outline: "none",
                            backgroundColor: "#efefef",
                            padding: "12px",
                          }}
                        />
                      </div>
                    </div>

                    <div className="col-md-12 ">
                      <div className=" input-single alter-input">
                        <textarea
                          className="form-control"
                          id="exampleFormControlTextarea1"
                          placeholder="Why Do You want to be part of Care Foundation trust "
                          rows="3"
                          style={{
                            boxShadow: "none",
                          }}
                        ></textarea>
                      </div>
                    </div>
                  </div>

                  <div className="form-cta" style={{ textAlign: "center" }}>
                    <button
                      type="submit"
                      aria-label="submit message"
                      title="submit message"
                      className="btn--primary"
                    >
                      Submit <i className="fa-solid fa-arrow-right"></i>
                    </button>
                  </div>
                </form>
              </div>
            </div>
            <div className="text-center ">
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

export default BecomeAVolunteer;
