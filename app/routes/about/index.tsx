import React from "react";

const AboutPage = () => {
  return (
    <div className="max-w-5xl mx-auto px-6 py-16 bg-gray-900">
      {/* {Intro} */}
      <div className="flex flex-col items-center gap-10 mb-12 md:flex-row md:items-start">
        <img
          src="/images/profile.jpg"
          alt="profile"
          className="w-40 h-40 object-cover rounded-full border-4 border-blue-500 shadow-md"
        />
        <div className="">
          <h1 className="text-3xl font-bold text-white mb-2">Hey, I'm Ahmed</h1>
          <p className="text-gray-300">
            I am a Web Developer with a passion for creating user-friendly web
            experiences. My goal is to help others become confident, modern
            developers.
          </p>
        </div>
      </div>
      {/* Bio section */}
      <div className="mb-12">
        <h2 className="text-2xl font-semibold text-white mb-4">My Mission</h2>
        <p className="text-gray-300 leading-relaxed">
          After learning web development, my mission is to help others become
          confident, modern developers.and create friendly web experiences.
        </p>
      </div>
      {/* tech stack */}
      <h2 className="text-2xl font-semibold text-white mb-4">Tech I Use</h2>
      <ul className="flex flex-wrap gap-4 text-sm text-gray-300">
        {[
          "React",
          "Next.js",
          "Vue",
          "Tailwind CSS",
          "Node.js",
          "Laravel",
          "Prisma",
          "MongoDB",
          "PostgreSQL",
          "Appwrite",
          "Docker",
        ].map((tech) => (
          <li
            key={tech}
            className="bg-gray-700 px-4 py-1 rounded-md hover:bg-blue-500 transition-colors duration-300"
          >
            {tech}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default AboutPage;
