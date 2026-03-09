import FadeUpAnimation from "../../components/common/fadeup-animation/FadeUpAnimation";
import FadeUpAnimationRight from "../../components/common/fadeup-animation/FadeUpAnimationRight";
import lifeAtKts from "../../assets/images/About-us/lifeAtKts.jpg";

const AboutSection = () => {
  return (
    <section className="w-full bg-primary">
      <div className="grid items-center grid-cols-1 gap-12 px-6 py-14 md:grid-cols-2 md:gap-16 md:px-10 md:py-20 lg:gap-20 lg:px-20 lg:py-28">
        {/* TEXT */}
        <FadeUpAnimation delay={300}>
          <div className="flex flex-col justify-center">
            <h2 className="text-3xl font-bold tracking-wide text-white uppercase md:text-5xl">
              Life at <span className="text-secondary">KTS</span>
            </h2>

            {/* Short intro */}
            <p className="max-w-2xl mt-5 text-base leading-8 text-white/90 md:text-lg md:leading-9">
              Established in 2016, KTS delivers real‑world, experience‑driven vocational training that prepares graduates for global opportunities.
            </p>

            {/* Bullet list */}
            <ul className="max-w-2xl mt-6 space-y-3 text-base leading-8 text-white/90 md:text-lg">
              {[
                { title: "Modern campus", desc: "4,200 sq. yards with industry‑grade labs and learning spaces." },
                { title: "Expert faculty", desc: "Home to experienced instructors and mentors." },
                { title: "Global certifications", desc: "CTEVT, City & Guilds (UK), and CIBT (Australia)." },
                { title: "Career pathways", desc: "Internships & OJT with national and international partners." },
              ].map((item, idx) => (
                <li key={idx} className="flex gap-3">
                  <span className="w-2 h-2 mt-2 rounded-full bg-secondary shrink-0" />
                  <span>
                    <strong className="text-white">{item.title}:</strong> {item.desc}
                  </span>
                </li>
              ))}
            </ul>

            {/* Pull-quote / testimonial */}
            <figure className="max-w-2xl p-6 mt-8 border rounded-2xl bg-white/10 border-white/15 md:p-7 backdrop-blur-sm">
              <blockquote className="text-base leading-8 text-white md:text-lg md:leading-9">
                “KTS gave me hands‑on training and the confidence to start my career abroad. The mentorship and real kitchen experience made all the difference.”
              </blockquote>
              <figcaption className="mt-3 text-sm text-white/70 md:text-base">
                — Aayusha Shrestha, Culinary Arts Graduate
              </figcaption>
            </figure>
          </div>
        </FadeUpAnimation>

        {/* IMAGE */}
        <FadeUpAnimationRight delay={600}>
          <img
            src={lifeAtKts}
            alt="Students and campus life at KTS"
            className="w-full h-[380px] md:h-[460px] lg:h-[520px] object-cover rounded-2xl lg:rounded-3xl lg:rounded-l-3xl"
            loading="lazy"
            decoding="async" // improves performance
            fetchpriority="low" // prioritize other content first
          />
        </FadeUpAnimationRight>
      </div>
    </section>
  );
};

export default AboutSection;
