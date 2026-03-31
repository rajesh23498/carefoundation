import { useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "../dist/css/main.css";
import "../dist/css/responsive.css";
import "../dist/css/default-theme.css";
import "../dist/css/sticky-header.css";
import "../dist/css/box-layout.css";
import "../dist/css/dark-mode.css";
import "../dist/css/rtl.css";

import bannerOne from "../dist/images/banner/m-one.png";
import bannerTwo from "../dist/images/banner/1.png";
import bannerThree from "../dist/images/banner/3.png";
import bannerFour from "../dist/images/banner/ccc.png";
import bannerFive from "../dist/images/banner/m-five.png";
import bannerBg from "../dist/images/banner/banner-three-bg.png";
import spradeBase from "../dist/images/sprade-base.png";
import parasuit from "../dist/images/parasuit.png";
import logo from "../dist/images/logo.png";
import Header from "../header/Header";
import Footer from "../footer/Footer";
import TopBar from "../topbar/TopBar";
import ThemeSettings from "../themesettings/ThemeSettings";
import MobileMenu from "../mobilemenu/MobileMenu";
import RaisedFund from "../raisedfund/RaisedFund";
import CauseSlider from "../causeslider/CauseSlider";
import Difference from "../difference/Difference";
import FoodPartners from "../causeslider/FoodPartners";
import HelpSection from "../helpsection/HelpSection";
import GroceryPartner from "../causeslider/GroceryPartner";
import Counter from "../countersection/Counter";
import MedicinePartners from "../causeslider/MedicinePartners";
import Faq from "../faq/Faq";
import HospitalPartners from "../causeslider/HospitalPartners";
import Gallery from "../gallery/Gallery";
import LabsPartners from "../causeslider/LabsPartners";
import Testimonial from "../testimonial/Testimonial";
import Blog from "../blog/Blog";
import PartnerSlider from "../partnerslider/PartnerSlider";
import ScrollToTop from "../scrolltotop/ScrollToTop";

const Banner = () => {
  return (
    <>
      <ScrollToTop />
      <TopBar />
      <Header />
      <section className="banner-three" style={{ marginTop: "-40px" }}>
        <div className="container">
          <div className="row align-items-center">
            <div className="col-12 col-lg-8">
              <Swiper
                modules={[Navigation, Pagination]}
                autoplay={{ delay: 3000 }}
                className="banner-three__slider"
              >
                {[1, 2, 3].map((_, index) => (
                  <SwiperSlide key={index}>
                    <div className="banner-three__content">
                      <span className="sub-title ">
                        <i className="icon-donation"></i> Start donating poor
                        people
                      </span>
                      <h1 className="">
                        <span className="">charity</span>
                      </h1>
                      <p>
                        Care Foundation Trust® is not just an NGO — it’s a
                        movement, a system, and a revolution to ensure that no
                        one sleeps hungry, no one suffers due to lack of medical
                        aid, and that every individual gets an opportunity to
                        live with dignity.
                      </p>
                      <div className="banner__content-cta cta">
                        <a href="/about" className="btn--tertiary">
                          Donate Now <i className="fa-solid fa-arrow-right"></i>
                        </a>
                        <a href="/about" className="btn--primary">
                          Donate Your Time{" "}
                          <i className="fa-solid fa-arrow-right"></i>
                        </a>
                      </div>
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>

            <div className="col-12 col-lg-4 d-none d-lg-block">
              <div className="banner-three__thumb">
                <div className="banner-three__thumb-inner">
                  <div className="group">
                    <div className="m-one move-image">
                      <img
                        src={bannerOne}
                        alt="Image"
                        width="250px"
                        data-aos="fade-right"
                      />
                    </div>
                    <div className="m-three move-image">
                      <img
                        src={bannerThree}
                        alt="Image"
                        data-aos="fade-right"
                        data-aos-delay="300"
                        width="250"
                      />
                    </div>
                  </div>
                  <div className="group">
                    <div className="m-two move-image">
                      <img
                        src={bannerTwo}
                        alt="Image"
                        width="240"
                        data-aos="zoom-in"
                      />
                    </div>
                    <div className="m-four move-image">
                      <img
                        src={bannerFour}
                        alt="Image"
                        data-aos="zoom-in"
                        data-aos-delay="300"
                        width="240"
                      />
                    </div>
                  </div>
                  <div className="group">
                    <div className="m-five move-image">
                      <img
                        src={bannerFive}
                        alt="Image"
                        data-aos="fade-left"
                        data-aos-delay="300"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="shape-lg">
          <img src={bannerBg} alt="Image" data-aos="zoom-in" />
        </div>
        <div className="sprade-shape">
          <img
            src={spradeBase}
            alt="Image"
            className="base-img"
            data-aos="zoom-in"
          />
        </div>
        <div className="parasuit">
          <img src={parasuit} alt="Image" />
        </div>
      </section>
      {/* <ThemeSettings /> */}
      {/* <MobileMenu /> */}
      <RaisedFund />
      <CauseSlider />
      <Difference />
      <FoodPartners />
      <HelpSection />
      <GroceryPartner />
      <Counter />
      <MedicinePartners />
      <Faq />
      <HospitalPartners />
      <Gallery />
      <LabsPartners />
      <Testimonial />
      <Blog />
      <PartnerSlider />

      <Footer />
    </>
  );
};

export default Banner;
