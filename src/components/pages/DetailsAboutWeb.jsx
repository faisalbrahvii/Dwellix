import React from 'react'
import { GoArrowDownRight } from "react-icons/go";

const DetailsAboutWeb = () => {

  const Details = [
    {
      name: "Lorem ipsum dolor sit.",
      des: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Maxime ipsum voluptatum nemo enim!"
    },
    {
      name: "Lorem ipsum dolor sit.",
      des: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Maxime ipsum voluptatum nemo enim!"
    },
    {
      name: "Lorem ipsum dolor sit.",
      des: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Maxime ipsum voluptatum nemo enim!"
    },
    {
      name: "Lorem ipsum dolor sit.",
      des: "Lorem ipsum dolor sit amet nemo enim! Eius, libero sequi explicabo."
    },
  ]

  return (
    <div className='py-12 md:py-16 px-5 md:px-10'>

      {/* HEADING */}
      <div className='text-center max-w-2xl mx-auto'>
        <h1 className='text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 leading-snug'>
          Lorem ipsum dolor sit amet consectetur.
        </h1>

        <p className='text-gray-500 text-sm sm:text-base mt-3'>
          Lorem ipsum dolor sit amet consectetur adipisicing elit.
        </p>
      </div>

      {/* GRID */}
      <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-10'>

        {Details.map((item, i) => (
          <div 
            key={i} 
            className='group p-5 bg-white border rounded-2xl shadow-sm hover:shadow-lg hover:-translate-y-1 transition duration-300'
          >

            <h1 className='font-semibold text-sm sm:text-base text-gray-800'>
              {item.name}
            </h1>

            <p className='text-xs sm:text-sm text-gray-500 mt-3 leading-relaxed line-clamp-3'>
              {item.des}
            </p>

            {/* ICON BUTTON */}
            <div className='flex justify-end mt-6'>
              <div className='rounded-full p-2.5 bg-black group-hover:bg-gray-800 transition'>
                <GoArrowDownRight className='text-white text-lg' />
              </div>
            </div>

          </div>
        ))}

      </div>

    </div>
  )
}

export default DetailsAboutWeb