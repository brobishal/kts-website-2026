import Hero from "../../../components/common/hero-section/Hero";
import { FaCheck } from "react-icons/fa";
import { SlCalender } from "react-icons/sl";

import foodAndBeverage from "../../../assets/images/Courses/Food-Beverage/foodBeverage.jpg";
const coursesHeroData = {
  img: foodAndBeverage,
  title: "Food & Beverage Service Course",
  description:
    "A course that builds practical skills and knowledge in service, customer care, and dining etiquette for exceptional guest experiences.",
};

const foodAndBeverageTableData = [
  { number: 1, topic: "Introduction to food & beverages" },
  { number: 2, topic: "Hygiene and Sanitation" },
  { number: 3, topic: "F&B Service Terminology" },
  { number: 4, topic: "Guest Interaction and Communication Skills" },
  { number: 5, topic: "Customer Service and Service Recovery Techniques" },
  { number: 6, topic: "Types of F&B Services and Equipment" },
  { number: 7, topic: "Outlets of F&B" },
  { number: 8, topic: "Preliminary Preparation of F&B" },
  { number: 9, topic: "Dining Room Operations" },
  { number: 10, topic: "Etiquette and Professionalism" },
  { number: 11, topic: "Food and Beverage Knowledge" },
  { number: 12, topic: "Guest Billing and Payment Systems" },
];

const FBServiceCoursePage = () => {
  return (
    <>
      <Hero HeroData={coursesHeroData} />
      <section className="w-full py-14 md:py-20">
        <div className="grid items-center max-w-6xl gap-10 px-5 mx-auto md:px-10 lg:px-20">
          <div className="flex flex-col gap-4 ">
            {/* <h2 className="relative text-3xl font-normal text-black uppercase md:text-5xl">
                   Basic and Advanced Cookery Course
                 </h2> */}
            <div className="flex flex-col items-center mt-2 gap-7 md:justify-between md:flex-row">
              <div className="flex flex-col gap-2 md:gap-4">
                <span className="flex items-center gap-4 px-3 py-2 text-base font-light text-primary md:text-lg">
                  <SlCalender className="text-3xl text-secondary" />
                  Duration
                </span>
                <ul className="flex border-1 rounded-l-xl border-primary">
                  <li className="px-3 py-2 text-base font-light text-primary md:text-lg w-fit">
                    2 weeks
                  </li>
                </ul>
              </div>
              {/* <a
                className="px-2 py-2 font-light transition-colors duration-300 ease-linear border text-primary rounded-xl hover:stroke w-fit border-primary"
                href="/assets/file/Certificate-III-in-Individual-Support-Ageing-and-Disability_022025.pdf"
                download
              >
                <FaFileDownload className="inline mr-3 text-4xl hover:animate-bounce" />
                Download Course Details
              </a> */}
            </div>
            <h2 className="mt-4 text-3xl font-normal md:text-5xl text-primary">
              Course Description
            </h2>
            <p className="text-base font-light leading-9 text-justify md:text-lg">
              A well-structured course focused to equip students with the
              essential knowledge and practical skills required for delivering
              exceptional dining experiences. It covers a wide range of topics,
              from understanding customer needs and preferences to mastering the
              art of service etiquette and beverage knowledge.
            </p>
          </div>
          <h3 className="p-2 mb-4 text-2xl font-normal text-white md:text-3xl bg-primary ">
            Topics Covered During the Training
          </h3>

          <table className="w-full text-left border-collapse md:text-lg">
            <tbody className="text-primary border-[#2b3990]/20 ">
              {foodAndBeverageTableData.map(({ number, topic }) => (
                <tr className=" border-[#2b3990]/20 border-b">
                  <td className="p-2 py-5">{number}</td>
                  <td className="p-2 py-5">{topic}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <div>
            <h3 className="p-2 mb-4 text-2xl font-normal text-white md:text-3xl bg-primary ">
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
    </>
  );
};

export default FBServiceCoursePage;
