// import { Link } from "react-router-dom";
// // import cullernery from "../../../assets/images/Courses/Cookery/cookery"
// const FullWithMenu = ({
//   subMenuRef,
//   activeSubMenu,
//   label,
//   navItems,
//   image,
//   menuType,
//   setActiveSubMenu,
//   isActive,
// }) => {
//   // const items = navItems.find((item)=> item.label === menuType)
//   return (
//     <div
//       ref={subMenuRef}
//       className={`fixed left-0 right-0 top-24 z-50 w-full  shadow-md bg-white transition-all duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] ${
//         activeSubMenu
//           ? "opacity-100 visible translate-y-0"
//           : "opacity-0 invisible -translate-y-2"
//       }`}
//     >
//       <div className="grid items-center grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-5 ">
//         {/* Left Column - Course Categories */}
//         <div className="relative flex flex-col items-center justify-center col-span-1 pr-6 border-r py-28 border-black/10 gap-7 px-7 md:px-10 lg:px-20 ">
//           <img
//             src={image} // Make sure to import this image
//             alt="course"
//             className="absolute inset-0 flex items-center justify-center object-cover w-full h-full"
//           />
//           <div className="absolute inset-0 bg-black/60"></div>
//           <p className="relative text-3xl font-normal text-white uppercase">
//             {/* <span className="absolute -bottom-2 left-0 w-[20%] h-[50%] z-20 bg-secondary"></span> */}

//             {label}
//           </p>
//         </div>

//         {/* Right Column - Course Items */}
//         <div className="flex col-span-4 gap-20 ">
//           {navItems
//             .find((item) => item.label === menuType)
//             ?.submenu?.map((data) => (
//               <div
//                 key={data.path}
//                 className="flex items-center gap-20 fex-col group"
//               >
//                 <Link
//                   to={data.path}
//                   className={`relative text-lg font-normal uppercase transition-colors duration-200 text-primary 
//                     ${
//                       isActive(data.path) ? "text-secondary font-medium" : ""
//                     } `}
//                   onClick={() => setActiveSubMenu(null)}
//                 >
//                   {data.label}
//                   <span className="absolute left-0 w-1/4 h-1 -bottom-1 bg-secondary"></span>
//                 </Link>
//                 <Link to={data.path}>
//                   {data?.img && (
//                     <div className="relative">
//                       <img
//                         src={data.img}
//                         alt={data.imageAlt}
//                         className=" w-[200px] border-2 border-primary object-center h-[120px] rounded-lg object-cover"
//                       />
//                       <div className="absolute inset-0 bg-gradient-to-br from-[#2b3990] to-transparent rounded-lg "></div>
//                     </div>
//                   )}
//                 </Link>
//               </div>
//             ))}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default FullWithMenu;


import { Link } from "react-router-dom";

const FullWithMenu = ({
  subMenuRef,
  activeSubMenu,
  label,
  navItems,
  image,
  menuType,
  setActiveSubMenu,
  isActive,
}) => {
  const menuItems = navItems.find((item) => item.label === menuType)?.submenu;

  return (
    <div
      ref={subMenuRef}
      className={`fixed left-0 right-0 top-24 z-50 w-full shadow-md bg-white transition-all duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] ${
        activeSubMenu
          ? "opacity-100 visible translate-y-0"
          : "opacity-0 invisible -translate-y-2"
      }`}
    >
      <div className="grid items-center grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-5">
        {/* Left Column - Course Categories */}
        <div className="relative flex flex-col items-center justify-center col-span-1 border-r gap-7 px-7 py-28 border-black/10 md:px-10 lg:px-20">
          <img
            src={image}
            alt="course"
            className="absolute inset-0 object-cover w-full h-full"
          />
          <div className="absolute inset-0 bg-black/60"></div>
          <p className="relative text-3xl font-bold text-white uppercase">
            {label}
          </p>
        </div>

        {/* Right Column - Course Items */}
        <div className="flex col-span-4 gap-20">
          {menuItems?.map((data) => (
            <div key={data.path} className="flex flex-col items-start gap-4 group">
              <Link
                to={data.path}
                className={`relative text-lg font-semibold uppercase transition-colors duration-200 text-primary ${
                  isActive(data.path) ? "text-secondary font-medium" : ""
                }`}
                onClick={() => setActiveSubMenu(null)}
              >
                {data.label}
                <span className="absolute left-0 w-1/4 h-1 -bottom-1 bg-secondary"></span>
              </Link>

              {data.img && (
                <Link to={data.path} className="relative w-[200px] h-[120px] rounded-lg overflow-hidden border-2 border-primary">
                  <img
                    src={data.img}
                    alt={data.imageAlt || data.label}
                    className="object-cover w-full h-full"
                  />
                  <div className="absolute inset-0 bg-gradient-to-br from-[var(--primary-color)] to-transparent rounded-lg"></div>
                </Link>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FullWithMenu;
