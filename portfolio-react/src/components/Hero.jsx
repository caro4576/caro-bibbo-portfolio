import { motion } from "motion/react";
import { ArrowUpRight, ArrowDown, Coffee, Moon, Sun } from "lucide-react";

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

      <div className="hero-actions">
        <a href="#proyectos" className="circle-link">
          <span className="circle-icon">
            <ArrowDown size={26} />
          </span>
          Mis proyectos
        </a>

        <a href="#contacto" className="circle-link">
          <span className="circle-icon">
            <ArrowUpRight size={26} />
          </span>
          Hablemos
        </a>
      </div>
    </section>
  );
}

export default Hero;
