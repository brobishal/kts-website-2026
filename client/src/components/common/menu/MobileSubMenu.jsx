import { Link } from "react-router-dom";

const MobileSubMenu = ({
  subMenuRef,
  activeSubMenu,
  label,
  navItems,
  image,
  menuType,
  setActiveSubMenu,
}) => {
  // const items = navItems.find((item)=> item.label === menuType)
  return (
    <div
      ref={subMenuRef}
      className={`fixed left-0 right-0 top-24 z-50 w-full px-7 md:px-10 lg:px-20 py-0 shadow-md bg-white transition-all duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] ${
        activeSubMenu
          ? "opacity-100 visible translate-y-0"
          : "opacity-0 invisible -translate-y-2"
      }`}
    >
      <div className="grid items-center grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-5">
        {/* Left Column - Course Categories */}
        <div className="flex flex-col col-span-1 pr-6 border-r border-black/10 gap-7">
          {/* <p className="relative text-3xl font-normal uppercase text-primary">
            {label}
            <span className="absolute -bottom-2 left-0 w-[20%] h-1 bg-secondary"></span>
          </p> */}
          {/* <img
            src={image} // Make sure to import this image
            alt="course"
            className="w-full h-[150px] max-w-[200px] object-cover rounded-2xl"
          /> */}
        </div>

        {/* Right Column - Course Items */}
        <div className="flex flex-col gap-4 ">
          {navItems
            .find((item) => item.label === menuType)
            ?.submenu?.map((data) => (
              <div key={data.path} className="relative group">
                <Link
                  to={data.path}
                  className="block text-lg font-normal uppercase transition-colors duration-200 text-primary hover:text-secondary"
                  onClick={() => setActiveSubMenu(null)}
                >
                  {data.label}
                  <span className="w-1/2 h-2 bg-secondary"></span>
                </Link>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
};

export default MobileSubMenu;
