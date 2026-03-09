// import Hero from "../../../components/common/hero-section/Hero";
// import { FaCheck } from "react-icons/fa";
// import barista from "../../../assets/images/Courses/Barista/barista.jpg";

// import { useMeta } from "../../../hooks/useMeta";
// import { SlCalender } from "react-icons/sl";

// const coursesHeroData = {
//   img: barista,
//   title: "Basic and Advanced Barista Course",
//   description:
//     "The Barista Course trains coffee enthusiasts to become skilled professionals, covering everything from bean to cup to craft quality coffee beverages.",
// };

// const baristaTableData = [
//   { number: 1, topic: "Introduction to Barista and Coffee" },
//   { number: 2, topic: "Occupational Health and Safety" },
//   { number: 3, topic: "Hygiene and Nutrition" },
//   { number: 4, topic: "Barista Terminology" },
//   { number: 5, topic: "Communication in the Workplace" },
//   { number: 6, topic: "Entrepreneurship Development" },
//   { number: 7, topic: "Hot/Cold Beverage Preparation" },
//   { number: 8, topic: "Food/Pastry Handling" },
//   { number: 9, topic: "Pre-opening/Closing Activities" },
//   { number: 10, topic: "Cafe in/out cleaning" },
//   { number: 11, topic: "Maintenance of Machines/Equipment" },
//   { number: 12, topic: "Knowledge of Tools and Equipment" },
// ];

// const BaristaCoursePage = () => {
//   useMeta({
//     title: "Basic and Advanced Barista Course",
//     description:
//       "The Barista Course trains coffee enthusiasts to become skilled professionals, covering everything from bean to cup to craft quality coffee beverages.",
//     canonical: `${import.meta.env.VITE_CLIENT_ENV === "development"
//         ? `${import.meta.env.VITE_DEVELOPMENT_URL}/barista`
//         : `${import.meta.env.VITE_PRODUCTION_URL}/barista`
//       }`,
//     ogTitle: "Contact",
//     ogDescription:
//       "Grow your skills with our practical courses designed for today's world. Whether you're starting your career or leveling up, KTS Nepal has learning paths to help you succeed..",
//     ogUrl: `${import.meta.env.VITE_CLIENT_ENV === "development"
//         ? `${import.meta.env.VITE_DEVELOPMENT_URL}/barista`
//         : `${import.meta.env.VITE_PRODUCTION_URL}/barista`
//       }`,
//     ogImage: `${import.meta.env.VITE_CLIENT_ENV === "development"
//         ? `${import.meta.env.VITE_DEVELOPMENT_URL}/${barista}`
//         : `${import.meta.env.VITE_PRODUCTION_URL}/${barista}`
//       }`,
//   });

//   return (
//     <div className="">
//       <Hero HeroData={coursesHeroData} />
//       <section className="w-full py-14 md:py-20">
//         <div className="grid items-center max-w-6xl gap-10 px-5 mx-auto md:px-10 lg:px-20">
//           <div className="flex flex-col gap-4 ">
//             {/* <h2 className="relative text-3xl font-normal text-black uppercase md:text-5xl">
//                   Basic and Advanced Cookery Course
//                 </h2> */}
//             <div className="flex flex-col items-center mt-2 gap-7 md:justify-between md:flex-row">
//               <div className="flex flex-col gap-2 md:gap-4">
//                 <span className="flex items-center gap-4 px-3 py-2 text-base font-light text-primary md:text-lg">
//                   <SlCalender className="text-3xl text-secondary" />
//                   Duration
//                 </span>
//                 <ul className="flex border-1 rounded-l-xl border-primary">
//                   <li className="px-3 py-2 text-base font-light border-r-1 text-primary md:text-lg w-fit">
//                     Basic : 2 weeks
//                   </li>
//                   <li className="px-3 py-2 text-base font-light text-primary md:text-lg rounded-xl w-fit">
//                     Advance : 4 Weeks
//                   </li>
//                 </ul>
//               </div>

//               {/* <a
//                 className="px-2 py-2 font-light transition-colors duration-300 ease-linear border text-primary rounded-xl hover:stroke w-fit border-primary"
//                 href="/assets/file/Certificate-III-in-Individual-Support-Ageing-and-Disability_022025.pdf"
//                 download
//               >
//                 <FaFileDownload className="inline mr-3 text-4xl hover:animate-bounce" />
//                 Download Course Details
//               </a> */}
//             </div>
//             <h2 className="mt-4 text-3xl font-normal md:text-5xl text-primary">
//               Course Description
//             </h2>
//             <p className="text-base font-light leading-9 text-justify md:text-lg">
//               Our Barista Course is designed to transform coffee enthusiasts
//               into skilled professionals. This immersive program offers a
//               comprehensive exploration of coffee, from bean to cup, equipping
//               students with the expertise to craft exceptional coffee beverages.
//             </p>
//           </div>
//           <h3 className="p-2 mb-4 text-2xl font-normal text-white md:text-3xl bg-primary ">
//             Topics Covered During the Training
//           </h3>

//           <table className="w-full text-left border-collapse md:text-lg">
//             <tbody className="text-primary border-[#2b3990]/20 ">
//               {baristaTableData.map(({ number, topic }) => (
//                 <tr className=" border-[#2b3990]/20 border-b">
//                   <td className="p-2 py-5">{number}</td>
//                   <td className="p-2 py-5">{topic}</td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//           <div>
//             <h3 className="p-2 mb-4 text-2xl font-normal text-white md:text-3xl bg-primary ">
//               Evaluation Methods - Weekly / Monthly
//             </h3>
//             <ul className="flex flex-col gap-4 font-light mt-7 md:text-lg">
//               <li>
//                 <FaCheck className="inline mr-2 text-primary" />
//                 Written Assessment
//               </li>
//               <li>
//                 <FaCheck className="inline mr-2 text-primary" />
//                 Practical Assessment
//               </li>
//               <li>
//                 <FaCheck className="inline mr-2 text-primary" />
//                 Final Exam (Practical & Viva)
//               </li>
//             </ul>
//           </div>
//         </div>
//       </section>
//     </div>
//   );
// };

