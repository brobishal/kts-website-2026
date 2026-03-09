// import Hero from "../../../components/common/hero-section/Hero";
// import bakery from "../../../assets/images/Courses/Bakery/bakery.jpg";
// import { FaCheck } from "react-icons/fa";
// import { SlCalender } from "react-icons/sl";

// const coursesHeroData = {
//   img: bakery,
//   title: "Basic and Advanced Bakery Course",
//   description:
//     "The Basic and Advanced Bakery Course offers a comprehensive blend of theory and hands-on training, building essential skills, advanced techniques, and industry knowledge for the evolving baking sector.",
// };

//  const bakeryTableData = [
//   { number: 1, topic: "Introduction to Bakery" },
//   { number: 2, topic: "Occupational Health and Safety" },
//   { number: 3, topic: "Hygiene and Nutrition" },
//   { number: 4, topic: "Bakery Terminology and Communication" },
//   { number: 5, topic: "Knowledge of Ingredients, Tools and Equipment" },
//   { number: 6, topic: "Fundamental Baking Techniques" },
//   { number: 7, topic: "Types of Bread Making" },
//   { number: 8, topic: "Techniques for Preparing Pastry and Pies" },
//   {
//     number: 9,
//     topic:
//       "Techniques for Baking Cookies, Cupcakes, Croissants, Muffins, Scones, and Tartlets",
//   },
//   { number: 10, topic: "Classic and Modern Cake Making" },
//   { number: 11, topic: "Special Occasion Baking Techniques" },
//   { number: 12, topic: "Presentation and Decoration" },
//   { number: 13, topic: "Recipe Development and Product Costing" },
//   { number: 14, topic: "Customer Service and Bakery Business Essentials" },
// ];

// const BakeryCoursePage = () => {
//   return (
//     <div className="">
//       <Hero HeroData={coursesHeroData} />
//       <section className="w-full py-14 md:py-20">
//         <div className="grid items-center max-w-6xl gap-10 px-5 mx-auto md:px-10 lg:px-20">
//           <div className="flex flex-col gap-4 ">
//             {/* <h2 className="relative text-3xl font-normal text-black uppercase md:text-5xl">
//               Basic and Advanced Cookery Course
//             </h2> */}
//             <div className="flex flex-col items-center mt-2 gap-7 md:justify-between md:flex-row">
//               <div className="flex flex-col gap-2 md:gap-4">
//                 <span className="flex items-center gap-4 px-3 py-2 text-base font-light text-primary md:text-lg">
//                   <SlCalender className="text-3xl text-secondary" />
//                   Duration
//                 </span>
//                 <ul className="flex border-1 rounded-l-xl border-primary">
//                   <li className="px-3 py-2 text-base font-light border-r-1 text-primary md:text-lg w-fit">
//                     Basic : 4 weeks
//                   </li>
//                   <li className="px-3 py-2 text-base font-light text-primary md:text-lg rounded-xl w-fit">
//                     Advance : 3 Months
//                   </li>
//                 </ul>
//               </div>
//             </div>
//             <h2 className="mt-4 text-3xl font-normal md:text-5xl text-primary">
//               Course Description
//             </h2>
//             <p className="text-base font-light leading-9 text-justify md:text-lg">
//               Designed to meet the dynamic and growing needs of the baking
//               industry, our <strong>Basic and Advanced Bakery Course</strong>{" "}
//               provides a comprehensive and immersive learning journey. This
//               expertly crafted program blends core theoretical knowledge with
//               intensive hands-on practice, empowering learners to develop
//               essential baking skills, refine advanced techniques, and gain a
//               strong understanding of industry standards, trends, and
//               professional workflows.
//             </p>
//           </div>
//           <h3 className="p-2 mb-4 text-2xl font-normal text-white md:text-3xl bg-primary ">
//             Topics Covered During the Training
//           </h3>

//           <table className="w-full text-left border-collapse md:text-lg">
//             <tbody className="text-primary border-[#2b3990]/20 ">
//               {bakeryTableData.map(({ number, topic }) => (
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

// export default BakeryCoursePage;



import { lazy, Suspense } from "react";
import { FaCheck } from "react-icons/fa";
import { SlCalender } from "react-icons/sl";
import bakery from "../../../assets/images/Courses/Bakery/bakery.jpg";
import HeroSkeleton from "../../../components/common/skeleton/HeroSkeleton";

