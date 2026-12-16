import { Moon, Sun } from "lucide-react";
import "./Navbar.css";

function Navbar({ theme, toggleTheme }) {
  return (
    <nav className="navbar">
      <a href="#inicio" className="logo">
        caro.dev
      </a>

      <ul className="nav-links">
        <li>
          <a href="#proyectos">Proyectos</a>
        </li>
        <li>
          <a href="#servicios">Servicios</a>
        </li>
        <li>
          <a href="#sobre-mi">Sobre mí</a>
        </li>
        <li>
          <a href="#contacto">Contacto</a>
        </li>
      </ul>

      <div className="nav-actions">
        <a
          href="https://github.com/caro4576"
          target="_blank"
          rel="noopener noreferrer">
          GitHub
        </a>

        <a
          href="https://www.linkedin.com/in/caro-desarrolladora"
          target="_blank"
          rel="noopener noreferrer">
          LinkedIn
        </a>

        <button type="button" onClick={toggleTheme} aria-label="Cambiar tema">
          {theme === "light" ? <Moon size={20} /> : <Sun size={20} />}
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
