import { lazy, Suspense } from "react";
import HeroSkeleton from "../components/common/skeleton/HeroSkeleton";
const Hero = lazy(() => import("../components/common/hero-section/Hero"));
import notFound from "../assets/images/Not-Found/404.jpg";
import NotFoundSection from "../sections/home/NotFoundSection";
const NotFoundPage = () => {
  const NotFoundHeroData = {
    img: notFound,
    title: "Not Found",
    description:
      "The job market is evolving and changing quicker than ever before and so should you. At times like these, it is natural for both the job providers and job seekers to experience skill gaps.",
  };
  return (
    <>
      <Hero HeroData={NotFoundHeroData} />
      <NotFoundSection />
    </>
  );
};

export default NotFoundPage;
