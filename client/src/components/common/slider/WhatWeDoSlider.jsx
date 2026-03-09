import React, { useRef, useState } from "react";
import { Navigation, Pagination, A11y, Autoplay } from "swiper/modules";

import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/autoplay";

import { CiCircleChevLeft } from "react-icons/ci";
import { CiCircleChevRight } from "react-icons/ci";

import { whatWeDo } from "../../../utils/Constant";

const WhatWeDoSlider = () => {
  const swiperRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div className="relative">
      <Swiper
        modules={[Navigation, Pagination, A11y, Autoplay]}
        spaceBetween={20}
        loop={true}
        autoplay={{
          delay: 0,
          disableOnInteraction: true,
          waitForTransition: false,
        }}
        speed={300}
        pagination={{ clickable: true }}
        onSwiper={(swiper) => (swiperRef.current = swiper)}
        onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
        breakpoints={{
          640: {
            slidesPerView: 2,
            spaceBetween: 20,
          },
          768: {
            slidesPerView: 1,
            spaceBetween: 40,
          },
          1024: {
            slidesPerView: 3,
            spaceBetween: 50,
          },
        }}
      >
        {whatWeDo.map(({ num, title, description }, index) => (
          // <SwiperSlide key={index}>
          <div
            className={`relative px-10 py-14 mt-5 border-2 rounded-2xl ${
              activeIndex === index
                ? "bg-primary text-white border-primary"
                : "bg-white border-primary"
            }`}
          >
            <div
              className={`absolute flex items-center justify-center w-10 h-10 rounded-full -top-5 ${
                activeIndex === index
                  ? "bg-white text-primary"
                  : "bg-secondary text-white"
              }`}
            >
              <span className="text-lg font-bold">{num}</span>
            </div>
            <h3 className="relative text-xl font-medium ">
              {title}{" "}
              <span className="absolute left-0 w-10 h-1 -bottom-1 bg-secondary"></span>
            </h3>
            <p className="font-light leading-8 mt-7">{description}</p>
          </div>
          // </SwiperSlide>
        ))}
      </Swiper>

      {/* Navigation Buttons */}
      <div className="flex justify-center mt-5">
        <CiCircleChevLeft
          className="px-4 py-2 font-semibold rounded cursor-pointer text-[80px] text-secondary"
          onClick={() => swiperRef.current?.slidePrev()}
        />
        <CiCircleChevRight
          className="px-4 py-2 font-semibold rounded cursor-pointer text-[80px] text-secondary"
          onClick={() => swiperRef.current?.slideNext()}
        />
      </div>
    </div>
  );
};

export default WhatWeDoSlider;
