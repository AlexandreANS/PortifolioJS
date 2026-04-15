const projectContainer = document.getElementById("project");

const projects = {
  "landing-page-saas": {
    title: "Landing Page SaaS",
    description: "Projeto portifolio em javascript"
  },
  "dashboard-web": {
    title: "Dashboard Web",
    description: "Painel com dados em tempo real."
  },
  "aplicacao-javascript": {
    title: "Aplicação JavaScript",
    description: "App javaScript."
  }
};

const slug = window.location.pathname.split("/").pop();
const project = projects[slug];

if (!project) {
  projectContainer.innerHTML = "<h1>Projeto não encontrado</h1>";
} else {
  projectContainer.innerHTML = `
    <a href="/">← Voltar</a>
    <h1>${project.title}</h1>
    <p>${project.description}</p>
  `;
}
