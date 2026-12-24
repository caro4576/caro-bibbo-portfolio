import { motion, useReducedMotion } from "motion/react";
import "./About.css";

function About() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="about" id="sobre-mi">
      <motion.div
        className="about-content"
        initial={reduceMotion ? false : { opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}>
        <h2>
          <span className="about-slash">//</span> Más allá del código
        </h2>

        <p>
          Soy Carolina, desarrolladora web Frontend & Backend, apasionada por
          aprender, crear y conocer el mundo.
        </p>

        <p>
          Elegí la tecnología porque quiero construir una forma de trabajar que
          me permita viajar, descubrir nuevas culturas y desarrollar proyectos
          desde cualquier lugar.
        </p>

        <p>
          Fuera del código, disfruto del MTB, la música, las montañas y un buen
          café.
        </p>
      </motion.div>

      <div className="about-dream">
        <p>
          Mi mayor sueño es que mi trabajo me permita conocer el mundo, sin
          dejar de hacer lo que me apasiona.
        </p>
      </div>
      <div className="about-photo">
        <img
          src="/images/caro-amalfi.jpeg"
          alt="Carolina disfrutando de su viaje a Amalfi, Italia"
        />
      </div>
    </section>
  );
}

export default About;
