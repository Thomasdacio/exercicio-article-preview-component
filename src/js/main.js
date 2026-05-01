const botao = document.getElementById("botao-compartilhar");
const balao = document.getElementById("balao-compartilhar");

botao.addEventListener("click", (e) => {
    e.preventDefault();
    balao.classList.toggle("ativo");
    botao.classList.toggle("clicado")
});
