import React, { useEffect } from "react";
import "../dist/css/main.css";
import "../dist/css/responsive.css";
import "../dist/css/default-theme.css";
import "../dist/css/sticky-header.css";
import "../dist/css/box-layout.css";
import "../dist/css/dark-mode.css";
import "../dist/css/rtl.css";
import "../donate/Donate.css";
import bannerBg from "../dist/images/banner/banner-bg.png";
import shapeImg from "../dist/images/shape.png";
import spradeBase from "../dist/images/sprade-base.png";
import doctor from "../dist/images/doctortwo.png";
import TopBar from "../topbar/TopBar";
import Header from "../header/Header";
import Footer from "../footer/Footer";
import ScrollToTop from "../scrolltotop/ScrollToTop";

function Doctorprofile() {
  return (
    <>
      <ScrollToTop />
      <TopBar />
      <Header />
      <section className="common-banner" style={{ marginTop: "-40px" }}>
        <div className="container">
          <div className="row justify-content-center">
            <div className="common-banner__content text-center">
              <span className="sub-title">
                <i className="icon-donation"></i> Doctor Profile
              </span>
              <h2 className="display-5 fw-bold">Doctor Profile</h2>
            </div>
          </div>
        </div>
        <div className="banner-bg">
          <img src={bannerBg} alt="Banner Background" className="img-fluid" />
        </div>
        <div className="shape">
          <img src={shapeImg} alt="Shape" className="img-fluid" />
        </div>
        <div className="sprade" data-aos="zoom-in" data-aos-duration="1000">
          <img
            src={spradeBase}
            alt="Sprade Base"
            className="img-fluid base-img"
          />
        </div>
      </section>

      <section className="pt-5 pb-5">
        <div className="container">
          <div className="row g-4 align-items-center">
            <div className="col-lg-6">
              <div className="card shadow rounded-4 p-3">
                <div className="row g-3">
                  <div className="col-md-5 d-flex align-items-center justify-content-center">
                    <img
                      src={doctor}
                      alt="Doctor"
                      className="img-fluid rounded-3  shadow"
                    />
                  </div>
                  <div className="col-md-7">
                    <h5 className="fw-bold">Dr Kekin Gala</h5>
                    <p>
                      <strong>Mobile:</strong> 9820161730
                    </p>
                    <p>
                      <strong>Date:</strong> 15/04/2025
                    </p>
                    <p>
                      <strong>Time:</strong> 06:00 AM - 07:00 PM
                    </p>
                    <p>
                      <strong>Address:</strong>
                      <br />
                      Mehta chambers, Mount Rd, opp. Sumer Tower, Byculla,
                      Mumbai, Maharashtra 400010.
                      <br />
                      Mumbai, Maharashtra 400010.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-6 ">
              <div
                className="card shadow p-4 rounded-4"
                style={{ marginTop: "70px" }}
              >
                <h5 className="mb-4 fw-bold">Book Appointment or Add Info</h5>
                <div className="mb-3">
                  <input
                    type="text"
                    name="name"
                    className="form-control form-control-lg "
                    placeholder="Name of the Doctor"
                    required
                    style={{ borderRadius: "30px" }}
                  />
                </div>
                <div className="mb-3">
                  <input
                    type="email"
                    name="email"
                    className="form-control form-control-lg"
                    placeholder="Your Email"
                    required
                    style={{ borderRadius: "30px" }}
                  />
                </div>
                <div className="mb-3">
                  <textarea
                    className="form-control form-control-lg"
                    placeholder="Message or Notes"
                    rows="4"
                  ></textarea>
                </div>
                <button type="submit">
                  <a
                    href=""
                    aria-label="contact us"
                    title="contact us"
                    className="btn--primary"
                    style={{ borderRadius: "30px" }}
                  >
                    Sumbit <i className="fa-solid fa-arrow-right"></i>
                  </a>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}

export default Doctorprofile;
