import React from "react";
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
import { Link } from "react-router-dom";

function Slider() {
  const navs = [
    {
      name: "Home",
      //   path: "/",
      icon: <FiHome size={18} />,
    },
    {
      name: "About",
      //   path: "/about",
      icon: <FiInfo size={18} />,
    },
    {
      name: "Courses",
      //   path: "/courses",
      icon: <FiBookOpen size={18} />,
    },

    {
      name: "Events",

      //   path: "/events",
      icon: <FiCalendar size={18} />,
    },

    {
      name: "Blogs",
      //   path: "/blogs",
      icon: <FiFileText size={18} />,
    },

    {
      name: "Team",
      //   path: "/team",
      icon: <FiChrome size={18} />,
    },
    {
      name: "ContactUs",
      //   path: "/contactus",
      icon: <FiVoicemail size={18} />,
    },
    {
      name: "PageSection",
      //   path: "/pagesection",
      icon: <FiVoicemail size={18} />,
    },
    {
      name: "UsefulLink",
      //   path: "/usefullink",
      icon: <FiLink size={18} />,
    },
    {
      name: "Footer",
      //   path: "/footer",
      icon: <FiAward size={18} />,
    },
  ];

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
              to="#"
              className="group flex items-center p-3 rounded-lg transition-all duration-200
                         hover:bg-red-700 hover:text-white
                         border-l-4 border-transparent hover:border-red-800"
            >
              <div className="flex items-center space-x-3">
                <div className="text-red-700 group-hover:text-white">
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
