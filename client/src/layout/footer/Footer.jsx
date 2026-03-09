// import { Link } from "react-router-dom";
// import { FaFacebookF } from "react-icons/fa";
// import { FaLinkedinIn } from "react-icons/fa";
// import whiteLogo from "../../assets/logo/white-logo.svg";
// import { FaInstagram } from "react-icons/fa6";
// import { footerItems } from "../../utils/Constant";
// import { leftCourse } from "../../utils/Constant";
// import { rightCourse } from "../../utils/Constant";
// import { IoLogoTiktok } from "react-icons/io5";
// import { FaYoutube } from "react-icons/fa";

// export const Footer = () => {
//   return (
//     <footer className="w-full px-10 pt-20 md:pt-20 md:px-16 background-color">
//       <div className="grid grid-cols-1 gap-14 md:grid-cols-7 md:gap-16 lg:gap-0 lg:grid-cols-12 md:grid-col-2">
//         <div className="flex flex-col justify-center col-span-3 gap-2 ">
//           <img src={whiteLogo} alt="logo" className="md:w-[150px] w-[180px]" />

//           <div className="flex flex-col">
//             <div className="flex gap-4 mx-1 my-5 text-2xl text-white/70">
//               <Link to="https://www.instagram.com/kts.nepal/">
//                 <FaInstagram className="text-2xl" />
//               </Link>
//               <Link
//                 to="https://www.linkedin.com/company/kathmandu-technical-school/"
//                 target="_blank"
//               >
//                 <FaLinkedinIn className="text-2xl" />
//               </Link>
//               <Link to="https://www.youtube.com/channel/UCMqLqVkPvpKDs9AZb6YlULA">
//                 <FaYoutube className="text-2xl" />
//               </Link>

//               <Link to="https://www.tiktok.com/@kathmandutechnicalschool">
//                 <IoLogoTiktok className="text-2xl" />
//               </Link>
//             </div>
//             <div className="flex flex-col gap-4 text-white/70">
//               <div className="flex items-center gap-2 ">
//                 <FaFacebookF className="text-2xl text-white/70" />

//                 <Link
//                   to="https://www.facebook.com/kathmandutechnicalschool"
//                   target="_blank"
//                   rel="noopener noreferrer"
//                   className="relative flex items-center font-light gap-3 py-2 transition-all duration-200 hover:text-[#fda92f]"
//                 >
//                   {/* <FaFacebookF className="text-2xl text-secondary" /> */}
//                   <span className="text-sm">Facebook (KTS)</span>

//                   {/* <span className="absolute bottom-0 w-1/2 h-[0.5px] bg-secondary"></span> */}
//                 </Link>
//               </div>

//               <div className="flex items-center gap-2">
//                 <FaFacebookF className="text-2xl text-white/70" />
//                 <Link
//                   to="https://www.facebook.com/ktshmc"
//                   target="_blank"
//                   rel="noopener noreferrer"
//                   className="flex items-center gap-3 py-2 font-light transition-all duration-200 hover:text-[#fda92f]"
//                 >
//                   {/* <FaFacebookF className="text-2xl text-secondary" /> */}
//                   <span className="text-sm">Facebook (KTS Hospitality)</span>
//                 </Link>
//               </div>
//             </div>
//           </div>
//         </div>

//         <div className="col-span-3 ">
//           <h5 className="text-xl font-medium uppercase text-secondary text">
//             All things KTS
//           </h5>
//           <ul className="flex flex-col gap-5 text-sm font-light text-white mt-7 opacity-60 ">
//             {footerItems.map(({ label, path }) => (
//               <li key={label}>
//                 <Link to={path}> {label}</Link>
//               </li>
//             ))}
//           </ul>
//         </div>
//         <div className="col-span-3">
//           <h5 className="text-xl font-medium uppercase text-secondary ">
//             For Hospitality
//           </h5>
//           <ul className="flex flex-col gap-5 text-sm font-light text-white mt-7 opacity-60">
//             {leftCourse.map(({ label, path }) => (
//               <li key={label} className="w-[250px]">
//                 <Link to={`/courses/${path}`}> {label}</Link>
//               </li>
//             ))}
//           </ul>
//         </div>
//         <div className="col-span-3 ">
//           <h5 className="text-xl uppercase font-mechatdium text-secondary">
//             For Healthcare
//           </h5>

