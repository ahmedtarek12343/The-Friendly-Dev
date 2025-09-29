import React from "react";
import { Link } from "react-router";

const AboutPreview = () => {
  return (
    <section
      className="mt-12 p-10 flex flex-col items-center gap-8 bg-gray-900 md:flex-row"
      data-aos="zoom-in"
      data-aos-delay="500"
    >
      <img
        src="/images/profile.jpg"
        alt="profile"
        className="w-32 h-32 object-cover rounded-full border-4 border-blue-500 shadow-md"
      />
      <div className="">
        <h2 className="text-2xl font-bold text-white mb-2">About Me</h2>
        <p className="text-gray-200 mb-4 max-w-4xl">
          I am a Web Developer with a passion for creating user-friendly web
          experiences. My goal is to help others become confident, modern
          developers.
        </p>
        <Link
          className="inline-block text-sm text-blue-500 transition hover:underline hover:underline-offset-3"
          to="/about"
        >
          Learn More
        </Link>
      </div>
    </section>
  );
};

export default AboutPreview;
