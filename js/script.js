// Interação 1: Abrir e fechar o modal de Selos
const btnSelos = document.getElementById("btn-selos");
const modalSelos = document.getElementById("modal-selos");
const fecharSelos = document.getElementById("fechar-selos");

btnSelos.addEventListener("click", function (event) {
  event.preventDefault();
  modalSelos.style.display = "flex";
});

fecharSelos.addEventListener("click", function () {
  modalSelos.style.display = "none";
});

// Interação 2: Abrir, calcular e fechar o Simulador de Triagem
const btnAcessar = document.getElementById("btn-acessar");
const modalTriagem = document.getElementById("modal-triagem");
const fecharTriagem = document.getElementById("fechar-triagem");
const btnAvaliar = document.getElementById("btn-avaliar");
const resultado = document.getElementById("resultado-triagem");

btnAcessar.addEventListener("click", function (event) {
  event.preventDefault();
  resultado.textContent = "";
  modalTriagem.style.display = "flex";
});

fecharTriagem.addEventListener("click", function () {
  modalTriagem.style.display = "none";
});

btnAvaliar.addEventListener("click", function () {
  const temFebre = document.getElementById("sintoma-febre").checked;
  const temManchas = document.getElementById("sintoma-manchas").checked;

  if (temFebre || temManchas) {
    resultado.textContent = "Alerta: Quarentena de 14 dias obrigatória.";
    resultado.style.color = "#9e4b35";
  } else {
    resultado.textContent = "Aprovado: Selo de Livre Prática emitido!";
    resultado.style.color = "#4a5d4e";
  }
});
