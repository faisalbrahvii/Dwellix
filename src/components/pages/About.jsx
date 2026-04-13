import React from 'react'
import aboutimage from '../../assest/AboutImages/aboutimage.png'
import ImageOne from '../../assest/AboutImages/ImageOne.png'

const About = () => {

  const AboutImage = [
    {
      name: "House number one",
      about: "Lorem ipsum, dolor sit amet consectetur adipisicing elit.",
      image: ImageOne
    },
    {
      name: "Luxury Villa",
      about: "Beautiful modern villa with amazing design.",
      image: ImageOne
    },
    {
      name: "Modern Apartment",
      about: "Perfect for city living with comfort.",
      image: ImageOne
    }
  ]

  return (
    <div className='py-12 md:py-16 px-5 md:px-16 bg-gray-50'>

      <div className='grid md:grid-cols-2 gap-10 items-center'>

        {/* LEFT SIDE */}
        <div className='space-y-5'>

          <h1 className='text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 leading-snug'>
            Find Your Dream Home <br className='hidden sm:block' /> With Us
          </h1>

          <p className='text-gray-500 text-sm sm:text-base leading-relaxed'>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Maxime commodi 
            non debitis sunt qui quibusdam praesentium.
          </p>

          <button className='bg-black text-white px-6 py-2 rounded-full hover:bg-gray-800 transition'>
            Explore Now
          </button>

          {/* IMAGE */}
          <div className='w-full h-[220px] sm:h-[300px] md:h-[350px] lg:h-[400px]'>
            <img 
              src={aboutimage} 
              alt="about" 
              className='w-full h-full object-cover object-top rounded-2xl shadow-lg'
            />
          </div>

        </div>

        {/* RIGHT SIDE */}
        <div className='bg-black/90 p-4 sm:p-6 rounded-3xl shadow-xl'>

          <div className='space-y-4 sm:space-y-6'>

            {AboutImage.map((item, i) => (
              <div 
                key={i}
                className='flex items-center gap-3 sm:gap-4 bg-white/10 p-3 sm:p-4 rounded-2xl hover:scale-[1.02] hover:bg-white/20 transition duration-300'
              >

                {/* IMAGE */}
                <img 
                  src={item.image} 
                  alt={item.name} 
                  className='w-14 h-14 sm:w-16 sm:h-16 md:w-20 md:h-20 object-cover rounded-xl border-2 border-white'
                />

                {/* TEXT */}
                <div>
                  <h1 className='text-sm sm:text-base md:text-lg font-semibold text-white'>
                    {item.name}
                  </h1>

                  <p className='text-xs sm:text-sm text-gray-300 line-clamp-2'>
                    {item.about}
                  </p>
                </div>

              </div>
            ))}

          </div>

        </div>

      </div>

    </div>
  )
}

export default About