const Hero = lazy(() => import("../../../components/common/hero-section/Hero"));

const coursesHeroData = {
  img: bakery,
  title: "Basic and Advanced Bakery Course",
  description:
    "The Basic and Advanced Bakery Course offers a comprehensive blend of theory and hands-on training, building essential skills, advanced techniques, and industry knowledge for the evolving baking sector.",
};

const bakeryTableData = [
  { number: 1, topic: "Introduction to Bakery" },
  { number: 2, topic: "Occupational Health and Safety" },
  { number: 3, topic: "Hygiene and Nutrition" },
  { number: 4, topic: "Bakery Terminology and Communication" },
  { number: 5, topic: "Knowledge of Ingredients, Tools and Equipment" },
  { number: 6, topic: "Fundamental Baking Techniques" },
  { number: 7, topic: "Types of Bread Making" },
  { number: 8, topic: "Techniques for Preparing Pastry and Pies" },
  {
    number: 9,
    topic:
      "Techniques for Baking Cookies, Cupcakes, Croissants, Muffins, Scones, and Tartlets",
  },
  { number: 10, topic: "Classic and Modern Cake Making" },
  { number: 11, topic: "Special Occasion Baking Techniques" },
  { number: 12, topic: "Presentation and Decoration" },
  { number: 13, topic: "Recipe Development and Product Costing" },
  { number: 14, topic: "Customer Service and Bakery Business Essentials" },
];

const BakeryCoursePage = () => {
  return (
    <div>
      <Suspense fallback={<HeroSkeleton />}>
        <Hero HeroData={coursesHeroData} />
      </Suspense>

      <section className="w-full py-14 md:py-20">
        <div className="grid items-center max-w-6xl gap-10 px-5 mx-auto md:px-10 lg:px-20">
          {/* Duration */}
          <div className="flex flex-col items-center mt-2 gap-7 md:justify-between md:flex-row">
            <div className="flex flex-col gap-2 md:gap-4">
              <span className="flex items-center gap-4 px-3 py-2 text-base font-light text-primary md:text-lg">
                <SlCalender className="text-3xl text-secondary" />
                Duration
              </span>
              <ul className="flex border-1 rounded-l-xl border-primary">
                <li className="px-3 py-2 text-base font-light border-r-1 text-primary md:text-lg w-fit">
                  Basic : 4 weeks
                </li>
                <li className="px-3 py-2 text-base font-light text-primary md:text-lg rounded-xl w-fit">
                  Advance : 3 Months
                </li>
              </ul>
            </div>
          </div>

          {/* Course Description */}
          <h2 className="mt-4 text-3xl font-normal md:text-5xl text-primary">
            Course Description
          </h2>
          <p className="text-base font-light leading-9 text-justify md:text-lg">
            Designed to meet the dynamic and growing needs of the baking industry, our{" "}
            <strong>Basic and Advanced Bakery Course</strong> provides a comprehensive and immersive
            learning journey. This expertly crafted program blends core theoretical knowledge with
            intensive hands-on practice, empowering learners to develop essential baking skills, refine
            advanced techniques, and gain a strong understanding of industry standards, trends, and
            professional workflows.
          </p>

          {/* Topics */}
          <h3 className="p-2 mb-4 text-2xl font-normal text-white md:text-3xl bg-primary">
            Topics Covered During the Training
          </h3>
          <table className="w-full text-left border-collapse md:text-lg">
            <tbody className="text-primary border-[#2b3990]/20">
              {bakeryTableData.map(({ number, topic }) => (
                <tr key={number} className="border-[#2b3990]/20 border-b">
                  <td className="p-2 py-5">{number}</td>
                  <td className="p-2 py-5">{topic}</td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Evaluation Methods */}
          <div>
            <h3 className="p-2 mb-4 text-2xl font-normal text-white md:text-3xl bg-primary">
              Evaluation Methods - Weekly / Monthly
            </h3>
            <ul className="flex flex-col gap-4 font-light mt-7 md:text-lg">
              {["Written Assessment", "Practical Assessment", "Final Exam (Practical & Viva)"].map(
                (item, index) => (
                  <li key={index}>
                    <FaCheck className="inline mr-2 text-primary" />
                    {item}
                  </li>
                )
              )}
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
};

export default BakeryCoursePage;
