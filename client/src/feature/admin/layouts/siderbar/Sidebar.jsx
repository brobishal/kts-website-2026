import { Link } from "react-router-dom";
import logo from "../../../../assets/logo/white-logo.svg";
import { sidebarData } from "../../utils/AdminConstants";
import { useState } from "react";

const Sidebar = () => {
  const [isActive, setIsActive] = useState(false);
  

  return (
    <div className="flex flex-col gap-10 font-light text-white bg-primary">
      <Link to="/">
        <img src={logo} alt="kts logo" className="pt-8 ml-3 xl:w-35 w-36 xl:mx-5" />
      </Link>
      <div className="flex flex-col gap-4">
        {sidebarData.map(({ title, icon, url }) => (
          <Link to={url} key={title}>
            <div className="flex gap-4 items-center  xl:px-5 xl:py-3 p-3 cursor-pointer hover:bg-[#fda92f] transition-all duration-300">
              <span className="text-3xl">{icon}</span>
              <p className="font-medium">{title}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Sidebar;
