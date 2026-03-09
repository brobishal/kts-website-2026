import { lazy, Suspense } from "react";
import HeroSkeleton from "../components/common/skeleton/HeroSkeleton";
const Hero = lazy(() => import("../components/common/hero-section/Hero"));
import heroContact from "../assets/images/Contact/heroContact.jpg";
import FormSection from "../sections/contact/FormSection";
import Button from "../components/common/buttons/Button";
import MapSection from "../sections/contact/MapSection";
import { useMeta } from "../hooks/useMeta";

const contactHeroData = {
  img: heroContact,
  title: "Contact",
  description: `Have a question or want to work with us? We’d love to hear from you. Reach out to KTS Nepal — we’re here to help.`,
};

const ContactPage = () => {
  useMeta({
    title: "Contact",
    description:
      "Here we share insights, updates, and stories from our journey in empowering businesses and individuals across Nepal. Stay tuned for the latest trends, tips, and behind-the-scenes moments from the KTS team.",
    canonical: `${
      import.meta.env.VITE_CLIENT_ENV === "development"
        ? `${import.meta.env.VITE_DEVELOPMENT_URL}/contact`
        : `${import.meta.env.VITE_PRODUCTION_URL}/contact`
    }`,
    ogTitle: "Contact",
    ogDescription:
      "Have a question or want to work with us? We’d love to hear from you. Reach out to KTS Nepal — we’re here to help.",
    ogUrl: `${
      import.meta.env.VITE_CLIENT_ENV === "development"
        ? `${import.meta.env.VITE_DEVELOPMENT_URL}/contact`
        : `${import.meta.env.VITE_PRODUCTION_URL}/contact`
    }`,
    ogImage: `${
      import.meta.env.VITE_CLIENT_ENV === "development"
        ? `${import.meta.env.VITE_DEVELOPMENT_URL}/${heroContact}`
        : `${import.meta.env.VITE_PRODUCTION_URL}/${heroContact}`
    }`,
  });
  return (
    <>
      <Hero HeroData={contactHeroData} />
      <FormSection />
      <MapSection />
      {/* <Button /> */}
    </>
  );
};

export default ContactPage;
