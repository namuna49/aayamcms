import React from "react";
import Eligibility from "../PageComponent/Pages/Eligibility";
import Requirements from "../PageComponent/Pages/Requirements";
import ContactAdvice from "../PageComponent/Pages/ContactAdvice";
import ContactDepartment from "../PageComponent/Pages/ContactDepartment";
import RelevantFaq from "../PageComponent/Pages/RelevantFaq";
import AdmissionTop from "../PageComponent/Pages/AdmissionTop";

const Pages = () => {
  return (
    <div>
      <Eligibility />
      <Requirements />
      <ContactAdvice />
      <ContactDepartment />
      <RelevantFaq />
      <AdmissionTop />
    </div>
  );
};

export default Pages;
