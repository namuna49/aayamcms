import React from "react";
import HeroSectionForm from "../PageComponent/Home/HeroSection";
import ApprovedSection from "../PageComponent/Home/ApprovedSection";
import PopularCourses from "../PageComponent/Home/PopularCourses";
import WhyChooseUs from "../PageComponent/Home/WhyChooseUS";
import Label from "../PageComponent/Home/Label";

function Home() {
  return (
    <div className="min-h-screen bg-gray-100 p-4">
      <HeroSectionForm />
      <ApprovedSection />
      <Label />
      <PopularCourses />
      <WhyChooseUs />
    </div>
  );
}

export default Home;
