import Hero from "../../../components/common/hero-section/Hero";
import { FaCheck } from "react-icons/fa";
import studentGroup from "../../../assets/images/Courses/Food-Preparation/studentGroup.jpg";
import { SlCalender } from "react-icons/sl";

const coursesHeroData = {
  img: studentGroup,
  title: "Level 2 Diploma in food preparation and culinary arts",
  description:
    "The Level 2 Diploma in Food Preparation and Culinary Arts equips students with core cooking skills, food safety knowledge, and hands-on experience to prepare for careers or further study in the culinary field.",
};

const foodPreparationTableData = [
  { number: "201", topic: "Introduction to Food & Beverage Industry" },
  { number: "202", topic: "Understand business success" },
  { number: "203", topic: "Provide guest service" },
  {
    number: "204",
    topic: "Awareness of sustainability in the hospitality industry",
  },
  { number: "205", topic: "Professional workplace standards" },
  { number: "206", topic: "Understand own role in self-development" },
  { number: "207", topic: "Food safety" },
  { number: "208", topic: "Meet guest requirements through menu planning" },
  { number: "209", topic: "Mise en place" },
  {
    number: "210",
    topic:
      "Cooking methods, techniques and commodities: boiling, poaching and steaming",
  },
  {
    number: "211",
    topic: "Cooking methods, techniques and commodities: stewing and braising",
  },
  {
    number: "212",
    topic:
      "Cooking methods, techniques and commodities: baking, roasting and grilling",
  },
  {
    number: "213",
    topic:
      "Cooking methods, techniques and commodities: deep and shallow frying",
  },
  { number: "214", topic: "Understand food commodities" },
];

const FoodPreparationAndCulinaryArtsCoursePage = () => {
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
                  <li className="px-3 py-2 text-base font-light border-r-1 text-primary md:text-lg w-fit">
                    6 Months
                  </li>
                </ul>
              </div>
            </div>
            <h2 className="mt-4 text-3xl font-normal md:text-5xl text-primary">
              Course Description
            </h2>
            <p className="text-base font-light leading-9 text-justify md:text-lg">
              The Level 2 Diploma in Food Preparation and Culinary Arts aims to
              provide students with a comprehensive foundation in culinary
              skills, equipping them with the essential knowledge and practical
              expertise required to succeed in the fast-paced food service
              industry. The course is designed to develop students’ proficiency
              in food preparation, cooking techniques, and kitchen operations
              while emphasizing the importance of food safety, hygiene, and the
              use of appropriate equipment. Students will gain hands-on
              experience in creating a wide range of dishes, understanding
              various cooking methods, food presentation, menu planning and food
              costing. This qualification is designed to provide students with
              the practical and theoretical skills required to pursue careers in
              the culinary arts and advance to higher levels of study or
              professional roles within the food service industry.
            </p>
          </div>
          <h3 className="p-2 mb-4 text-2xl font-normal text-white md:text-3xl bg-primary ">
            Topics Covered During the Training
          </h3>

          <table className="w-full text-left border-collapse md:text-lg">
            <tbody className="text-primary border-[#2b3990]/20 ">
              {foodPreparationTableData.map(({ number, topic }) => (
                <tr className=" border-[#2b3990]/20 border-b" key={number}>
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
              <li>
                <FaCheck className="inline mr-2 text-primary" />
                Observation Assessment
              </li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
};

export default FoodPreparationAndCulinaryArtsCoursePage;
