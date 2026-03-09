import { lazy, Suspense } from "react";

import HeroSkeleton from "../components/common/skeleton/HeroSkeleton";
const Hero = lazy(() => import("../components/common/hero-section/Hero"));
import blogHero from "../assets/images/Blogs/blogHero.jpg";
import { useMeta } from "../hooks/useMeta";
import NewsAndEventSkeleton from "../components/common/skeleton/NewsAndEventSkeleton";

const NewAndEventSection = lazy(() =>
  import("../sections/news-event/NewsAndEventSection")
);
import newsEvent from "../assets/images/News-event/news-event.jpg";

const BlogHeroData = {
  img: newsEvent,
  title: "KTS in News & Events",
  description:
    "Here we share insights, updates, and stories from our journey in empowering businesses and individuals across Nepal. Stay tuned for the latest trends, tips, and behind-the-scenes moments from the KTS team.",
};

const NewsAndEventPage = () => {
  useMeta({
    title: "KTS in News & Events",
    description:
      "Here we share insights, updates, and stories from our journey in empowering businesses and individuals across Nepal. Stay tuned for the latest trends, tips, and behind-the-scenes moments from the KTS team.",
    canonical: `${
      import.meta.env.VITE_CLIENT_ENV === "development"
        ? `${import.meta.env.VITE_DEVELOPMENT_URL}/news-event`
        : `${import.meta.env.VITE_PRODUCTION_URL}/news-event`
    }`,
    ogTitle: "Blogs",
    ogDescription:
      "Here we share insights, updates, and stories from our journey in empowering businesses and individuals across Nepal. Stay tuned for the latest trends, tips, and behind-the-scenes moments from the KTS team.",
    ogUrl: `${
      import.meta.env.VITE_CLIENT_ENV === "development"
        ? `${import.meta.env.VITE_DEVELOPMENT_URL}/news-event`
        : `${import.meta.env.VITE_PRODUCTION_URL}/news-event`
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
      <Suspense fallback={<NewsAndEventSkeleton />}>
        <NewAndEventSection />
      </Suspense>
    </>
  );
};

export default NewsAndEventPage;
