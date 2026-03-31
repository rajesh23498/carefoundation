import React, { useEffect, useState } from "react";
import "../dist/css/main.css";
import "../dist/css/responsive.css";
import "../dist/css/default-theme.css";
import "../dist/css/sticky-header.css";
import "../dist/css/box-layout.css";
import "../dist/css/dark-mode.css";
import "../dist/css/rtl.css";

const loadScript = (src) => {
  return new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = src;
    script.async = true;
    script.onload = resolve;
    script.onerror = reject;
    document.body.appendChild(script);
  });
};

const ThemeSettings = () => {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    loadScript("../dist/js/jquery-3.7.1.min.js")
      .then(() => {
        return loadScript("../dist/js/bootstrap.bundle.min.js");
      })
      .then(() => {
        return loadScript("../dist/js/jquery.nice-select.min.js");
      })
      .then(() => {
        console.log("All scripts loaded!");
      })
      .catch((error) => {
        console.error("Script loading failed:", error);
      });

    const handleThemeChange = (e) => {
      const themeFile = e.target.getAttribute("data-theme-file");
      if (themeFile) {
        document.getElementById("theme-css").href = themeFile;
      }
    };

    document.querySelectorAll(".palate").forEach((item) => {
      item.addEventListener("click", handleThemeChange);
    });

    return () => {
      document.querySelectorAll(".palate").forEach((item) => {
        item.removeEventListener("click", handleThemeChange);
      });
    };
  }, []);

  const togglePanel = () => {
    setIsOpen(!isOpen);
  };

  return (
    <>
      <link
        id="theme-css"
        rel="stylesheet"
        href="../dist/css/default-theme.css"
      />

      <button
        className="progress-wrap"
        aria-label="scroll indicator"
        title="back to top"
      >
        <span></span>
        <svg
          className="progress-circle svg-content"
          width="100%"
          height="100%"
          viewBox="-1 -1 102 102"
        >
          <path d="M50,1 a49,49 0 0,1 0,98 a49,49 0 0,1 0,-98" />
        </svg>
      </button>
      <div class="mouseCursor cursor-outer"></div>
      <div class="mouseCursor cursor-inner"></div>

      <button
        class="progress-wrap"
        aria-label="scroll indicator"
        title="back to top"
      >
        <span></span>
        <svg
          class="progress-circle svg-content"
          width="100%"
          height="100%"
          viewBox="-1 -1 102 102"
        >
          <path d="M50,1 a49,49 0 0,1 0,98 a49,49 0 0,1 0,-98" />
        </svg>
      </button>

      <div className={`color-palate ${isOpen ? "open" : ""}`}>
        <button className="color-trigger" onClick={togglePanel}>
          <i className="fa-solid fa-gear"></i>
        </button>
        <button className="close-color-trigger" onClick={togglePanel}>
          <i className="fa-solid fa-xmark"></i>
        </button>
        <div className="color-palate-inner">
          <div className="various-color clearfix">
            <h6>Multiple Colors</h6>
            <br />
            <div className="colors-list">
              <span
                className="palate default-color active"
                data-theme-file="../dist/css/default-theme.css"
              ></span>
              <span
                className="palate blue-color"
                data-theme-file="../dist/css/blue-theme.css"
              ></span>
              <span
                className="palate brown-color"
                data-theme-file="../dist/css/brown-theme.css"
              ></span>
              <span
                className="palate green-color"
                data-theme-file="../dist/css/green-theme.css"
              ></span>
              <span
                className="palate orange-color"
                data-theme-file="../dist/css/orange-theme.css"
              ></span>
              <span
                className="palate purple-color"
                data-theme-file="../dist/css/purple-theme.css"
              ></span>
              <span
                className="palate teal-color"
                data-theme-file="../dist/css/teal-theme.css"
              ></span>
              <span
                className="palate yellow-color"
                data-theme-file="../dist/css/yellow-theme.css"
              ></span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ThemeSettings;
