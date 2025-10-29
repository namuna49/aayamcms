import React from "react";
import HeroSectionForm from "../PageComponent/Home/HeroSection";
import ApprovedSection from "../PageComponent/Home/ApprovedSection";
import WhyChooseUs from "../PageComponent/Home/WhyChooseUS";
import Label from "../PageComponent/Home/Label";
import OurPartners from "../PageComponent/Home/OurPartners";
import Testinominals from "../PageComponent/Home/Testinomials";
import TakeActionNow from "../PageComponent/Home/TakeActionNow";
import OurPartnersLogos from "../PageComponent/Home/OurPartnersLogo";
import TopPrograms from "../PageComponent/Home/TopPrograms";
import MileStone from "../PageComponent/Home/Milestone";

function Home() {
  return (
    <div className="min-h-screen bg-gray-100 p-4">
      <HeroSectionForm />
      <ApprovedSection />
      <MileStone />
      <Label />
      <WhyChooseUs />
      <OurPartners />
      <TopPrograms />
      <OurPartnersLogos />
      <Testinominals />
      <TakeActionNow />
    </div>
  );
}

export default Home;
