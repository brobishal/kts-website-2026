// import React, { useRef } from "react";
// import { FaQuoteLeft } from "react-icons/fa";
// import { Link } from "react-router-dom";
// import { Navigation, Pagination, A11y, Autoplay } from "swiper/modules";
// import FadeUpAnimation from "../fadeup-animation/FadeUpAnimation";
// import { Swiper, SwiperSlide } from "swiper/react";
// import { MdArrowRightAlt } from "react-icons/md";

// import "swiper/css";
// import "swiper/css/navigation";
// import "swiper/css/pagination";
// import "swiper/css/autoplay";

// import { CiCircleChevLeft } from "react-icons/ci";
// import { CiCircleChevRight } from "react-icons/ci";

// import { testimonialsData } from "../../../utils/Constant";
// const TestimonialSlider = () => {
//   //   const [activeIndex, setActiveIndex] = useState(0);

//   return (
//     <div className="relative pt-10 md:pt-20">
//       <Swiper
//         modules={[Navigation, Pagination, A11y, Autoplay]}
//         spaceBetween={20}
//         slidesPerView={1}
//         loop={true}
//         autoplay={{
//           delay: 0,
//           disableOnInteraction: true,
//           waitForTransition: false,
//         }}
//         speed={300}
//         pagination={{ clickable: true }}
//         breakpoints={{
//           640: {
//             slidesPerView: 1,
//             spaceBetween: 20,
//           },
//           768: {
//             slidesPerView: 1,
//             spaceBetween: 40,
//           },
//           1024: {
//             slidesPerView: 1,
//             spaceBetween: 50,
//           },
//         }}
//       >
//         {testimonialsData.map(({ name, image }, index) => (
//           <SwiperSlide key={index}>
//             <div className="grid items-center justify-center grid-cols-1 gap-10 md:grid-cols-8 md:gap-20">
//               <img
//                 src={image}
//                 alt={name}
//                 className="col-span-4 object-cover w-full md:h-[600px] h-[400px] object-left-top mb-4 rounded-3xl "
//               />

//               <div className="col-span-4 md:px-10 rounded-tr-3xl rounded-br-3xl">
//                 <FadeUpAnimation delay={300}>
//                   {/* <span className="absolute w-full py-10 bg-white -left-20 -z-20 rounded-tr-3xl"></span> */}

//                   <h3 className="relative flex flex-col justify-between font-light text-white uppercase">
//                     <span className="text-2xl font-light md:text-3xl text-secondary">
//                       Kabita Malla
//                     </span>
//                   </h3>
//                   <p className="py-4 text-lg font-light leading-9 text-white">
//                     At KTS, we offer quality and in-demand courses that equip
//                     you with sought-after skills. We improve your learning
//                     experience by focusing on competency-based learning. We
//                     provide you with the opportunity to master the skills you
//                     need to move ahead in your career.
//                   </p>
//                 </FadeUpAnimation>
//                 <a
//                   href="https://youtu.be/Y8i_9664-J0?si=PCSBv2gtczkUfxaJ"
//                   className="text-center bg-transparent font-light hover:text-[#fda92f] inline-flex px-3 py-1 max-sm:pb-20  gap-3 items-center text-secondary rounded-lg duration-300 transition-colors ease-linear text-base uppercase  mt-10 cursor-pointer border-2 border-[#2b3990] hover:border-2 hover:border-[#fda92f]"
//                 >
//                   See More
//                   <MdArrowRightAlt className="text-3xl" />
//                 </a>
//               </div>
//             </div>
//           </SwiperSlide>
//         ))}
//       </Swiper>
//     </div>
//   );
// };

// export default TestimonialSlider;

import { Navigation, Pagination, A11y, Autoplay } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import FadeUpAnimation from "../fadeup-animation/FadeUpAnimation";
import { AiFillStar } from "react-icons/ai";
import { MdArrowRightAlt } from "react-icons/md";
import { testimonialsData } from "../../../utils/Constant";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";


const TestimonialCard = ({ image, name, link, }) => (
  <article className="grid grid-cols-1 gap-0 overflow-hidden shadow-md bg-white/80 backdrop-blur-2xl md:grid-cols-5 md:gap-0 rounded-2xl">
    {/* Photo */}
    <div className="md:col-span-2">
      <img
        src={image}
        alt={name}
        className="object-cover w-full h-[300px] object-top md:h-[500px]"
        loading="lazy"
      />
    </div>

    {/* Content */}
    <div className="flex flex-col justify-center p-6 md:col-span-3 md:p-8">
      <div className="col-span-4 md:px-10 rounded-tr-3xl rounded-br-3xl">
        <FadeUpAnimation delay={300}>
          {/* <span className="absolute w-full py-10 bg-white -left-20 -z-20 rounded-tr-3xl"></span> */}

          <h3 className="relative flex flex-col justify-between font-light uppercase">
            <span className="text-2xl font-light md:text-3xl text-primary">
              Kabita Malla
            </span>
          </h3>

          <p className="py-4 text-lg font-light leading-9 text-black/80 ">
            At KTS, we offer quality and in-demand courses that equip you with
            sought-after skills. We improve your learning experience by focusing
            on competency-based learning. We provide you with the opportunity to
            master the skills you need to move ahead in your career.
          </p>
        </FadeUpAnimation>
        <FadeUpAnimation delay={250}>
          <a
            href={link}
            target="_blank"
            rel="noreferrer"
            className="mt-5 inline-flex items-center gap-2 text-primary hover:text-[#F9B233] transition underline-offset-4 hover:underline cursor-pointer"
            aria-label={`Read more about ${name}'s story`}
          >
            Read more <MdArrowRightAlt className="text-2xl" />
          </a>
        </FadeUpAnimation>
      </div>
    </div>
  </article>
);

const TestimonialSlider = () => {
  return (
    <div className="relative">
      <Swiper
        modules={[Navigation, Pagination, A11y, Autoplay]}
        slidesPerView={1}
        spaceBetween={24}
        loop
        autoplay={{ delay: 4500, disableOnInteraction: false }}
        speed={600}
        pagination={{ clickable: true }}
        className="!pb-10"
        breakpoints={{
          768: { spaceBetween: 32 },
          1024: { spaceBetween: 40 },
        }}
      >
        {testimonialsData.map((t, i) => (
          <SwiperSlide key={i}>
            <TestimonialCard {...t} />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default TestimonialSlider;
