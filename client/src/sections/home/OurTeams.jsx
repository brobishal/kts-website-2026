import team from "../../assets/images/Teams/team.jpg";
import FadeUpAnimation from "../../components/common/fadeup-animation/FadeUpAnimation";

const OurTeams = () => {
  return (
    <section className="relative w-full h-full overflow-hidden bg-white">
      {/* Background Image */}
      <img
        src={team}
        alt="KTS Team"
        loading="lazy"
        decoding="async"
        className="w-full h-[400px] md:h-[650px] object-cover brightness-90"
      />

      {/* Overlay for contrast */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#2b3990]/80 via-[#2b3990]/30 to-transparent pointer-events-none" />

      {/* Text Content */}
      <div className="absolute inset-0 flex flex-col items-center justify-end px-6 pb-12 text-center md:pb-20">
        <FadeUpAnimation delay={300}>
          <h2 className="text-3xl font-light tracking-wide text-white uppercase md:text-5xl">
            Meet The <span className="font-bold text-[#F9B233]">Team</span>
          </h2>
          <p className="mt-2 text-sm font-light md:text-lg text-white/90">
            Passionate people, expert service.
          </p>
        </FadeUpAnimation>
      </div>
    </section>
  );
};

export default OurTeams;
