// Cardapio interativo - itens em array de objetos
const itensCardapio = [
  { nome: "X-Burguer",     preco: 18.90, categoria: "Lanches" },
  { nome: "X-Bacon",       preco: 21.90, categoria: "Lanches" },
  { nome: "Combo Familia", preco: 45.90, categoria: "Combos"  },
  { nome: "Milkshake 500ml", preco: 10.90, categoria: "Bebidas" }
];

// Renderiza os itens dinamicamente na secao #cardapio
function renderizarCardapio() {
  const container = document.querySelector("#cardapio .itens");
  if (!container) return;
  container.innerHTML = "";
  itensCardapio.forEach(function (item) {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML =
      "<h3>" + item.nome + "</h3>" +
      "<p class='preco'>R$ " + item.preco.toFixed(2).replace(".", ",") + "</p>" +
      "<button>Pedir</button>";
    container.appendChild(card);
  });
}

document.addEventListener("DOMContentLoaded", renderizarCardapio);
