// import React, { useState } from "react";
// import Hero from "../../components/common/hero-section/Hero";
// import heroImg from "../../assets/images/About-us/aboutHero.jpg";
// import { useQuery } from "@tanstack/react-query";
// import { Link } from "react-router-dom";
// import ButtonStroke from "../../components/common/buttons/ButtonStroke";
// import { fetchCourse } from "../../services/courseServices";

// const coursesHeroData = {
//   img: heroImg,
//   title: "Courses",
//   description:
//     "Lorem ipsum dolor sit amet consectetur adipisicing elit. Sit cumque et ex voluptas asperiores quasi ipsum dignissimos? Earum facilis delectus amet assumenda, porro cupiditate repudiandae maxime esse pariatur neque atque?",
// };

// const NewCourse = () => {
//   const [hoveredIndex, setHoveredIndex] = useState(false);

//   const [pageNumber, setPageNumber] = useState(1);
//   const { data } = useQuery({
//     queryKey: ["course"],
//     queryFn: async () => {
//       return await fetchCourse();
//     },
//   });

//   console.log(data)
//   //
//   return (
//     <>
//       <div className="w-full padding-xy">
//         <div className="mb-15">
//           <h2 className="lg:text-[50px] md:text-4xl text-2xl text-center uppercase text-primary font-light">
//             Caregiver
//           </h2>
//           <p className="w-3/4 py-10 mx-auto text-base font-light leading-9 text-center md:text-lg">
//             Caregiver training is designed to produce competent human resources
//             equipped with knowledge, skills and attitudes related to the
//             caregiving occupation. Certificate III in individual Support course
//             boosts skills in providing personalized care to the elderly in
//             community and residential setting, addressing aging and
//             disability-related needs with high-quality support and compassion.
//           </p>

//           <div className="grid grid-cols-1 gap-20 mx-auto md:grid-cols-2 lg:grid-cols-2">
//             {data?.data?.filter((item) => item.category === "Caregiver")
//               .map(({ title, image, category, url }, index) => (
//                 <div
//                   className="relative overflow-hidden transition-all duration-300 cursor-pointer custom-container group rounded-2xl "
//                   onMouseEnter={() => setHoveredIndex(index)}
//                   onMouseLeave={() => setHoveredIndex(false)}
//                   key={index}
//                 >
//                   <img
//                     src={`${import.meta.env.VITE_IMAGE_URL}/${image}`}
//                     alt=""
//                     className="h-[350px] w-full object-cover rounded-2xl group-hover:scale-110  transition-all duration-300 ease-linear "
//                   />
//                   <Link to={`/courses/${url}`}>
//                     <div
//                       className={`absolute inset-x-0   bottom-0 px-5 flex flex-col justify-end py-10 rounded-2xl  h-1/2  bg-gradient-to-t from-[#2b3990] to-transparent gap-2 `}
//                     >
//                       {/* <p className="text-sm font-light text-white ">
//                         {category}
//                       </p> */}
//                       <h3
//                         className={`font-normal text-2xl ${
//                           hoveredIndex === index
//                             ? "text-[#fda92f]"
//                             : "text-white"
//                         }
//                   }`}
//                       >
//                         {title}
//                       </h3>
//                       {/* <Link to={`/courses/${url}`}>
//                         <ButtonStroke
//                           btnName="Learn More"
//                           className="font-light hover:bg-[#fda92f] hover:border-[#fda92f] duration-300 transition-colors r32 cursor-pointer"
//                         />
//                       </Link> */}
//                     </div>
//                   </Link>
//                 </div>
//               ))}
//           </div>
//         </div>

