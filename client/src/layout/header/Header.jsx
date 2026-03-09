import { useEffect, useState, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import { GiHamburgerMenu } from "react-icons/gi";
import { MdClose } from "react-icons/md";
import { IoChevronDownSharp, IoChevronUpSharp } from "react-icons/io5";

import logo from "../../assets/logo/kts-logo.svg";
import whiteLogo from "../../assets/logo/white-logo.svg";
import courses from "../../assets/images/Courses/courses.jpg";
import insight from "../../assets/images/Blogs/insight.jpg";

import { navItems } from "../../utils/Constant";
import Button from "../../components/common/buttons/Button";
import FullWithMenu from "../../components/common/menu/FullWithMenu";

export const Header = () => {
  const [toggle, setToggle] = useState(false);
  const [sticky, setSticky] = useState(false);
  const [activeSubMenu, setActiveSubMenu] = useState(null);
  const { pathname } = useLocation();
  const navRef = useRef(null);

  const isActive = (path) =>
    path === "/" ? pathname === "/" : pathname.startsWith(path);

  const toggleMenu = () => setToggle((prev) => !prev);

  const handleLinkClick = (label) => {
    if (label === "Courses" || label === "Insights") {
      setActiveSubMenu((prev) => (prev === label ? null : label));
    } else {
      setActiveSubMenu(null);
      setToggle(false);
    }
  };

  useEffect(() => {
    const handleScroll = () => setSticky(window.scrollY > 0);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (navRef.current && !navRef.current.contains(event.target)) {
        setActiveSubMenu(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const renderSubMenuToggle = (label) =>
    activeSubMenu === label ? (
      <IoChevronUpSharp className="transition-transform duration-200" />
    ) : (
      <IoChevronDownSharp className="transition-transform duration-200" />
    );

  return (
    <header ref={navRef} className="fixed top-0 left-0 z-50 w-full">
      {/* Desktop / Main Nav */}
      <nav
        className={`flex items-center justify-between px-7 md:px-10 lg:px-20 py-3 transition-all ${sticky ? "bg-white/80 backdrop-blur-xs shadow" : "text-white"
          }`}
      >
        <Link to="/">
          <img
            src={sticky ? logo : whiteLogo}
            alt="KTS Logo"
            className="w-[100px] md:w-[150px]"
          />
        </Link>

        {/* Desktop Navigation */}
        <ul className="items-center hidden gap-8 xl:flex lg:gap-12">
          {navItems.map(({ label, path, submenu }) => (
            <li key={label} className="relative group">
              <Link
                to={path}
                onClick={() => handleLinkClick(label)}
                className={`flex items-center gap-1 text-lg font-normal transition-all duration-300 ease-linear hover:text-[#fda92f] ${isActive(path) ? "text-secondary font-medium" : ""
                  }`}
              >
                {label}
                {(label === "Courses" || label === "Insights") &&
                  renderSubMenuToggle(label)}
              </Link>

              {(label === "Courses" || label === "Insights") && (
                <FullWithMenu
                  subMenuRef={navRef}
                  activeSubMenu={activeSubMenu === label}
                  navItems={navItems}
                  label={label}
                  image={label === "Courses" ? courses : insight}
                  menuType={label}
                  setActiveSubMenu={setActiveSubMenu}
                  isActive={isActive}
                />
              )}
            </li>
          ))}

          <Button
            btnName="Apply Now"
            path="student-registration"
            className="px-5 py-3 font-medium border-1 border-secondary hover-stroke bg-secondary"
          />
        </ul>

        {/* Mobile Menu Toggle */}
        {toggle ? (
          <MdClose
            className="text-3xl cursor-pointer xl:hidden text-secondary"
            onClick={toggleMenu}
          />
        ) : (
          <GiHamburgerMenu
            className="text-3xl cursor-pointer xl:hidden text-secondary"
            onClick={toggleMenu}
          />
        )}
      </nav>

      {/* Mobile Menu */}
      <nav
        className={`xl:hidden w-full px-8 md:px-10 lg:px-20 py-10 shadow-2xl bg-[#2b3990]/80 backdrop-blur-md transition-all duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] ${toggle ? "opacity-100 visible translate-y-0" : "opacity-0 invisible -translate-y-2"
          }`}
      >
        <ul className="flex flex-col gap-5 text-white">
          {navItems.map(({ label, path, submenu }) => (
            <li key={label} className="py-2 transition-all duration-200 rounded-lg">
              <div className="flex flex-col">
                <Link
                  to={path}
                  onClick={() => handleLinkClick(label)}
                  className={`flex items-center gap-1 text-lg font-normal transition-all duration-300 hover:text-[#fda92f] ${isActive(path) ? "text-secondary font-medium" : ""
                    }`}
                >
                  {label}
                  {(label === "Courses" || label === "Insights") &&
                    renderSubMenuToggle(label)}
                </Link>

                {/* Mobile Submenu */}
                {(label === "Courses" || label === "Insights") && submenu && (
                  <div
                    className={`overflow-hidden transition-all duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] ${activeSubMenu === label
                        ? "max-h-96 opacity-100"
                        : "max-h-0 opacity-0"
                      }`}
                  >
                    <div className="flex flex-col gap-2 pl-4 bg-white mt-7 py-7 rounded-xl">
                      {submenu.map((item) => (
                        <Link
                          key={item.path}
                          to={item.path}
                          className="block text-lg font-normal uppercase text-primary hover:text-secondary"
                          onClick={() => setActiveSubMenu(null)}
                        >
                          {item.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </li>
          ))}

          <li className="mt-4">
            <Link
              to="/student-registration"
              onClick={() => setActiveSubMenu(null)}
              className="px-5 py-3 font-medium transition-all duration-300 rounded-lg border-1 border-secondary hover-stroke bg-secondary hover:translate-x-1"
            >
              Apply Now
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
};
