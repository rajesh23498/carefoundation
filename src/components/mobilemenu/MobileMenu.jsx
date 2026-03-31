import React, { useState } from "react";
import { Link } from "react-router-dom";
import logo from "../dist/images/logo.png";

const MobileMenu = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <>
      {/* Mobile Menu Toggle Button */}
      <button
        onClick={toggleMenu}
        className="fixed top-4 right-4 z-50 p-2 text-white bg-gray-800 rounded-md"
      >
        <i className="fa-solid fa-bars text-2xl"></i>
      </button>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 bg-black bg-opacity-80 transition-opacity ${
          isOpen ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
        onClick={toggleMenu}
      ></div>

      {/* Mobile Menu Content */}
      <div
        className={`fixed top-0 right-0 h-full w-64 bg-white shadow-lg transform transition-transform ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Header */}
        <div className="flex justify-between items-center p-4 border-b">
          <Link to="/">
            <img src={logo} alt="Logo" className="w-24" />
          </Link>
          <button onClick={toggleMenu} className="text-xl">
            <i className="fa-solid fa-xmark"></i>
          </button>
        </div>

        {/* Menu List */}
        <nav className="p-4">
          <ul className="space-y-4 text-lg">
            <li>
              <Link to="/" className="block text-gray-800" onClick={toggleMenu}>
                Home
              </Link>
            </li>
            <li>
              <Link
                to="/about"
                className="block text-gray-800"
                onClick={toggleMenu}
              >
                About
              </Link>
            </li>
            <li>
              <Link
                to="/services"
                className="block text-gray-800"
                onClick={toggleMenu}
              >
                Services
              </Link>
            </li>
            <li>
              <Link
                to="/contact"
                className="block text-gray-800"
                onClick={toggleMenu}
              >
                Contact
              </Link>
            </li>
          </ul>
        </nav>

        {/* CTA Button */}
        <div className="p-4">
          <Link
            to="/donate"
            className="block bg-blue-600 text-white text-center py-2 rounded-md"
            onClick={toggleMenu}
          >
            Donate Now
          </Link>
        </div>

        {/* Social Links */}
        <div className="flex justify-center space-x-4 p-4">
          <a href="https://www.facebook.com/" target="_blank" title="Facebook">
            <i className="fa-brands fa-facebook-f text-xl text-gray-700"></i>
          </a>
          <a href="https://x.com/" target="_blank" title="Twitter">
            <i className="fa-brands fa-twitter text-xl text-gray-700"></i>
          </a>
          <a href="https://www.linkedin.com/" target="_blank" title="LinkedIn">
            <i className="fa-brands fa-linkedin-in text-xl text-gray-700"></i>
          </a>
        </div>
      </div>
    </>
  );
};

export default MobileMenu;
