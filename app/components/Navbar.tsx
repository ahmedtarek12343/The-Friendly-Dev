import React from "react";
import { NavLink } from "react-router";
import { FaLaptopCode, FaBars, FaTimes } from "react-icons/fa";
import { useState } from "react";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <nav
      className="bg-gray-800 border-b border-gray-700 shadow-md sticky top-0 z-50"
      data-aos="fade-down"
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <NavLink
          to="/"
          className="flex items-center gap-2 text-lg font-bold text-blue-300"
        >
          <FaLaptopCode className="text-blue-400 text-xl" />
          <span>The Friendly Dev</span>
        </NavLink>

        {/*Desktop Nav*/}
        <div className="hidden md:flex items-center gap-6">
          <div className="space-x-4 text-sm text-gray-300">
            <NavLink
              to="/"
              className={({ isActive }) =>
                isActive
                  ? "text-blue-500 font-bold"
                  : " relative after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-full after:h-0.5 after:bg-blue-500 after:scale-x-0 after:transition after:duration-200 after:origin-center hover:after:scale-x-100"
              }
            >
              Home
            </NavLink>
            <NavLink
              to="/projects"
              className={({ isActive }) =>
                isActive
                  ? "text-blue-500 font-bold"
                  : " relative after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-full after:h-0.5 after:bg-blue-500 after:scale-x-0 after:transition after:duration-200 after:origin-center hover:after:scale-x-100"
              }
            >
              Projects
            </NavLink>
            <NavLink
              to="/blog"
              className={({ isActive }) =>
                isActive
                  ? "text-blue-500 font-bold"
                  : " relative after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-full after:h-0.5 after:bg-blue-500 after:scale-x-0 after:transition after:duration-200 after:origin-center hover:after:scale-x-100"
              }
            >
              Blogs
            </NavLink>
            <NavLink
              to="/about"
              className={({ isActive }) =>
                isActive
                  ? "text-blue-500 font-bold"
                  : " relative after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-full after:h-0.5 after:bg-blue-500 after:scale-x-0 after:transition after:duration-200 after:origin-center hover:after:scale-x-100"
              }
            >
              About
            </NavLink>
            <NavLink
              to="/contact"
              className={({ isActive }) =>
                isActive
                  ? "text-blue-500 font-bold"
                  : " relative after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-full after:h-0.5 after:bg-blue-500 after:scale-x-0 after:transition after:duration-200 after:origin-center hover:after:scale-x-100"
              }
            >
              Contact
            </NavLink>
          </div>
        </div>

        <div className="md:hidden flex items-center gap-4">
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="text-gray-300 hover:text-white text-xl cursor-pointer"
            title="Menu"
          >
            {menuOpen ? "" : <FaBars />}
          </button>
        </div>
      </div>
      {/*Mobile Nav*/}
      <div
        className="transition border-t border-gray-700 px-6 py-8 flex flex-col gap-5 items-center duration-200 ease-in-out w-full fixed top-0 left-0 bg-gray-800 text-center z-50 md:hidden"
        style={
          menuOpen
            ? {
                transform: "scaleY(1)",
                transformOrigin: "top",
                opacity: "1",
              }
            : {
                transform: "scaleY(0)",
                opacity: "0",
                transformOrigin: "top",
              }
        }
      >
        <button onClick={() => setMenuOpen(!menuOpen)}>
          <FaTimes className="text-xl hover:text-red-500 hover:rotate-90 transition duration-200  absolute top-4 right-4 text-gray-30 cursor-pointer" />
        </button>
        <NavLink
          to="/"
          className={({ isActive }) =>
            isActive
              ? "text-blue-500 font-bold"
              : "relative after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-full after:h-0.5 after:bg-blue-500 after:scale-x-0 after:transition after:duration-200 after:origin-center hover:after:scale-x-100"
          }
          onClick={() => setMenuOpen(!menuOpen)}
        >
          Home
        </NavLink>
        <NavLink
          to="/projects"
          className={({ isActive }) =>
            isActive
              ? "text-blue-500 font-bold"
              : "w-fit relative after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-full after:h-0.5 after:bg-blue-500 after:scale-x-0 after:transition after:duration-200 after:origin-center hover:after:scale-x-100"
          }
          onClick={() => setMenuOpen(!menuOpen)}
        >
          Projects
        </NavLink>
        <NavLink
          to="/blog"
          className={({ isActive }) =>
            isActive
              ? "text-blue-500 font-bold"
              : " relative after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-full after:h-0.5 after:bg-blue-500 after:scale-x-0 after:transition after:duration-200 after:origin-center hover:after:scale-x-100"
          }
          onClick={() => setMenuOpen(!menuOpen)}
        >
          Blogs
        </NavLink>
        <NavLink
          to="/about"
          className={({ isActive }) =>
            isActive
              ? "text-blue-500 font-bold"
              : " relative after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-full after:h-0.5 after:bg-blue-500 after:scale-x-0 after:transition after:duration-200 after:origin-center hover:after:scale-x-100"
          }
          onClick={() => setMenuOpen(!menuOpen)}
        >
          About
        </NavLink>
        <NavLink
          to="/contact"
          className={({ isActive }) =>
            isActive
              ? "text-blue-500 font-bold"
              : " relative after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-full after:h-0.5 after:bg-blue-500 after:scale-x-0 after:transition after:duration-200 after:origin-center hover:after:scale-x-100"
          }
          onClick={() => setMenuOpen(!menuOpen)}
        >
          Contact
        </NavLink>
      </div>
    </nav>
  );
};

export default Navbar;
