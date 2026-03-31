import React, { useState, useEffect } from "react";
import "../dist/css/main.css";
import "../dist/css/responsive.css";
import "../dist/css/default-theme.css";
import "../dist/css/sticky-header.css";
import "../dist/css/box-layout.css";
import "../dist/css/dark-mode.css";
import "../dist/css/rtl.css";
import thumbImage from "../dist/images/community/thumb.png";
import communityBg from "../dist/images/community/community-bg.png";
import giftImage from "../dist/images/community/gift.png";
import spadeImage from "../dist/images/community/spade.png";
import bannerBg from "../dist/images/banner/banner-bg.png";
import shapeImg from "../dist/images/shape.png";
import spradeBase from "../dist/images/sprade-base.png";
import qr from "../dist/images/donation/qr.jpg";
import "../dist/js/jquery-3.7.1.min.js";
import "../dist/js/jquery.nice-select.min.js";
import "../dist/js/jquery.magnific-popup.min.js";
import "../dist/js/viewport.jquery.js";
import "../dist/js/odometer.min.js";
import "../dist/js/vanilla-tilt.min.js";
import TopBar from "../topbar/TopBar.jsx";
import Header from "../header/Header.jsx";
import Footer from "../footer/Footer.jsx";
import ScrollToTop from "../scrolltotop/ScrollToTop.jsx";

const Donate = () => {
  const [donationAmount, setDonationAmount] = useState("100");
  const [paymentMethod, setPaymentMethod] = useState("testDonation");

  const handleAmountChange = (amount) => {
    setDonationAmount(amount);
  };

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
                <i className="icon-donation"></i> Donate Now
              </span>
              <h2 className="display-5 fw-bold">Donate Now</h2>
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
      <section className="community" style={{ paddingBottom: "160px" }}>
        <div className="container">
          <div className="row">
            <div className="col-12 col-md-8 col-xl-7">
              <div
                className="section__header"
                data-aos=""
                data-aos-duration="1000"
              >
                <span className="sub-title">
                  <i className="icon-donation"></i>Start donating poor people
                </span>
                <h2 className="">
                  Join The <span>Donate</span> To Give Helth For Children
                </h2>
              </div>
            </div>
          </div>
          <div className="row">
            <div className="col-md-6">
              <div
                className="community-donation"
                data-aos=""
                data-aos-duration="1000"
              >
                <div className="community-donation__inner">
                  <h4>Support Where It Counts.</h4>
                  <div className="warning">
                    <div className="line">
                      <i className="fa-solid fa-triangle-exclamation"></i>
                    </div>
                    <p>
                      <strong>Notice:</strong> Test mode is enabled. While in
                      test mode no live donations are processed.
                    </p>
                  </div>
                  <div className="donation-form">
                    <div className="donation-form__single">
                      <h5>Your Donation:</h5>
                      <div className="input-group-icon">
                        <div className="thumb">
                          <span style={{ color: "white", fontSize: "30px" }}>
                            &#8377;
                          </span>
                        </div>
                        <input
                          type="text"
                          name="donation-amount"
                          id="donationAmount"
                          value={donationAmount}
                          onChange={(e) => setDonationAmount(e.target.value)}
                        />
                      </div>
                      <div className="made-amount">
                        {["20", "50", "100", "200", "Custom"].map(
                          (amount, index) => (
                            <span
                              key={index}
                              className={`donation-amount ${
                                donationAmount === amount ? "active" : ""
                              }`}
                              onClick={() =>
                                handleAmountChange(
                                  amount === "Custom" ? "" : amount
                                )
                              }
                            >
                              {amount}
                            </span>
                          )
                        )}
                      </div>
                    </div>
                    <div className="donation-form__single">
                      <h5>Select Payment Method</h5>
                      <div className="radio-wrapper">
                        {[
                          "testDonation",
                          "offlineDonation",
                          "cardDonation",
                        ].map((method, index) => (
                          <div className="radio-single" key={index}>
                            <input
                              type="radio"
                              id={method}
                              name="donation-payment"
                              checked={paymentMethod === method}
                              onChange={() => setPaymentMethod(method)}
                            />
                            <label htmlFor={method}>
                              {method === "testDonation"
                                ? "Test Donation"
                                : method === "offlineDonation"
                                ? "Offline Donation"
                                : "Credit Card"}
                            </label>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div className="cta">
                      <a
                        href=""
                        aria-label="donate us"
                        title="donate us"
                        className="btn--primary"
                      >
                        Donate Now <i className="fa-solid fa-arrow-right"></i>
                      </a>
                    </div>
                  </div>
                </div>

                <div
                  className="community__thumb d-none d-lg-block"
                  data-aos="fade-left"
                  data-aos-duration="1000"
                >
                  <img src={thumbImage} alt="Community" />
                </div>
              </div>
            </div>
            <div className="col-md-6">
              <div
                className="community-donation"
                data-aos=""
                data-aos-duration="1000"
              >
                <div className="community-donation__inner">
                  <h4 className="text-center">Secure Payment via QR Code</h4>

                  <div className="donation-form">
                    <div className="donation-form__single text-center  mt-4">
                      <img src={qr} alt="img" className="qrscan" />
                    </div>
                    <form>
                      <div className="form-group">
                        <input
                          type="text"
                          className="form-control"
                          id="text"
                          aria-describedby="text"
                          placeholder="Name"
                          style={{ padding: "10px" }}
                        />
                      </div>
                      <div className="form-group mt-3">
                        <input
                          type="text"
                          className="form-control"
                          id="text"
                          aria-describedby="text"
                          placeholder="Transaction UPI Id"
                          style={{ padding: "10px" }}
                        />
                      </div>
                      <div class="form-groupmt mt-3">
                        <input
                          type="number"
                          className="form-control"
                          id="exampleInputnumber"
                          placeholder="Amount.."
                          style={{ padding: "10px" }}
                        />
                      </div>
                      <div className="form-group mt-3">
                        <input
                          type="file"
                          className="form-control"
                          id="text"
                          aria-describedby="text"
                          placeholder="Enter email"
                          style={{ padding: "10px" }}
                        />
                      </div>
                      <p>Update Screenshot</p>
                    </form>

                    <div className="cta text-center mt-2">
                      <a
                        href=""
                        aria-label="donate us"
                        title="donate us"
                        className="btn--primary"
                      >
                        Submit <i className="fa-solid fa-arrow-right"></i>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="community-bg">
          {/* <img
            src={communityBg}
            alt="Community Background"
            className="parallax-image"
          /> */}
        </div>
        <div
          className="gift"
          data-aos="fade-up"
          data-aos-duration="1000"
          data-aos-delay="200"
        >
          <img src={giftImage} alt="Gift" />
        </div>
        <div className="spade">
          <img src={spadeImage} alt="Spade" className="base-img" />
        </div>
      </section>
      <Footer />
    </>
  );
};

export default Donate;
