const CourseSkeletonCard = () => (
  <div className="relative overflow-hidden shadow-lg animate-pulse rounded-3xl bg-white/10">
    {/* Image Placeholder */}
    <div className="w-full md:h-[600px] h-[400px] bg-white/20 rounded-tl-3xl rounded-tr-3xl" />

    {/* Overlay Content Placeholder */}
    <div className="absolute inset-0 flex flex-col justify-end h-full bg-gradient-to-t from-[#2b3990]/60 to-transparent p-6 z-20">
      <div className="space-y-4">
        <div className="w-1/2 h-6 rounded bg-white/30" />
        <div className="w-3/4 h-4 rounded bg-white/20" />
        <div className="w-2/3 h-4 rounded bg-white/20" />
        <div className="w-1/4 h-8 mt-4 rounded bg-white/30" />
      </div>
    </div>
  </div>
);

const CourseSectionSkeleton = () => {
  return (
    <section className="relative w-full lg:pt-28 md:pt-18 pt-14 px-7 md:px-10 lg:px-20">
      <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-secondary"></div>

      <div className="relative flex flex-col">
        <div className="w-1/2 h-10 mx-auto mb-3 rounded bg-primary/20 animate-pulse" />
        <div className="w-2/3 h-5 mx-auto rounded bg-black/10 animate-pulse" />
      </div>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 pt-14">
        {Array(2)
          .fill(0)
          .map((_, idx) => (
            <CourseSkeletonCard key={idx} />
          ))}
      </div>
    </section>
  );
};

export default CourseSectionSkeleton;
