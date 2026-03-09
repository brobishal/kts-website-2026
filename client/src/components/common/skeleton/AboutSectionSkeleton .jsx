
const LifeAtKtsSkeleton = () => {
  return (
    <section className="w-full bg-primary">
      <div className="relative grid items-center grid-cols-1 gap-10 md:gap-20 lg:grid-cols-2 lg:gap-0">
        {/* Left Skeleton: Text Content */}
        <div className="relative flex flex-col items-center justify-center pl-10 lg:pl-20 lg:py-28 md:py-19 py-14">
          <div className="flex flex-col w-full gap-4">
            {/* Title */}
            <div className="w-2/3 h-10 rounded bg-white/20 animate-pulse" />
            {/* Paragraph lines */}
            <div className="w-11/12 h-5 rounded bg-white/10 animate-pulse" />
            <div className="w-10/12 h-5 rounded bg-white/10 animate-pulse" />
            <div className="w-9/12 h-5 rounded bg-white/10 animate-pulse" />
            <div className="w-11/12 h-5 rounded bg-white/10 animate-pulse" />
          </div>
        </div>

        {/* Right Skeleton: Image */}
        <div className="w-full h-[400px] bg-white/10 rounded-l-3xl animate-pulse" />
      </div>
    </section>
  );
};

export default LifeAtKtsSkeleton;
