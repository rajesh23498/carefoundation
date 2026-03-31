import React from "react";
import "../dist/css/main.css";
import "../dist/css/responsive.css";
import "../dist/css/default-theme.css";
import "../dist/css/sticky-header.css";
import "../dist/css/box-layout.css";
import "../dist/css/dark-mode.css";
import "../dist/css/rtl.css";
import "../dist/js/bootstrap.bundle.min.js";
import "../dist/js/jquery-3.7.1.min.js";
import "../dist/js/jquery.nice-select.min.js";
import "../dist/js/jquery.magnific-popup.min.js";
import "../dist/js/swiper-bundle.min.js";
import "../dist/js/viewport.jquery.js";
import "../dist/js/odometer.min.js";
import "../dist/js/vanilla-tilt.min.js";
import TopBar from "../topbar/TopBar.jsx";
import Header from "../header/Header.jsx";
import Footer from "../footer/Footer.jsx";
import ScrollToTop from "../scrolltotop/ScrollToTop.jsx";
import login from "../dist/images/login.png";
import bannerBg from "../dist/images/banner/banner-bg.png";
import shapeImg from "../dist/images/shape.png";
import spradeBase from "../dist/images/sprade-base.png";

function Login() {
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
                <i className="icon-donation"></i> Login
              </span>
              <h2 className="">Login</h2>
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
      <section className="checkout">
        <div className="container">
          <div className="row d-flex align-items-center">
            <div className="col-md-6">
              <img src={login} alt="Login" className="img-fluid" />
            </div>

            <div className="col-md-6">
              <div className="checkout__form" data-aos="">
                <div className="intro">
                  <h5>Login</h5>
                </div>
                <form action="#" method="post">
                  <div className="input-single">
                    <input
                      type="email"
                      name="email"
                      id="email"
                      placeholder="Email"
                      required
                    />
                    <i className="fa-solid fa-envelope"></i>
                  </div>

                  <div className="input-single mt-4">
                    <input
                      type="password"
                      name="password"
                      id="password"
                      placeholder="Password"
                      required
                    />
                    <i className="fa-solid fa-unlock"></i>
                  </div>

                  <button
                    type="submit"
                    className="btn--secondary  d-md-flex mt-4 p-4"
                  >
                    Login
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
}

export default Login;
