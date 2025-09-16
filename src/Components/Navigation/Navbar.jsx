import React, { useState } from "react";
import { LuBell } from "react-icons/lu";
import { IoPersonCircleSharp } from "react-icons/io5";
function Navbar() {


   const [showDropdown, setShowDropdown] = useState(false);





  return (
    <div className='py-4 bg-gray-100'
      onMouseLeave={() => setShowDropdown(false)}
    >
      <div className='w-10/12 mx-auto flex gap-4 items-center justify-end'>
        <LuBell className='text-primary cursor-pointer transition-all ease-in-out duration-300 text-2xl hover:scale-110 hover:rotate-12' />

        <div
          className='relative'
          onMouseEnter={() => setShowDropdown(true)}
        >
          <IoPersonCircleSharp className='text-primary cursor-pointer transition-all ease-in-out duration-300 text-3xl hover:scale-110 hover:rotate-12' />

          {showDropdown && (
            <div className='absolute right-0 mt-2 w-32 bg-white shadow-lg  rounded-md py-2 z-50'>
              <button
                className='block w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-200'
                
              >
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Navbar;
