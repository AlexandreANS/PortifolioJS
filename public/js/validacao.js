const msg = document.getElementById("msg");
const em = document.getElementById("em");

const btnValidar = document.getElementById("btnValidar");

function validar() {
    const txtNome = document.getElementById("txtNome");
    const txtEmail = document.getElementById("txtEmail");
    const txtMensagem = document.getElementById("txtMensagem");

    if (
        txtNome.value === "" ||
        txtEmail.value === "" ||
        txtMensagem.value === ""
    ) {
        msg.innerHTML = "Todos os campos obrigatórios devem ser preenchidos!";
        msg.style.color = "red";
        msg.style.fontWeight = "bold";
        return;
    } else {
        msg.innerHTML = "";
    }

    if (txtEmail.value.includes("@") && txtEmail.value.includes(".")) {
        em.innerHTML = "";
    } else {
        em.innerHTML = "Email inválido!";
        em.style.color = "red";
        em.style.fontWeight = "bold";
        return;
    }

    msg.innerHTML = "Mensagem enviada com sucesso!";
    msg.style.color = "green";
    msg.style.fontWeight = "bold";

    txtNome.value = "";
    txtEmail.value = "";
    txtMensagem.value = "";
}

btnValidar.addEventListener("click", validar);