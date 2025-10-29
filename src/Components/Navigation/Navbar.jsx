import React, { useState } from "react";
import { IoPersonCircleSharp } from "react-icons/io5";

function Navbar() {
  const [showDropdown, setShowDropdown] = useState(false);

  return (
    <div className="h-16 bg-white border-b border-gray-200 flex items-center">
      <div className="w-full px-6 flex items-center justify-end">
        <div
          className="relative"
          onMouseEnter={() => setShowDropdown(true)}
          onMouseLeave={() => setShowDropdown(false)}
        >
          <div className="flex items-center gap-3 cursor-pointer group">
            <div className="text-right">
              <p className="text-sm font-medium text-gray-900">Admin User</p>
              <p className="text-xs text-gray-500">Administrator</p>
            </div>
            <IoPersonCircleSharp className="text-red-700 text-3xl transition-transform duration-300 group-hover:scale-110" />
          </div>

          {showDropdown && (
            <div className="absolute right-0 mt-2 w-48 bg-white shadow-lg border border-gray-200 rounded-lg py-2 z-50">
              <div className="px-4 py-2 border-b border-gray-100">
                <p className="text-sm font-medium text-gray-900">Admin User</p>
                <p className="text-xs text-gray-500">info@aayamglobal.com</p>
              </div>

              <button className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-red-50 hover:text-red-700 transition-colors duration-200">
                Change Password
              </button>
              <div className="border-t border-gray-100 mt-1">
                <button className="block w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors duration-200">
                  Logout
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Navbar;
