// CONFIGURAÇÃO: substitua pelo WhatsApp da HARDZONE.
 // Use o código do país + DDD + número, somente números.
 // Exemplo fictício: 5521999999999
const whatsappHardzone = "21974087565";

const mensagem = encodeURIComponent(
  "Olá! Encontrei o site da HARDZONE e gostaria de solicitar um orçamento."
);

document.querySelectorAll(".link-whatsapp").forEach((link) => {
  link.href = `https://wa.me/${whatsappHardzone}?text=${mensagem}`;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
});

const menuToggle = document.getElementById("menuToggle");
const menu = document.getElementById("menu");

menuToggle.addEventListener("click", () => {
  const aberto = menu.classList.toggle("aberto");
  menuToggle.setAttribute("aria-expanded", aberto);
  menuToggle.setAttribute("aria-label", aberto ? "Fechar menu" : "Abrir menu");
});

document.querySelectorAll(".menu a").forEach((link) => {
  link.addEventListener("click", () => {
    menu.classList.remove("aberto");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

document.getElementById("ano").textContent = new Date().getFullYear();
