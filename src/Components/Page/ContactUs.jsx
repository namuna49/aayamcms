import React from "react";
import ContactInfo from "../PageComponent/ContactUs/ContactInfo";
import Contact from "../PageComponent/ContactUs/Contact";
import InquerySection from "../PageComponent/ContactUs/InquerySection";
import TakeActionNow from "../PageComponent/ContactUs/TakeActionNow";

const ContactUs = () => {
  return (
    <div>
      <ContactInfo />
      <Contact />
      <InquerySection />
      <TakeActionNow />
    </div>
  );
};

export default ContactUs;
