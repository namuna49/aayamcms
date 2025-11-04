import React from "react";
import { Route, Routes } from "react-router-dom";
import Layout from "./Components/Hoc/Layout";
import Home from "./Components/Page/Home";
import About from "./Components/Page/About";
import Courses from "./Components/Page/Courses";
import Pages from "./Components/Page/Pages";
import Blogs from "./Components/Page/Blogs";
import ContactUs from "./Components/Page/ContactUs";
import CompanyLogo from "./Components/Page/CompanyLogo";
import AddBlog from "./Components/PageComponent/Blogs/AddBlog";
import EditBlog from "./Components/PageComponent/Blogs/EditBlog";
import ViewBlog from "./Components/PageComponent/Blogs/ViewBlog";
import BlogCategories from "./Components/PageComponent/Blogs/BlogCategories";
import BlogAndUpdatesTop from "./Components/PageComponent/Blogs/BlogAndUpdatesTop";
import AddEvent from "./Components/PageComponent/Events/AddEvent";
import Events from "./Components/Page/Events";
import ViewEvent from "./Components/PageComponent/Events/ViewEvent";
import EditEvent from "./Components/PageComponent/Events/EditEvent";
import EventsAndUpdatesTop from "./Components/PageComponent/Events/EventsAndUpdatesTop";
import Images from "./Components/Page/Images";
import Notices from "./Components/Page/Notices";
import ViewNotice from "./Components/PageComponent/Notices/ViewNotice";
import EditNotice from "./Components/PageComponent/Notices/EditNotice";
import AddNotice from "./Components/PageComponent/Notices/AddNotice";
import NoticeTitle from "./Components/PageComponent/Notices/NoticeTitle";
import AddPopularCourse from "./Components/PageComponent/Courses/AddPopularCourse";
import EditPopularCourse from "./Components/PageComponent/Courses/EditPopularCourse";
import ViewPopularCourse from "./Components/PageComponent/Courses/ViewPopularCourse";
import FaqFormPage from "./Components/PageComponent/Pages/FAQFormPage";
import ViewFaqPage from "./Components/PageComponent/Pages/ViewFaqPage";
import FaqTable from "./Components/PageComponent/Pages/FAQTable";
import TakeActionNow from "./Components/PageComponent/Home/TakeActionNow";
import InquerySectionTable from "./Components/PageComponent/ContactUs/InquerySectionTable";
import DepartmentContactInfo from "./Components/PageComponent/ContactUs/DepartmentContactInfo";
import ContactDepartment from "./Components/PageComponent/ContactUs/EligibilityContactDepartment";
import ContactInformation from "./Components/PageComponent/ContactUs/ContactInformation";
import EligibilityContactDepartment from "./Components/PageComponent/ContactUs/EligibilityContactDepartment";
import Requirements from "./Components/PageComponent/Pages/Requirements";
import ContactAdvice from "./Components/PageComponent/Pages/ContactAdvice";
import AdmissionTop from "./Components/PageComponent/Pages/AdmissionTop";
import CoursesOverview from "./Components/PageComponent/Courses/CoursesOverview";
import AddTeam from "./Components/PageComponent/Team/AddTeam";
import EditTeamForm from "./Components/PageComponent/Team/EditTeam";
import ViewTeam from "./Components/PageComponent/Team/ViewTeam";
import AddImage from "./Components/PageComponent/Images/AddImage";
import EditImage from "./Components/PageComponent/Images/EditImage";
import ViewImagePage from "./Components/PageComponent/Images/ViewImagePage";
import Team from "./Components/Page/Team";
import Login from "./Components/Page/Login";
import Eligibility from "./Components/PageComponent/Pages/Eligibility";
// import AddEligibility from "./Components/PageComponent/Pages/AddEligibility";
import EditEligibility from "./Components/PageComponent/Pages/EditEligibility";

function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />

        {/* {Team} */}
        <Route path="/team" element={<Team />} />
        <Route path="/addteam" element={<AddTeam />} />
        <Route path="/edit/team/:id" element={<EditTeamForm />} />
        <Route path="/view/team/:id" element={<ViewTeam />} />

        {/* {course} */}
        <Route path="/courses" element={<Courses />} />
        <Route path="/coursesoverview" element={<CoursesOverview />} />
        <Route path="/addpopularcourse" element={<AddPopularCourse />} />
        <Route path="/edit/popularcourse/:id" element={<EditPopularCourse />} />
        <Route path="/view/popularcourse/:id" element={<ViewPopularCourse />} />

        {/* {Pages} */}
        <Route path="/pages" element={<Pages />} />
        <Route path="/faqs" element={<FaqTable />} />
        <Route path="/faq/add" element={<FaqFormPage />} />
        <Route path="/faq/edit/:id" element={<FaqFormPage />} />
        <Route path="/faq/view/:id" element={<ViewFaqPage />} />
        <Route path="eligibility" element={<Eligibility />} />
        {/* <Route path="eligibility/add" element={<AddEligibility />} /> */}
        <Route path="eligibility/edit/:id" element={<EditEligibility />} />
        <Route path="/requirements" element={<Requirements />} />
        <Route path="/contactadvice" element={<ContactAdvice />} />
        <Route path="/admissiontopsection" element={<AdmissionTop />} />

        {/* {Blogs} */}
        <Route path="/blogs" element={<Blogs />} />
        <Route path="/addblog" element={<AddBlog />} />
        <Route path="/edit/blog/:id" element={<EditBlog />} />
        <Route path="/view/blog/:id" element={<ViewBlog />} />
        <Route path="/blogs/blogcategories" element={<BlogCategories />} />
        <Route
          path="/blogs/blogandupdatestop"
          element={<BlogAndUpdatesTop />}
        />

        {/* {Events} */}
        <Route path="/events" element={<Events />} />
        <Route path="/addevent" element={<AddEvent />} />
        <Route path="/edit/event/:id" element={<EditEvent />} />
        <Route path="/view/event/:id" element={<ViewEvent />} />
        <Route path="/eventsandupdatestop" element={<EventsAndUpdatesTop />} />

        {/* {ContactUs} */}
        <Route path="/contactus" element={<ContactUs />} />
        <Route
          path="/departmentcontactinfo"
          element={<DepartmentContactInfo />}
        />
        <Route path="/takeactionnow" element={<TakeActionNow />} />
        <Route path="/inquerysection" element={<InquerySectionTable />} />
        <Route path="/contactinformation" element={<ContactInformation />} />
        <Route
          path="/eligibilitycontactdepartment"
          element={<EligibilityContactDepartment />}
        />

        {/* {Notices} */}
        <Route path="/notices" element={<Notices />} />
        <Route path="/addnotice" element={<AddNotice />} />
        <Route path="/view/notice/:id" element={<ViewNotice />} />
        <Route path="/edit/notice/:id" element={<EditNotice />} />
        <Route path="/noticetitle" element={<NoticeTitle />} />

        <Route path="/logo" element={<CompanyLogo />} />
        <Route path="Images" element={<Images />} />
        <Route path="/images/add" element={<AddImage />} />
        <Route path="/images/edit/:id" element={<EditImage />} />
        <Route path="/images/view/:id" element={<ViewImagePage />} />
      </Route>
    </Routes>
  );
}

export default App;
