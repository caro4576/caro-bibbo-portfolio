import { motion } from "motion/react";
import { ArrowUpRight, ArrowDown } from "lucide-react";
import "./Hero.css";

function Hero() {
  return (
    <section className="hero" id="inicio">
      <motion.div
        className="hero-content"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}>
        <p className="hero-intro">Hola, soy Carolina Bibbo.</p>

        <h1>
          Desarrollo web
          <span>Frontend & Backend.</span>
        </h1>

        <p className="hero-description">
          Desarrollo sitios web, APIs REST y soluciones digitales para negocios
          y profesionales.
        </p>

        <div className="hero-actions">
          <a href="#proyectos" className="btn-primary">
            Ver proyectos <ArrowDown size={18} />
          </a>

          <a href="#contacto" className="btn-secondary">
            Contactame <ArrowUpRight size={18} />
          </a>
        </div>
      </motion.div>
    </section>
  );
}

export default Hero;
