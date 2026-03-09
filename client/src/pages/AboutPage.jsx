import { lazy, Suspense } from "react";
const Hero = lazy(() => import("../components/common/hero-section/Hero"));
import MissionVisionObjective from "../sections/about/MissionVisionObjective";
import aboutHero from "../assets/images/About-us/about1.jpg";
import ChairmanMessage from "../sections/about/ChairmanMessage";
import { useMeta } from "../hooks/useMeta";
import WhoWeAre from "../sections/about/WhoWeAre";

export const AboutPage = () => {
  const AboutHeroData = {
    img: aboutHero,
    title: "Who We Are",
    description:
      "At KTS Nepal, we’re committed to delivering practical learning experiences and impactful solutions. Our mission is to build a skilled, confident, and future-ready generation.",
  };

  useMeta({
    title: "Who We Are",
    description:
      "At KTS Nepal, we’re committed to delivering practical learning experiences and impactful solutions. Our mission is to build a skilled, confident, and future-ready generation.",
    canonical: `${
      import.meta.env.VITE_CLIENT_ENV === "development"
        ? `${import.meta.env.VITE_DEVELOPMENT_URL}/who-we-are`
        : `${import.meta.env.VITE_PRODUCTION_URL}/who-we-are`
    }`,
    ogTitle: "Contact",
    ogDescription:
      "At KTS Nepal, we’re committed to delivering practical learning experiences and impactful solutions. Our mission is to build a skilled, confident, and future-ready generation.",
    ogUrl: `${
      import.meta.env.VITE_CLIENT_ENV === "development"
        ? `${import.meta.env.VITE_DEVELOPMENT_URL}/who-we-are`
        : `${import.meta.env.VITE_PRODUCTION_URL}/who-we-are`
    }`,
    ogImage: `${
      import.meta.env.VITE_CLIENT_ENV === "development"
        ? `${import.meta.env.VITE_DEVELOPMENT_URL}/${aboutHero}`
        : `${import.meta.env.VITE_PRODUCTION_URL}/${aboutHero}`
    }`,
  });

  return (
    <>
      <Hero HeroData={AboutHeroData} />
      <WhoWeAre />
      <MissionVisionObjective />
      <ChairmanMessage />
    </>
  );
};
