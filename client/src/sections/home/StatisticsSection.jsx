import CountUp from "react-countup";
import { statisticsData } from "../../utils/statisticsData";
import { useInView } from "react-intersection-observer";

const Statistics = () => {
  const { ref, inView } = useInView({
    threshold: 0.5,
    triggerOnce: true,
  });

  return (
    <section
      ref={ref}
      className="flex flex-col justify-center w-full md:py-20 py-10 md:flex-row md:gap-16 lg:gap-28 border-b-1   border-[#2b3990]/10  px-7 md:px-10 lg:px-20 "
    >
      {statisticsData.map((item) => (
        <div
          key={item.text}
          className="flex flex-col items-center justify-center gap-4 p-10"
        >
          <span>{item.icon}</span>
          <p className="mb-2 text-4xl font-semibold md:text-5xl text-primary">
            {inView ? (
              <CountUp
                end={item.end}
                duration={item.duration}
                suffix={item.suffix}
                start={0}
              />
            ) : (
              "0"
            )}
          </p>
          <p className="text-lg uppercase font-noraml text-primary">
            {item.text}
          </p>
        </div>
      ))}
    </section>
  );
};

export default Statistics;
