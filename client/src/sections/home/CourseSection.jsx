import { Link } from "react-router-dom";
import { ourCourses } from "../../utils/Constant";
import FadeUpAnimation from "../../components/common/fadeup-animation/FadeUpAnimation";


const CourseCard = ({ course, img, description, slug, index }) => (
  <div className="relative overflow-hidden transition-transform duration-300 shadow-lg rounded-3xl group hover:-translate-y-1">
    {/* Image */}
    <div className="relative w-full h-[400px] md:h-[600px] overflow-hidden rounded-3xl">
      <img
        src={img}
        alt={`${course} course`}
        loading="lazy"
        decoding="async"
        className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-105"
      />
      {/* Image performance: Added decoding="async" and loading="lazy" to all images. */}
      {/* Hover overlay */}
      <div className="absolute inset-0 rounded-3xl bg-[#2b3990]/20 opacity-20 group-hover:opacity-100 transition-opacity duration-300" />
    </div>

    {/* Content overlay */}
    <div className="absolute bottom-0 left-0 right-0 z-20 flex flex-col justify-end h-full bg-gradient-to-t from-[#2b3990]/90 to-transparent rounded-3xl">
      <div className="w-full px-6 py-10 md:w-4/5 group-hover:border-t-2 border-white/20">
        <h3 className="text-2xl font-normal text-white md:text-3xl">{course}</h3>
        <p className="mt-4 text-base font-light leading-7 md:text-lg text-white/90 line-clamp-4">
          {description}
        </p>
        <Link
          to={`/courses/${slug.toLowerCase()}`}
          className="px-4 py-2 mt-5 text-sm font-medium text-white transition rounded-lg inline-fle-2 md:text-base bg-secondary hover:opacity-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-secondary/40"
          aria-label={`View ${course} course`}
        >
          View Course
        </Link>
      </div>
    </div>
  </div>
);

const CourseSection = () => {
  return (
    <section className="relative w-full px-7 py-14 md:px-10 md:py-18 lg:px-20 lg:py-28">
      {/* Background accent */}
      <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-secondary/20"></div>
      {/* Section header */}
      <div className="relative text-center">
        <FadeUpAnimation delay={300}>
          <h2 className="text-3xl font-bold uppercase md:text-5xl text-primary">
            Courses <span className="text-secondary">Offered</span>
          </h2>
        </FadeUpAnimation>
      </div>

      {/* Courses grid */}
      <div className="grid grid-cols-1 gap-6 mt-10 md:gap-8 md:grid-cols-2 lg:gap-10">
        {ourCourses.map((courseItem, i) => (
          <FadeUpAnimation key={courseItem.course} delay={200 + i * 100}>
            <CourseCard {...courseItem} index={i} />
          </FadeUpAnimation>
        ))}
      </div>
    </section>
  );
};

export default CourseSection;
