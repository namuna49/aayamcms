import React from "react";
import HeroSectionForm from "../PageComponent/Home/HeroSection";
import ApprovedSection from "../PageComponent/Home/ApprovedSection";
import Label from "../PageComponent/Home/label";
import PopularCourses from "../PageComponent/Home/PopularCourses";

function Home() {
  return (
    <div className="min-h-screen bg-gray-100 p-4">
      <HeroSectionForm />
      <ApprovedSection />
      <Label />
      <PopularCourses />
    </div>
  );
}

export default Home;
