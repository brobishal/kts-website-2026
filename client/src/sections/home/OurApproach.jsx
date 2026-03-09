import FadeUpAnimation from "../../components/common/fadeup-animation/FadeUpAnimation";
import { ourApproach } from "../../utils/Constant";

const OurApproach = () => {
  // Define background colors (change to gradient if you want)
  const colors = [
    "bg-primary shadow-2xl shadow-[#2b3990] hover:scale-110  ", // Blue
    "bg-secondary shadow-2xl shadow-[#fda92f] hover:scale-110 ", 
    "bg-[#2b3990]/80 shadow-2xl shadow-[#2b3990] hover:scale-110 ",
    "bg-[#2b3990] shadow-2xl shadow-[#2b3990] hover:scale-110",
    "bg-[#fda92f]/80 shadow-2xl shadow-[#fda92f] hover:scale-110"  // Purple
  ];

  return (
    <div className="relative w-full h-full px-10 py-20 bg-white md:py-28 lg:px-20 ">
      <div className="lg:col-span-3 md:col-span-2">
        <FadeUpAnimation delay={300}>
          <h2 className="text-3xl font-bold uppercase text-primary md:text-5xl">
            Our Approach
          </h2>
        </FadeUpAnimation>
      </div>

      <FadeUpAnimation delay={300}>
        <div className="grid items-center justify-center h-full grid-cols-1 gap-5 pt-10 md:pt-20 md:grid-cols-2 xl:grid-cols-5 ">
          {ourApproach.map(({ num, title, description }, index) => (
            <div
              key={index}
              className={`relative px-10 py-10 
                ${index === 0 || index === 2 || index === 4 ? "h-[150px] w-[150px]" : "md:mt-12 h-[250px] w-[250px]"} 
                flex items-center justify-center mt-5
                ${colors[index % colors.length]} 
                duration-300 ease-linear rounded-full `}
            >
              <h3 className="relative text-xl font-normal text-center text-white md:text-xl">
                {title}
              </h3>
            </div>
          ))}
        </div>
      </FadeUpAnimation>
    </div>
  );
};

export default OurApproach;

