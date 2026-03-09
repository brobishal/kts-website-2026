const OurTeamsSkeleton = () => {
  return (
    <div className="relative w-full h-full bg-white">
      {/* Overlay gradient block */}
      <div className="absolute inset-0 w-full md:h-[60%] h-[70%] flex flex-col items-center justify-center px-10 py-10 gap-7 md:py-10 md:px-20 bg-gradient-to-t from-[#2b3990] to-transparent border-white/60">
        <div className="w-full max-w-3xl text-center animate-pulse">
          {/* Title Skeleton */}
          <div className="w-3/4 h-10 mx-auto mb-3 rounded md:h-14 bg-white/30" />
          {/* Highlighted word skeleton */}
          <div className="w-1/4 h-10 mx-auto mb-5 rounded md:h-14 bg-secondary/50" />
          {/* Subtitle skeleton */}
          <div className="w-1/2 h-5 mx-auto rounded bg-white/20" />
        </div>

        {/* Button Skeleton */}
        <div className="w-40 h-12 mx-auto mt-6 border rounded border-white/50 bg-white/20 animate-pulse" />
      </div>

      {/* Image Skeleton */}
      <div className="w-full md:h-[650px] h-[400px] bg-white/20 animate-pulse" />
    </div>
  );
};

export default OurTeamsSkeleton;
