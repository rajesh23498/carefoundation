import React from "react";
import { useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "aos/dist/aos.css";
import "../dist/css/main.css";
import "../dist/css/responsive.css";
import "../dist/css/default-theme.css";
import "../dist/css/sticky-header.css";
import "../dist/css/box-layout.css";
import "../dist/css/dark-mode.css";
import "../dist/css/rtl.css";

import poster from "../dist/images/event/foodone.avif";
import ppOne from "../dist/images/event/foodtwo.avif";
import ppTwo from "../dist/images/event/foodthree.avif";
import shapeSc from "../dist/images/shape-sc.png";
import authorFour from "../dist/images/event/foodfour.avif";
import teamOne from "../dist/images/team/one.png";
import authorTwo from "../dist/images/author-two.png";
import blogOne from "../dist/images/blog/deee.png";
import blogTwo from "../dist/images/blog/ph-two.png";
import blogThree from "../dist/images/blog/three.png";
import logo from "../dist/images/event/logo.png";
import overview from "../dist/images/event/overview.png";
import bannerBg from "../dist/images/banner/banner-bg.png";
import shapeImg from "../dist/images/shape.png";
import spradeBase from "../dist/images/sprade-base.png";
import TopBar from "../topbar/TopBar";
import Header from "../header/Header";
import ScrollToTop from "../scrolltotop/ScrollToTop";
import Footer from "../footer/Footer";
import PartnerSlider from "../partnerslider/PartnerSlider";

const Fooddetails = () => {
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
                <i className="icon-donation"></i> Food Details
              </span>
              <h2 className="">Food Details</h2>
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
      <div className="cm-details">
        <div className="container">
          <div className="row gutter-60">
            <div className="col-12 col-xl-12">
              <div className="cm-details__content">
                <div
                  className="cm-details__poster"
                  data-aos=""
                  data-aos-duration="1000"
                  data-aos-delay="100"
                >
                  <Swiper
                    modules={[Navigation, Pagination, Autoplay]}
                    pagination={{ clickable: true }}
                    spaceBetween={20}
                    slidesPerView={1}
                    loop={true}
                    autoplay={{
                      delay: 2000,
                      disableOnInteraction: false,
                    }}
                  >
                    <SwiperSlide>
                      <img
                        src={poster}
                        alt="Poster 1"
                        style={{
                          height: "400px",
                          objectFit: "cover",
                          width: "100%",
                          display: "block",
                        }}
                      />
                    </SwiperSlide>
                    <SwiperSlide>
                      <img
                        src={ppOne}
                        alt="Poster 2"
                        style={{
                          height: "400px",
                          objectFit: "cover",
                          width: "100%",
                          display: "block",
                        }}
                      />
                    </SwiperSlide>
                    <SwiperSlide>
                      <img
                        src={ppTwo}
                        alt="Poster 3"
                        style={{
                          height: "400px",
                          objectFit: "cover",
                          width: "100%",
                          display: "block",
                        }}
                      />
                    </SwiperSlide>
                    <SwiperSlide>
                      <img
                        src={authorFour}
                        alt="Poster 4"
                        style={{
                          height: "400px",
                          objectFit: "cover",
                          width: "100%",
                          display: "block",
                        }}
                      />
                    </SwiperSlide>
                  </Swiper>
                </div>

                <div className="cm-group mt-5">
                  <h3 className="">Share This Fundraiser</h3>
                </div>
                <div className="cm-cta  d-flex flex-wrap gap-5">
                  <a
                    href="https://api.whatsapp.com/send?phone=9867491052 &text=Hi%20There!"
                    target="black"
                    className="btn--primary rounded-5 align-items-center justify-content-center"
                    style={{ width: "600px" }}
                  >
                    Share Via Whatsapp (5)<i className="fa fa-whatsapp"></i>
                  </a>
                  <a
                    href="/donate"
                    className="btn--primary rounded-5 align-items-center justify-content-center"
                    style={{ width: "600px" }}
                  >
                    Donate Now
                  </a>
                </div>
                <p className="mt-3">Every Social Media Share Can Bring ₹6000</p>

                <div className="cm-group cta">
                  <h3 className="">Short Summary</h3>
                  <p>
                    Taher Merchant, a 29-year-old from Fakhri Mohalla, is
                    fighting for his life after a tragic fall. He has suffered
                    from epileptic seizures since childhood and is now
                    experiencing severe convulsions with no clear diagnosis.
                    Currently admitted to Inamdar Hospital under the care of Dr.
                    Anita Vikram, Taher’s condition is critical.
                  </p>
                </div>

                <div className="cm-group cta">
                  <h3 className="">About Fundraiser</h3>
                  <p>
                    The family is struggling to cover the unforeseen medical
                    expenses. His sister is his primary caregiver, and they
                    urgently need financial support to continue treatment. 💰
                    Estimated Expenses: ✅ ₹2,00,000 already spent on hospital &
                    medicines ✅ ₹2,80,000 required for ICU (2-3 days) + general
                    ward (3-4 days) 🚨 TOTAL NEEDED: ₹4,80,000 🌍 CARE
                    FOUNDATION TRUST is delivering urgent medical relief in
                    Mumbai through crowdfunding. Your kindness can bring Taher
                    back to life! ❤️ Every Rupee Counts – Here’s How YOU Can
                    Help! ✔ Donate any amount – Every contribution matters! ✔
                    Share this message with friends & family! ✔ Pray for Taher’s
                    recovery – Your Blessings are powerful!
                  </p>
                </div>
                <div className="cm-group cta">
                  <h3> Food Details 🍽️</h3>
                  <p>
                    Our food support program is committed to providing
                    nutritious, hygienic, and accessible meals to individuals
                    and communities in need. Whether it’s through food donation
                    drives, meal distribution, or awareness on healthy eating,
                    we strive to fight hunger and promote well-being for all.
                  </p>
                  <h4>Key Initiatives:</h4>
                  <h3>Meal Distribution</h3>
                  <ul style={{ listStyleType: "disc", paddingLeft: "20px" }}>
                    <li>Freshly prepared, balanced meals (CBC)</li>
                    <li>Daily and weekly meal delivery options</li>
                    <li>Focus on underserved and low-income communities</li>
                  </ul>
                  <h3>Food Donation Drives</h3>
                  <ul style={{ listStyleType: "disc", paddingLeft: "20px" }}>
                    <li>Partner with local donors and restaurants</li>
                    <li>Collection and safe distribution of surplus food</li>
                    <li>Zero waste policy with strict hygiene standards</li>
                  </ul>
                  <h3>Nutrition & Awareness Programs</h3>
                  <ul style={{ listStyleType: "disc", paddingLeft: "20px" }}>
                    <li>Workshops on healthy eating habits</li>
                    <li>Child and maternal nutrition support</li>
                    <li>Diet plans tailored to age and health conditions</li>
                  </ul>
                  <h3>Emergency Food Assistance</h3>
                  <ul style={{ listStyleType: "disc", paddingLeft: "20px" }}>
                    <li>Rapid response during disasters and crises</li>
                    <li>Ready-to-eat food kits for affected families</li>
                    <li>Long-shelf-life supplies for remote areas</li>
                  </ul>
                </div>

                {/* Map */}
                <div className="cm-map cta">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d120747.15319925411!2d72.687346!3d18.9602087!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7cfa809c6d48b%3A0xf529d86297cac05d!2sCare%20Foundation%20Trust%C2%AE%EF%B8%8F%20-%20Est%20Since%201997!5e0!3m2!1sen!2sin!4v1744447858141!5m2!1sen!2sin"
                    width="600"
                    height="450"
                    style={{ border: "0" }}
                    allowfullscreen=""
                    loading="lazy"
                    referrerpolicy="no-referrer-when-downgrade"
                  ></iframe>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <PartnerSlider />
      <Footer />
    </>
  );
};

export default Fooddetails;
