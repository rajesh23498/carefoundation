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

const RaisedFund = () => {
  useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);

  return (
    <section className="overview">
      <div className="container">
        <div className="row">
          <div className="col-12">
            <div
              className="overview__inner"
              data-aos="fade-up"
              data-aos-delay="100"
            >
              {/* Left Side - Fund Progress */}
              <div className="overview__single overview__left">
                <div className="cause__progress progress-bar-single">
                  <div className="cause-progress__bar">
                    <div className="progress-bar-wrapper">
                      <div
                        className="thumb "
                        style={{
                          textAlign: "center",
                          fontSize: "50px",
                          color: "#fff",
                        }}
                      >
                        <i className="icon-spread-love"></i>
                      </div>
                      <div className=" text-center pt-3  ">
                        <p className="text-white">
                          Care Foundation, a charitable trust in Mumbai, does
                          not want to restricted its reach. So it appeals to
                          kind people to come together from all across the
                          world, change can happen. Our goal is to make the
                          world a better place.
                        </p>
                        <h3 className=" pb-2 text-white">Become a Volunteer</h3>

                        <span
                          style={{
                            border: "1px solid white",
                            padding: "5px 30px 5px 30px",
                            borderRadius: "30px",
                            color: "white",
                            cursor: "pointer",
                          }}
                        >
                          <a href="" className="text-white">
                            {" "}
                            Volunteer
                          </a>
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className=" overview__right overview__single ">
                <div
                  className="thumb pt-4 "
                  style={{
                    textAlign: "center",
                    fontSize: "50px",
                    color: "#fff",
                  }}
                >
                  <i className="icon-spread-love"></i>
                </div>
                <div className=" text-center pt-3  ">
                  <p className="text-white pt-2">
                    We are convinced with the power of teamwork. Consider being
                    a partner with Care Foundation Trust if your company is
                    dedicated in making a positive impact on the community.
                  </p>
                  <h3 className=" pb-2 text-white">Become a Partner</h3>

                  <span
                    style={{
                      border: "1px solid white",
                      padding: "5px 30px 5px 30px",
                      borderRadius: "30px",
                      color: "white",
                      cursor: "pointer",
                    }}
                  >
                    <a href="" className="text-white">
                      {" "}
                      Volunteer
                    </a>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default RaisedFund;