// export default BaristaCoursePage;


import Hero from "../../../components/common/hero-section/Hero";
import { FaCheck } from "react-icons/fa";
import { SlCalender } from "react-icons/sl";
import barista from "../../../assets/images/Courses/Barista/barista.jpg";
import { useMeta } from "../../../hooks/useMeta";

const coursesHeroData = {
  img: barista,
  title: "Basic and Advanced Barista Course",
  description:
    "The Barista Course trains coffee enthusiasts to become skilled professionals, covering everything from bean to cup to craft quality coffee beverages.",
};

const baristaTableData = [
  { number: 1, topic: "Introduction to Barista and Coffee" },
  { number: 2, topic: "Occupational Health and Safety" },
  { number: 3, topic: "Hygiene and Nutrition" },
  { number: 4, topic: "Barista Terminology" },
  { number: 5, topic: "Communication in the Workplace" },
  { number: 6, topic: "Entrepreneurship Development" },
  { number: 7, topic: "Hot/Cold Beverage Preparation" },
  { number: 8, topic: "Food/Pastry Handling" },
  { number: 9, topic: "Pre-opening/Closing Activities" },
  { number: 10, topic: "Cafe in/out cleaning" },
  { number: 11, topic: "Maintenance of Machines/Equipment" },
  { number: 12, topic: "Knowledge of Tools and Equipment" },
];

const BaristaCoursePage = () => {
  const canonicalUrl = `${
    import.meta.env.VITE_CLIENT_ENV === "development"
      ? `${import.meta.env.VITE_DEVELOPMENT_URL}/barista`
      : `${import.meta.env.VITE_PRODUCTION_URL}/barista`
  }`;

  const ogImageUrl = `${
    import.meta.env.VITE_CLIENT_ENV === "development"
      ? `${import.meta.env.VITE_DEVELOPMENT_URL}/${barista}`
      : `${import.meta.env.VITE_PRODUCTION_URL}/${barista}`
  }`;

  useMeta({
    title: "Basic and Advanced Barista Course",
    description:
      "The Barista Course trains coffee enthusiasts to become skilled professionals, covering everything from bean to cup to craft quality coffee beverages.",
    canonical: canonicalUrl,
    ogTitle: "Contact",
    ogDescription:
      "Grow your skills with our practical courses designed for today's world. Whether you're starting your career or leveling up, KTS Nepal has learning paths to help you succeed..",
    ogUrl: canonicalUrl,
    ogImage: ogImageUrl,
  });

  return (
    <div>
      <Hero HeroData={coursesHeroData} />

      <section className="w-full py-14 md:py-20">
        <div className="grid items-center max-w-6xl gap-10 px-5 mx-auto md:px-10 lg:px-20">
          <div className="flex flex-col gap-4">
            <div className="flex flex-col items-center mt-2 gap-7 md:justify-between md:flex-row">
              <div className="flex flex-col gap-2 md:gap-4">
                <span className="flex items-center gap-4 px-3 py-2 text-base font-light text-primary md:text-lg">
                  <SlCalender className="text-3xl text-secondary" />
                  Duration
                </span>
                <ul className="flex border-1 rounded-l-xl border-primary">
                  <li className="px-3 py-2 text-base font-light border-r-1 text-primary md:text-lg w-fit">
                    Basic : 2 weeks
                  </li>
                  <li className="px-3 py-2 text-base font-light text-primary md:text-lg rounded-xl w-fit">
                    Advance : 4 Weeks
                  </li>
                </ul>
              </div>
            </div>

            <h2 className="mt-4 text-3xl font-normal md:text-5xl text-primary">
              Course Description
            </h2>
            <p className="text-base font-light leading-9 text-justify md:text-lg">
              Our Barista Course is designed to transform coffee enthusiasts into skilled professionals. 
              This immersive program offers a comprehensive exploration of coffee, from bean to cup, 
              equipping students with the expertise to craft exceptional coffee beverages.
            </p>
          </div>

          <h3 className="p-2 mb-4 text-2xl font-normal text-white md:text-3xl bg-primary">
            Topics Covered During the Training
          </h3>

          <table className="w-full text-left border-collapse md:text-lg">
            <tbody className="text-primary border-[#2b3990]/20">
              {baristaTableData.map(({ number, topic }) => (
                <tr key={number} className="border-[#2b3990]/20 border-b">
                  <td className="p-2 py-5">{number}</td>
                  <td className="p-2 py-5">{topic}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <div>
            <h3 className="p-2 mb-4 text-2xl font-normal text-white md:text-3xl bg-primary">
              Evaluation Methods - Weekly / Monthly
            </h3>
            <ul className="flex flex-col gap-4 font-light mt-7 md:text-lg">
              <li>
                <FaCheck className="inline mr-2 text-primary" />
                Written Assessment
              </li>
              <li>
                <FaCheck className="inline mr-2 text-primary" />
                Practical Assessment
              </li>
              <li>
                <FaCheck className="inline mr-2 text-primary" />
                Final Exam (Practical & Viva)
              </li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
};

export default BaristaCoursePage;

