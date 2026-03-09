const TestimonialSectionSkeleton = () => {
  return (
    <section className="w-full bg-primary px-7 md:px-10 lg:px-20 py-14 md:py-20 lg:py-28">
      <div className="grid items-center grid-cols-1 gap-10 md:grid-cols-2 md:gap-0">
        {/* Video Placeholder */}
        <div className="w-full h-[300px] md:h-[700px] bg-white/20 rounded-3xl animate-pulse" />

        {/* Right Content Placeholder */}
        <div className="space-y-6 md:pl-10 lg:pl-20 rounded-tr-3xl rounded-br-3xl animate-pulse">
          {/* Title Skeleton */}
          <div className="space-y-2">
            <div className="w-1/3 h-10 rounded bg-white/30" />
            <div className="w-2/3 h-12 rounded bg-white/20" />
          </div>

          {/* Paragraph Skeleton */}
          <div className="space-y-3">
            <div className="w-full h-4 rounded bg-white/10" />
            <div className="h-4 w-[90%] bg-white/10 rounded" />
            <div className="h-4 w-[80%] bg-white/10 rounded" />
            <div className="h-4 w-[85%] bg-white/10 rounded" />
          </div>

          {/* Button Placeholder */}
          <div className="h-10 rounded-lg w-36 bg-white/20" />
        </div>
      </div>
    </section>
  );
};

export default TestimonialSectionSkeleton;
