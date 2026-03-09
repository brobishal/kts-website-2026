import { lazy, Suspense } from "react";
const AboutSection = lazy(() => import("../sections/home/AboutSection"));

// Lazy-loaded components
const CourseSection = lazy(() => import("../sections/home/CourseSection"));
const BetterFutureSection = lazy(() => import("../sections/home/BetterFutureSection"));
const OurGallerySection = lazy(() =>
  import("../sections/home/OurGallerySection")
);
const OurTeams = lazy(() => import("../sections/home/OurTeams"));

const StatisticsSection = lazy(() =>
  import("../sections/home/StatisticsSection")
);
const OurApproach = lazy(() => import("../sections/home/OurApproach"));
const CallToActionSection = lazy(() =>
  import("../sections/home/CallToActionSection")
);
const TestimonialSection = lazy(() =>
  import("../sections/home/TestimonialSection")
);
const HomeHeroSection = lazy(() => import("../sections/home/HomeHeroSection"));
const HomeBlogSection = lazy(() => import("../sections/home/HomeBlogSection"));

import heroImg from "../assets/images/Home/heroImg.jpg";
import { useMeta } from "../hooks/useMeta";
import HomeHeroSkeleton from "../components/common/skeleton/HomeHeroSkeleton";
import StastisticsSkeleton from "../components/common/skeleton/StastisticsSkeleton";
import AboutSectionSkeleton from "../components/common/skeleton/AboutSectionSkeleton ";
import CourseSectionSkeleton from "../components/common/skeleton/CourseSectionSkeleton";
import TestimonialSectionSkeleton from "../components/common/skeleton/TestimonialSectionSkeleton";
import OurGallerySectionSkeleton from "../components/common/skeleton/OurGallerySectionSkeleton";
import OurTeamsSkeleton from "../components/common/skeleton/OurTeamSkeleton";
import HomeBlogSectionSkeleton from "../components/common/skeleton/HomeBlogSectionSkeleton";
import CallToActionSectionSkeleton from "../components/common/skeleton/CallToActionSectionSkeleton";
import CelebratingDriversitySection from "../sections/home/CelebratingDiversitySection";

export default function HomePage() {
  useMeta({
    title: "Kathamandu Technical School",
    description: "Empowering professionals in hospitality and caregiving industry through world-class training, practical skills & mentorship.",
    canonical: `${import.meta.env.VITE_CLIENT_ENV === "development"
      ? `${import.meta.env.VITE_DEVELOPMENT_URL}`
      : `${import.meta.env.VITE_PRODUCTION_URL}`
      }`,
    ogTitle: "Contact",
    ogDescription:
      "Empowering professionals in hospitality and caregiving industry through world-class training, practical skills & mentorship.",
    ogUrl: `${import.meta.env.VITE_CLIENT_ENV === "development"
      ? `${import.meta.env.VITE_DEVELOPMENT_URL}`
      : `${import.meta.env.VITE_PRODUCTION_URL}`
      }`,
    ogImage: `${import.meta.env.VITE_CLIENT_ENV === "development"
      ? `${import.meta.env.VITE_DEVELOPMENT_URL}/${heroImg}`
      : `${import.meta.env.VITE_PRODUCTION_URL}/${heroImg}`
      }`,
  });

  return (
    <>
      <Suspense fallback={<HomeHeroSkeleton />}>
        <HomeHeroSection />
      </Suspense>
      <Suspense fallback={<StastisticsSkeleton />}>
        <StatisticsSection />
      </Suspense>
      <Suspense fallback={<AboutSectionSkeleton />}>
        <AboutSection />
      </Suspense>
      <Suspense fallback={<CourseSectionSkeleton />}>
        <CourseSection />
      </Suspense>
      <BetterFutureSection />
      <Suspense fallback={<TestimonialSectionSkeleton />}>
        <TestimonialSection />
      </Suspense>
      <Suspense fallback={<OurGallerySectionSkeleton />}>
        <OurGallerySection />
      </Suspense>
      <OurApproach />
      <CelebratingDriversitySection />
      {/* <Suspense fallback={<OurTeamsSkeleton />}>
        <OurTeams />
      </Suspense> */}
      <Suspense fallback={<HomeBlogSectionSkeleton />}>
        <HomeBlogSection />
      </Suspense>
      <Suspense fallback={<CallToActionSectionSkeleton />}>
        <CallToActionSection />
      </Suspense>
    </>
  );
}
