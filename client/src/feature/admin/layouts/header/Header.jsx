import { FaUserCog } from "react-icons/fa";
import { userLogout } from "../../../../services/userServices";
import { useNavigate } from "react-router-dom";
import Popup from "reactjs-popup";
import "reactjs-popup/dist/index.css";

const Header = () => {
  const navigate = useNavigate();
  const handleLogout = async () => {
    try {
      // await userLogout(navigate);
      localStorage.removeItem("auth");
      navigate("/admin/login");


    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="inset-0 flex items-center justify-end w-full h-16 pr-10 bg-white border-b border-b-gray-400 text-primary">
      <Popup
        trigger={
          <div className="h-full cursor-pointer menu-item">
            <FaUserCog className="h-full text-3xl cursor-pointer" />
          </div>
        }
        position="bottom"
        on="click"
        closeOnDocumentClick
        mouseLeaveDelay={300}
        mouseEnterDelay={0}
        contentStyle={{ padding: "0px", border: "none" }}
        arrow={false}
        className="bg-amber-700"
      >
        <div className="bg-white border border-gray-200 rounded-lg shadow-lg ">
          {/* <div className="px-8 py-4 transition-colors duration-150 border-gray-300 cursor-pointer border-b-1 menu-item hover:bg-gray-100">
            Settings
          </div> */}
          <button
            onClick={handleLogout}
            className="px-8 py-4 transition-colors duration-150 cursor-pointer menu-item hover:bg-gray-100"
          >
            Logout
          </button>
        </div>
      </Popup>
    </div>
  );
};

export default Header;
