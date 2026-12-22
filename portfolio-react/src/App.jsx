import { useState, useEffect } from "react";
import Hero from "./components/Hero.jsx";
import Projects from "./components/Projects.jsx";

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

 return (
   <main>
     <Hero theme={theme} toggleTheme={toggleTheme} />
     <Projects />
   </main>
 );
}

export default App;
