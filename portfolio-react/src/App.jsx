import { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Hero from "./components/Hero.jsx";
import Projects from "./components/Projects.jsx";
import About from "./components/About.jsx";
import Learning from "./components/Learning.jsx";
import BackHome from "./components/BackHome.jsx";
import Contact from "./components/Contact.jsx";

function App() {
  const [theme, setTheme] = useState(() => {
    return (
      localStorage.getItem("theme") ||
      (window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light")
    );
  });

  // Sincroniza el tema con el documento y guarda la preferencia
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("theme", theme);
  }, [theme]);

  // Alterna entre el tema claro y oscuro
  function toggleTheme() {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  }

  // Define las páginas del portfolio
  return (
    <BrowserRouter>
      <main>
        <Routes>
          <Route
            path="/"
            element={<Hero theme={theme} toggleTheme={toggleTheme} />}
          />

          <Route
            path="/proyectos"
            element={
              <>
                <BackHome />
                <Projects />
              </>
            }
          />

          <Route
            path="/sobre-mi"
            element={
              <>
                <BackHome />
                <About />
              </>
            }
          />

          <Route
            path="/formacion"
            element={
              <>
                <BackHome />
                <Learning />
              </>
            }
          />

          <Route
            path="/contacto"
            element={
              <>
                <BackHome />
                <Contact />
              </>
            }
          />
        </Routes>
      </main>
    </BrowserRouter>
  );
}

export default App;
