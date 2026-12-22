import { motion } from "motion/react";
import { ArrowUpRight, Code2 } from "lucide-react";
import "./ProjectCard.css";

function ProjectCard({ project }) {
  return (
    <motion.article
      className="project-card"
      whileHover={{ y: -6 }}
      transition={{ duration: 0.3 }}>
      <img
        className="project-image"
        src={project.image}
        alt={project.title}
        loading="lazy"
      />

      <div className="project-content">
        <span className="project-category">{project.category}</span>

        <h3>{project.title}</h3>
        <p>{project.description}</p>

        <div className="project-technologies">
          {project.technologies.map((technology) => (
            <span key={technology}>{technology}</span>
          ))}
        </div>

        <div className="project-links">
          {project.demo && (
            <a href={project.demo} target="_blank" rel="noopener noreferrer">
              Ver sitio <ArrowUpRight size={16} />
            </a>
          )}

          {project.github && (
            <a href={project.github} target="_blank" rel="noopener noreferrer">
              Código <Code2 size={16} />
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}

export default ProjectCard;
