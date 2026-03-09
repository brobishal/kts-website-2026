import FadeUpAnimation from "../../components/common/fadeup-animation/FadeUpAnimation";
import whyChooseUs from "../../assets/images/About-us/whyChooseUs.png";

const BetterFutureSection = () => {
  return (
    <section
      className="
        relative w-full 
        bg-gradient-to-b from-[#fda92f]/8 via-[#fda92f]/5 to-white
        px-7 md:px-10 lg:px-20 
        pt-14 md:pt-18 lg:pt-28
        overflow-hidden
      "
    >
      {/* Background ornaments */}
      <div aria-hidden className="absolute inset-0 pointer-events-none -z-10">
        {/* Soft blob */}
        <div className="absolute left-1/2 top-12 -translate-x-1/2 h-[520px] w-[520px] md:h-[640px] md:w-[640px] rounded-full bg-gradient-to-tr from-[#F9B233]/18 to-[#2B3990]/10 blur-3xl" />
        {/* Dotted pattern */}
        <div
          className="absolute inset-6 rounded-3xl"
          style={{
            backgroundImage: "radial-gradient(rgba(43,57,144,0.08) 1px, transparent 1px)",
            backgroundSize: "16px 16px",
          }}
        />
      </div>

      <div className="flex flex-col items-center max-w-6xl mx-auto text-center">
        {/* Headline */}
        <FadeUpAnimation delay={100}>
          <h2 className="text-3xl font-bold tracking-wide uppercase md:text-5xl text-primary">
            Step Into a Better Future
          </h2>
        </FadeUpAnimation>

        {/* Tagline */}
        <FadeUpAnimation delay={200}>
          <p className="mt-3 text-lg font-medium md:text-xl text-primary">
            Empower your career with globally recognized skills.
          </p>
        </FadeUpAnimation>

        {/* Description */}
        <FadeUpAnimation delay={300}>
          <p className="max-w-3xl mt-3 text-base font-light leading-8 md:text-lg text-black/80">
            At KTS, we offer in‑demand courses that build real workplace ability.
            Our competency‑based approach ensures you graduate job‑ready for the global market.
          </p>
        </FadeUpAnimation>

        {/* Illustration / Image */}
        <FadeUpAnimation delay={400}>
          <figure className="relative w-full max-w-5xl mt-8">
            <img
              src={whyChooseUs}
              alt="KTS students preparing for future careers"
              loading="lazy"
              decoding="async"
              className="w-full h-[300px] md:h-[600px] lg:h-[800px] object-cover object-bottom rounded-2xl"
            />
          </figure>
        </FadeUpAnimation>

        {/* Optional CTA row */}
        {/* <div className="flex gap-4 mt-6">
          <a
            href="/courses"
            className="px-5 py-3 text-white transition rounded-lg bg-secondary hover:opacity-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-secondary/40"
          >
            Explore Programs
          </a>
          <a
            href="/placements"
            className="px-5 py-3 transition border rounded-lg border-primary/20 text-primary hover:bg-primary hover:text-white"
          >
            See Placements
          </a>
        </div> */}
      </div>
    </section>
  );
};

export default BetterFutureSection;
