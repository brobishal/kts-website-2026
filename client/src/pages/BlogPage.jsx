import { lazy } from "react";
const Hero = lazy(() => import("../components/common/hero-section/Hero"));
import { BlogSection } from "../sections/blog/BlogSection";
import blogHero from "../assets/images/Blogs/blogHero.jpg";
import { useMeta } from "../hooks/useMeta";

const BlogHeroData = {
  img: blogHero,
  title: "Blogs",
  description:
    "Here we share insights, updates, and stories from our journey in empowering businesses and individuals across Nepal. Stay tuned for the latest trends, tips, and behind-the-scenes moments from the KTS team.",
};

export const BlogPage = () => {
  useMeta({
    title: "Blogs",
    description:
      "Here we share insights, updates, and stories from our journey in empowering businesses and individuals across Nepal. Stay tuned for the latest trends, tips, and behind-the-scenes moments from the KTS team.",
    canonical: `${
      import.meta.env.VITE_CLIENT_ENV === "development"
        ? `${import.meta.env.VITE_DEVELOPMENT_URL}/blogs`
        : `${import.meta.env.VITE_PRODUCTION_URL}/blogs`
    }`,
    ogTitle: "Blogs",
    ogDescription:
      "Here we share insights, updates, and stories from our journey in empowering businesses and individuals across Nepal. Stay tuned for the latest trends, tips, and behind-the-scenes moments from the KTS team.",
    ogUrl: `${
      import.meta.env.VITE_CLIENT_ENV === "development"
        ? `${import.meta.env.VITE_DEVELOPMENT_URL}/blogs`
        : `${import.meta.env.VITE_PRODUCTION_URL}/blogs`
    }`,
    ogImage: `${
      import.meta.env.VITE_CLIENT_ENV === "development"
        ? `${import.meta.env.VITE_DEVELOPMENT_URL}/${blogHero}`
        : `${import.meta.env.VITE_PRODUCTION_URL}/${blogHero}`
    }`,
  });
  return (
    <>
      <Hero HeroData={BlogHeroData} />
      <BlogSection />
    </>
  );
};
