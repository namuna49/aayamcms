import React, { useState, useEffect } from "react";
import {
  FiBookOpen,
  FiCalendar,
  FiChrome,
  FiFileText,
  FiHome,
  FiInfo,
  FiLink,
  FiVoicemail,
  FiChevronsDown,
  FiPackage,
  FiUsers,
  FiImage,
  FiMail,
  FiLayers,
  FiChevronLeft,
  FiChevronRight,
  FiBell,
} from "react-icons/fi";
import { Link, useLocation } from "react-router-dom";

function Slider() {
  const location = useLocation();
  const [activeNav, setActiveNav] = useState("");
  const [openDropdowns, setOpenDropdowns] = useState({});
  const [isCollapsed, setIsCollapsed] = useState(false);

  useEffect(() => {
    const savedActiveNav =
      localStorage.getItem("activeNav") || location.pathname;
    setActiveNav(savedActiveNav);
  }, [location.pathname]);

  const navs = [
    { name: "Home", path: "/", icon: <FiHome size={20} /> },
    { name: "About", path: "/about", icon: <FiInfo size={20} /> },
    { name: "Team", path: "/team", icon: <FiUsers size={20} /> },

    {
      name: "Courses",
      path: "/courses",
      icon: <FiBookOpen size={20} />,
      dropdown: [
        { name: "Courses", path: "/courses" },
        { name: "Courses Overview", path: "/coursesoverview" },
      ],
    },
    {
      name: "Events",
      path: "/events",
      icon: <FiCalendar size={20} />,
      dropdown: [
        { name: "Events", path: "/events" },
        { name: "Event Top Section", path: "/eventsandupdatestop" },
      ],
    },
    {
      name: "Blogs",
      path: "/blogs",
      icon: <FiFileText size={20} />,
      dropdown: [
        { name: "Blog", path: "/blogs" },
        { name: "Blog Categories", path: "/blogs/blogcategories" },
        { name: "Blog Top Section", path: "/blogs/blogandupdatestop" },
      ],
    },
    {
      name: "Notices",
      path: "/notices",
      icon: <FiBell size={20} />,
      dropdown: [
        { name: "Notices", path: "/notices" },
        { name: "Notice Top Section", path: "/noticetitle" },
      ],
    },
    {
      name: "Contact",
      path: "/contactus",
      icon: <FiMail size={20} />,
      dropdown: [
        { name: "Department Contact Info", path: "/departmentcontactinfo" },
        { name: "Take Action Now", path: "/takeactionnow" },
        { name: "Contact Information", path: "/contactinformation" },
        { name: "Inquiry Section", path: "/inquerysection" },
        {
          name: "Eligibility Contact Department",
          path: "/eligibilitycontactdepartment",
        },
      ],
    },
    {
      name: "Pages",
      path: "/pages",
      icon: <FiLayers size={20} />,
      dropdown: [
        { name: "FAQ", path: "/faqs" },
        { name: "Eligibility", path: "/eligibility" },
        { name: "Requirements", path: "/requirements" },
        { name: "Contact Advice", path: "/contactadvice" },
        { name: "Admission Top Section", path: "/admissiontopsection" },
      ],
    },
    { name: "Images", path: "/images", icon: <FiImage size={20} /> },
    { name: "Logo", path: "/logo", icon: <FiLink size={20} /> },
  ];

  const handleNavClick = (path) => {
    setActiveNav(path);
    localStorage.setItem("activeNav", path);
  };

  const toggleDropdown = (name) => {
    setOpenDropdowns((prev) => ({ ...prev, [name]: !prev[name] }));
  };

  return (
    <div
      className={`h-full bg-white border-r border-gray-200 flex flex-col transition-all duration-300 ${
        isCollapsed ? "w-16" : "w-64"
      }`}
    >
      {/* Header */}
      <div className="p-4 border-b border-gray-200 flex-shrink-0">
        <div
          className={`flex items-center justify-between ${
            isCollapsed ? "flex-col space-y-3" : "flex-row"
          }`}
        >
          {!isCollapsed && (
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-red-700 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">GS</span>
              </div>
              <div>
                <h2 className="text-lg font-bold text-gray-900">
                  Global School
                </h2>
                <p className="text-xs text-gray-500">Admin</p>
              </div>
            </div>
          )}

          {isCollapsed && (
            <div className="w-8 h-8 bg-red-700 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xs">GS</span>
            </div>
          )}

          <button
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors duration-200"
          >
            {isCollapsed ? (
              <FiChevronRight size={16} className="text-gray-600" />
            ) : (
              <FiChevronLeft size={16} className="text-gray-600" />
            )}
          </button>
        </div>
      </div>

      {/* Navigation */}
      <div className="flex-1 overflow-y-auto py-4">
        <div className="px-2 space-y-1">
          {navs.map((nav, i) =>
            nav.dropdown ? (
              <div key={i} className="flex flex-col">
                {!isCollapsed ? (
                  <>
                    <button
                      onClick={() => toggleDropdown(nav.name)}
                      className={`flex items-center p-3 rounded-lg w-full transition-all duration-200 group
                        ${
                          nav.dropdown.some((d) => activeNav === d.path)
                            ? "bg-red-50 text-red-700 border-l-2 border-red-600"
                            : "text-gray-700 hover:bg-red-50 hover:text-red-700 hover:border-l-2 hover:border-red-300"
                        }
                        justify-between
                      `}
                    >
                      <div className="flex items-center space-x-3">
                        <div
                          className={`transition-colors duration-200
                          ${
                            nav.dropdown.some((d) => activeNav === d.path)
                              ? "text-red-700"
                              : "text-gray-500 group-hover:text-red-600"
                          }`}
                        >
                          {nav.icon}
                        </div>
                        <div
                          className={`text-sm font-medium transition-colors duration-200
                          ${
                            nav.dropdown.some((d) => activeNav === d.path)
                              ? "text-red-700"
                              : "text-gray-700 group-hover:text-red-700"
                          }`}
                        >
                          {nav.name}
                        </div>
                      </div>

                      <div
                        className={`transition-transform duration-200 ${
                          openDropdowns[nav.name] ? "rotate-180" : ""
                        }`}
                      >
                        <FiChevronsDown size={14} className="text-gray-400" />
                      </div>
                    </button>

                    {openDropdowns[nav.name] && (
                      <div className="ml-6 mt-1 flex flex-col space-y-1">
                        {nav.dropdown.map((item, j) => (
                          <Link
                            key={j}
                            to={item.path}
                            onClick={() => handleNavClick(item.path)}
                            className={`flex items-center p-2 text-sm rounded-lg transition-all duration-200 group
                              ${
                                activeNav === item.path
                                  ? "bg-red-700 text-white shadow-sm"
                                  : "text-gray-600 hover:bg-red-50 hover:text-red-700"
                              }`}
                          >
                            <div
                              className={`w-1.5 h-1.5 rounded-full mr-3 transition-all duration-200
                              ${
                                activeNav === item.path
                                  ? "bg-white"
                                  : "bg-red-300 group-hover:bg-red-400"
                              }`}
                            ></div>
                            {item.name}
                          </Link>
                        ))}
                      </div>
                    )}
                  </>
                ) : (
                  <div className="relative group">
                    <button
                      className={`flex items-center justify-center p-3 rounded-lg w-full transition-all duration-200
                        ${
                          nav.dropdown.some((d) => activeNav === d.path)
                            ? "bg-red-50 text-red-700"
                            : "text-gray-700 hover:bg-red-50 hover:text-red-700"
                        }
                      `}
                    >
                      <div
                        className={`transition-colors duration-200
                        ${
                          nav.dropdown.some((d) => activeNav === d.path)
                            ? "text-red-700"
                            : "text-gray-500 group-hover:text-red-600"
                        }`}
                      >
                        {nav.icon}
                      </div>
                    </button>

                    {/* Tooltip for collapsed state */}
                    <div className="absolute left-full ml-2 px-2 py-1 bg-gray-800 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none z-50 whitespace-nowrap">
                      {nav.name}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div key={i} className="relative group">
                <Link
                  to={nav.path || "#"}
                  onClick={() => handleNavClick(nav.path)}
                  className={`flex items-center p-3 rounded-lg transition-all duration-200
                    ${
                      activeNav === nav.path
                        ? "bg-red-700 text-white shadow-sm"
                        : "text-gray-700 hover:bg-red-50 hover:text-red-700"
                    }
                    ${isCollapsed ? "justify-center" : "space-x-3"}
                  `}
                >
                  <div
                    className={`transition-colors duration-200
                    ${
                      activeNav === nav.path
                        ? "text-white"
                        : "text-gray-500 group-hover:text-red-600"
                    }`}
                  >
                    {nav.icon}
                  </div>
                  {!isCollapsed && (
                    <div
                      className={`text-sm font-medium transition-colors duration-200
                      ${
                        activeNav === nav.path
                          ? "text-white"
                          : "text-gray-700 group-hover:text-red-700"
                      }`}
                    >
                      {nav.name}
                    </div>
                  )}
                </Link>

                {/* Tooltip for collapsed state */}
                {isCollapsed && (
                  <div className="absolute left-full ml-2 px-2 py-1 bg-gray-800 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none z-50 whitespace-nowrap">
                    {nav.name}
                  </div>
                )}
              </div>
            )
          )}
        </div>
      </div>
    </div>
  );
}

export default Slider;
