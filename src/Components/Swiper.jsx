import React, { useRef, useState } from 'react';
// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';

import '../Components/styles.css'
import main from './Home/main'
// import required modules
import { Pagination } from 'swiper/modules';
import slide1 from '../assets/slide1.jpg'
import slide2 from '../assets/slide2.jpg'
import slide3 from '../assets/slide3.jpg'
import slide4 from '../assets/slide4.jpg'
import slide5 from '../assets/slide5.jpg'
import slide6 from '../assets/slide6.jpg'
import slide7 from '../assets/slide7.jpg'
import slide8 from '../assets/slide8.jpg'
import slide9 from '../assets/slide9.jpg'
import slide10 from '../assets/slide10.jpg'
export default function Slider() {
  return (
    <>
      <Swiper
        pagination={{
          dynamicBullets: true,
        }}
        slidesPerView={1}
        modules={[Pagination]}
        className="mySwiper"
        autoplay={{
          delay: 500,
          disableOnInteraction: false
      }}
        
      >
        <SwiperSlide>
          <img src={slide1} alt="" className=' absolute ' />
        <div  className=" w-full bg-black  h-[40vh]  md:h-full  flex flex-col lg:flex-row items-center">
        {/* Text section */}
        <div className="w-full flex-col items-center  justify-center px-5 z-10 text-center lg:text-center h-full flex ">
          <h1 className="text-4xl  items-center sm:text-5xl lg:text-6xl text-orange-500 text-center ">
            Discover Your Next Great Read
          </h1>
          <p className="mt-4 text-lg sm:text-xl text-zinc-300 text-center ">
            Uncover captivating stories, enriching knowledge, and endless inspiration in our curated collection of books.
          </p>
        </div>

      </div>
        </SwiperSlide>

        <SwiperSlide>  <img src={slide6} alt="" /></SwiperSlide>
        <SwiperSlide>  <img src={slide7} alt="" /></SwiperSlide>
        <SwiperSlide>
          <img src={slide3} alt="" />
        </SwiperSlide>
        <SwiperSlide>
        <img src={slide4} alt="" />
        </SwiperSlide>


        <SwiperSlide>  <img src={slide2} alt="" /></SwiperSlide>
        <SwiperSlide>  <img src={slide9} alt="" /></SwiperSlide>
        <SwiperSlide>  <img src={slide10} alt="" /></SwiperSlide>
        <SwiperSlide>  <img src={slide5} alt="" /></SwiperSlide>

      </Swiper>
    </>
  );
}
