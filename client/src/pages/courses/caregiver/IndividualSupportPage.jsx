import Hero from "../../../components/common/hero-section/Hero";
import angeingAndDisability from "../../../assets/images/Courses/caregiver/ageing-and-disability.jpg";
import { SlCalender } from "react-icons/sl";

import { FaCheck } from "react-icons/fa";
import { FaFileDownload } from "react-icons/fa";
const coursesHeroData = {
  img: angeingAndDisability,
  title: "Certificate III in Individual Support (Ageing and Disability)",
  description:
    "Certificate III in Individual Support (Ageing and Disability) prepares students to provide personalized care for the elderly and people with disabilities in community or residential settings.",
};

const IndividualSupportTableData = [
  { unitCode: "CHCCCS031", unitTitle: "Provide individualised support" },
  {
    unitCode: "CHCCCS038",
    unitTitle: "Facilitate the empowerment of people receiving support",
  },
  { unitCode: "CHCCCS040", unitTitle: "Support independence and well being" },
  { unitCode: "CHCCCS041", unitTitle: "Recognise healthy body systems" },
  {
    unitCode: "CHCCOM005",
    unitTitle: "Communicate and work in health or community services",
  },
  { unitCode: "CHCLEG001", unitTitle: "Work legally and ethically" },
  { unitCode: "CHCDIV001", unitTitle: "Work with diverse people" },
  {
    unitCode: "HLTWHS002",
    unitTitle: "Follow safe work practices for direct client care",
  },
  {
    unitCode: "HLTINF006",
    unitTitle:
      "Apply basic principles and practices of infection prevention and control",
  },
  {
    unitCode: "CHCAGE011",
    unitTitle: "Provide support to people living with dementia",
  },
  { unitCode: "CHCAGE013", unitTitle: "Work effectively in aged care" },
  {
    unitCode: "CHCPAL003",
    unitTitle: "Deliver care services using a palliative approach",
  },
  {
    unitCode: "CHCDIS011",
    unitTitle:
      "Contribute to ongoing skills development using a strengths-based approach",
  },
  {
    unitCode: "CHCDIS012",
    unitTitle: "Support community participation and social inclusion",
  },
  {
    unitCode: "CHCDIS020",
    unitTitle: "Work effectively in disability support",
  },
];

const CaregiverPage = () => {
  return (
    <div className="">
      <Hero HeroData={coursesHeroData} />
      <section className="w-full py-14 md:py-20">
        <div className="grid items-center max-w-6xl gap-10 px-5 mx-auto md:px-10 lg:px-20">
          <div className="flex flex-col gap-4 ">
            <div className="flex flex-col items-center justify-start mt-2 gap-7 md:justify-between md:flex-row">
              <div className="flex flex-col gap-2 md:gap-4">
                <span className="flex items-center gap-4 px-3 py-2 text-base font-light text-primary md:text-lg">
                  <SlCalender className="text-3xl text-secondary" />
                  Duration
                </span>
                <ul className="flex border-1 rounded-l-xl border-primary">
                  <li className="px-3 py-2 text-base font-light border-r-1 text-primary md:text-lg w-fit">
                    Basic 4 weeks
                  </li>
                  <li className="px-3 py-2 text-base font-light text-primary md:text-lg rounded-xl w-fit">
                    Advance 3 Months
                  </li>
                </ul>
              </div>

              <a
                className="px-2 py-2 font-light transition-colors duration-300 ease-linear border text-primary rounded-xl hover:stroke w-fit border-primary"
                href="/assets/files/Certificate-III-in-Individual-Support-Ageing-and-Disability_112023_Inno.pdf"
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
              This Australian-certified program, in collaboration with Kathmandu
              Technical School and in partnership with Crown Institute of
              Business and Technology, is tailored to enhance your skills in
              providing physical and emotional support to the elderly. It
              mirrors the roles of care workers in community and residential
              settings, where personalized plans are crafted to assist
              individuals dealing with aging or disability-related issues.
              Through this course, you’ll apply technical, theoretical, and
              procedural knowledge to deliver exemplary support and care to
              vulnerable seniors.
            </p>
          </div>
          <h3 className="p-2 mb-4 text-2xl font-normal text-white md:text-3xl bg-primary ">
            Topics Covered During the Training
          </h3>

          <table className="w-full text-left border-collapse md:text-lg">
            <tbody className="text-primary border-[#2b3990]/20 ">
              {IndividualSupportTableData.map(({ unitCode, unitTitle }) => (
                <tr className=" border-[#2b3990]/20 border-b">
                  <td className="p-2 py-5">{unitCode}</td>
                  <td className="p-2 py-5">{unitTitle}</td>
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

export default CaregiverPage;
