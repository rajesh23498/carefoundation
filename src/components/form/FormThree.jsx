import React from "react";
import "../dist/css/main.css";
import "../dist/css/responsive.css";
import "../dist/css/default-theme.css";
import "../dist/css/sticky-header.css";
import "../dist/css/box-layout.css";
import "../dist/css/dark-mode.css";
import "../dist/css/rtl.css";

import bannerBg from "../dist/images/banner/banner-bg.png";
import shapeImg from "../dist/images/shape.png";
import spradeBase from "../dist/images/sprade-base.png";
import contactThumb from "../dist/images/contact-thumb.png";
import TopBar from "../topbar/TopBar";
import Header from "../header/Header";
import Footer from "../footer/Footer";
import ScrollToTop from "../scrolltotop/ScrollToTop";

const FormThree = () => {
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
                <i className="icon-donation"></i> Diagnostic Partners
              </span>
              <h2 className="">Registration</h2>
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
          <div className="row">
            <div className="col-md-12">
              <div
                className="contact__form volunteer__form checkout__form"
                data-aos=""
                data-aos-duration="1000"
                data-aos-delay="100"
              >
                <div className="volunteer__form-content">
                  {/* <h4 className="">
                    When We Give Cheerfully and Accept Gratefully. Everyone is
                    Blessed
                  </h4> */}
                </div>
                <form
                  action="#"
                  method="post"
                  className="cta"
                  style={{ marginTop: "-20px" }}
                >
                  <div className="row">
                    <div className="col-md-6 mt-3">
                      <div className="input-single">
                        <input
                          type="text"
                          name="name"
                          id="cEmail"
                          placeholder="Name Of The Doctor"
                          required
                        />
                        {/* <i className="fa-solid fa-envelope"></i> */}
                      </div>
                    </div>
                    <div className="col-md-6 mt-3">
                      <div className="input-single">
                        <input
                          type="number"
                          name="number"
                          id="Number"
                          placeholder="Registration No"
                          required
                        />
                        {/* <i className="fa-solid fa-phone"></i> */}
                      </div>
                    </div>
                    <div className="col-md-6 mt-4">
                      <div className="input-single">
                        <input
                          type="text"
                          name="Qualification"
                          id="Qualification"
                          placeholder="Qualification"
                          required
                        />
                        {/* <i className="fa-solid fa-phone"></i> */}
                      </div>
                    </div>
                    <div className="col-md-6 mt-4">
                      <div className="input-single">
                        <input
                          type="text"
                          name="Specialization"
                          id="Specialization"
                          placeholder="Specialization"
                          required
                        />
                        {/* <i className="fa-solid fa-phone"></i> */}
                      </div>
                    </div>

                    <div className="col-md-6 mt-4">
                      <div className="input-single">
                        <input
                          type="email"
                          name="email"
                          id="email"
                          placeholder="Email Id"
                          required
                        />
                        {/* <i className="fa-solid fa-phone"></i> */}
                      </div>
                    </div>
                    <div className="col-md-6 mt-4">
                      <div className="input-single">
                        <input
                          type="text"
                          name="phone-number"
                          id="phoneNumber"
                          placeholder="Phone Number"
                          required
                        />
                        {/* <i className="fa-solid fa-phone"></i> */}
                      </div>
                    </div>
                    <div className="col-md-6 mt-4">
                      <div className="input-single">
                        <input
                          type="text"
                          name="text"
                          id="text"
                          placeholder="Timings Of Care Foundation Trust"
                          required
                        />
                        {/* <i className="fa-solid fa-phone"></i> */}
                      </div>
                    </div>

                    <div className="col-md-6 mt-4">
                      <div className="input-single">
                        <input
                          type="text"
                          name="text"
                          id="text"
                          placeholder="Fees For Foundation Trust"
                          required
                        />
                        {/* <i className="fa-solid fa-phone"></i> */}
                      </div>
                    </div>

                    <div className="col-md-12 mt-4">
                      <div className=" input-single alter-input">
                        <textarea
                          className="form-control"
                          id="exampleFormControlTextarea1"
                          placeholder="Address"
                          rows="3"
                          style={{
                            boxShadow: "none",
                          }}
                        ></textarea>
                      </div>
                    </div>
                  </div>
                  <div className="row mt-5">
                    <div className="col-md-12 d-flex align-items-center gap-2 ">
                      <h6 className="pt-2">
                        Do You Agree To Pay Care Foundation
                      </h6>
                      <input
                        type="checkbox"
                        id="terms"
                        name="terms"
                        required
                        style={{ width: "20px", height: "20px" }}
                      />
                      <label htmlFor="terms"> </label>
                      <h6 className="pt-2">Yes</h6>
                      <input
                        type="checkbox"
                        id="terms"
                        name="terms"
                        required
                        style={{ width: "20px", height: "20px" }}
                      />
                      <label htmlFor="terms"> </label>
                      <h6 className="pt-2">No</h6>
                    </div>

                    <div className="col-md-12 d-flex align-items-center gap-2 ">
                      <h6 className="pt-2">
                        Do You Agree For Weekly Reimbursement
                      </h6>
                      <input
                        type="checkbox"
                        id="terms"
                        name="terms"
                        required
                        style={{ width: "20px", height: "20px" }}
                      />
                      <label htmlFor="terms"> </label>
                      <h6 className="pt-2">Yes</h6>
                      <input
                        type="checkbox"
                        id="terms"
                        name="terms"
                        required
                        style={{ width: "20px", height: "20px" }}
                      />
                      <label htmlFor="terms"> </label>
                      <h6 className="pt-2">No</h6>
                    </div>

                    <div className="col-md-12 d-flex align-items-center gap-2 ">
                      <h6 className="pt-2">
                        I Agree To The Above Term And Conditions
                      </h6>
                      <input
                        type="checkbox"
                        id="terms"
                        name="terms"
                        required
                        style={{ width: "20px", height: "20px" }}
                      />
                      <label htmlFor="terms"> </label>
                      <h6 className="pt-2">Yes</h6>
                      <input
                        type="checkbox"
                        id="terms"
                        name="terms"
                        required
                        style={{ width: "20px", height: "20px" }}
                      />
                      <label htmlFor="terms"> </label>
                      <h6 className="pt-2">No</h6>
                    </div>
                  </div>
                  <div className="row mt-5">
                    <h2 className="text-center pb-3">Terms And Conditions</h2>
                    <div className="col-md-12 p-1">
                      <h6>
                        1. Every Registered Doctor Has To Honour Customer
                        Coupons Of Care Foundation Trust And Give Consultation
                        As A Csr Activity.
                      </h6>

                      <h6 className="mt-3">
                        2. Prior Appointments Given Should Be Adhered To.
                      </h6>

                      <h6 className="mt-3">
                        3. Patients Should Be Charged Consultation Charges As
                        Per Care Foundation Trust Charges As Discussed And
                        Decided Which Will Be Rs.
                      </h6>

                      <h6 className="mt-3">
                        4. In Event Of Any Dispute Between The Doctor And Care
                        Foundation Trust The Same Shall Be Referred To
                        Arbitration Conducted By Care Foundation Trust
                        &nbsp;&nbsp;&nbsp;Committee.
                      </h6>

                      <h6 className="mt-3">
                        5. Doctors Will Not Charge Any Fees In Cash From The
                        Patients.
                      </h6>

                      <h6 className="mt-3">
                        6. Care Foundation Trust And Or Doctor Can Terminate The
                        Present Arrangement By Giving One Month's Notice.
                      </h6>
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
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
};

export default FormThree;
