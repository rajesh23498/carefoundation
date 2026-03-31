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

const PrivacyPolicy = () => {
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
              <h2 className="">Privacy Policy</h2>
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
                <h2 className="">Privacy Policy</h2>
                <p className="title-animation">
                  This Privacy Policy governs the manner in which Care
                  Foundation Trust collects, uses, maintains, and discloses
                  information collected from users (referred to as “Users”) of
                  the Care Foundation Trust website (referred to as “the
                  website”). This Privacy Policy applies to the website and all
                  products and services offered by Care Foundation Trust.
                </p>
              </div>
              <div class="privacy-group" data-aos="" data-aos-duration="1200">
                <h4 className="">Personal Identification Information</h4>
                <p className="title-animation">
                  1.1. We may collect personal identification information from
                  Users in various ways, including but not limited to when Users
                  visit our website, fill out a form, and in connection with
                  other activities, services, features, or resources we make
                  available on our website. Users may be asked for their name,
                  email address, mailing address, phone number, and other
                  relevant details as deemed necessary. Users may, however,
                  visit our website anonymously, and we will only collect
                  personal identification information from Users if they
                  voluntarily submit such information to us. 1.2. Users can
                  always refuse to supply personal identification information,
                  except that it may prevent them from engaging in certain
                  website-related activities. Non-Personal Identification
                  Information
                </p>
              </div>
              <div class="privacy-group" data-aos="" data-aos-duration="1200">
                <p className="title-animation">
                  2.1. We may collect non-personal identification information
                  about Users whenever they interact with our website.
                  Non-personal identification information may include the
                  browser name, the type of computer or device, and technical
                  information about Users’ means of connection to our website,
                  such as the operating system, internet service providers
                  utilized, and other similar information. Web Browser Cookies
                </p>
              </div>
              <div class="privacy-group" data-aos="" data-aos-duration="1200">
                <p className="title-animation">
                  3.1. Our website may use “cookies” to enhance User experience.
                  Users’ web browsers place cookies on their hard drives for
                  record-keeping purposes and sometimes to track information
                  about them. Users may choose to set their web browsers to
                  refuse cookies or to alert them when cookies are being sent.
                  If they do so, note that some parts of the website may not
                  function properly. How We Use Collected Information
                </p>
              </div>
              <div class="privacy-group" data-aos="" data-aos-duration="1200">
                <p className="title-animation">
                  4.1. Care Foundation Trust may collect and use Users’ personal
                  identification information for the following purposes: To
                  improve customer service: Information provided helps us
                  respond to customer service requests and support needs more
                  efficiently. To personalize the user experience: We may use
                  information in the aggregate to understand how our Users as a
                  group use the services and resources provided on our website.
                </p>
              </div>
              <div class="privacy-group" data-aos="" data-aos-duration="1200">
                <p className="title-animation">
                  To send periodic emails: We may use the email address to
                  respond to inquiries, questions, and/or other requests from
                  Users. How We Protect Your Information 5.1. We adopt
                  appropriate data collection, storage, and processing
                  practices, as well as security measures, to protect against
                  unauthorized access, alteration, disclosure, or destruction of
                  your personal information, username, password, transaction
                  information, and data stored on our website. Sharing Your
                  Personal Information
                </p>
              </div>
              <div class="privacy-group" data-aos="" data-aos-duration="1200">
                <p className="title-animation">
                  6.1. We do not sell, trade, or rent Users’ personal
                  identification information to others. We may share generic
                  aggregated demographic information not linked to any personal
                  identification information regarding visitors and users with
                  our business partners, trusted affiliates, and advertisers for
                  the purposes outlined above. Changes to This Privacy Policy
                </p>
              </div>
              <div class="privacy-group" data-aos="" data-aos-duration="1200">
                <p className="title-animation">
                  7.1. Care Foundation Trust has the discretion to update this
                  Privacy Policy at any time. When we do, we will revise the
                  updated date at the bottom of this page. We encourage Users to
                  frequently check this page for any changes to stay informed
                  about how we are helping to protect the personal information
                  we collect. You acknowledge and agree that it is your
                  responsibility to review this Privacy Policy periodically and
                  become aware of modifications. Your Acceptance of These Terms
                </p>
              </div>
              <div class="privacy-group" data-aos="" data-aos-duration="1200">
                <p className="title-animation">
                  8.1. By using this website, you signify your acceptance of
                  this Privacy Policy. If you do not agree to this Privacy
                  Policy, please do not use our website. Your continued use of
                  the website following the posting of changes to this Privacy
                  Policy will be deemed your acceptance of those changes.
                  Contacting Us
                </p>
              </div>
              <div class="privacy-group" data-aos="" data-aos-duration="1200">
                <p className="title-animation">
                  9.1. If you have any questions about this Privacy Policy, the
                  practices of this website, or your dealings with this website,
                  please contact us at: Email: care@carefoundationtrust.org This
                  Privacy Policy was last updated on 01/05/23.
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

export default PrivacyPolicy;
