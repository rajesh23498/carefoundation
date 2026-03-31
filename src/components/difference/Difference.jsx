import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import "../dist/css/main.css";
import "../dist/css/responsive.css";
import "../dist/css/default-theme.css";
import "../dist/css/sticky-header.css";
import "../dist/css/box-layout.css";
import "../dist/css/dark-mode.css";
import "../dist/css/rtl.css";

import thumbLg from "../dist/images/difference/thumb-lg-two.png";
import spade from "../dist/images/difference/spade.png";
import thumbSm from "../dist/images/difference/thub-sm-two.png";
import line from "../dist/images/difference/line.png";
import authorImg from "../dist/images/author-two.png";

const Difference = () => {
  useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);

  return (
    <section className="difference-three" id="aboutSection">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-12 col-lg-5">
            <div className="difference-three__thumb d-none d-lg-block">
              <div className="difference-three__thumb-inner">
                <div className="thumb-lg" data-aos="fade-right">
                  <img src={thumbLg} alt="Large Thumb" />
                </div>
                <div className="spade">
                  <img src={spade} alt="Spade" className="base-img" />
                </div>
                <div
                  className="thumb-sm"
                  data-aos="fade-up"
                  data-aos-delay="300"
                >
                  <img src={thumbSm} alt="Small Thumb" />
                </div>
                <div className="line">
                  <img src={line} alt="Line" />
                </div>
              </div>
            </div>
          </div>

          <div className="col-12 col-lg-7">
            <div className="difference-three__content">
              <div className="section__content">
                <span className="sub-title">
                  <i className="icon-donation"></i> Start donating to poor
                  people
                </span>
                <h2 className="">
                  Donate <span>Support</span> to give & make a Difference
                </h2>
                <p>
                  Crowdfunding for Every Need — Because Every Rupee Counts At
                  Care Foundation Trust®, we believe that every problem has a
                  solution—and often, that solution is support. In today’s
                  world, money plays a crucial role in getting timely
                  help—whether it's food, education, or life-saving treatment.
                  But not everyone has access to funds when they need them most.
                  That’s where you come in.
                </p>
                <p>
                  We are launching individual crowdfunding campaigns—for anyone
                  in need, be it for ₹1 or ₹1 lakh and beyond. No need is too
                  small, no contribution is too little. Whether someone is
                  struggling to afford a meal, buy medicines, pay school fees,
                  or undergo surgery, our online crowdfunding system will give
                  them a chance to share their story and receive support. Donors
                  can choose how much they want to give—as per their pocket and
                  from the heart.
                </p>
                <p>
                  “From ₹1 to unlimited — let’s create a movement of
                  compassion.”
                </p>
                <p>
                  Care Foundation Trust® is here to connect those who care with
                  those who need care. We ensure transparency, impact, and hope
                  !
                </p>
              </div>

              {/* Quote */}
              <div className="differnce-quote">
                <blockquote>
                  <q>
                    <span>Join us. Start</span> A Campaign. Support one. Because
                    giving is not about amount — it’s about intent.
                  </q>
                </blockquote>
              </div>

              {/* <div className="help__content-list">
                <ul>
                  <li>
                    <i className="fa-regular fa-circle-check"></i> Giving Hope,
                    Changing Lives
                  </li>
                  <li>
                    <i className="fa-regular fa-circle-check"></i> Empower
                    Through Charity
                  </li>
                  <li>
                    <i className="fa-regular fa-circle-check"></i> Together We
                    Can
                  </li>
                  <li>
                    <i className="fa-regular fa-circle-check"></i> Healing
                    Communities
                  </li>
                  <li>
                    <i className="fa-regular fa-circle-check"></i> Every Act
                    Counts
                  </li>
                  <li>
                    <i className="fa-regular fa-circle-check"></i> Compassion in
                    Action
                  </li>
                </ul>
              </div> */}

              <div className="difference-three-cta">
                <a
                  href="/about"
                  aria-label="About Us"
                  title="About Us"
                  className="btn--primary"
                >
                  About Us <i className="fa-solid fa-arrow-right"></i>
                </a>
                {/* <div className="author-info">
                  <div className="author-thumb">
                    <img src={authorImg} alt="Author" />
                  </div>
                  <div className="author-content">
                    <span>Software Engineer</span>
                    <h6>James Anderson</h6>
                  </div>
                </div> */}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Difference;
