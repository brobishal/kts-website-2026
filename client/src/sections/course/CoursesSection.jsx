import { ageCardsData } from "../../utils/Constant";
import { hospitalityCardsData } from "../../utils/Constant";
import CourseCard from "../../components/common/cards/CourseCard";
import { useQuery } from "@tanstack/react-query";
import { fetchCourse } from "../../services/courseServices";

//age cards
const AgeCards = ({ ageCardsData }) => {
  return (
    <div className="grid grid-cols-1 py-10 md:grid-cols-2 gap-14">
      {ageCardsData.map(({ title, img }) => (
        <CourseCard key={title} img={img} title={title} />
      ))}
    </div>
  );
};

//hospitality cards
const HospitalityCards = ({ hospitalityCardsData }) => {
  return (
    <div className="grid justify-center grid-cols-1 py-10 md:grid-cols-2 xl:grid-cols-3 gap-14">
      {hospitalityCardsData.map(({ title, img, slug }) => (
        <CourseCard key={title} img={img} title={title} slug={slug} />
      ))}
    </div>
  );
};

//main
export const CoursesSection = ({ courses }) => {
  const { isPending, error, data } = useQuery({
    queryKey: ["courses"],
    queryFn: async () => await fetchCourse(),
  });

  return (
    <>
      <div className="flex flex-col gap-20 padding-xy">
        {courses.map((course, index) => (
          <div className="flex flex-col items-center gap-5 jus">
            <h2 className="text-3xl font-normal text-center uppercase lg:text-5xl md:text-4xl text-primary">
              {course.title}
            </h2>
            <p className="md:text-lg text-base md:w-full lg:w-[70%] md:text-justify font-light">
              {course.description}
            </p>
            {index === 0 && <AgeCards ageCardsData={ageCardsData} />}
            {index === 1 && (
              <HospitalityCards hospitalityCardsData={hospitalityCardsData} />
            )}
          </div>
        ))}
      </div>
    </>
  );
};

export default CoursesSection;
