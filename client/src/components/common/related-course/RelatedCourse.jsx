import { relatedCourse } from "../../../utils/Constant";
import ButtonStroke from "../buttons/ButtonStroke";
import { Link } from "react-router-dom";
export const RelatedCourseCard = ({ title, img }) => (
  <div className="relative flex justify-center transition-all duration-300 hover:scale-108">
    <img
      src={img}
      alt={title}
      className="md:h-[450px] md:w-[550px] h-[300px] w-full object-cover rounded-4xl"
    />
    <div className="w-full h-[300px] flex flex-col justify-center items-center gap-7  absolute bottom-0 px-6 py-10 rounded-4xl bg-gradient-to-t from-[#2b3990] to-transparent">
      <h3 className="left-0 right-0 flex items-end justify-center px-10 text-xl font-semibold text-center text-white md:text-2xl bottom-10">
        {title}
      </h3>
      <Link to="">
        <ButtonStroke
          btnName="Learn More"
          className="font-light hover:bg-[#fda92f] hover:border-[#fda92f] duration-300 transition-colors r32 cursor-pointer"
        />
      </Link>
    </div>
  </div>
);

const RelatedCourse = () => {
  return (
    <div className="w-full h-full border-t-[0.5px] border-primary padding-xy">
      <h3 className="text-2xl font-normal text-primary md:text-3xl">Related Course</h3>

      <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-3 pt-14 ">
        {relatedCourse.map(({ title, img }, index) => (
          <RelatedCourseCard key={index} title={title} img={img} />
        ))}
      </div>
    </div>
  );
};

export default RelatedCourse;