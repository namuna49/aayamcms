import React from "react";
import TopHeroSection from "../PageComponent/About/TopHeroSection";
import GetToKnowTop from "../PageComponent/About/GetToknowTop";
import OurVision from "../PageComponent/About/OurVision";
import AboutUsCeoSays from "../PageComponent/About/AboutUsCeoSays";
import AboutUsCeo from "../PageComponent/About/AboutUsCeo";
import Labels from "../PageComponent/Home/Label";
import AboutUsGroupTypes from "../PageComponent/About/AboutUsGroupType";
import AboutUsTeams from "../PageComponent/About/AboutUsTeam";
import AboutUsMorby from "../PageComponent/About/AboutUsmorby";
import Milestone from "../PageComponent/About/Milestone";
import Gettoknowimages from "../PageComponent/About/GetToKnowImages";

function About() {
  return (
    <div className="min-h-screen bg-gray-100 p-4">
      <TopHeroSection />
      <GetToKnowTop />
      <Gettoknowimages />
      <OurVision />
      <AboutUsCeoSays />
      <AboutUsCeo />
      <AboutUsMorby />
      <Milestone />
      <Labels />
      <AboutUsGroupTypes />
      <AboutUsTeams />
    </div>
  );
}

export default About;
