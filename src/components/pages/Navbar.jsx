import React from 'react'
import { CiInboxIn } from "react-icons/ci";
import { IoCallOutline } from "react-icons/io5";

const Navbar = () => {
  return (
    <div className='fixed top-0 left-0 w-full z-50 px-5 md:px-10 py-4'>

      <div className='flex items-center justify-between backdrop-blur-md bg-slate-100 border border-white/20 rounded-full px-5 py-3'>

        {/* LEFT */}
        <div className='flex items-center gap-10'>
          <h1 className="text-lg sm:text-xl font-bold text-black">
            Dwellix
          </h1>

          {/* NAV LINKS */}
          <ul className='hidden md:flex items-center mt-1 gap-6'>
            <li className="text-black text-sm hover:text-gray-400 cursor-pointer">Home</li>
            <li className="text-black text-sm hover:text-gray-400 cursor-pointer">Services</li>
            <li className="text-black text-sm hover:text-gray-400 cursor-pointer">Emergency</li>
          </ul>
        </div>

        {/* RIGHT */}
        <div className='flex items-center gap-3'>

          <button className='hidden sm:flex items-center gap-2 bg-white/80 hover:bg-white transition text-black text-xs sm:text-sm px-4 py-2 rounded-full'>
            <CiInboxIn /> Summary
          </button>

          <button className='flex items-center gap-2 bg-white hover:bg-gray-200 transition text-black text-xs sm:text-sm px-4 py-2 rounded-full'>
            <IoCallOutline /> Call
          </button>

        </div>

      </div>

    </div>
  )
}

export default Navbar