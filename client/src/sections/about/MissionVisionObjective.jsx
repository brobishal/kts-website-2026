import FadeUpAnimation from "../../components/common/fadeup-animation/FadeUpAnimation";

const MissionVisionObjective = () => {
  const blocks = [
    {
      title: "Our Mission",
      description:
        "To train and nurture a socially responsible, technically competent, and future-ready generation of youth through industry and job-specific training, courses, and opportunities led by industry leaders.",
      bgColor: "bg-primary",
      textColor: "text-white",
      lineColor: "bg-white",
    },
    {
      title: "Our Vision",
      description:
        "To build an empowering national and regional ecosystem where job creators and job seekers find their perfect fit in a demanding market.",
      bgColor: "bg-white",
      textColor: "text-primary",
      lineColor: "bg-primary",
    },
    {
      title: "Our Objectives",
      description:
        "At KTS, we strive to provide skills advancement courses to youth that prepares them for employability in both national and global labor markets.",
      bgColor: "bg-[#fda92f]",
      textColor: "text-white",
      lineColor: "bg-white",
    },
  ];

  return (
    <section className="w-full h-full bg-[#fda92f]/10">
      <FadeUpAnimation delay={300}>
        <div className="grid justify-center grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-3 px-7 py-14 md:px-10 lg:px-20 md:py-18 lg:py-28">
          {blocks.map((block, index) => (
            <div
              key={index}
              className={`flex flex-col justify-center items-center text-center px-6 rounded-full ${block.bgColor} w-[350px] h-[350px] lg:w-[400px] lg:h-[400px]`}
            >
              <h3 className={`relative mb-4 text-xl font-semibold uppercase md:text-3xl ${block.textColor}`}>
                {block.title}
                <span
                  className={`absolute w-10 h-1 -translate-x-1/2 left-1/2 -bottom-2 ${block.lineColor}`}
                ></span>
              </h3>
              <p className={`text-base font-light leading-7 md:text-lg ${block.textColor}`}>
                {block.description}
              </p>
            </div>
          ))}
        </div>
      </FadeUpAnimation>
    </section>
  );
};

export default MissionVisionObjective;
