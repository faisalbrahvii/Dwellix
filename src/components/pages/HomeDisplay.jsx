import React from 'react'
import HomeOne from '../../assest/home/Home1.jpg'
import HomeTwo from '../../assest/home/Home2.jpg'
import HomeThree from '../../assest/home/Home3.jpg'
import Display from '../../assest/home/Display.jpg'
import { GoArrowDownRight } from "react-icons/go";

const HomeDisplay = () => {

  const DisplayCards = [
    {
      name: "Lorem ipsum dolor sit.",
      des: "Lorem ipsum dolor sit amet consectetur.",
      img: HomeOne
    },
    {
      name: "Lorem ipsum dolor sit.",
      des: "Lorem ipsum dolor sit amet consectetur.",
      img: HomeTwo
    },
    {
      name: "Lorem ipsum dolor sit.",
      des: "Lorem ipsum dolor sit amet consectetur.",
      img: HomeThree
    }
  ]

  return (
    <div className='grid md:grid-cols-2 gap-10 items-center px-5 md:px-10 py-10 pt-24 md:pt-28' >

      {/* LEFT CONTENT */}
      <div>
        <h1 className='text-2xl sm:text-3xl md:text-4xl font-bold leading-snug'>
          Velora Estates <br className='hidden sm:block' /> consectetur adipisicing.
        </h1>

        <p className='text-gray-500 text-sm sm:text-base mt-4 leading-relaxed'>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Sunt cumque accusantium illo esse ex.
        </p>

        <button className='flex items-center gap-2 bg-black hover:bg-gray-800 transition rounded-full text-white py-2 px-6 text-sm mt-6'>
          Oct Summary <GoArrowDownRight />
        </button>

        {/* CARDS */}
        <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mt-10'>
          {DisplayCards.map((card, index) => (
            <div 
              key={index} 
              className='rounded-2xl bg-gray-100 p-4 shadow-sm hover:shadow-md transition'
            >
              <div className='w-12 h-12 rounded-full overflow-hidden  mb-3'>
                <img 
                  src={card.img} 
                  className='w-full h-full object-cover object-top' 
                  alt="" 
                />
              </div>

              <h1 className='text-sm sm:text-base font-bold'>
                {card.name}
              </h1>

              <p className='text-xs text-gray-500 mt-1 line-clamp-2'>
                {card.des}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* RIGHT IMAGE */}
      <div className='w-full h-[250px] sm:h-[350px] md:h-[500px] lg:h-[600px]'>
        <img 
          src={Display} 
          alt="" 
          className='w-full h-full object-cover object-top rounded-2xl shadow-md'
        />
      </div>

    </div>
  )
}

export default HomeDisplay