//         <div className="py-15">
//           <h2 className="lg:text-[50px] md:text-4xl text-2xl text-center uppercase text-primary font-light">
//             Hospitality
//           </h2>
//           <p className="w-3/4 py-5 mx-auto text-base leading-9 text-center font-extralight md:text-lg">
//             Step into the world of hospitality, where every detail transforms
//             into a lasting memory. This premier Hospitality Management course is
//             meticulously designed to equip aspiring professionals with the
//             skills, knowledge
//           </p>
//           <div className="grid grid-cols-1 gap-20 mx-auto md:grid-cols-2 lg:grid-cols-3">
//             {data?.data?.filter((item) => item.category === "Hospitality")
//               .map(({ title, image, date, category, url }, index) => (
//                 <div
//                   className="relative overflow-hidden transition-all duration-300 cursor-pointer custom-container group rounded-2xl"
//                   onMouseEnter={() => setHoveredIndex(index)}
//                   onMouseLeave={() => setHoveredIndex(false)}
//                 >
//                   <img
//                     src={`${import.meta.env.VITE_IMAGE_URL}/${image}`}
//                     alt=""
//                     className="h-[450px] object-cover rounded-2xl group-hover:scale-110  transition-all duration-300 ease-linear "
//                   />
//                   <Link to={`/blog/${url}`}>
//                     <div
//                       className={`absolute inset-x-0   bottom-0 px-5 flex flex-col justify-end py-10 rounded-2xl  h-1/2  bg-gradient-to-t from-[#2b3990] to-transparent gap-2 `}
//                     >
//                       {/* <p className="text-sm font-light text-white ">
//                         {category}
//                       </p> */}
//                       <h3
//                         className={`font-normal text-2xl ${
//                           hoveredIndex === index
//                             ? "text-[#fda92f]"
//                             : "text-white"
//                         }
//                   }`}
//                       >
//                         {title}
//                       </h3>
//                       {/* <Link>
//                         <ButtonStroke
//                           btnName="Learn More"
//                           className="font-light hover:bg-[#fda92f] hover:border-[#fda92f] duration-300 transition-colors r32 cursor-pointer"
//                         />
//                       </Link> */}
//                     </div>
//                   </Link>
//                 </div>
//               ))}
//           </div>
//         </div>
//       </div>
//     </>
//   );
// };

// export default NewCourse;

import React, { useState } from "react";
import Hero from "../../components/common/hero-section/Hero";
import heroImg from "../../assets/images/About-us/aboutHero.jpg";
import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import ButtonStroke from "../../components/common/buttons/ButtonStroke";
import { fetchCourse } from "../../services/courseServices";

const coursesHeroData = {
  img: heroImg,
  title: "Courses",
  description:
    "Lorem ipsum dolor sit amet consectetur adipisicing elit. Sit cumque et ex voluptas asperiores quasi ipsum dignissimos? Earum facilis delectus amet assumenda, porro cupiditate repudiandae maxime esse pariatur neque atque?",
};

