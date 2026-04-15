const btnAdd = document.getElementById("btnAdd");
const modal = document.getElementById("modal");
const closeModal = document.getElementById("closeModal");
const saveProject = document.getElementById("saveProject");
const deleteLast = document.getElementById("deleteLast");

const projectList = document.querySelector(".projects");

let projetosCriados = [];

btnAdd.onclick = () => {
  modal.style.display = "flex";
};

closeModal.onclick = () => { 
  modal.style.display = "none";
};

window.onclick = (e) => {
  if (e.target === modal) {
    modal.style.display = "none";
  }
};

saveProject.onclick = () => {
  const title = document.getElementById("newTitle").value;
  const desc = document.getElementById("newDesc").value;
  const img = document.getElementById("newImg").value;
  const link = document.getElementById("newLink").value;

  if (!title || !desc || !img || !link) {
    alert("Preencha todos os campos!");
    return;
  }

  const card = document.createElement("a");
  card.className = "project-card";
  card.href = link;

  card.innerHTML = `
    <img src="${img}" alt="">
    <h2>${title}</h2>
    <p>${desc}</p>
  `;

  projectList.appendChild(card);

  projetosCriados.push(card);

  modal.style.display = "none";

  document.getElementById("newTitle").value = "";
  document.getElementById("newDesc").value = "";
  document.getElementById("newImg").value = "";
  document.getElementById("newLink").value = "";
};

deleteLast.onclick = () => {
  if (projetosCriados.length === 0) {
    alert("Nenhum projeto para excluir!");
    return;
  }

  if (confirm("Deseja excluir o último projeto criado?")) {
    const ultimo = projetosCriados.pop();
    ultimo.remove();
  }
};