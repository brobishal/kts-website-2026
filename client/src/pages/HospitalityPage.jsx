// import { lazy } from "react";
// import { Link } from "react-router-dom";
// const Hero = lazy(() => import("../components/common/hero-section/Hero"));
// import { hospitality } from "../utils/Constant";
// import { placementPartner } from "../utils/Constant";
// import { diplomaCourse } from "../utils/Constant";
// import hospitalityGroupImg from "../assets/images/Courses/Hospitality/hospitalityGroupImg.jpg";
// import { useMeta } from "../hooks/useMeta";

// const coursesHeroData = {
//   img: hospitalityGroupImg,
//   imgAlt: "hospitalityGroupImg",
//   title: "Hospitality",
//   description:
//     "Gain real-world skills in hotel, restaurant, and service management. Learn from experts and build your career in the global hospitality industry.",
// };

// const HospitalityPage = () => {
//   useMeta({
//     title: "Hospitality",
//     description:
//       "Gain real-world skills in hotel, restaurant, and service management. Learn from experts and build your career in the global hospitality industry.",
//     canonical: `${
//       import.meta.env.VITE_CLIENT_ENV === "development"
//         ? `${import.meta.env.VITE_DEVELOPMENT_URL}`
//         : `${import.meta.env.VITE_PRODUCTION_URL}`
//     }`,
//     ogTitle: "Contact",
//     ogDescription:
//       "Gain real-world skills in hotel, restaurant, and service management. Learn from experts and build your career in the global hospitality industry.",
//     ogUrl: `${
//       import.meta.env.VITE_CLIENT_ENV === "development"
//         ? `${import.meta.env.VITE_DEVELOPMENT_URL}`
//         : `${import.meta.env.VITE_PRODUCTION_URL}`
//     }`,
//     ogImage: `${
//       import.meta.env.VITE_CLIENT_ENV === "development"
//         ? `${import.meta.env.VITE_DEVELOPMENT_URL}/${hospitalityGroupImg}`
//         : `${import.meta.env.VITE_PRODUCTION_URL}/${hospitalityGroupImg}`
//     }`,
//   });
//   return (
//     <>
//       <Hero HeroData={coursesHeroData} />
//       <div className="w-full padding-xy">
//         <h2 className="relative w-auto text-3xl font-normal text-center uppercase lg:text-5xl md:text-4xl text-primary">
//           <span className="absolute w-20 h-2 -bottom-3 bg-secondary"></span>
//           Diploma Course
//         </h2>
//         <p className="w-full py-10 mx-auto text-base font-light leading-9 text-center md:w-3/4 md:text-lg">
//           Step into the world of hospitality, where every detail transforms into
//           a lasting memory. This premier Hospitality Management course is
//           meticulously designed to equip aspiring professionals with the skills,
//           knowledge
//         </p>
//         <div className="flex justify-center gap-10 mx-40 lg:gap-20 lg:px-40 ">
//           {diplomaCourse.map(({ title, img, description, path }, index) => (
//             <div
//               className="relative overflow-hidden transition-all duration-300 cursor-pointer custom-container group rounded-2xl "
//               key={index}
//             >
//               <img
//                 src={img}
//                 alt="Image Alt"
//                 className="lg:h-[500px] h-[400px] w-full object-cover object-bottom rounded-2xl group-hover:scale-105  transition-all duration-300 ease-linear"
//               />
//               <Link to={`/courses/${path}`}>
//                 <div
//                   className={`absolute inset-x-0   bottom-0 px-5 flex flex-col justify-end py-14   h-[70%] bg-gradient-to-t from-[#000] to-transparent gap-7 `}
//                 >
//                   <h3
//                     className={`relative font-normal  text-center  text-2xl md:text-3xl text-white  hover:text-[#fda92f] duration-200 ease-linear transition-colors
//                      }`}
//                   >
//                     {title}
//                   </h3>

//                 </div>
//               </Link>
//             </div>
//           ))}
//         </div>
//       </div>
//       <div className="border-b-[14px] border-primary"></div>
//       <div className="border-b-[14px] border-secondary"></div>

//       <div className="w-full mb-15 padding-xy">
//         <h2 className="relative w-auto text-3xl font-normal text-center uppercase lg:text-5xl md:text-4xl text-primary">
//           <span className="absolute w-20 h-2 -bottom-3 bg-secondary"></span>
//           Short term courses (CTEVT,Nepal)
//         </h2>
//         <p className="w-full py-10 mx-auto text-base font-light leading-9 text-center md:w-2/4 md:text-lg">
//           Gain practical skills and industry-focused training to become
//           job-ready in just a short span of time.
//         </p>
//         <div className="grid grid-cols-1 gap-10 mx-auto lg:gap-20 lg:px-40 md:grid-cols-2 lg:grid-cols-2">
//           {hospitality.map(({ title, img, description, path }, index) => (
//             <div
//               className="relative overflow-hidden transition-all duration-300 cursor-pointer custom-container group rounded-2xl "
//               key={index}
//             >
//               <img
//                 src={img}
//                 alt="Image Alt"
//                 loading="lazy"
//                 className="lg:h-[510px] h-[400px] w-full object-cover object-top rounded-2xl group-hover:scale-105  transition-all duration-300 ease-linear"
//               />
//               <Link to={`/courses/${path}`}>
//                 <div
//                   className={`absolute inset-x-0   bottom-0 px-5 flex flex-col justify-end py-14 h-[70%] bg-gradient-to-t from-[#000] to-transparent gap-7 `}
//                 >
//                   <h3
//                     className={`relative font-normal  text-center  text-2xl md:text-3xl text-white  hover:text-[#fda92f] duration-200 ease-linear transition-colors
//                      }`}
//                   >
//                     {title}
//                   </h3>
//                 </div>
//               </Link>
//             </div>
//           ))}
//         </div>
//       </div>