//           <ul className="flex flex-col gap-5 text-sm font-light text-white mt-7 opacity-60">
//             {rightCourse.map(({ label, path }) => (
//               <li key={label} className="w-[250px]">
//                 <Link to={`/courses/${path}`}> {label}</Link>
//               </li>
//             ))}
//           </ul>
//         </div>
//       </div>
//       <div className="mt-20 border-t-[1px]  border-white/20 py-7 border-opacity-20">
//         <p className="text-sm font-light text-white text-start opacity-70">
//           ©2025 Kathmandu Technical School. All Rights Reserved.
//         </p>
//       </div>
//     </footer>
//   );
// };


import { Link } from "react-router-dom";
import { FaFacebookF, FaLinkedinIn, FaYoutube } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa6";
import { IoLogoTiktok } from "react-icons/io5";
import whiteLogo from "../../assets/logo/white-logo.svg";
import { footerItems, leftCourse, rightCourse } from "../../utils/Constant";

const socialLinks = [
  { icon: <FaInstagram />, url: "https://www.instagram.com/kts.nepal/" },
  { icon: <FaLinkedinIn />, url: "https://www.linkedin.com/company/kathmandu-technical-school/" },
  { icon: <FaYoutube />, url: "https://www.youtube.com/channel/UCMqLqVkPvpKDs9AZb6YlULA" },
  { icon: <IoLogoTiktok />, url: "https://www.tiktok.com/@kathmandutechnicalschool" },
];

const facebookLinks = [
  { label: "Facebook (KTS)", url: "https://www.facebook.com/kathmandutechnicalschool" },
  { label: "Facebook (KTS Hospitality)", url: "https://www.facebook.com/ktshmc" },
];


export const Footer = () => {
  return (
    <footer className="w-full px-10 pt-20 md:px-16 md:pt-20 bg-primary">
      <div className="grid grid-cols-1 gap-14 md:grid-cols-7 md:gap-16 lg:grid-cols-12 lg:gap-0">
        {/* Logo & Social */}
        <div className="flex flex-col col-span-3 gap-4">
          <img src={whiteLogo} alt="logo" className="w-[180px] md:w-[150px]" />
          <div className="flex gap-4 my-5 text-2xl text-white/70">
            {socialLinks.map(({ icon, url }, index) => (
              <Link key={index} to={url} target="_blank" rel="noopener noreferrer">
                {icon}
              </Link>
            ))}
          </div>

          <div className="flex flex-col gap-4 text-white/70">
            {facebookLinks.map(({ label, url }, index) => (
              <div key={index} className="flex items-center gap-2">
                <FaFacebookF className="text-2xl" />
                <Link
                  to={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 py-2 font-light transition-colors duration-200 hover:text-[#fda92f]"
                >
                  <span className="text-sm">{label}</span>
                </Link>
              </div>
            ))}
          </div>
        </div>

        {/* All things KTS */}
        <div className="col-span-3">
          <h5 className="text-xl font-semibold uppercase text-secondary">All things KTS</h5>
          <ul className="flex flex-col gap-5 mt-7">
            {footerItems.map(({ label, path }) => (
              <li key={label}>
                <Link to={path} className="text-sm font-light text-white opacity-60 hover:text-[#fda92f] duration-200 transition-colors ease-initial">{label}</Link>
              </li>
            ))}
          </ul>
        </div>

        {/* For Hospitality */}
        <div className="col-span-3">
          <h5 className="text-xl font-semibold uppercase text-secondary">For Hospitality</h5>
          <ul className="flex flex-col gap-5 mt-7">
            {leftCourse.map(({ label, path }) => (
              <li key={label} className="w-[250px]">
                <Link to={`/courses/${path}`} className="text-sm font-light text-white opacity-60 hover:text-[#fda92f] duration-200 transition-colors ease-initial">{label}</Link>
              </li>
            ))}
          </ul>
        </div>

        {/* For Healthcare */}
        <div className="col-span-3">
          <h5 className="text-xl font-semibold uppercase text-secondary">For Healthcare</h5>
          <ul className="flex flex-col gap-5 mt-7">
            {rightCourse.map(({ label, path }) => (
              <li key={label} className="w-[250px]">
                <Link to={`/courses/${path}`} className="text-sm font-light text-white opacity-60 hover:text-[#fda92f] duration-200 transition-colors ease-initial">{label}</Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-20 border-t border-white/20 py-7">
        <p className="text-sm font-light text-white opacity-70">
          ©2025 Kathmandu Technical School. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
};
