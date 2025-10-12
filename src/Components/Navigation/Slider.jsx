import React, { useState, useEffect } from "react";
import {
  FiAward,
  FiBookOpen,
  FiCalendar,
  FiChrome,
  FiFileText,
  FiHome,
  FiInfo,
  FiLink,
  FiVoicemail,
} from "react-icons/fi";
import { Link, useLocation } from "react-router-dom";

function Slider() {
  const location = useLocation();
  const [activeNav, setActiveNav] = useState("");

  useEffect(() => {
    const savedActiveNav =
      localStorage.getItem("activeNav") || location.pathname;
    setActiveNav(savedActiveNav);
  }, [location.pathname]);

  const navs = [
    {
      name: "Home",
      path: "/",
      icon: <FiHome size={18} />,
    },
    {
      name: "About",
      path: "/about",
      icon: <FiInfo size={18} />,
    },
    {
      name: "Courses",
      path: "/courses",
      icon: <FiBookOpen size={18} />,
    },
    {
      name: "Events",
      path: "/events",
      icon: <FiCalendar size={18} />,
    },
    {
      name: "Blogs",
      path: "/blogs",
      icon: <FiFileText size={18} />,
    },
    {
      name: "Notices",
      path: "/notices",
      icon: <FiChrome size={18} />,
    },
    {
      name: "ContactUs",
      path: "/contactus",
      icon: <FiVoicemail size={18} />,
    },
    {
      name: "Pages",
      path: "/pages",
      icon: <FiVoicemail size={18} />,
    },
    {
      name: "Images",
      path: "/images",
      icon: <FiLink size={18} />,
    },
    {
      name: "Logo",
      path: "/logo",
      icon: <FiLink size={18} />,
    },
  ];

  const handleNavClick = (path) => {
    setActiveNav(path);
    localStorage.setItem("activeNav", path);
  };

  return (
    <div className="w-full h-full bg-white text-black border-r-2 border-red-700">
      <div className="p-4">
        <div className="mb-6 p-3 bg-red-700 text-white rounded-lg">
          <h2 className="text-lg font-bold text-center">Global School</h2>
        </div>

        <div className="space-y-1">
          {navs.map((val, i) => (
            <Link
              key={i}
              to={val.path || "#"}
              onClick={() => handleNavClick(val.path)}
              className={`flex items-center p-3 rounded-lg transition-all duration-200 border-l-4
                         ${
                           activeNav === val.path
                             ? "bg-red-700 text-white border-red-800"
                             : "border-transparent text-gray-700 hover:bg-red-100 hover:text-red-700"
                         }`}
            >
              <div className="flex items-center space-x-3">
                <div
                  className={`${
                    activeNav === val.path ? "text-white" : "text-red-700"
                  }`}
                >
                  {val.icon}
                </div>
                <div className="text-sm font-medium">{val.name}</div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Slider;
