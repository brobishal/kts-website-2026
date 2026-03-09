import Marquee from "react-fast-marquee";

const Slider = ({ data, isLoading }) => {
  return (
    <Marquee pauseOnHover={true} className="px-20">
      <div className="relative flex gap-10 ">
        {isLoading
          ? [...Array(6)].map((_, index) => (
              <div
                key={index}
                className="md:h-[400px] h-[300px] md:w-[400px] w-[400px] rounded-2xl bg-gray-300 animate-pulse"
              />
            ))
          : data?.data?.results?.map(({ image, imageAlt }, index) => (
              <div key={index}>
                <img
                  src={`${import.meta.env.VITE_IMAGE_URL}/${image}`}
                  alt={imageAlt}
                  loading="lazy"
                  className="md:h-[300px] h-[300px] md:w-[400px] w-[400px] mx-2 object-cover  rounded-2xl "
                />
                <div className="absolute bottom-0  left-0 right-0 h-[30%]  bg-gradient-to-t from-[#fda92f]/40 to-transparent"></div>
              </div>
            ))}
      </div>
    </Marquee>
  );
};

export default Slider;
