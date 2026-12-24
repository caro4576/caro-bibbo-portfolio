import { useState } from "react";
import { projects } from "../data/projects.js";
import ProjectCard from "./ProjectCard.jsx";
import "./Projects.css";

function Projects() {
  const [category, setCategory] = useState("Todos");

  const categories = ["Todos", "Frontend", "Backend", "Full Stack"];

  const filteredProjects =
    category === "Todos"
      ? projects
      : projects.filter((project) => project.category === category);

  return (
    <section className="projects" id="proyectos">
      <h2>Proyectos seleccionados</h2>

      <p>Desarrollo web, aplicaciones y APIs REST.</p>

      <div className="project-filters">
        {categories.map((item) => (
          <button
            key={item}
            type="button"
            className={category === item ? "active" : ""}
            aria-pressed={category === item}
            onClick={() => setCategory(item)}>
            {item}
          </button>
        ))}
      </div>

      <div className="projects-grid">
        {filteredProjects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  );
}

export default Projects;
