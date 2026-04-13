import React from 'react'
import { FaArrowRightLong } from "react-icons/fa6";

const Footer = () => {
  return (
    <div className='bg-gray-100 px-5 sm:px-10 py-10 mt-10'>

      <div className='max-w-7xl mx-auto'>

        {/* TOP SECTION */}
        <div className='flex flex-col lg:flex-row items-center justify-between gap-6 border-b pb-6'>

          {/* BRAND */}
          <div className='text-center lg:text-left'>
            <h1 className='text-2xl sm:text-3xl font-bold text-black/80'>
              Dwellix
            </h1>
            <p className='text-red-400 font-semibold text-sm mt-1'>
              Lorem ipsum dolor sit.
            </p>
          </div>

          {/* NAV LINKS */}
          <div className='bg-gray-200 px-4 sm:px-6 py-2 rounded-full'>
            <ul className='flex flex-wrap justify-center gap-4 sm:gap-6'>
              <li className='font-medium text-black/70 hover:text-black cursor-pointer'>About</li>
              <li className='font-medium text-black/70 hover:text-black cursor-pointer'>Services</li>
              <li className='font-medium text-black/70 hover:text-black cursor-pointer'>Projects</li>
              <li className='font-medium text-black/70 hover:text-black cursor-pointer'>Contact</li>
            </ul>
          </div>

          {/* BUTTONS */}
          <div className='flex flex-col sm:flex-row items-center gap-3'>

            <button className='flex items-center gap-2 bg-gray-200 hover:bg-gray-300 transition py-2 px-5 rounded-full text-sm'>
              <FaArrowRightLong />
              Click here
            </button>

            <button className='bg-red-500 hover:bg-red-600 transition font-semibold text-white py-2 px-5 rounded-full text-sm'>
              Contact
            </button>

          </div>

        </div>

        {/* BOTTOM SECTION */}
        <div className='text-center mt-6 text-gray-500 text-xs sm:text-sm'>
          © 2026 Brand Name. All rights reserved.
        </div>

      </div>

    </div>
  )
}

export default Footer