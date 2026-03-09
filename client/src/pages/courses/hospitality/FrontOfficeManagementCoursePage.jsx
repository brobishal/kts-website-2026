import frontOffice from "../../../assets/images/Courses/Front-Office/frontOffice.jpg";
import Hero from "../../../components/common/hero-section/Hero";
import { FaCheck } from "react-icons/fa";
import { SlCalender } from "react-icons/sl";

const coursesHeroData = {
  img: frontOffice,
  title: "Front Office Management Course",
  description:
    "This course covering key duties, skills, and professional conduct needed for front office role.",
};

const frontOfficeTableData = [
  { number: 1, topic: "Introduction to Front Office Management" },
  { number: 2, topic: "Hygiene and Sanitation" },
  { number: 3, topic: "Front office Terminology" },
  { number: 4, topic: "Professional Appearance" },
  { number: 5, topic: "Knowledge of Guest cycle" },
  { number: 6, topic: "Front Office Software and Technology" },
  { number: 7, topic: "Receive and Process Guest Reservation" },
  { number: 8, topic: "Importance and Process of Registration" },
  { number: 9, topic: "Handling Guest Complaints and Feedback" },
  { number: 10, topic: "Check in & Check Out Procedure" },
  { number: 11, topic: "Knowledge of Handling & Delivering Sundry service" },
  { number: 12, topic: "Designing room rate & meal plan" },
  { number: 13, topic: "Hotel Safety & Security" },
];

const FrontOfficeCoursePage = () => {
  return (
    <div className="">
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
              {frontOfficeTableData.map(({ number, topic }) => (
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
    </div>
  );
};

export default FrontOfficeCoursePage;
