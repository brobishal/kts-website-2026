import { lazy } from "react";
const Hero = lazy(() => import("../components/common/hero-section/Hero"));
import { TestimonialSection } from "../sections/testimonial/TestimonialSection";
import student from "../assets/images/students/student.jpg";
import { useMeta } from "../hooks/useMeta";

const heroData = {
  img: student,
  title: "Student",
  description:
    "At KTS Nepal, our students are at the heart of everything we do. We’re here to support your learning journey, growth, and success.",
};
const StudentTestimonialPage = () => {
  useMeta({
    title: "Student",
    description:
      "A glimpse into our work, achievements, and community moments. Discover how we make a difference, one event at a time.",
    canonical: `${
      import.meta.env.VITE_CLIENT_ENV === "development"
        ? `${import.meta.env.VITE_DEVELOPMENT_URL}/student`
        : `${import.meta.env.VITE_PRODUCTION_URL}/student`
    }`,
    ogTitle: "Contact",
    ogDescription:
      "A glimpse into our work, achievements, and community moments. Discover how we make a difference, one event at a time.",
    ogUrl: `${
      import.meta.env.VITE_CLIENT_ENV === "development"
        ? `${import.meta.env.VITE_DEVELOPMENT_URL}/student`
        : `${import.meta.env.VITE_PRODUCTION_URL}/student`
    }`,
    ogImage: `${
      import.meta.env.VITE_CLIENT_ENV === "development"
        ? `${import.meta.env.VITE_DEVELOPMENT_URL}/${student}`
        : `${import.meta.env.VITE_PRODUCTION_URL}/${student}`
    }`,
  });

  return (
    <>
      <Hero HeroData={heroData} />
      <TestimonialSection />
    </>
  );
};

export default StudentTestimonialPage;
