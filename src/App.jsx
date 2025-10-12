import React from "react";
import { Route, Routes } from "react-router-dom";
import Layout from "./Components/Hoc/Layout";
import Home from "./Components/Page/Home";
import About from "./Components/Page/About";
import Courses from "./Components/Page/Courses";
import Pages from "./Components/Page/Pages";
import Blogs from "./Components/Page/Blogs";
import ContactUs from "./Components/Page/ContactUs";
import Notices from "./Components/Page/Notices";
import CompanyLogo from "./Components/Page/CompanyLogo";
// import Images from "./Components/Page/Images";

function App() {
  return (
    <div>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/pages" element={<Pages />} />
          <Route path="/blogs" element={<Blogs />} />
          <Route path="/Contactus" element={<ContactUs />} />
          <Route path="/notices" element={<Notices />} />
          {/* <Route path="/images" element={<Images />} /> */}
          <Route path="/logo" element={<CompanyLogo />} />
        </Route>
      </Routes>
    </div>
  );
}

export default App;
