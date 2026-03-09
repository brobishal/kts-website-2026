import { useState } from "react";
import Slider from "../../components/common/slider/Slider";
import FadeUpAnimation from "../../components/common/fadeup-animation/FadeUpAnimation";
import { useQuery } from "@tanstack/react-query";
import { fetchPicture } from "../../services/pictureServices";

const OurGallerySection = () => {
  const [pageNumber, setPageNumber] = useState(1);

  // Fetch pictures with react-query
  const { data, isLoading } = useQuery({
    queryKey: ["pictures", pageNumber],
    queryFn: () => fetchPicture(pageNumber),
    keepPreviousData: true, // optional: keeps previous data while fetching new page
    staleTime: 1000 * 60 * 5, // cache for 5 minutes
  });

  return (
    <section className="relative w-full bg-[#2b3990]/5 border-secondary overflow-hidden">
      {/* Section Header */}
      <FadeUpAnimation delay={300}>
        <h2 className="px-6 pt-10 text-3xl font-bold text-center uppercase text-primary md:text-5xl md:px-20 lg:pt-28">
          <span className="font-extrabold text-secondary">2,000+</span> Students, 
          Countless Inspiring Stories
        </h2>
        <p className="mt-5 px-6 text-base md:text-lg font-light text-center text-black max-w-[750px] mx-auto leading-9 md:mt-8">
          At Kathmandu Technical School (KTS), every student’s journey is a story worth telling — and our gallery brings those stories to life.
        </p>
      </FadeUpAnimation>

      {/* Slider */}
      <div className="pt-10 pb-10 md:pt-20 md:pb-20 lg:pb-28">
        <Slider data={data} isLoading={isLoading} />
      </div>

      {/* Background accent */}
      <div className="absolute bottom-0 left-0 grid items-center w-full grid-cols-2 bg-secondary h-[300px]"></div>
    </section>
  );
};

export default OurGallerySection;
