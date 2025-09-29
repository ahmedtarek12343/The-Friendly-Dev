import projectsData from "../data/db.json";

export default function handler(req, res) {
  const { id } = req.query;

  if (id) {
    const project = projectsData.projects.find((p) => p.id === Number(id));
    if (!project) {
      return res.status(404).json({ message: "Project not found" });
    }
    return res.status(200).json(project);
  }

  res.status(200).json(projectsData.projects);
}
