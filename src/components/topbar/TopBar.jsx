import React from "react";
import "../dist/css/main.css";
import "../dist/css/responsive.css";
import "../dist/css/default-theme.css";
import "../dist/css/sticky-header.css";
import "../dist/css/box-layout.css";
import "../dist/css/dark-mode.css";
import "../dist/css/rtl.css";
import "../header/Header.css";

import {
  FaLocationDot,
  FaEnvelope,
  FaPhone,
  FaFacebookF,
  FaTwitter,
  FaLinkedinIn,
  FaYoutube,
  FaInstagram,
} from "react-icons/fa6";

function TopBar() {
  return (
    <>
      <style>
        {`
    .topbar * {
      pointer-events: auto !important;
      z-index: 1000 !important;
      position: relative !important;
    }
    .topbar a {
      cursor: pointer !important;
    }
  `}
      </style>
      <div className="topbar topbar--tertiary d-none d-lg-block">
        <div className="container">
          <div className="row">
            <div className="col-12">
              <div className="topbar__inner">
                <div className="row align-items-center">
                  <div className="col-12 col-lg-7">
                    <div className="topbar__list-wrapper">
                      <ul className="topbar__list mt-2">
                        <li>
                          <a
                            href="https://www.google.com/maps/place/Care+Foundation+Trust%C2%AE%EF%B8%8F+-+Est+Since+1997/@18.9602087,72.687346,12z/data=!4m10!1m2!2m1!1scare+foundation+trust!3m6!1s0x3be7cfa809c6d48b:0xf529d86297cac05d!8m2!3d18.9602087!4d72.8315416!15sChVjYXJlIGZvdW5kYXRpb24gdHJ1c3RaFyIVY2FyZSBmb3VuZGF0aW9uIHRydXN0kgEQZG9uYXRpb25zX2NlbnRlcuABAA!16s%2Fg%2F11vqgz56sk?entry=ttu&g_ep=EgoyMDI1MDMzMC4wIKXMDSoASAFQAw%3D%3D "
                            target="_blank"
                          >
                            <FaLocationDot /> Bhendi bazaar, Mumbai – 400003
                          </a>
                        </li>
                        <li>
                          <a
                            href="https://carefoundationtrustorg@gmail.com"
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <FaEnvelope /> carefoundationtrustorg@gmail.com
                          </a>
                        </li>
                      </ul>
                    </div>
                  </div>
                  <div className="col-12 col-lg-5">
                    <div className="topbar__items justify-content-end">
                      <p className="mt-2">
                        <a href="tel:+919867491052">
                          <FaPhone /> +91 98674 91052
                        </a>
                      </p>
                      <div className="social" style={{ padding: "15px" }}>
                        <a
                          href="https://www.facebook.com/carefoundationtrustorg"
                          target="_blank"
                          rel="noopener noreferrer"
                          title="Facebook"
                        >
                          <FaFacebookF />
                        </a>
                        <a
                          href="https://www.youtube.com/@CareFoundationTrust"
                          target="_blank"
                          rel="noopener noreferrer"
                          title="YouTube"
                        >
                          <FaYoutube />
                        </a>
                        <a
                          href="https://instagram.com/carefoundationtrust"
                          target="_blank"
                          rel="noopener noreferrer"
                          title="YouTube"
                        >
                          <FaInstagram />
                        </a>
                        <a
                          href="https://x.com/carefoundationm"
                          target="_blank"
                          rel="noopener noreferrer"
                          title="Twitter"
                        >
                          <FaTwitter />
                        </a>
                        <a
                          href="https://www.linkedin.com/in/care-foundation-trust-org"
                          target="_blank"
                          title="LinkedIn"
                        >
                          <FaLinkedinIn />
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default TopBar;
