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

const TermsCondition = () => {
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
              <h2 className="">Terms&Condition</h2>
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
              <div
                className="privacy-group"
                data-aos=""
                data-aos-duration="1200"
              >
                <h2 className="">Terms & Conditions</h2>
                <p className="title-animation">
                  Welcome to Care Foundation Trust’s website (referred to as
                  “the website”). These terms and conditions govern your use of
                  the website, including all content, services, and features
                  provided by Care Foundation Trust. By accessing and using the
                  website, you acknowledge that you have read, understood, and
                  agreed to be bound by these terms and conditions. If you do
                  not agree with these terms, please refrain from using the
                  website.
                </p>
              </div>
              <div
                className="privacy-group"
                data-aos=""
                data-aos-duration="1200"
              >
                <h4 className="">Website Use</h4>
                <p className="title-animation">
                  1.1. The information provided on the website is for general
                  informational purposes only and does not constitute
                  professional advice. Care Foundation Trust does not guarantee
                  the accuracy, completeness, or reliability of the information
                  displayed on the website. You should seek professional advice
                  or assistance before relying on any information obtained from
                  the website.
                </p>
              </div>
              <div
                className="privacy-group"
                data-aos=""
                data-aos-duration="1200"
              >
                <p className="title-animation">
                  1.2. You agree to use the website solely for lawful purposes
                  and in a manner that does not infringe upon the rights of
                  others or restrict or inhibit their use and enjoyment of the
                  website.
                </p>
              </div>
              <div
                className="privacy-group"
                data-aos=""
                data-aos-duration="1200"
              >
                <p className="title-animation">
                  1.3. Care Foundation Trust reserves the right to modify,
                  suspend, or discontinue the website, or any part thereof, at
                  any time without prior notice. We shall not be liable to you
                  or any third party for any such modification, suspension, or
                  discontinuance.
                </p>
              </div>
              <div
                className="privacy-group"
                data-aos=""
                data-aos-duration="1200"
              >
                <p className="title-animation">
                  Intellectual Property 2.1. All content available on the
                  website, including but not limited to text, graphics, logos,
                  images, videos, audio clips, and software, is the property of
                  Care Foundation Trust or its licensors and is protected by
                  intellectual property laws.
                </p>
              </div>
              <div
                className="privacy-group"
                data-aos=""
                data-aos-duration="1200"
              >
                <p className="title-animation">
                  2.2. You may not reproduce, distribute, modify, transmit,
                  perform, display, or create derivative works from any content
                  on the website without the prior written consent of Care
                  Foundation Trust.
                </p>
              </div>
              <div
                className="privacy-group"
                data-aos=""
                data-aos-duration="1200"
              >
                <p className="title-animation">
                  2.3. The trademarks, service marks, and logos displayed on the
                  website are the registered and unregistered marks of Care
                  Foundation Trust and may not be used in connection with any
                  product or service without the prior written consent of Care
                  Foundation Trust.
                </p>
              </div>
              <div
                className="privacy-group"
                data-aos=""
                data-aos-duration="1200"
              >
                <p className="title-animation">
                  Third-Party Links 3.1. The website may contain links to
                  third-party websites that are not owned or controlled by Care
                  Foundation Trust. We have no control over, and assume no
                  responsibility for, the content, privacy policies, or
                  practices of any third-party websites. By accessing
                  third-party links, you do so at your own risk.
                </p>
              </div>
              <div
                className="privacy-group"
                data-aos=""
                data-aos-duration="1200"
              >
                <p className="title-animation">
                  3.2. Care Foundation Trust does not endorse or make any
                  representations about third-party websites. The inclusion of
                  any link does not imply our endorsement or association with
                  the website.
                </p>
              </div>
              <div
                className="privacy-group"
                data-aos=""
                data-aos-duration="1200"
              >
                <p className="title-animation">
                  Privacy Policy 4.1. By using the website, you acknowledge that
                  you have read, understood, and agreed to the terms of our
                  Privacy Policy, which outlines how we collect, use, and
                  disclose your personal information.
                </p>
                <p className="title-animation">
                  Limitation of Liability 5.1. Care Foundation Trust and its
                  directors, officers, employees, agents, and affiliates shall
                  not be liable for any direct, indirect, incidental, special,
                  consequential, or exemplary damages, including but not limited
                  to damages for loss of profits, goodwill, data, or other
                  intangible losses, arising out of or in connection with your
                  use or inability to use the website.
                </p>
                <p className="title-animation">
                  Indemnification 6.1. You agree to indemnify, defend, and hold
                  harmless Care Foundation Trust and its directors, officers,
                  employees, agents, and affiliates from any claims, damages,
                  losses, liabilities, and expenses (including legal fees)
                  arising out of or in connection with your use of the website
                  or any violation of these terms and conditions.
                </p>
                <p className="title-animation">
                  Governing Law 7.1. These terms and conditions shall be
                  governed by and construed in accordance with the laws of
                  [Jurisdiction]. Any disputes arising out of or in connection
                  with these terms and conditions shall be subject to the
                  exclusive jurisdiction of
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

export default TermsCondition;
