import KTS from "../../assets/videos/KTS.mp4";
import { Link } from "react-router-dom";

const HomeHeroSection = () => {
  return (
    <section className="relative w-full h-screen">
      {/* Video Background */}
      <video
        className="absolute top-0 left-0 object-cover w-full h-full"
        autoPlay
        loop
        muted
        playsInline
        poster="/path/to/fallback.jpg" // optional: fallback image for slower networks
        title="KTS Campus Video"
      >
        <source src={KTS} type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/40" />

      {/* Content */}
      <div className="relative z-10 flex flex-col justify-center h-full gap-6 px-6 text-white sm:px-12 lg:px-20">
        <h1 className="text-4xl font-bold leading-tight uppercase sm:text-5xl md:text-6xl lg:text-7xl">
          Be Skilled, Be Employed
        </h1>
        <p className="max-w-3xl text-base font-light leading-relaxed tracking-wide sm:text-lg md:text-xl">
          Empowering professionals in hospitality and caregiving industry
          through world-class training, practical skills & mentorship.
        </p>
        <Link
          to="/who-we-are"
          className="py-3 text-base font-light text-white uppercase transition-all duration-300 ease-in-out border-2 rounded-lg w-fit px-7 bg-secondary border-secondary hover:bg-transparent hover:scale-105 hover:text-secondary"
          aria-label="Explore more about KTS"
        >
          Explore more
        </Link>
      </div>
    </section>
  );
};

export default HomeHeroSection;
