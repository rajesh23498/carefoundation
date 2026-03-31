import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import "bootstrap/dist/css/bootstrap.min.css";
import faqLg from "../dist/images/faq/thumb-lg.png";
import faqSm from "../dist/images/faq/thumb-sm.png";
import faqShape from "../dist/images/faq/shape.png";
import "../dist/css/main.css";
import "../dist/css/responsive.css";
import "../dist/css/default-theme.css";
import "../dist/css/sticky-header.css";
import "../dist/css/box-layout.css";
import "../dist/css/dark-mode.css";
import "../dist/css/rtl.css";

const Faq = () => {
  useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);

  return (
    <>
      <section className="faq py-5">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-8 col-xl-6" data-aos="fade-up">
              <div className="faq__content">
                <h2 className="fw-bold">
                  Frequently <span className="text-primary">Asked</span>{" "}
                  Questions
                </h2>
              </div>

              <div className="accordion mt-4" id="faqAccordion">
                {[
                  {
                    question: "What is Care Foundation Trust?",
                    answer:
                      "Care Foundation Trust®, established in 1997, is a registered charitable organization dedicated to serving the underprivileged through healthcare aid, education support, and hunger relief. Our mission is to ensure every individual, regardless of background, has access to basic necessities like food, medicine, and education.",
                  },
                  {
                    question: "What is crowdfunding and how does it work?",
                    answer:
                      "Crowdfunding is a method of raising small amounts of money from a large number of people, typically via the internet, to support medical emergencies, school fees, surgeries, and other urgent causes. Care Foundation Trust® verifies each case before uploading, ensuring transparency and genuine impact.",
                  },
                  {
                    question: "How can I track the impact of my donation?",
                    answer:
                      "We believe in complete transparency. Donors receive case updates, receipts, and reports with photos or videos when available. You can also join our WhatsApp groups or visit our “Impact Stories” page for real-time updates and testimonials from beneficiaries",
                  },
                  {
                    question: "Patient Death Update",
                    answer:
                      "In rare and unfortunate cases where a patient passes away despite our collective support, we update our records and notify donors personally. Any unused funds are respectfully redirected—with consent—towards similar medical emergencies or humanitarian needs. We ensure every rupee donated is used meaningfully.",
                  },
                ].map((item, index) => (
                  <div
                    className="accordion-item border rounded mb-2"
                    key={index}
                  >
                    <h2 className="accordion-header" id={`heading${index}`}>
                      <button
                        className="accordion-button"
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target={`#collapse${index}`}
                        aria-expanded={index === 0 ? "true" : "false"}
                        aria-controls={`collapse${index}`}
                      >
                        {item.question}
                      </button>
                    </h2>
                    <div
                      id={`collapse${index}`}
                      className={`accordion-collapse collapse ${
                        index === 0 ? "show" : ""
                      }`}
                      aria-labelledby={`heading${index}`}
                      data-bs-parent="#faqAccordion"
                    >
                      <div className="accordion-body">
                        <p className="mb-0">{item.answer}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="col-lg-4 col-xl-5 offset-xl-1 d-none d-lg-block">
              <div className="faq__thumb position-relative">
                <img
                  src={faqLg}
                  alt="FAQ"
                  className="img-fluid rounded shadow-lg"
                  data-aos="fade-up"
                />
                <img
                  src={faqSm}
                  alt="FAQ Small"
                  className="img-fluid position-absolute"
                  style={{ right: "-50px", bottom: "-50px", width: "150px" }}
                  data-aos="fade-left"
                />
              </div>
            </div>
          </div>
        </div>
        <div className="shape d-none d-lg-block position-absolute bottom-0 end-0">
          <img src={faqShape} alt="Shape" className="img-fluid" />
        </div>
      </section>
    </>
  );
};

export default Faq;
