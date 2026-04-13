import React from 'react'
import CImages from '../../assest/CategoriesImage/CImages.jpg'
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { GoArrowDownRight } from "react-icons/go";

const Categories = () => {

  const categoriesData = [
    {
      name: "House number One",
      price: "$100.000",
      image: CImages
    },
    {
      name: "House number Two",
      price: "$200.000",
      image: CImages
    },
    {
      name: "House number Three",
      price: "$300.000",
      image: CImages
    },
  ]

  return (
    <div className='px-5 md:px-10 py-10'>

      {/* HEADER */}
      <div className='flex flex-col md:flex-row md:items-center justify-between border-b pb-6 mb-8 gap-4'>

        <div>
          <h1 className='font-bold text-2xl sm:text-3xl text-gray-900'>
            Featured Properties
          </h1>
          <p className='text-gray-500 text-sm sm:text-base mt-1'>
            Explore our best listings
          </p>
        </div>

        <div className='md:text-right'>
          <h2 className='font-semibold text-gray-800 text-sm sm:text-base'>
            Premium Homes
          </h2>
          <p className='text-xs sm:text-sm text-gray-500'>
            Hand-picked luxury properties for you
          </p>
        </div>

      </div>

      {/* GRID */}
      <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'>

        {categoriesData.map((item, i) => (
          <div
            key={i}
            className='relative group overflow-hidden rounded-3xl shadow-md hover:shadow-xl transition'
          >

            {/* IMAGE */}
            <img
              src={item.image}
              className='w-full h-[250px] sm:h-[300px] lg:h-[320px] object-cover group-hover:scale-110 transition duration-500'
              alt=""
            />

            {/* DARK OVERLAY FIX */}
            <div className='absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent'></div>

            {/* TEXT */}
            <div className='absolute bottom-4 left-4'>
              <h1 className='text-white font-bold text-lg sm:text-xl'>
                {item.name}
              </h1>
              <p className='text-red-300 font-semibold text-sm'>
                {item.price}
              </p>
            </div>

          </div>
        ))}

      </div>

      {/* FOOTER */}
      <div className='flex flex-col sm:flex-row items-center justify-between mt-10 gap-6'>

        {/* BUTTON */}
        <button className='flex items-center gap-2 bg-black hover:bg-gray-800 transition text-white font-semibold px-6 sm:px-8 py-2.5 sm:py-3 rounded-full shadow-md'>
          Browse More
          <GoArrowDownRight />
        </button>

        {/* NAV BUTTONS */}
        <div className='flex gap-3'>
          <button className='p-3 sm:p-4 rounded-full bg-gray-900 hover:bg-black text-white transition shadow-md'>
            <FaChevronLeft />
          </button>

          <button className='p-3 sm:p-4 rounded-full bg-gray-900 hover:bg-black text-white transition shadow-md'>
            <FaChevronRight />
          </button>
        </div>

      </div>

    </div>
  )
}

export default Categories