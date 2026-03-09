import ButtonStroke from "../buttons/ButtonStroke";
import { Link } from "react-router-dom";
const CourseCard = ({ img, title, slug }) => {
  return (
    <div className="relative flex justify-center transition-all duration-300 hover:scale-110">
      <img
        src={img}
        alt=""
        className="md:h-[450px] md:w-[550px] h-[400px] w-full object-cover rounded-4xl"
      />
      <div className="w-full h-[300px] flex flex-col justify-center items-center gap-7  absolute bottom-0 px-6 py-10 rounded-4xl bg-gradient-to-t from-[#2b3990] to-transparent">
        <h3 className="left-0 right-0 flex items-end justify-center px-10 text-xl font-light text-center text-white md:text-2xl bottom-10">
          {title}
        </h3>
        <Link to={slug}>
          <ButtonStroke
            btnName="Learn More"
            className="font-light hover:bg-[#fda92f] hover:border-[#fda92f] duration-300 transition-colors r32 cursor-pointer"
          />
        </Link>
      </div>
    </div>
  );
};

export default CourseCard;