//       <div className="pb-40 ">
//         <h2 className="relative w-auto text-3xl font-normal text-center text-white uppercase py-7 bg-primary lg:text-5xl md:text-4xl">
//           Placement Parnter
//         </h2>
//         <div className="grid grid-cols-1 gap-10 py-20 md:grid-cols-2 lg:grid-cols-4 padding-xy">
//           {placementPartner.map(({ img, imagAlt, name }, index) => (
//             <div key={index}>
//               <img
//                 src={img}
//                 alt={imagAlt}
//                 loading="lazy"
//                 className=" w-full h-[250px] object-cover rounded-tr-3xl rounded-tl-3xl"
//               />
//               <div className="flex items-center justify-center px-7 h-[90px] bg-secondary rounded-bl-3xl rounded-br-3xl">
//                 <h3 className="text-lg font-light text-white md:text-2xl">
//                   {name}
//                 </h3>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </>
//   );
// };

// export default HospitalityPage;




import { lazy } from "react";
import { Link } from "react-router-dom";
import { hospitality, placementPartner, diplomaCourse } from "../utils/Constant";
import hospitalityGroupImg from "../assets/images/Courses/Hospitality/hospitalityGroupImg.jpg";
import { useMeta } from "../hooks/useMeta";

const Hero = lazy(() => import("../components/common/hero-section/Hero"));

// Reusable Section Title
const SectionTitle = ({ children }) => (
  <h2 className="relative w-auto text-3xl font-bold text-center uppercase lg:text-5xl md:text-4xl text-primary">
    <span className="absolute w-20 h-2 -bottom-3 bg-secondary"></span>
    {children}
  </h2>
);

// Reusable Course Card
const CourseCard = ({ title, img, path }) => (
  <div className="relative overflow-hidden transition-all duration-300 cursor-pointer custom-container group rounded-2xl">
    <img
      src={img}
      alt={title}
      loading="lazy"
      className="lg:h-[500px] h-[400px] w-full object-cover object-bottom rounded-2xl group-hover:scale-105 transition-all duration-300 ease-linear"
    />
    <Link to={`/courses/${path}`}>
      <div className="absolute inset-x-0 bottom-0 px-5 flex flex-col justify-end py-14 h-[70%] bg-gradient-to-t from-[#000] to-transparent gap-7">
        <h3 className="relative font-semibold uppercase text-center text-2xl md:text-3xl text-white hover:text-[#fda92f] duration-200 ease-linear transition-colors">
          {title}
        </h3>
      </div>
    </Link>
  </div>
);

const coursesHeroData = {
  img: hospitalityGroupImg,
  imgAlt: "hospitalityGroupImg",
  title: "Hospitality",
  description:
    "Gain real-world skills in hotel, restaurant, and service management. Learn from experts and build your career in the global hospitality industry.",
};

const HospitalityPage = () => {
  const baseUrl =
    import.meta.env.VITE_CLIENT_ENV === "development"
      ? import.meta.env.VITE_DEVELOPMENT_URL
      : import.meta.env.VITE_PRODUCTION_URL;

  useMeta({
    title: "Hospitality",
    description: coursesHeroData.description,
    canonical: baseUrl,
    ogTitle: "Hospitality",
    ogDescription: coursesHeroData.description,
    ogUrl: baseUrl,
    ogImage: `${baseUrl}/${hospitalityGroupImg}`,
  });

  return (
    <>
      <Hero HeroData={coursesHeroData} />
      {/* Diploma Courses Section */}
      <section className="w-full padding-xy">
        <SectionTitle>Diploma Course</SectionTitle>
        <p className="w-full py-10 mx-auto text-base font-light leading-9 text-center md:w-3/4 md:text-lg">
          Step into the world of hospitality, where every detail transforms into a lasting memory.
          This premier Hospitality Management course is meticulously designed to equip aspiring
          professionals with the skills, knowledge.
        </p>
        <div className="flex flex-wrap justify-center gap-10 lg:gap-20">
          {diplomaCourse.map((course, index) => (
            <CourseCard key={index} {...course} />
          ))}
        </div>
      </section>

      <div className="border-b-[14px] border-primary"></div>
      <div className="border-b-[14px] border-secondary"></div>

      {/* Short Term Courses Section */}
      <section className="w-full padding-xy">
        <SectionTitle>Short term courses (CTEVT, Nepal)</SectionTitle>
        <p className="w-full py-10 mx-auto text-base font-light leading-9 text-center md:w-2/4 md:text-lg">
          Gain practical skills and industry-focused training to become job-ready in just a short span of time.
        </p>
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-2 lg:gap-20">
          {hospitality.map((course, index) => (
            <CourseCard key={index} {...course} />
          ))}
        </div>
      </section>

      {/* Placement Partners Section */}
      <section className="pb-40">
        <h2 className="relative w-auto text-3xl font-bold text-center text-white uppercase py-7 bg-primary lg:text-5xl md:text-4xl">
          Placement Partner
        </h2>
        <div className="grid grid-cols-1 gap-10 py-20 md:grid-cols-2 lg:grid-cols-4 padding-xy">
          {placementPartner.map(({ img, imagAlt, name }, index) => (
            <div key={index}>
              <img
                src={img}
                alt={imagAlt}
                loading="lazy"
                className="w-full h-[250px] object-cover rounded-tr-3xl rounded-tl-3xl"
              />
              <div className="flex items-center justify-center px-7 h-[90px] bg-secondary rounded-bl-3xl rounded-br-3xl">
                <h3 className="text-lg font-semibold text-white md:text-xl">{name}</h3>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
};

export default HospitalityPage;

