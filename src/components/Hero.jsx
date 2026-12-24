import { motion } from "motion/react";
import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  FolderOpen,
  UserRound,
  GraduationCap,
  Coffee,
  Moon,
  Sun,
} from "lucide-react";

import "./Hero.css";

function Hero({ theme, toggleTheme }) {
  return (
    <section className="hero" id="inicio">
      <button
        className="theme-toggle"
        type="button"
        onClick={toggleTheme}
        aria-label="Cambiar tema">
        {theme === "light" ? <Moon size={22} /> : <Sun size={22} />}
      </button>

      <motion.div
        className="hero-content"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}>
        <p className="hero-intro">Hola, soy Carolina Bibbo.</p>

        <h1>
          Desarrollo web
          <span className="handwritten-underline">a mi manera.</span>
        </h1>

        <p className="hero-description">
          Desarrolladora Frontend & Backend. Construyo sitios web, APIs REST y
          soluciones digitales.
        </p>

        <motion.div
          className="hero-note"
          initial={{ rotate: -5 }}
          whileHover={{ rotate: 0 }}>
          <strong>ERROR 404</strong>
          <span>Zona de confort no encontrada.</span>
        </motion.div>
      </motion.div>

      <motion.div
        className="hero-doodle"
        initial={{ rotate: -8 }}
        whileHover={{ rotate: 5, scale: 1.05 }}
        aria-hidden="true">
        <div className="doodle-icons">
          <Coffee size={110} strokeWidth={1.3} />
          <span className="doodle-code">{"</>"}</span>
        </div>

        <span className="doodle-text">coffee & code</span>
      </motion.div>

      <nav className="hero-actions" aria-label="Navegación principal">
        <Link to="/proyectos" className="circle-link">
          <span className="circle-icon">
            <FolderOpen size={26} />
          </span>
          Mis proyectos
        </Link>

        <Link to="/sobre-mi" className="circle-link">
          <span className="circle-icon">
            <UserRound size={26} />
          </span>
          Sobre mí
        </Link>

        <Link to="/formacion" className="circle-link">
          <span className="circle-icon">
            <GraduationCap size={26} />
          </span>
          Formación
        </Link>

        <Link to="/contacto" className="circle-link">
          <span className="circle-icon">
            <ArrowUpRight size={26} />
          </span>
          Hablemos
        </Link>
      </nav>
    </section>
  );
}

export default Hero;
