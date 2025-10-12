import React from "react";
import HeroSectionForm from "../PageComponent/Home/HeroSection";
import ApprovedSection from "../PageComponent/Home/ApprovedSection";
import PopularCourses from "../PageComponent/Home/PopularCourses";
import WhyChooseUs from "../PageComponent/Home/WhyChooseUS";
import Label from "../PageComponent/Home/Label";
import OurPartners from "../PageComponent/Home/OurPartners";
import Testinominals from "../PageComponent/Home/Testinomials";
import BlogAndUpdates from "../PageComponent/Home/BlogandUpdates";
import EventsAndUpdatesTop from "../PageComponent/Home/EventsAndUpdatestop";
import BlogAndUpdatesTop from "../PageComponent/Home/BlogAndUpdatestop";
import EventsAndUpdates from "../PageComponent/Home/EventsAndUpdates";
import TakeActionNow from "../PageComponent/Home/TakeActionNow";
import OurPartnersLogos from "../PageComponent/Home/OurPartnersLogo";
import TopPrograms from "../PageComponent/Home/TopPrograms";
import Milestone from "../PageComponent/About/Milestone";
import FrequentlyAsked from "../PageComponent/Home/FrequentlyAsked";

function Home() {
  return (
    <div className="min-h-screen bg-gray-100 p-4">
      <HeroSectionForm />
      <ApprovedSection />
      <Milestone />
      <Label />
      <PopularCourses />
      <WhyChooseUs />
      <OurPartners />
      <TopPrograms />
      <OurPartnersLogos />
      <Testinominals />
      <BlogAndUpdatesTop />
      <BlogAndUpdates />
      <EventsAndUpdatesTop />
      <EventsAndUpdates />
      <TakeActionNow />
      <FrequentlyAsked />
    </div>
  );
}

export default Home;
