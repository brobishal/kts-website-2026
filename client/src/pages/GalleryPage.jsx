import { lazy, Suspense } from "react";
import HeroSkeleton from "../components/common/skeleton/HeroSkeleton";
const Hero = lazy(() => import("../components/common/hero-section/Hero"));
import heroImg from "../assets/images/Gallery/bartending.jpg";
import gallery from "../assets/images/Gallery/gallery.jpg";

import { GallerySection } from "../sections/gallery/GallerySection";
import { galleryData } from "../utils/Constant";
import { useMeta } from "../hooks/useMeta";
const heroData = {
  img: gallery,
  title: "Gallery",
  description:
    "A glimpse into our work, achievements, and community moments. Discover how we make a difference, one event at a time.",
};
export const GalleryPage = () => {
  useMeta({
    title: "Gallery",
    description:
      "A glimpse into our work, achievements, and community moments. Discover how we make a difference, one event at a time.",
    canonical: `${
      import.meta.env.VITE_CLIENT_ENV === "development"
        ? `${import.meta.env.VITE_DEVELOPMENT_URL}/gallery`
        : `${import.meta.env.VITE_PRODUCTION_URL}/gallery`
    }`,
    ogTitle: "Contact",
    ogDescription:
      "A glimpse into our work, achievements, and community moments. Discover how we make a difference, one event at a time.",
    ogUrl: `${
      import.meta.env.VITE_CLIENT_ENV === "development"
        ? `${import.meta.env.VITE_DEVELOPMENT_URL}/gallery`
        : `${import.meta.env.VITE_PRODUCTION_URL}/galllery`
    }`,
    ogImage: `${
      import.meta.env.VITE_CLIENT_ENV === "development"
        ? `${import.meta.env.VITE_DEVELOPMENT_URL}/${heroImg}`
        : `${import.meta.env.VITE_PRODUCTION_URL}/${heroImg}`
    }`,
  });
  return (
    <>
      <Hero HeroData={heroData} />
      <GallerySection galleryData={galleryData} />
    </>
  );
};
