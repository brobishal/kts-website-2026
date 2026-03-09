import { lazy, Suspense } from "react";
import HeroSkeleton from "../components/common/skeleton/HeroSkeleton";
const Hero = lazy(() => import("../components/common/hero-section/Hero"));
import RegistrationSection from "../sections/registration/RegistrationSection";
import studentLearning from "../assets/images/Students/studentLearning.jpg";
import testimage from "../assets/images/Contact/4603.jpg";
import { useMeta } from "../hooks/useMeta";
const contactHeroData = {
  img: studentLearning,
  title: "Registration",
  description: `Complete the registration form to enroll in your desired course at KTS Nepal. Our team will contact you for confirmation and further details.`,
};

const RegistrationPage = () => {
  useMeta({
    title: "Registration",
    description:
      "Complete the registration form to enroll in your desired course at KTS Nepal. Our team will contact you for confirmation and further details.",
    canonical: `${
      import.meta.env.VITE_CLIENT_ENV === "development"
        ? `${import.meta.env.VITE_DEVELOPMENT_URL}/student-registration`
        : `${import.meta.env.VITE_PRODUCTION_URL}/student-registration`
    }`,
    ogTitle: "Registration",
    ogDescription:
      "Grow your skills with our practical courses designed for today’s world. Whether you're starting your career or leveling up, KTS Nepal has learning paths to help you succeed.",
    ogUrl: `${
      import.meta.env.VITE_CLIENT_ENV === "development"
        ? `${import.meta.env.VITE_DEVELOPMENT_URL}/student-registration`
        : `${import.meta.env.VITE_PRODUCTION_URL}/student-registration`
    }`,
    ogImage: `${
      import.meta.env.VITE_CLIENT_ENV === "development"
        ? `${import.meta.env.VITE_DEVELOPMENT_URL}/${testimage}`
        : `${import.meta.env.VITE_PRODUCTION_URL}/${testimage}`
    }`,
  });
  return (
    <>
      <Hero HeroData={contactHeroData} />
      <RegistrationSection />
    </>
  );
};

export default RegistrationPage;