const CoursesPageSection = () => {
  const [hoveredIndex, setHoveredIndex] = useState(false);

  const [pageNumber, setPageNumber] = useState(1);
  const { data } = useQuery({
    queryKey: ["course"],
    queryFn: async () => {
      return await fetchCourse();
    },
  });
  return (
    <>

      <div className="w-full padding-xy">
        <div className="mb-15">
<div className="flex flex-col">
            <Link to="/courses/food-preparation-culinary-arts">Food Preparation and Culinary Arts</Link>
          <Link to="/courses/bakery">Bakery</Link>
          <Link to="/courses/barista">Barista</Link>
          <Link to="/courses/bartending">Bartending</Link>
          <Link to="/courses/cookery">Cookery</Link>
          <Link to="/courses/fb-service">FB Service</Link>
          <Link to="/courses/front-office-management">Front Office Management</Link>
          <Link to="/courses/housekeeping">Housekeeping</Link>
</div>
          
          <h2 className="relative w-auto text-3xl font-normal text-center uppercase lg:text-5xl md:text-4xl text-primary">
            <span className="absolute w-20 h-2 -bottom-3 bg-secondary"></span>
            HEALTHCARE{" "}
          </h2>
          <p className="w-full py-10 mx-auto text-base font-light leading-9 text-center md:w-3/4 md:text-lg">
            Caregiver training is designed to produce competent human resources
            equipped with knowledge, skills and attitudes related to the
            caregiving occupation. Certificate III in individual Support course
            boosts skills in providing personalized care to the elderly in
            community and residential setting, addressing aging and
            disability-related needs with high-quality support and compassion.
          </p>
          <div className="grid grid-cols-1 gap-20 mx-auto md:grid-cols-2 lg:grid-cols-2">
            {data?.data
              ?.filter((item) => item.category === "Caregiver")
              .map(({ title, image, category, url }, index) => (
                <div
                  className="relative overflow-hidden transition-all duration-300 cursor-pointer custom-container group rounded-2xl "
                  onMouseEnter={() => setHoveredIndex(index)}
                  onMouseLeave={() => setHoveredIndex(false)}
                  key={index}
                >
                  <img
                    src={`${import.meta.env.VITE_IMAGE_URL}/${image}`}
                    alt=""
                    className="md:h-[600px] h-[450px] w-full object-cover object-bottom rounded-2xl group-hover:scale-105  transition-all duration-300 ease-linear"
                  />
                  <Link to={`/courses/${url}`}>
                    <div
                      className={`absolute inset-x-0   bottom-0 px-5 flex flex-col justify-center py-10   h-[120px]  bg-[#fda92f]/90 gap-2 `}
                    >
                      {/* <p className="text-sm font-light text-white ">
                        {category}
                      </p> */}
                      <h3
                        className={`font-light  text-2xl md:text-3xl text-white ${
                          hoveredIndex === index
                            ? "text-[#fda92f]"
                            : "text-white"
                        } 
                  }`}
                      >
                        {title}
                      </h3>
                      {/* <Link to={`/courses/${url}`}>
                        <ButtonStroke
                          btnName="Learn More"
                          className="font-light hover:bg-[#fda92f] hover:border-[#fda92f] duration-300 transition-colors r32 cursor-pointer"
                        />
                      </Link> */}
                    </div>
                  </Link>
                </div>
              ))}
          </div>
        </div>

        <div className="py-15">
          <h2 className="relative lg:text-[50px] md:text-4xl text-2xl text-center uppercase text-primary font-normal">
            <span className="absolute w-20 h-2 -bottom-3 bg-secondary"></span>
            Hospitality
          </h2>
          <p className="w-full py-5 mx-auto text-base leading-9 text-center md:w-3/4 font-extralight md:text-lg">
            Step into the world of hospitality, where every detail transforms
            into a lasting memory. This premier Hospitality Management course is
            meticulously designed to equip aspiring professionals with the
            skills, knowledge
          </p>
          <div className="grid grid-cols-1 gap-20 mx-auto md:grid-cols-2 lg:grid-cols-3">
            {data?.data
              ?.filter((item) => item.category === "Hospitality")
              .map(({ title, image, date, category, url }, index) => (
                <div
                  key={title}
                  className="relative overflow-hidden transition-all duration-300 cursor-pointer custom-container group rounded-2xl"
                  onMouseEnter={() => setHoveredIndex(index)}
                  onMouseLeave={() => setHoveredIndex(false)}
                >
                  <img
                    src={`${import.meta.env.VITE_IMAGE_URL}/${image}`}
                    alt=""
                    className="h-[450px] object-cover rounded-2xl group-hover:scale-105  transition-all duration-300 ease-linear "
                  />
                  <div
                    className={`absolute inset-x-0   bottom-0 px-5 flex flex-col justify-center py-10   h-[120px]  bg-[#fda92f]/90 gap-2 `}
                  >
                    {/* <p className="text-sm font-light text-white ">
                        {category}
                      </p> */}

                    <Link to={`/courses/${url}`}>
                      <h3
                        className={`font-light  text-2xl md:text-3xl text-white ${
                          hoveredIndex === index
                            ? "text-[#fda92f]"
                            : "text-white"
                        } 
                  }`}
                      >
                        {title}
                      </h3>
                    </Link>

                    {/* <Link>
                        <ButtonStroke
                          btnName="Learn More"
                          className="font-light hover:bg-[#fda92f] hover:border-[#fda92f] duration-300 transition-colors r32 cursor-pointer"
                        />
                      </Link> */}
                  </div>
                </div>
              ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default CoursesPageSection;
