import { ArrowUpRight, Mail, MessageCircle } from "lucide-react";
import { motion } from "motion/react";

import "./Contact.css";

function Contact() {
  return (
    <motion.section
      className="contact"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}>
      <p className="contact-label">// Contacto</p>

      <h1>
        ¿Hacemos un commit
        <span>juntos?</span>
      </h1>

      <p className="contact-description">
        ¿Tenés un proyecto en mente? Me encantaría conocerlo.
      </p>

      <a href="mailto:carojoamar@icloud.com" className="contact-email">
        <Mail size={26} />
        carojoamar@icloud.com
        <ArrowUpRight size={24} />
      </a>
      <a
        href="https://wa.me/5492266634460"
        target="_blank"
        rel="noopener noreferrer"
        className="contact-whatsapp">
        <MessageCircle size={26} />
        WhatsApp
        <ArrowUpRight size={24} />
      </a>

      <div className="contact-socials">
        <a
          href="https://github.com/caro4576"
          target="_blank"
          rel="noopener noreferrer">
          GitHub <ArrowUpRight size={18} />
        </a>

        <a
          href="https://www.linkedin.com/in/caro-desarrolladora"
          target="_blank"
          rel="noopener noreferrer">
          LinkedIn <ArrowUpRight size={18} />
        </a>
      </div>

      <p className="contact-note">Todo empieza con una conversación.</p>
    </motion.section>
  );
}

export default Contact;
