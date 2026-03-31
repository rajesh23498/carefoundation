import React from "react";
import "../dist/css/main.css";
import "../dist/css/responsive.css";
import "../dist/css/default-theme.css";
import "../dist/css/sticky-header.css";
import bannerBg from "../dist/images/banner/banner-bg.png";
import shapeImg from "../dist/images/shape.png";
import spradeBase from "../dist/images/sprade-base.png";
import ScrollToTop from "../scrolltotop/ScrollToTop";
import TopBar from "../topbar/TopBar";
import Header from "../header/Header";
import Footer from "../footer/Footer";

const RetunRefundPolicy = () => {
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
                <i className=""></i> Home / Care Foundation Trust
              </span>
              <h2 className="">Return & Refund Policy</h2>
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

      <section className="privacy">
        <div className="container">
          <div className="row">
            <div className="col-12">
              <div class="privacy-group" data-aos="" data-aos-duration="1200">
                <h2 className="">Return & Refund Policy</h2>
                <p className="title-animation">
                  At Care Foundation Trust, we deeply appreciate your generous
                  contributions that support our mission to make a positive
                  impact in the lives of those in need. We are committed to
                  ensuring your donation experience with us is as smooth and
                  transparent as possible. While donations made to our
                  organization are typically non-refundable, we understand that
                  there may be certain circumstances that warrant a refund.
                  Please read our Return and Refund Policy carefully to
                  understand the guidelines and processes for requesting a
                  refund.
                </p>
              </div>
              <div class="privacy-group" data-aos="" data-aos-duration="1200">
                <h4 className="">Refund Eligibility:</h4>
                <p className="title-animation">
                  1. **Unauthorized Transactions:** If your donation was made
                  unintentionally or due to an unauthorized transaction, please
                  notify us immediately via email at
                  [wecareforu@carefoundationtrust.org](mailto:wecareforu@carefoundationtrust.org)
                  or contact us at +91-7304-786-365. We will investigate the
                  matter promptly and, if confirmed, initiate a refund within
                  7-14 business days. 2. **Processing Errors:** In the event of
                  a processing error that results in an overcharge or double
                  charge, please notify us within 30 days of the donation date.
                  We will review the error and, if found valid, process a refund
                  within 7-14 business days.
                </p>
              </div>
              <div class="privacy-group" data-aos="" data-aos-duration="1200">
                <h4 className="">How to Request a Refund:</h4>
                <p className="title-animation">
                  To request a refund for an eligible donation, please follow
                  these steps: 1. Contact Us: Send an email to
                  [wecareforu@carefoundationtrust.org](mailto:wecareforu@carefoundationtrust.org)
                  or call us at +91-7304-786-365, providing the following
                  details: – Your name – Contact information (email and phone
                  number) – Date and amount of the donation – Reason for
                  requesting a refund – Any supporting documentation (if
                  applicable)
                </p>
              </div>
              <div class="privacy-group" data-aos="" data-aos-duration="1200">
                <h4 className="">2. Review Process:</h4>
                <p className="title-animation">
                  Our team will review your request and the circumstances
                  surrounding it. We may reach out to you for additional
                  information or clarification.
                </p>
              </div>
              <div class="privacy-group" data-aos="" data-aos-duration="1200">
                <h4 className="">3. Refund Confirmation:</h4>
                <p className="title-animation">
                  If your refund request is approved, we will notify you via
                  email or phone. The refund will be processed within 7-14
                  business days from the date of approval.
                </p>
              </div>
              <div class="privacy-group" data-aos="" data-aos-duration="1200">
                <h4 className="">Donor Responsibilities:</h4>
                <p className="title-animation">
                  – It is the donor’s responsibility to provide accurate
                  information when making a donation. – Donors should ensure
                  that they have a valid reason for requesting a refund, as
                  refunds will only be granted under the conditions mentioned in
                  this policy. – Any fees associated with the refund (e.g.,
                  transaction fees) may be deducted from the refunded amount.
                </p>
              </div>
              <div class="privacy-group" data-aos="" data-aos-duration="1200">
                <h4 className="">Contact Information:</h4>
                <p className="title-animation">
                  If you have any questions or concerns about our Return and
                  Refund Policy, please contact us using the following details:
                  <br />
                  <strong>– Email:</strong>
                  [wecareforu@carefoundationtrust.org](mailto:wecareforu@carefoundationtrust.org)
                  <br />
                  <strong>– Phone:</strong> +91-7304-786-365
                  <br /> <strong>– Mailing Address:</strong>
                  Care Foundation Trust 137, Vasil Khan Marg New Badshah
                  Chambers Building, Shop No. 02, 1st Floor Mumbai, Maharashtra
                  – 400008 India Please note that this Return and Refund Policy
                  is subject to change, and any updates will be posted on our
                  website. We encourage you to review this policy periodically
                  to stay informed about our refund procedures. Your support is
                  invaluable to us, and we thank you for being a part of the
                  Care Foundation Trust community. Effective Date: September
                  2023
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
};

export default RetunRefundPolicy;
