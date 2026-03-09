import { teams } from "../../utils/Constant";
const TeamSection = () => {
  return (
    <div className="w-full padding-xy">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-3 md:grid-col-2 ">
        {teams.map(({ fullname, image, designation, briefDescription }) => (
          <div
            className="relative overflow-hidden transition-all duration-300 cursor-pointer group rounded-3xl"
            key={fullname}
          >
            <img
              src={image}
              alt="team"
              className="w-full h-[500px] object-cover rounded-3xl group-hover:scale-110 transform-3d transition-all duration-300 ease-linear"
            />
            <div className="absolute bottom-0 left-0 right-0 flex flex-col items-center justify-end w-full gap-2 py-4 bg-[#2b3990]/60 backdrop-blur rounded-b-3xl">
              <p className="text-xl font-light text-white md:text-2xl">
                {fullname}
              </p>
              <p className="font-light text-white">{designation}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TeamSection;
