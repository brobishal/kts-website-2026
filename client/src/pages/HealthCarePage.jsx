// import { lazy, Suspense } from "react";
// import { Link } from "react-router-dom";
// import caregiver from "../assets/images/Courses/caregiver.jpg";
// import HeroSkeleton from "../components/common/skeleton/HeroSkeleton";
// const Hero = lazy(() => import("../components/common/hero-section/Hero"));
// import { caregiverCourse } from "../utils/Constant";
// import { useMeta } from "../hooks/useMeta";

// const coursesHeroData = {
//   img: caregiver,
//   title: "Healthcare",
//   description:
//     "Get certified to support the elderly and disabled with practical skills through Certificate III in Individual Support (Ageing & Disability).",
// };

// const HealthCarePage = () => {
//   useMeta({
//     title: "HealthCare",
//     description:
//       "Get certified to support the elderly and disabled with practical skills through Certificate III in Individual Support (Ageing & Disability).",
//     canonical: `${
//       import.meta.env.VITE_CLIENT_ENV === "development"
//         ? `${import.meta.env.VITE_DEVELOPMENT_URL}`
//         : `${import.meta.env.VITE_PRODUCTION_URL}`
//     }`,
//     ogTitle: "HealthCare",
//     ogDescription:
//       "Get certified to support the elderly and disabled with practical skills through Certificate III in Individual Support (Ageing & Disability).",
//     ogUrl: `${
//       import.meta.env.VITE_CLIENT_ENV === "development"
//         ? `${import.meta.env.VITE_DEVELOPMENT_URL}`
//         : `${import.meta.env.VITE_PRODUCTION_URL}`
//     }`,
//     ogImage: `${
//       import.meta.env.VITE_CLIENT_ENV === "development"
//         ? `${import.meta.env.VITE_DEVELOPMENT_URL}/${caregiver}`
//         : `${import.meta.env.VITE_PRODUCTION_URL}/${caregiver}`
//     }`,
//   });
//   return (
//     <div>
//       <Suspense fallback={<HeroSkeleton />}>
//         <Hero HeroData={coursesHeroData} />
//       </Suspense>
//       <div className="w-full mb-15 padding-xy">
//         <h2 className="relative w-auto text-3xl font-normal text-center uppercase lg:text-5xl md:text-4xl text-primary">
//           <span className="absolute w-20 h-2 -bottom-3 bg-secondary"></span>
//           Certificate Course
//         </h2>
//         <p className="w-full py-10 mx-auto text-base font-light leading-9 text-center md:w-3/4 md:text-lg">
//           Caregiver training is designed to produce competent human resources
//           equipped with knowledge, skills and attitudes related to the
//           caregiving occupation. Certificate III in individual Support course
//           boosts skills in providing personalized care to the elderly in
//           community and residential setting, addressing aging and
//           disability-related needs with high-quality support and compassion.
//         </p>
//         <div className="grid grid-cols-1 gap-10 xl:px-40 lg:gap-20 md:grid-cols-2">
//           {caregiverCourse.map(
//             ({ title, img, imgAlt, description, path }, index) => (
//               <div
//                 className="relative overflow-hidden transition-all duration-300 cursor-pointer custom-container group rounded-2xl "
//                 key={index}
//               >
//                 <img
//                   src={img}
//                   alt={imgAlt}
//                   loading="lazy"
//                   className="md:h-[520px] h-[450px] w-full object-cover object-bottom rounded-2xl group-hover:scale-105  transition-all duration-300 ease-linear"
//                 />
//                 <Link to={`/courses/${path}`}>
//                   <div
//                     className={`absolute inset-x-0   bottom-0 px-5 flex flex-col justify-end py-14   h-[60%] bg-gradient-to-t from-[#000] to-transparent gap-7 `}
//                   >
//                                <h3
//                     className={`relative font-normal  text-center  text-2xl md:text-3xl text-white  hover:text-[#fda92f] duration-200 ease-linear transition-colors
//                      }`}
//                   >
//                       {title}
//                       {/* <span className="absolute left-0 w-[7%] h-2 -bottom-4 bg-secondary"></span> */}
//                     </h3>
//                     {/* <p className="text-base font-light leading-8 text-white md:text-lg">
//                       {description}
//                     </p> */}
//                   </div>
//                 </Link>
//               </div>
//             )
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default HealthCarePage;


import { lazy, Suspense } from "react";
import { Link } from "react-router-dom";
import caregiver from "../assets/images/Courses/caregiver.jpg";
import HeroSkeleton from "../components/common/skeleton/HeroSkeleton";
import { caregiverCourse } from "../utils/Constant";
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
const CourseCard = ({ title, img, imgAlt, path }) => (
  <div className="relative overflow-hidden transition-all duration-300 cursor-pointer custom-container group rounded-2xl">
    <img
      src={img}
      alt={imgAlt}
      loading="lazy"
      className="md:h-[520px] h-[450px] w-full object-cover object-bottom rounded-2xl group-hover:scale-105 transition-all duration-300 ease-linear"
    />
    <Link to={`/courses/${path}`}>
      <div className="absolute inset-x-0 bottom-0 px-5 flex flex-col justify-end py-14 h-[60%] bg-gradient-to-t from-[#000] to-transparent gap-7">
        <h3 className="relative font-semibold uppercase text-center text-2xl md:text-3xl text-white hover:text-[#fda92f] duration-200 ease-linear transition-colors">
          {title}
        </h3>
      </div>
    </Link>
  </div>
);

const coursesHeroData = {
  img: caregiver,
  title: "Healthcare",
  description:
    "Get certified to support the elderly and disabled with practical skills through Certificate III in Individual Support (Ageing & Disability).",
};

const HealthCarePage = () => {
  const baseUrl =
    import.meta.env.VITE_CLIENT_ENV === "development"
      ? import.meta.env.VITE_DEVELOPMENT_URL
      : import.meta.env.VITE_PRODUCTION_URL;

  useMeta({
    title: "HealthCare",
    description: coursesHeroData.description,
    canonical: baseUrl,
    ogTitle: "HealthCare",
    ogDescription: coursesHeroData.description,
    ogUrl: baseUrl,
    ogImage: `${baseUrl}/${caregiver}`,
  });

  return (
    <div>
      <Suspense fallback={<HeroSkeleton />}>
        <Hero HeroData={coursesHeroData} />
      </Suspense>

      <section className="w-full mb-15 padding-xy">
        <SectionTitle>Certificate Course</SectionTitle>
        <p className="w-full py-10 mx-auto text-base font-light leading-9 text-center md:w-3/4 md:text-lg">
          Caregiver training is designed to produce competent human resources equipped with knowledge,
          skills and attitudes related to the caregiving occupation. Certificate III in Individual
          Support course boosts skills in providing personalized care to the elderly in community and
          residential settings, addressing aging and disability-related needs with high-quality support
          and compassion.
        </p>

        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:gap-20">
          {caregiverCourse.map((course, index) => (
            <CourseCard key={index} {...course} />
          ))}
        </div>
      </section>
    </div>
  );
};

export default HealthCarePage;

