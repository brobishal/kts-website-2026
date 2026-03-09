import Hero from "../components/common/hero-section/Hero";
import heroImg from "../assets/images/Courses/Hospitality/hospitalityGroupImg.jpg";
import CoursesPageSection from "../sections/course/CoursesPageSection";
import { useMeta } from "../hooks/useMeta";

const coursesHeroData = {
  img: heroImg,
  title: "Courses",
  description:
    "Grow your skills with our practical courses designed for today’s world. Whether you're starting your career or leveling up, KTS Nepal has learning paths to help you succeed.",
};

export const CoursesPage = () => {
  useMeta({
    title: "Courses",
    description:
      "Grow your skills with our practical courses designed for today’s world. Whether you're starting your career or leveling up, KTS Nepal has learning paths to help you succeed.",
    canonical: `${
      import.meta.env.VITE_CLIENT_ENV === "development"
        ? `${import.meta.env.VITE_DEVELOPMENT_URL}/courses`
        : `${import.meta.env.VITE_PRODUCTION_URL}/courses`
    }`,
    ogTitle: "Courses",
    ogDescription:
      "Grow your skills with our practical courses designed for today’s world. Whether you're starting your career or leveling up, KTS Nepal has learning paths to help you succeed.",
    ogUrl: `${
      import.meta.env.VITE_CLIENT_ENV === "development"
        ? `${import.meta.env.VITE_DEVELOPMENT_URL}/courses`
        : `${import.meta.env.VITE_PRODUCTION_URL}/courses`
    }`,
    ogImage: `${
      import.meta.env.VITE_CLIENT_ENV === "development"
        ? `${import.meta.env.VITE_DEVELOPMENT_URL}/${heroImg}`
        : `${import.meta.env.VITE_PRODUCTION_URL}/${heroImg}`
    }`,
  });

  return (
    <>
      <Hero HeroData={coursesHeroData} />
      {/* <CoursesSection courses = {courseTypes}/> */}
      <CoursesPageSection />
    </>
  );
};
