import { projects } from "./index.js";

const app = document.getElementById("app");

app.innerHTML = `
  <main class="container">
    <section class="hero">
      <h1>Seu Nome</h1>
      <h2>Desenvolvedor Front-End</h2>
      <p>Interfaces limpas, funcionais e interativas.</p>
    </section>

    <section class="projects">
      <h3>Projetos</h3>
      <div class="project-list"></div>
    </section>
  </main>
`;

const list = document.querySelector(".project-list");

projects.forEach(project => {
  const card = document.createElement("article");
  card.className = "project-card";
  card.style.setProperty("--accent", project.color);

  card.innerHTML = `
    <h4>${project.title}</h4>
    <p>${project.description}</p>
    <span>Ver projeto →</span>
  `;

  card.onclick = () => {
    window.location.href = `/projeto/${project.slug}`;
  };

  list.appendChild(card);
});
