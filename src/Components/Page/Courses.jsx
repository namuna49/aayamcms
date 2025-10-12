import React from "react";
import DepartmentContactInfo from "../PageComponent/Courses/DepartmentContactInfo";
import DiplomaHotel from "../PageComponent/Courses/DiplomaHotel";
import Benefits from "../PageComponent/Courses/Benefits";
import CourseOverview from "../PageComponent/Courses/CourseOverview";
import Events from "../PageComponent/Courses/Events";
import MileStone from "../PageComponent/Courses/Milestone";
import ImageUpload from "../PageComponent/Courses/ImageUpload";
import Labels from "../PageComponent/Home/Label";

const Courses = () => {
  return (
    <div>
      <DepartmentContactInfo />
      <DiplomaHotel />
      <Benefits />
      <CourseOverview />
      <MileStone />
      <Labels />
      <Events />
      <ImageUpload />
    </div>
  );
};

export default Courses;
