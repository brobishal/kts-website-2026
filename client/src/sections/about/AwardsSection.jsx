import AwardCard from "../../components/common/cards/AwardCard";

const AwardsSection = () => {
  return (
    <div className="w-full padding-xy">
      <h2 className="md:text-[50px] uppercase  text-3xl font-light text-center">
        Awards and Recognition
      </h2>
      <p className=" text-xl mt-4 mb-8 max-w-5xl max-auto mx-auto text-center font-extralight">
        Experience excellence at its finest at Kathmandu Technical School —
        globally recognized and celebrated. We are defined by what the world
        says about us.
      </p>
      <AwardCard />
    </div>
  );
};

export default AwardsSection;
