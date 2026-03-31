import React, { useState } from "react";
import { Link } from "react-router-dom";
import bannerBg from "../dist/images/banner/banner-bg.png";
import shapeImg from "../dist/images/shape.png";
import spradeBase from "../dist/images/sprade-base.png";
import Register1 from "../dist/images/Register1.png";
import TopBar from "../topbar/TopBar.jsx";
import Header from "../header/Header.jsx";
import Footer from "../footer/Footer.jsx";
import ScrollToTop from "../scrolltotop/ScrollToTop.jsx";

function Register() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    mobile: "",
    panCard: "",
    password: "",
    confirmPassword: "",
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      setMessage("Passwords do not match.");
      return;
    }

    try {
      const response = await fetch(
        "http://localhost/laravel/Carefoundation/api/registration",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        }
      );

      const data = await response.json();

      if (response.ok) {
        setMessage("Registration successful!");
        setFormData({
          firstName: "",
          lastName: "",
          email: "",
          mobile: "",
          panCard: "",
          password: "",
          confirmPassword: "",
        });
      } else {
        setMessage(data.message || "Registration failed.");
      }
    } catch (error) {
      setMessage("Server error. Try again later.");
    }
  };

  return (
    <>
      <ScrollToTop />
      <TopBar />
      <Header />

      <section className="common-banner" style={{ marginTop: "-40px" }}>
        <div className="container text-center">
          <span className="sub-title">
            <i className="icon-donation"></i> Register
          </span>
          <h2>Registration</h2>
        </div>
        <div className="banner-bg">
          <img src={bannerBg} alt="Banner" />
        </div>
        <div className="shape">
          <img src={shapeImg} alt="Shape" />
        </div>
        <div className="sprade" data-aos="zoom-in" data-aos-duration="1000">
          <img src={spradeBase} alt="Sprade Base" className="base-img" />
        </div>
      </section>

      <section className="checkout">
        <div className="container">
          <div className="row d-flex align-items-center">
            <div className="col-md-6">
              <img src={Register1} alt="Register" className="img-fluid" />
            </div>
            <div className="col-md-6">
              <div className="checkout__form">
                <h5>Register</h5>
                {message && <p className="text-danger">{message}</p>}
                <form onSubmit={handleSubmit}>
                  {[
                    {
                      name: "firstName",
                      placeholder: "First Name",
                      icon: "fa-user",
                    },
                    {
                      name: "lastName",
                      placeholder: "Last Name",
                      icon: "fa-user",
                    },
                    {
                      name: "email",
                      placeholder: "Email",
                      icon: "fa-envelope",
                      type: "email",
                    },
                    {
                      name: "mobile",
                      placeholder: "Mobile Number",
                      icon: "fa-phone",
                      type: "tel",
                    },
                    {
                      name: "panCard",
                      placeholder: "PAN Card No",
                      icon: "fa-id-card",
                    },
                    {
                      name: "password",
                      placeholder: "Password",
                      icon: "fa-lock",
                      type: "password",
                    },
                    {
                      name: "confirmPassword",
                      placeholder: "Confirm Password",
                      icon: "fa-lock",
                      type: "password",
                    },
                  ].map(({ name, placeholder, icon, type = "text" }) => (
                    <div className="input-single" key={name}>
                      <input
                        type={type}
                        name={name}
                        placeholder={placeholder}
                        value={formData[name]}
                        onChange={handleChange}
                        required
                      />
                      <i className={`fa-solid ${icon}`}></i>
                    </div>
                  ))}
                  <button
                    type="submit"
                    className="btn--secondary d-md-flex mt-4 p-4"
                  >
                    Register
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}

export default Register;
