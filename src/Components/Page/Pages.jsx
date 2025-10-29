import React from "react";
import Eligibility from "../PageComponent/Pages/Eligibility";
import Requirements from "../PageComponent/Pages/Requirements";
import ContactAdvice from "../PageComponent/Pages/ContactAdvice";
import AdmissionTop from "../PageComponent/Pages/AdmissionTop";
import FaqTable from "../PageComponent/Pages/FAQTable";

const Pages = () => {
  return (
    <div>
      <FaqTable />
      <Eligibility />
      <Requirements />
      <ContactAdvice />
      <AdmissionTop />
    </div>
  );
};

export default Pages;
