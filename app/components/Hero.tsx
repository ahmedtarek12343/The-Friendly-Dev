import React from "react";
import { Link } from "react-router";

const Hero = () => {
  return (
    <header
      id="header"
      className="text-center py-20 px-4 bg-gray-900 text-white transition-colors duration-300"
    >
      <div className="" data-aos="fade-up">
        <h2 className="text-[clamp(1.6rem,3vw,2rem)] text-left md:text-center font-bold mb-4">
          Hey, I'm Ahmed
        </h2>
        <p className="text-[clamp(1rem,2.5vw,1.25rem)] text-left md:text-center text-gray-300 max-w-2xl mx-auto mb-12">
          I build friendly web experiences and help others become confident,
          modern developers.
        </p>
        <div className="flex flex-col md:flex-row md:justify-center gap-4">
          <Link
            to="/projects"
            className="bg-blue-600 text-white  px-6 py-2 rounded hover:bg-blue-700 transition-colors duration-300"
          >
            View Projects
          </Link>
          <Link
            to="/contact"
            className="bg-gray-600 text-white  px-6 py-2 rounded hover:bg-gray-700 transition-colors duration-300"
          >
            Contact Me
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Hero;
