import FadeUpAnimation from "../../components/common/fadeup-animation/FadeUpAnimation";
import TestimonialSlider from "../../components/common/slider/TestimonialSlider";

const TestimonialSection = () => {
  return (
    <section className="w-full bg-primary px-7 md:px-10 lg:px-20 py-14 md:py-20 lg:py-24">
      <FadeUpAnimation delay={200}>
        <h2 className="text-3xl font-bold text-center text-white uppercase md:text-5xl">
          Testimonials
        </h2>
      </FadeUpAnimation>
      <FadeUpAnimation delay={300}>
        <p className="max-w-3xl mx-auto mt-3 text-center text-white/80">
          Real stories from learners who built global careers with KTS.
        </p>
      </FadeUpAnimation>

      <div className="mt-10 md:mt-12">
        <TestimonialSlider />
      </div>
    </section>
  );
};

export default TestimonialSection;

