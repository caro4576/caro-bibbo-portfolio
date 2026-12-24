import "./Learning.css";

function Learning() {
  const stack = [
    {
      area: "Frontend",
      technologies: "HTML · CSS · JavaScript · React · Tailwind CSS",
    },
    {
      area: "Backend",
      technologies: "Node.js · Express · REST APIs · JWT",
    },
    {
      area: "Databases",
      technologies: "MongoDB Atlas · Mongoose · MySQL",
    },
    {
      area: "Tools",
      technologies: "Git · GitHub · Swagger · Vite · Vercel",
    },
  ];

  return (
    <section className="learning" id="formacion">
      <h2>
        Learning mode: <span>ON</span>
      </h2>

      <div className="learning-grid">
        <div className="learning-timeline">
          <article className="learning-entry">
            <span className="learning-year">2025</span>

            <h3>Desarrollo Web Frontend</h3>
            <p>Diplomatura · UNTREF</p>
          </article>

          <article className="learning-entry">
            <span className="learning-year">2026</span>

            <h3>Programación Backend</h3>
            <p>Diplomatura · UNTREF</p>
          </article>

          <article className="learning-entry learning-current">
            <span className="learning-year">En proceso...</span>

            <h3>Siempre hay algo nuevo por aprender.</h3>
            <p>React, TypeScript e inglés técnico.</p>
          </article>
        </div>

        <div className="learning-stack">
          <h3>Mi caja de herramientas</h3>

          {stack.map((item) => (
            <div className="stack-row" key={item.area}>
              <span>{item.area}</span>
              <p>{item.technologies}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Learning;
