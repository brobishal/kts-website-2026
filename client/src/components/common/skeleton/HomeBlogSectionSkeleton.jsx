const HomeBlogSectionSkeleton = () => {
  return (
    <div className="w-full h-full px-10 py-20 bg-white md:py-28 lg:px-40 animate-pulse">
      <div className="flex flex-col items-center justify-between w-full mx-auto md:flex-row">
        {/* Title Skeleton */}
        <div className="w-1/3 h-10 mb-4 rounded bg-primary/20 md:mb-0" />
        {/* Subtitle Skeleton */}
        <div className="w-2/3 h-5 rounded bg-black/10" />
      </div>

      <div className="grid grid-cols-1 gap-12 pt-12 md:grid-cols-2">
        {[1, 2, 3, 4].map((_, idx) => (
          <div key={idx} className="flex flex-col gap-3">
            {/* Image Skeleton */}
            <div className="w-full h-[350px] md:h-[400px] rounded-3xl bg-black/20" />
            {/* Title Skeleton */}
            <div className="w-3/4 rounded h-7 bg-primary/30" />
          </div>
        ))}
      </div>

      {/* Button Skeleton */}
      <div className="flex justify-center mt-10">
        <div className="h-10 rounded-lg w-36 bg-white/20" />
      </div>
    </div>
  );
};

export default HomeBlogSectionSkeleton;
