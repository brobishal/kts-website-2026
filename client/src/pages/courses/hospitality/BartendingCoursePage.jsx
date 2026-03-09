import Hero from "../../../components/common/hero-section/Hero";
import { FaCheck } from "react-icons/fa";
import { FaFileDownload } from "react-icons/fa";
import bartending from "../../../assets/images/Courses/Bartending/bartending.jpg";
import { SlCalender } from "react-icons/sl";

const coursesHeroData = {
  img: bartending,
  title: "Basic and Advanced Bartending Course",
  description:
    "The Basic and Advanced Bartending Course builds core and advanced skills in drink mixing, service, and bar operations for aspiring professionals.",
};

const bartendingTableData = [
  { id: 1, title: "Understand the Hospitality Industry" },
  { id: 2, title: "Hygiene and Sanitation" },
  { id: 3, title: "Bartending Terminology" },
  { id: 4, title: "Bar Equipment and Techniques" },
  { id: 5, title: "Understanding Alcoholic Beverages" },
  { id: 6, title: "Cocktail History and Culture" },
  { id: 7, title: "Beverage Service and Customer Interaction" },
  { id: 8, title: "Cocktail and Mixed Drinks Categories" },
  { id: 9, title: "Cocktail Creation and Development" },
  { id: 10, title: "Types of Spirits" },
  { id: 11, title: "Understanding Liqueurs, Apéritif & Digestifs" },
  { id: 12, title: "Bar Design and Ambiance" },
  { id: 13, title: "Bar Management" },
];

const BartendingCoursePage = () => {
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
                  <li className="px-3 py-2 text-base font-light text-primary border-r-1 md:text-lg w-fit">
                   Basic : 2 weeks
                  </li>
                     <li className="px-3 py-2 text-base font-light text-primary md:text-lg w-fit">
                    Advance : 4 weeks
                  </li>
                </ul>
              </div>
              {/* 
              <a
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
              This course will provide insight into the front office areas,
              personnel duties & responsibilities. It covers all the fundamental
              skills, knowledge & attitude required to work in the front office.
            </p>
          </div>
          <h3 className="p-2 mb-4 text-2xl font-normal text-white md:text-3xl bg-primary ">
            Topics Covered During the Training
          </h3>
          <table className="w-full text-left border-collapse md:text-lg">
            <tbody className="text-primary border-[#2b3990]/20 ">
              {bartendingTableData.map(({ id, title }) => (
                <tr className=" border-[#2b3990]/20 border-b">
                  <td className="p-2 py-5">{id}</td>
                  <td className="p-2 py-5">{title}</td>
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

export default BartendingCoursePage;
