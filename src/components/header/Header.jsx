import React, { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min";
import "../dist/css/main.css";
import "../dist/css/responsive.css";
import "../dist/css/default-theme.css";
import "../dist/css/sticky-header.css";
import "../dist/css/box-layout.css";
import "../dist/css/dark-mode.css";
import "../dist/css/rtl.css";
import "../header/Header.css";
import "@fortawesome/fontawesome-free/css/all.min.css";

import login from "../dist/images/login.png";
import logo from "../dist/images/logo1.png";
import cart from "../dist/images/cart.jpg";

const Header = () => {
  const headerRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      if (headerRef.current) {
        if (window.scrollY > 100) {
          headerRef.current.classList.add("sticky");
        } else {
          headerRef.current.classList.remove("sticky");
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <link
        rel="stylesheet"
        href="https://maxcdn.bootstrapcdn.com/font-awesome/4.7.0/css/font-awesome.min.css"
      />
      <div className="whats-float">
        <a
          href="https://api.whatsapp.com/send?phone=9867491052 &text=Hi%20There!"
          target="_blank"
          rel="noopener noreferrer"
        >
          <div className="nav-link">
            <i className="fa fa-whatsapp"></i>
          </div>
          <span>
            WhatsApp
            <br />
            <small>+919867491052 </small>
          </span>
        </a>
      </div>
      {/* Navbar Start */}
      <header className="header header-tertiary" ref={headerRef}>
        <div className="container mt-2">
          <nav className="navbar navbar-expand-lg navbar-light  pb-2 mobileview">
            <Link className="navbar-brand" to="/">
              <img src={logo} alt="Logo" style={{ width: "130px" }} />
            </Link>
            <button
              className="navbar-toggler d-block d-md-none ms-auto me-0"
              type="button"
              data-bs-toggle="offcanvas"
              data-bs-target="#mobileMenu"
              aria-controls="mobileMenu"
            >
              <span className="navbar-toggler-icon"></span>
            </button>

            <div className="navbar__menu d-none d-xl-block">
              <ul className="navbar__list">
                <li className="navbar__item">
                  <Link className="nav-link" to="/">
                    Home
                  </Link>
                </li>
                <li className="navbar__item">
                  <Link className="nav-link" to="/crowdfunding">
                    Crowd Funding
                  </Link>
                </li>
                <li className="navbar__item navbar__item--has-children">
                  <Link to="#" className="navbar__dropdown-label">
                    Partners
                  </Link>
                  <ul className="navbar__sub-menu mega-menu">
                    <li>
                      <Link to="/formfive">Crowdfunding</Link>
                      <hr />
                      <Link to="/formthree">Diagnostic</Link>
                    </li>
                    <li>
                      <Link to="/formone">Healthcare</Link>
                      <hr />
                      <Link to="/formfour">Medicines</Link>
                    </li>
                    <li>
                      <Link to="/formtwo">Food</Link>
                      <hr />
                      <Link to="/formsix">Empower</Link>
                    </li>
                  </ul>
                </li>
                <li className="navbar__item">
                  <Link className="nav-link" to="/register">
                    Join Us
                  </Link>
                </li>
              </ul>
            </div>

            <div className="navbar__options ">
              {/* <button
                className="open-cart cart d-none d-xl-block"
                data-bs-toggle="offcanvas"
                data-bs-target="#sidebarcard"
                aria-controls="sidebarcard"
              >
                <i className="fa-solid fa-user"></i>
              </button> */}

              <button
                className="open-sidenav d-none d-xl-block"
                data-bs-toggle="offcanvas"
                data-bs-target="#offCanvasMenu"
                aria-controls="offCanvasMenu"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="28"
                  height="26"
                  viewBox="0 0 28 26"
                  fill="none"
                >
                  <ellipse
                    cx="2.39023"
                    cy="2.39022"
                    rx="2.39023"
                    ry="2.39022"
                    fill="#FFC107"
                  />
                  <ellipse
                    cx="13.9146"
                    cy="2.39022"
                    rx="2.39023"
                    ry="2.39022"
                    fill="black"
                  />
                  <ellipse
                    cx="25.44"
                    cy="2.39022"
                    rx="2.39023"
                    ry="2.39022"
                    fill="black"
                  />
                  <ellipse
                    cx="2.39023"
                    cy="12.6334"
                    rx="2.39023"
                    ry="2.39022"
                    fill="black"
                  />
                  <ellipse
                    cx="13.9146"
                    cy="12.6344"
                    rx="2.39023"
                    ry="2.39022"
                    fill="#FFC107"
                  />
                  <ellipse
                    cx="25.44"
                    cy="12.6344"
                    rx="2.39023"
                    ry="2.39022"
                    fill="black"
                  />
                  <ellipse
                    cx="2.39023"
                    cy="23.0484"
                    rx="2.39023"
                    ry="2.39022"
                    fill="black"
                  />
                  <ellipse
                    cx="13.9996"
                    cy="23.0484"
                    rx="2.39023"
                    ry="2.39022"
                    fill="black"
                  />
                  <ellipse
                    cx="25.61"
                    cy="23.0484"
                    rx="2.39023"
                    ry="2.39022"
                    fill="#FFC107"
                  />
                </svg>
              </button>

              <a href="/donate" className="btn--secondary d-none d-md-flex">
                Donate Now <i className="fa-solid fa-arrow-right"></i>
              </a>
            </div>
          </nav>
        </div>
      </header>
      {/* Navbar End */}

      {/* Off-Canvas Mobile Menu */}
      <div className="offcanvas offcanvas-start ms-auto" id="mobileMenu">
        <div className="offcanvas-header">
          <h5 className="offcanvas-title">
            <img src={logo} alt="Logo" style={{ width: "130px" }} />
          </h5>
          <button
            type="button"
            className="btn-close"
            data-bs-dismiss="offcanvas"
          ></button>
        </div>
        <div className="offcanvas-body">
          <ul className="navbar-nav">
            <li className="nav-item fw-bold text-black">
              <Link to="/" className="nav-link">
                Home
              </Link>
            </li>
            <hr />
            <li className="nav-item fw-bold text-black">
              <Link to="/crowdfunding" className="nav-link">
                Crowd Funding
              </Link>
            </li>
            <hr />
            <li className="nav-item fw-bold text-black">
              <Link to="/formthree" className="nav-link">
                Diagnostic
              </Link>
            </li>
            <hr />
            <li className="nav-item fw-bold text-black">
              <Link to="/formone" className="nav-link">
                Healthcare
              </Link>
            </li>
            <hr />
            <li className="nav-item fw-bold text-black">
              <Link to="/formfour" className="nav-link">
                Medicines
              </Link>
            </li>
            <hr />
            <li className="nav-item fw-bold text-black">
              <Link to="/formtwo" className="nav-link">
                Food
              </Link>
            </li>
            <hr />
            <li className="nav-item fw-bold text-black">
              <Link to="/formsix" className="nav-link">
                Empower
              </Link>
            </li>
            <hr />
            <li className="nav-item fw-bold text-black">
              <Link to="/crowdfunding" className="nav-link">
                Crowd Funding
              </Link>
            </li>
            <hr />
            <li className="nav-item fw-bold text-black">
              <Link to="" className="nav-link">
                Join Us
              </Link>
            </li>
            <hr />
            <div className="text-center mt-3">
              <a href="#" className="btn--secondary  d-md-flex">
                Donate Now <i className="fa-solid fa-arrow-right"></i>
              </a>
            </div>
          </ul>
        </div>
      </div>

      {/* Off-Canvas Side Menu */}
      <div className="offcanvas offcanvas-end" id="offCanvasMenu">
        <div className="offcanvas-header">
          <h5 className="offcanvas-title">
            <img src={logo} alt="Logo" style={{ width: "130px" }} />
          </h5>
          <button
            type="button"
            className="btn-close"
            data-bs-dismiss="offcanvas"
          ></button>
        </div>
        <div className="offcanvas-body">
          <h5>
            <b>Contact Info</b>
          </h5>
          <hr />
          <p className="text-black">
            <i className="fa-solid fa-phone icon"></i>&nbsp;&nbsp; +91
            9867491052
          </p>
          <hr />
          <p className="text-black" style={{ textDecoration: "none" }}>
            <i className="fa-solid fa-envelope icon"></i>&nbsp;&nbsp;&nbsp;
            <a href="https://carefoundationtrustorg@gmail.com" target="blank">
              carefoundationtrustorg@gmail.com
            </a>
          </p>
          <hr />
          <a
            href="https://www.google.com/maps/place/Care+Foundation+Trust%C2%AE%EF%B8%8F+-+Est+Since+1997/@18.9602087,72.687346,12z/data=!4m10!1m2!2m1!1scare+foundation+trust!3m6!1s0x3be7cfa809c6d48b:0xf529d86297cac05d!8m2!3d18.9602087!4d72.8315416!15sChVjYXJlIGZvdW5kYXRpb24gdHJ1c3RaFyIVY2FyZSBmb3VuZGF0aW9uIHRydXN0kgEQZG9uYXRpb25zX2NlbnRlcuABAA!16s%2Fg%2F11vqgz56sk?entry=ttu&g_ep=EgoyMDI1MDMzMC4wIKXMDSoASAFQAw%3D%3D"
            target="_blank"
            className="text-black"
          >
            <i className="fa-solid fa-location-dot icon"></i> AL-EZZ building
            (SBUT) , Ibrahim rehmatullah Road , Bhendi bazaar , Mumbai – 400003
            .
          </a>
          <hr />

          <div className="social mt-5">
            <a
              href="https://www.facebook.com/carefoundationtrustorg"
              target="_blank"
              aria-label="share us on facebook"
              title="facebook"
            >
              <div className="icon">
                <i className="fa-brands fa-facebook-f"></i>
              </div>
            </a>
            <a
              href="https://www.youtube.com/@CareFoundationTrust"
              target="_blank"
              aria-label="share us on vimeo"
              title="vimeo"
            >
              <div className="icon">
                <i className="fa-brands fa-youtube"></i>
              </div>
            </a>
            <a
              href="https://instagram.com/carefoundationtrust"
              target="_blank"
              aria-label="share us on vimeo"
              title="vimeo"
            >
              <div className="icon">
                <i className="fa-brands fa-instagram"></i>
              </div>
            </a>
            <a
              href="https://x.com/carefoundationm"
              target="_blank"
              aria-label="share us on twitter"
              title="twitter"
            >
              <div className="icon">
                <i className="fa-brands fa-twitter"></i>
              </div>
            </a>
            <a
              href="https://www.linkedin.com/in/care-foundation-trust-org"
              target="_blank"
              aria-label="share us on linkedin"
              title="linkedin"
            >
              <div className="icon">
                <i className="fa-brands fa-linkedin-in"></i>
              </div>
            </a>
          </div>

          <div className="text-center mt-5">
            <a href="#" className="btn--secondary flex">
              Donate Now <i className="fa-solid fa-arrow-right"></i>
            </a>
          </div>
        </div>
      </div>

      {/* Sidebar Cart */}
      <div className="offcanvas offcanvas-end" id="sidebarcard">
        <div className="offcanvas-header">
          <img src={logo} alt="Logo" style={{ width: "130px" }} />
          <button
            type="button"
            className="btn-close"
            data-bs-dismiss="offcanvas"
          ></button>
        </div>
        <section>
          <div className="container">
            <div className="row">
              <div className="col-md-12">
                <div className="p-5">
                  <h2>
                    <Link to="/register">Register</Link>
                  </h2>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default Header;
