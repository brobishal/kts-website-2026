const HeroSkeleton = () => {
  return (
    <section className="w-full h-[600px] relative padding-xy animate-pulse bg-gray-800">
      {/* Background image placeholder */}
      <div className="absolute top-0 left-0 w-full h-full bg-gray-700" />

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#2b3990] to-black/50" />

      {/* Content placeholder */}
      <div className="absolute flex flex-col items-start justify-center h-full gap-5 px-6 text-white md:px-10">
        {/* Title skeleton */}
        <div className="h-12 md:h-20 w-[300px] md:w-[700px] rounded bg-white/30" />

        {/* Description skeleton */}
        <div className="h-5 w-[300px] md:w-[700px] rounded bg-white/20" />

        {/* Category skeleton */}
        <div className="h-6 rounded w-28 bg-secondary/50" />

        {/* Date skeleton */}
        <div className="w-20 h-6 rounded bg-secondary/50" />
      </div>
    </section>
  );
};

export default HeroSkeleton;
