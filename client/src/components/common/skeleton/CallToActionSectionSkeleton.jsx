const CallToActionSectionSkeleton = () => {
  return (
    <div
      className="relative w-full h-[300px] md:h-[400px] px-10 py-20 bg-secondary md:py-28 md:px-20 animate-pulse"
      style={{
        backgroundAttachment: "fixed",
      }}
    >
      {/* Overlay placeholder */}
      <div className="absolute inset-0 bg-[#2b3990]/70" />

      <div className="relative z-10 flex flex-col items-center justify-center gap-7">
        {/* Title skeleton */}
        <div className="w-3/4 h-10 rounded md:h-14 md:w-1/2 bg-white/30" />
        {/* Highlighted part skeleton */}
        <div className="w-1/4 h-10 rounded md:h-14 bg-white/50" />

        {/* Button skeleton */}
        <div className="w-40 h-12 mt-4 border-2 border-white rounded bg-white/20" />
      </div>
    </div>
  );
};

export default CallToActionSectionSkeleton;
