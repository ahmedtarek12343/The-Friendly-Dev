import React from "react";
import type { Route } from "./+types/index";
import type { Project } from "~/types";
import ProjectCard from "~/components/ProjectCard";
import { useState } from "react";
import Pagination from "~/components/Pagination";
import { AnimatePresence, motion } from "framer-motion";
import { desc } from "framer-motion/client";
export async function loader({
  request,
}: Route.LoaderArgs): Promise<{ projects: Project[] }> {
  const res = await fetch(`${import.meta.env.VITE_API_URL}/projects`);
  if (!res.ok) throw new Error("Failed to fetch projects");
  const data = await res.json();

  return {
    projects: data,
  };
}

const ProjectsPage = ({ loaderData }: Route.ComponentProps) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const { projects } = loaderData as { projects: Project[] };
  const categories = [
    "All",
    ...new Set(projects.map((project) => project.category)),
  ];
  console.log(categories);
  const filteredProjects =
    selectedCategory === "All"
      ? projects
      : projects.filter((project) => project.category === selectedCategory);

  const projectsPerPage = 4;

  const totalPages = Math.ceil(filteredProjects.length / projectsPerPage);
  const indexOfLast = currentPage * projectsPerPage;
  const indexOfFirst = indexOfLast - projectsPerPage;
  const currentProjects = filteredProjects.slice(indexOfFirst, indexOfLast);
  return (
    <section>
      <h2 className="text-3xl text-white font-bold mb-8">Projects</h2>
      <div className="flex gap-4 overflow-x-auto scrollbar pb-4 scrollbar-thumb-blue-500 scrollbar-track-transparent">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`px-3 py-1 rounded cursor-pointer ${
              selectedCategory === category
                ? "bg-blue-600 text-white"
                : "bg-gray-800 text-gray-200"
            }`}
          >
            {category}
          </button>
        ))}
      </div>
      <div className="flex flex-col justify-between h-[calc(100vh-12rem)] ">
        <AnimatePresence mode="wait">
          <motion.div layout className="grid gap-6 sm:grid-cols-2 py-5">
            {currentProjects.map((project) => (
              <motion.div key={project.id} layout>
                <ProjectCard project={project} />
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        <Pagination
          totalPages={totalPages}
          currentPage={currentPage}
          setCurrentPage={setCurrentPage}
        />
      </div>
    </section>
  );
};

export default ProjectsPage;
