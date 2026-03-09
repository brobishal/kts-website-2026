import student1 from "../../assets/images/About-us/student1.jpg";
import studentCulinary from "../../assets/images/About-us/studentCulinary1.jpg";
import studentCulinary2 from "../../assets/images/About-us/studentCulinary2.jpg";

import FadeUpAnimation from "../../components/common/fadeup-animation/FadeUpAnimation";

const WhoWeAre = () => {
  const images = [
    {
      src: studentCulinary,
      alt: "Culinary training",
      className: "border-b-8 border-secondary",
    },
    {
      src: studentCulinary2,
      alt: "Hospitality training",
      className: "mt-20 border-t-8 border-primary",
    },
    {
      src: student1,
      alt: "Student training",
      className: "border-b-8 border-secondary",
    },
  ];

  return (
    <section className="w-full padding-xy">
      {/* Heading */}
      <FadeUpAnimation delay={300}>
        <h2 className="lg:w-[900px] w-full text-3xl md:text-5xl font-bold uppercase text-primary">
          <span className="font-semibold text-secondary">Nepal Culinary</span>  Training for Excellence
        </h2>
      </FadeUpAnimation>

      {/* Description */}
      <FadeUpAnimation delay={400}>
        <p className="text-base font-light leading-9 text-justify my-7 md:text-lg">
          Kathmandu Technical School (KTS), established on 26th May 2016, is
          dedicated to equipping individuals with pragmatic competencies
          essential for thriving careers in caregiving and hospitality.
          Through a rigorous curriculum and hands-on vocational training,
          KTS meticulously prepares its students to excel in the
          increasingly competitive and dynamic global job market.
        </p>
      </FadeUpAnimation>

      {/* Images */}
      <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-3 xl:gap-20 mt-14">
        {images.map(({ src, alt, className }, index) => (
          <FadeUpAnimation key={index} delay={500 + index * 200}>
            <img
              src={src}
              alt={alt}
              loading="lazy"
              className={`w-full h-[400px] object-cover rounded-3xl ${className}`}
            />
          </FadeUpAnimation>
        ))}
      </div>
    </section>
  );
};

export default WhoWeAre;
