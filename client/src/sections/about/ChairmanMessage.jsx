import manojPaudel from "../../assets/images/Chairman/manoj-paudel.jpg";
import FadeUpAnimation from "../../components/common/fadeup-animation/FadeUpAnimation";

const ChairmanMessage = () => {
  return (
    <section className="w-full bg-white padding-xy">
      <FadeUpAnimation delay={300}>
        <h2 className="text-3xl font-bold text-center uppercase text-secondary md:text-5xl">
          <span className="text-primary">Chairman</span> Message
        </h2>
      </FadeUpAnimation>

      <FadeUpAnimation delay={300}>
        <div className="grid items-center justify-center grid-cols-1 gap-10 py-20 lg:grid-cols-2 md:gap-20">
          <img
            src={manojPaudel}
            alt="Chairman Manoj Paudel"
            loading="lazy"
            className="w-full h-[400px] md:h-[630px] object-cover rounded-3xl"
          />

          <div className="relative">
            <p className="text-lg font-light leading-7 leading-9 text-justify md:text-2xl text-primar">
              Kathmandu Technical School (KTS) is a reputed institution offering
              specialized vocational training, particularly excelling in
              caregiver education. With a focus on practical skills,
              industry-relevant curriculum, and experienced faculty, KTS equips
              students with the expertise needed for professional success.
            </p>

            <div className="relative mt-5 ml-10">
              <p className="text-lg font-semibold text-black uppercase md:text-2xl">
                Manoj Poudel
              </p>
              <span className="text-base font-light md:text-lg text-primary">
                Chairman
              </span>

              <span className="absolute bottom-0 w-2 h-12 md:w-3 md:h-14 -left-7 bg-secondary" />
            </div>
          </div>
        </div>
      </FadeUpAnimation>
    </section>
  );
};

export default ChairmanMessage;
