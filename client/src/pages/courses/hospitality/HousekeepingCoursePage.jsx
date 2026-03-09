import Hero from "../../../components/common/hero-section/Hero";
import { FaCheck } from "react-icons/fa";
import { SlCalender } from "react-icons/sl";

import housekeeping from "../../../assets/images/Courses/House-keeping/housekeeping.jpg";
const coursesHeroData = {
  img: housekeeping,
  title: "Housekeeping Management Course",
  description:
    "This course covers housekeeping operations and management, including cleaning, room setup, equipment use, and departmental coordination.",
};

const housekeepingTableData = [
  { number: 1, topic: "Introduction to Housekeeping" },
  { number: 2, topic: "Personal Grooming, Hygiene and Sanitation" },
  { number: 3, topic: "Housekeeping Terminology" },
  { number: 4, topic: "Guest room & its types" },
  { number: 5, topic: "Guest Room Setup and Presentation" },
  { number: 6, topic: "Handling Special Requests and Services" },
  { number: 7, topic: "Security and Confidentiality" },
  { number: 8, topic: "Knowledge of Cleaning agents & equipment" },
  { number: 9, topic: "Cleaning Techniques and Procedures" },
  { number: 10, topic: "Laundry and Linen Management" },
  { number: 11, topic: "Handling Lost and Found Items" },
  { number: 12, topic: "Forms & Format used in HK" },
  { number: 13, topic: "Health, Safety, and Security" },
];

const HousekeepingCoursePage = () => {
  return (
    <>
      <Hero HeroData={coursesHeroData} />
      <section className="w-full py-14 md:py-20">
        <div className="grid items-center max-w-6xl gap-10 px-5 mx-auto md:px-10 lg:px-20">
          <div className="flex flex-col gap-4 ">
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
            </div>
            <h2 className="mt-4 text-3xl font-normal md:text-5xl text-primary">
              Course Description
            </h2>
            <p className="text-base font-light leading-9 text-justify md:text-lg">
              Designed to provide knowledge and skills in housekeeping
              operations and management, the course covers coordination, layout,
              department organization, cleaning agents, materials, supplies,
              equipment, and various services. It also imparts practical skills
              in cleaning, polishing, room setting and laying, including
              equipment handling.
            </p>
          </div>
          <h3 className="p-2 mb-4 text-2xl font-normal text-white md:text-3xl bg-primary ">
            Topics Covered During the Training
          </h3>

          <table className="w-full text-left border-collapse md:text-lg">
            <tbody className="text-primary border-[#2b3990]/20 ">
              {housekeepingTableData.map(({ number, topic }) => (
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

export default HousekeepingCoursePage;
