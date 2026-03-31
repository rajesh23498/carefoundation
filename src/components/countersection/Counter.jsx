import React, { useEffect, useState } from "react";
import Odometer from "react-odometerjs";
import AOS from "aos";
import "aos/dist/aos.css";

import poorImage from "../dist/images/poor-two.png";
import shapeLeft from "../dist/images/cta/shape-left.png";

const Counter = () => {
  useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);

  const [counts] = useState({
    teamMembers: 1000,
    clientReviews: 80,
    completedProjects: 100,
    winningAwards: 40,
  });

  return (
    <>
      <section className="counter">
        <div className="container">
          <div className="row">
            <div className="col-12">
              <div className="counter__inner">
                <div className="counter__single" data-aos="fade-up">
                  <div className="thumb">
                    <i className="icon-support-hand"></i>
                  </div>
                  <div className="counter__content">
                    <h2>
                      <Odometer value={counts.teamMembers} format="d" />+
                    </h2>
                    <h5>Team member</h5>
                  </div>
                </div>

                <div className="divider"></div>

                <div
                  className="counter__single"
                  data-aos="fade-up"
                  data-aos-delay="300"
                >
                  <div className="thumb">
                    <i className="icon-review"></i>
                  </div>
                  <div className="counter__content">
                    <h2>
                      <Odometer value={counts.clientReviews} format="d" />
                      K+
                    </h2>
                    <h5>Client's review</h5>
                  </div>
                </div>

                <div className="divider"></div>

                <div
                  className="counter__single"
                  data-aos="fade-up"
                  data-aos-delay="600"
                >
                  <div className="thumb">
                    <i className="icon-documents"></i>
                  </div>
                  <div className="counter__content">
                    <h2>
                      <Odometer value={counts.completedProjects} format="d" />
                      K+
                    </h2>
                    <h5>Completed projects</h5>
                  </div>
                </div>

                <div className="divider"></div>

                <div
                  className="counter__single"
                  data-aos="fade-up"
                  data-aos-delay="900"
                >
                  <div className="thumb">
                    <i className="icon-award"></i>
                  </div>
                  <div className="counter__content">
                    <h2>
                      <Odometer value={counts.winningAwards} format="d" />
                      K+
                    </h2>
                    <h5>Winning award</h5>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="poor">
          <img src={poorImage} alt="Poor Image" className="parallax-image" />
        </div>
        <div className="shape-left" data-aos="fade-down" data-aos-delay="300">
          <img src={shapeLeft} alt="Shape Left" className="base-img" />
        </div>
      </section>
    </>
  );
};

export default Counter;
