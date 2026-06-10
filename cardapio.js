// Logica inicial do cardapio
document.addEventListener("DOMContentLoaded", function () {
  const botoes = document.querySelectorAll("#cardapio button");
  botoes.forEach(function (botao) {
    botao.addEventListener("click", function () {
      const nome = botao.parentElement.querySelector("h3").textContent;
      alert("Voce pediu: " + nome);
    });
  });
});
