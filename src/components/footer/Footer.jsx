import React from "react";
import { Link } from "react-router-dom";
import "../dist/css/main.css";
import "../dist/css/responsive.css";
import "../dist/css/default-theme.css";
import "../dist/css/sticky-header.css";
import "../dist/css/box-layout.css";
import "../dist/css/dark-mode.css";
import "../dist/css/rtl.css";
import logoLight from "../dist/images/logo1.png";
import sprade from "../dist/images/sprade.png";
import spradeLight from "../dist/images/sprade-light.png";

const Footer = () => {
  return (
    <footer className="footer-two">
      <div className="container">
        <div className="row align-items-center gutter-30">
          <div className="col-12 col-lg-7 col-xxl-6">
            <div className="footer-two__newsletter-content">
              <h3 className="title-animation">Subscribe to Our Newsletter</h3>
              <p>Regular inspections and feedback mechanisms</p>
            </div>
          </div>
          <div className="col-12 col-lg-5 col-xxl-5 offset-xxl-1">
            <div className="footer-two__newsletter-form">
              <form>
                <input
                  type="email"
                  required
                  name="subscribe-email"
                  id="subscribeEmail"
                  placeholder="Enter Email"
                />
                <button type="submit" className="btn--primary">
                  <i className="fa-solid fa-paper-plane"></i>
                </button>
              </form>
            </div>
          </div>
        </div>
        <div className="row">
          <div className="col-12">
            <hr className="divider" />
          </div>
        </div>
        <div className="row gutter-60">
          <div className="col-12 col-md-6 col-xl-3">
            <div className="footer-two__widget">
              <div className="footer-two__widget-logo">
                <Link to="/">
                  <img src={logoLight} alt="Logo" style={{ width: "70%" }} />
                </Link>
              </div>
              <div className="footer-two__widget-content">
                <p>
                  Our secure online donation platform allows you to make
                  contributions quickly and safely.
                </p>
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
          <div className="col-12 col-md-6 col-xl-2">
            <div className="footer-two__widget">
              <h5>Quick Links</h5>
              <ul>
                <li>
                  <Link to="/becomepartner">Become A Partner</Link>
                </li>
                <li>
                  <Link to="/becomevolunteer">Become A Volunteer</Link>
                </li>
                <li>
                  <Link to="/startfundraiser">Start A fundraise</Link>
                </li>
                <li>
                  <Link to="/contact">Contact Us</Link>
                </li>
              </ul>
            </div>
          </div>
          <div className="col-12 col-md-6 col-xl-3">
            <div className="footer-two__widget">
              <h5>Use Ful Links </h5>
              <ul>
                <li>
                  <Link to="/privacypolicy">Privacy Policy</Link>
                </li>
                <li>
                  <Link to="/termsconditions">Terms & Condition</Link>
                </li>
                <li>
                  <Link to="/returnpolicy">Return & Refund Policy</Link>
                </li>
                <li>
                  <Link to="/fundraised">Fundraised</Link>
                </li>
              </ul>
            </div>
          </div>
          <div className="col-12 col-md-6 col-xl-3">
            <div className="footer-two__widget">
              <h5>Get In Touch</h5>
              <ul>
                <li>
                  <a
                    href="https://www.google.com/maps/place/Care+Foundation+Trust%C2%AE%EF%B8%8F+-+Est+Since+1997/@18.9602087,72.687346,12z/data=!4m10!1m2!2m1!1scare+foundation+trust!3m6!1s0x3be7cfa809c6d48b:0xf529d86297cac05d!8m2!3d18.9602087!4d72.8315416!15sChVjYXJlIGZvdW5kYXRpb24gdHJ1c3RaFyIVY2FyZSBmb3VuZGF0aW9uIHRydXN0kgEQZG9uYXRpb25zX2NlbnRlcuABAA!16s%2Fg%2F11vqgz56sk?entry=ttu&g_ep=EgoyMDI1MDMzMC4wIKXMDSoASAFQAw%3D%3D"
                    target="_blank"
                  >
                    AL-EZZ building (SBUT) , Ibrahim rehmatullah Road , Bhendi
                    bazaar , Mumbai – 400003 .
                  </a>
                </li>
                <li>
                  <Link to="tel:+91 9867491052">+919867491052</Link>
                </li>
                <li>
                  <Link
                    to="https://carefoundationtrustorg@gmail.com"
                    target="blank"
                  >
                    carefoundationtrustorg@gmail.com
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      <div className="footer-two__copyright">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-12 col-lg-6 text-center text-lg-start">
              <p>
                &copy; {new Date().getFullYear()}{" "}
                <Link to="/" style={{ color: "white" }}>
                  Care Foundation Trust
                </Link>
                . All rights reserved.
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="sprade">
        <img src={sprade} alt="Decoration" />
      </div>
      <div className="sprade-light">
        <img src={spradeLight} alt="Decoration" />
      </div>
    </footer>
  );
};

export default Footer;
