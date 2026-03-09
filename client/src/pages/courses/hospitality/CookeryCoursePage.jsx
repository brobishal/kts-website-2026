import Hero from "../../../components/common/hero-section/Hero";
import { FaCheck } from "react-icons/fa";
import { FaFileDownload } from "react-icons/fa";
import cookery from "../../../assets/images/Courses/Cookery/cookery.jpg";
import { SlCalender } from "react-icons/sl";

const coursesHeroData = {
  img: cookery,
  title: "Basic and Advanced Cookery Course",
  description:
    "A professional cookery course combining theory and hands-on training to build skills in food preparation, cooking, menu planning, and food safety.",
};

const CookeryCoursePage = () => {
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
                    Basic : 4 weeks
                  </li>
                  <li className="px-3 py-2 text-base font-light text-primary md:text-lg rounded-xl w-fit">
                    Advance : 3 Months
                  </li>
                </ul>
              </div>

              <a
                className="px-2 py-2 font-light transition-colors duration-300 ease-linear border text-primary rounded-xl hover:stroke w-fit border-primary"
                href="/assets/file/Certificate-III-in-Individual-Support-Ageing-and-Disability_022025.pdf"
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
              A professionally designed cookery course to equip students with a
              strong foundation in culinary arts. The curriculum blends
              theoretical instruction with practical training, covering a wide
              range of culinary techniques and hands-on experience in kitchen
              operations. Upon completion, students will be proficient in food
              preparation, cooking methods, menu planning, and basic food safety
              and hygiene practices.
            </p>
          </div>
          <h3 className="p-2 mb-4 text-2xl font-normal text-white md:text-3xl bg-primary ">
            Topics Covered During the Training
          </h3>

          <table className="w-full text-left border-collapse md:text-lg">
            <tbody className="text-primary border-[#2b3990]/20 ">
              <tr className=" border-[#2b3990]/20 border-b">
                <td className="p-2 py-5">1</td>
                <td className="p-2 py-5">Introduction to Cookery</td>
              </tr>
              <tr className="border-[#2b3990]/20 border-b">
                <td className="p-2 py-5">2</td>
                <td className="p-2 py-5">
                  Occupational Food Safety and Hygiene
                </td>
              </tr>
              <tr className="border-[#2b3990]/20 border-b">
                <td className="p-2 py-5">3</td>
                <td className="p-2 py-5">Cooking Terminology</td>
              </tr>
              <tr className="border-[#2b3990]/20 border-b">
                <td className="p-2 py-5">4</td>
                <td className="p-2 py-5">Knowledge of Ingredients and Tools</td>
              </tr>
              <tr className="border-[#2b3990]/20 border-b">
                <td className="p-2 py-5">5</td>
                <td className="p-2 py-5">
                  Knife Skills and Equipment Handling
                </td>
              </tr>
              <tr className="border-[#2b3990]/20 border-b">
                <td className="p-2 py-5">6</td>
                <td className="p-2 py-5">Basic Methods of Cookery</td>
              </tr>
              <tr className="border-[#2b3990]/20 border-b">
                <td className="p-2 py-5">7</td>
                <td className="p-2 py-5">Soup, Sauce and Stock</td>
              </tr>
              <tr className="border-[#2b3990]/20 border-b">
                <td className="p-2 py-5">8</td>
                <td className="p-2 py-5">Prepare Appetizers and Salads</td>
              </tr>
              <tr className="border-[#2b3990]/20 border-b">
                <td className="p-2 py-5">9</td>
                <td className="p-2 py-5">Prepare Sandwiches</td>
              </tr>
              <tr className="border-[#2b3990]/20 border-b">
                <td className="p-2 py-5">10</td>
                <td className="p-2 py-5">Prepare Meat Dishes</td>
              </tr>
              <tr className="border-[#2b3990]/20 border-b">
                <td className="p-2 py-5">11</td>
                <td className="p-2">Prepare Poultry Dishes</td>
              </tr>
              <tr className="border-[#2b3990]/20 border-b">
                <td className="p-2 py-5">12</td>
                <td className="p-2 py-5">Prepare Seafood Dishes</td>
              </tr>
              <tr className="border-[#2b3990]/20 border-b">
                <td className="p-2 py-5">13</td>
                <td className="p-2 py-5">Menu Planning and Costing</td>
              </tr>
              <tr className="border-[#2b3990]/20 border-b">
                <td className="p-2 py-5">14</td>
                <td className="p-2 py-5">Purchasing and Inventory Control</td>
              </tr>
              <tr className="border-[#2b3990]/20 border-b">
                <td className="p-2 py-5">15</td>
                <td className="p-2 py-5">Food Presentation and Plating</td>
              </tr>
              <tr className="border-[#2b3990]/20 border-b">
                <td className="p-2 py-5">16</td>
                <td className="p-2 py-5">Culinary Entrepreneurship</td>
              </tr>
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

export default CookeryCoursePage;
