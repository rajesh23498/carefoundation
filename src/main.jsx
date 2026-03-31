import React, { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import ReactDom from "react-dom/client";
import {
  Route,
  RouterProvider,
  createBrowserRouter,
  createRoutesFromElements,
} from "react-router-dom";
import Banner from "./components/bannersection/Banner.jsx";
import ThemeSettings from "./components/themesettings/ThemeSettings.jsx";
import MobileMenu from "./components/mobilemenu/MobileMenu.jsx";
import RaisedFund from "./components/raisedfund/RaisedFund.jsx";
import CauseSlider from "./components/causeslider/CauseSlider.jsx";
import Difference from "./components/difference/Difference.jsx";
import FoodPartners from "./components/causeslider/FoodPartners.jsx";
import HelpSection from "./components/helpsection/HelpSection.jsx";
import GroceryPartner from "./components/causeslider/GroceryPartner.jsx";
import Counter from "./components/countersection/Counter.jsx";
import MedicinePartners from "./components/causeslider/MedicinePartners.jsx";
import Faq from "./components/faq/Faq.jsx";
import HospitalPartners from "./components/causeslider/HospitalPartners.jsx";
import Gallery from "./components/gallery/Gallery.jsx";
import LabsPartners from "./components/causeslider/LabsPartners.jsx";
import Testimonial from "./components/testimonial/Testimonial.jsx";
import Blog from "./components/blog/Blog.jsx";
import PartnerSlider from "./components/partnerslider/PartnerSlider.jsx";
import CrowdFunding from "./components/crowdfunding/CrowdFunding.jsx";
import FormOne from "./components/form/FormOne.jsx";
import FormTwo from "./components/form/FormTwo.jsx";
import FormThree from "./components/form/FormThree.jsx";
import FormFour from "./components/form/FormFour.jsx";
import FormFive from "./components/form/FormFive.jsx";
import Login from "./components/login/Login.jsx";
import Register from "./components/register/Register.jsx";
import ForgotPassword from "./components/forgotpassword/ForgotPassword.jsx";
import CrowdFundingviewall from "./components/crowdfundingviewall/CrowdFundingviewall.jsx";
import Healthcare from "./components/healthcareviewall/Healthcare.jsx";
import FoodPartnerviewall from "./components/foodpartnerviewall/FoodPartnerviewall.jsx";
import DiagnosticPartner from "./components/diagnosticviewall/DiagnosticPartners.jsx";
import MedicinesPartner from "./components/medicinesviewall/MedicinesPartners.jsx";
import Empower from "./components/empowerviewall/Empower.jsx";
import PrivacyPolicy from "./components/privacypolicy/PrivacyPolicy.jsx";
import TermsCondition from "./components/termscondition/TermsCondition.jsx";
import RetunRefundPolicy from "./components/returnrefundpolicy/ReturnRefundPolicy.jsx";
import Formsix from "./components/form/Formsix.jsx";
import Blogviewall from "./components/blogviewall/Blogviewall.jsx";
import Canvas from "./components/canvas/Canvas.jsx";
import About from "./components/about/About.jsx";
import BecomeAPartner from "./components/becomepartner/BecomeAPartner.jsx";
import BecomeAVolunteer from "./components/becomevolunteer/BecomeAVolunteer.jsx";
import StartFundraiser from "./components/startfundraiser/StartFundraiser.jsx";
import Fundraised from "./components/fundraised/Fundraised.jsx";
import Contact from "./components/contact/Contact.jsx";
import Blogdetails from "./components/blogdetails/blogdetails.jsx";
import Crowdfundingderails from "./components/crowdfundingdetails/Crowdfundingdetails.jsx";
import Crowdfundingdetails from "./components/crowdfundingdetails/Crowdfundingdetails.jsx";
import Bookappointment from "./components/bookappointment/Bookappointment.jsx";
import Fooddetails from "./components/fooddetails/Fooddetails.jsx";
import Diagnosticdetails from "./components/diagnosticdetails/Diagnosticdetails.jsx";
import Medicinesdetails from "./components/medicinesdetails/Medicinesdetails.jsx";
import Empowerdetails from "./components/empowerdetails/Empowerdetails.jsx";
import Detailfundraiser from "./components/detailfundraiser/Detailfundraiser.jsx";
import Donate from "./components/donate/Donate.jsx";
import Doctorprofile from "./components/doctorprofile/Doctorprofile.jsx";

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route>
      <Route path="/" element={<Banner />}></Route>
      <Route path="/themesettings" element={<ThemeSettings />}></Route>
      <Route path="/mobilemenu" element={<MobileMenu />}></Route>
      <Route path="/raisedfund" element={<RaisedFund />}></Route>
      <Route path="/causeslider" element={<CauseSlider />}></Route>
      <Route path="/difference" element={<Difference />}></Route>
      <Route path="/foodepartners" element={<FoodPartners />}></Route>
      <Route path="/helpsection" element={<HelpSection />}></Route>
      <Route path="/grocerypartner" element={<GroceryPartner />}></Route>
      <Route path="/counter" element={<Counter />}></Route>
      <Route path="/medicinepartners" element={<MedicinePartners />}></Route>
      <Route path="/faq" element={<Faq />}></Route>
      <Route path="/hospitalpartners" element={<HospitalPartners />}></Route>
      <Route path="/gallery" element={<Gallery />}></Route>
      <Route path="/Labspartners" element={<LabsPartners />}></Route>
      <Route path="/testimonial" element={<Testimonial />}></Route>
      <Route path="/blog" element={<Blog />}></Route>
      <Route path="/blogviewall" element={<Blogviewall />}></Route>
      <Route path="/partnerslider" element={<PartnerSlider />}></Route>
      <Route path="/crowdfunding" element={<CrowdFunding />}></Route>
      <Route path="/formone" element={<FormOne />}></Route>
      <Route path="/formtwo" element={<FormTwo />}></Route>
      <Route path="/formthree" element={<FormThree />}></Route>
      <Route path="/formfour" element={<FormFour />}></Route>
      <Route path="/formfive" element={<FormFive />}></Route>
      <Route path="/formsix" element={<Formsix />}></Route>
      <Route path="/login" element={<Login />}></Route>
      <Route path="/register" element={<Register />}></Route>
      <Route path="/forgotpassword" element={<ForgotPassword />}></Route>
      <Route
        path="/crowdfundingviewall"
        element={<CrowdFundingviewall />}
      ></Route>
      <Route path="/healthcare" element={<Healthcare />}></Route>
      <Route
        path="/foodpartnerviewall"
        element={<FoodPartnerviewall />}
      ></Route>
      <Route path="/diagnosticpartner" element={<DiagnosticPartner />}></Route>
      <Route path="/medicinespartner" element={<MedicinesPartner />}></Route>
      <Route path="/empower" element={<Empower />}></Route>
      <Route path="/privacypolicy" element={<PrivacyPolicy />}></Route>
      <Route path="/termscondition" element={<TermsCondition />}></Route>
      <Route path="/returnpolicy" element={<RetunRefundPolicy />}></Route>
      <Route path="/canvas" element={<Canvas />}></Route>
      <Route path="/about" element={<About />}></Route>
      <Route path="/becomepartner" element={<BecomeAPartner />}></Route>
      <Route path="/becomevolunteer" element={<BecomeAVolunteer />}></Route>
      <Route path="/startfundraiser" element={<StartFundraiser />}></Route>
      <Route path="/fundraised" element={<Fundraised />}></Route>
      <Route path="/contact" element={<Contact />}></Route>
      <Route path="/blogdetails" element={<Blogdetails />}></Route>
      <Route
        path="/crowdfundingdetails"
        element={<Crowdfundingdetails />}
      ></Route>
      <Route path="/bookappointment" element={<Bookappointment />}></Route>
      <Route path="/fooddetails" element={<Fooddetails />}></Route>
      <Route path="/diagnosticdetails" element={<Diagnosticdetails />}></Route>
      <Route path="/medicinesdetails" element={<Medicinesdetails />}></Route>
      <Route path="/empowerdetails" element={<Empowerdetails />}></Route>
      <Route path="/detailfundraiser" element={<Detailfundraiser />}></Route>
      <Route path="/donate" element={<Donate />}></Route>
      <Route path="/doctorprofile" element={<Doctorprofile />}></Route>
    </Route>
  )
);

ReactDom.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <RouterProvider router={router}>
      <App />
    </RouterProvider>
  </React.StrictMode>
);
