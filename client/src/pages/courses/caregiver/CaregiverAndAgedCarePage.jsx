import caregiver from "../../../assets/images/Courses/caregiver/caregiver.jpg";
import Hero from "../../../components/common/hero-section/Hero";
import { FaCheck } from "react-icons/fa";
import { FaFileDownload } from "react-icons/fa";
import { SlCalender } from "react-icons/sl";

const coursesHeroData = {
  img: caregiver,
  title: "Caregiver and Aged Care",
  description:
    "Caregiver training is designed to produce competent human resources equipped with knowledge, skills.",
};

const frontOfficeTableData = [
  { module: "Module 1", title: "Introduction" },
  { module: "Module 2", title: "Occupational Safety and Health" },
  { module: "Module 3", title: "Entrepreneurship Development" },
  { module: "Module 4", title: "Nutrition and Balanced Diet" },
  { module: "Module 5", title: "Personal and Environmental Cleanliness" },
  { module: "Module 6", title: "Management of Elimination" },
  { module: "Module 7", title: "Comfort Management" },
  { module: "Module 8", title: "Exercise and Entertainment Management" },
  {
    module: "Module 9",
    title: "Management of Health Related Equipment and Instruments",
  },
  { module: "Module 10", title: "Psychosocial Assessment" },
  { module: "Module 11", title: "Project Work" },
];

const CaregiverAndAgedCarePage = () => {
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
                    Basic 2 weeks
                  </li>
                </ul>
              </div>

              <a
                className="px-2 py-2 font-light text-white transition-colors duration-300 ease-linear border rounded-xl hover:stroke w-fit bg-primary"
                href="/assets/files/Caregiver-Course-2079.pdf"
                download
              >
                <FaFileDownload className="inline mr-3 text-4xl hover:animate-bounce" />
                Download Course Details
              </a>
            </div>
            <h2 className="mt-4 text-3xl font-normal md:text-5xl text-primary">
              Course Description
            </h2>
            <p className="text-base font-light leading-9 text-justify md:text-lg">
              Caregiver training is a comprehensive program designed to
              cultivate competent individuals capable of fulfilling the demands
              of the caregiving profession. The primary objective is to impart
              knowledge, skills, and attitudes essential for effective
              caregiving. The training encompasses various critical aspects to
              ensure that the trainees are well-rounded and capable of
              addressing diverse needs in different caregiving settings.
            </p>
          </div>
          <h3 className="p-2 mb-4 text-2xl font-normal text-white md:text-3xl bg-primary ">
            Topics Covered During the Training
          </h3>

          <table className="w-full text-left border-collapse md:text-lg">
            <tbody className="text-primary border-[#2b3990]/20 ">
              {frontOfficeTableData.map(({ module, title }, index) => (
                <tr className=" border-[#2b3990]/20 border-b" key={index}>
                  <td className="p-2 py-5">{module}</td>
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

export default CaregiverAndAgedCarePage;
