import { section } from "framer-motion/client";
import React from "react";
import type { Project } from "~/types";
import ProjectCard from "./ProjectCard";

const FeaturedProjects = ({
  projects,
  count,
}: {
  projects: Project[];
  count: number;
}) => {
  const featured: Project[] = [];
  while (featured.length < count) {
    const randomIndex = Math.floor(Math.random() * projects.length);
    const randomProject = projects[randomIndex];
    if (!featured.includes(randomProject)) {
      featured.push(randomProject);
    }
  }
  return (
    <section className="px-5 md:px-15">
      <h2 className="text-2xl font-bold mb-6 text-gray-200">
        Featured Projects
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {featured.map((project, i) => (
          <div data-aos="fade-up" data-aos-delay={(i + 1) * 200}>
            <ProjectCard key={project.id} project={project} />
          </div>
        ))}
      </div>
    </section>
  );
};

export default FeaturedProjects;
