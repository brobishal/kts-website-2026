import { Link } from "react-router-dom";
import callToAction from "../../assets/images/call-to-action/callToAction.jpg";

const CallToActionSection = () => {
  return (
    <section
      className="relative w-full h-full px-6 py-16 bg-fixed bg-center bg-cover bg-secondary md:px-20 md:py-28"
      style={{ backgroundImage: `url(${callToAction})` }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-[#2b3990]/80"></div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center gap-6 text-center">
        <h2 className="text-3xl font-light text-white uppercase md:text-5xl">
          Make The <span className="font-bold">FIRST MOVE</span>
        </h2>

        <Link
          to="/student-registration"
          className="px-7 py-3 text-base text-white uppercase border-2 border-white rounded-md hover:bg-[#fda92f] transition-colors duration-300"
        >
          Apply Now
        </Link>
      </div>
    </section>
  );
};

export default CallToActionSection;
