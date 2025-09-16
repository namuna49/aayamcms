import React from "react";
import Navbar from "../Navigation/Navbar";
import Slider from "../Navigation/Slider";
import { Outlet } from "react-router-dom";

function Layout() {
  return (
    <div className="h-screen flex">
      <div className="w-64 flex-shrink-0">
        <Slider />
      </div>

      <div className="flex-1 flex flex-col min-w-0">
        <div className="sticky top-0 z-20 shadow-md shadow-gray-300">
          <Navbar />
        </div>

        <div className="flex-1 overflow-y-auto bg-gray-50">
          <div className="p-6">
            <Outlet />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Layout;
