const OurGallerySectionSkeleton = () => {
  return (
    <div className="relative w-full h-full border-secondary bg-[#2b3990]/5">
      {/* Heading & Description */}
      <div className="px-10 pt-10 md:px-20 lg:pt-28 md:pt-18 animate-pulse">
        <div className="w-3/4 h-10 mx-auto mb-4 rounded bg-primary/20" />
        <div className="h-5 w-[60%] mx-auto bg-black/10 rounded mb-2" />
        <div className="h-5 w-[80%] mx-auto bg-black/10 rounded mb-2" />
        <div className="h-5 w-[70%] mx-auto bg-black/10 rounded mb-2" />
      </div>

      {/* Slider Skeleton */}
      <div className="grid grid-cols-1 gap-6 px-10 pt-10 pb-10 md:grid-cols-3 md:pt-20 lg:pb-28 md:pb-18 md:px-20 animate-pulse bg-black/10">
        {Array(6)
          .fill(0)
          .map((_, idx) => (
            <div
              key={idx}
              className="w-full h-[250px] bg-white/20 rounded-xl"
            />
          ))}
      </div>

      {/* Decorative Background Bottom Layer */}
      <div className="absolute bottom-0 left-0 grid items-center w-full grid-cols-2 bg-secondary h-[300px]" />
    </div>
  );
};

export default OurGallerySectionSkeleton;
