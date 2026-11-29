// MARANATHA — interactions front-end de la maquette.
// Les formulaires ne transmettent rien tant qu'un service sécurisé n'est pas connecté.
const navToggle = document.querySelector("#navToggle");
const mainNav = document.querySelector("#mainNav");
navToggle?.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
  navToggle.innerHTML = isOpen ? 'Fermer <span aria-hidden="true">×</span>' : 'Menu <span aria-hidden="true">☰</span>';
});
mainNav?.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  mainNav.classList.remove("open");
  navToggle?.setAttribute("aria-expanded", "false");
  if (navToggle) navToggle.innerHTML = 'Menu <span aria-hidden="true">☰</span>';
}));

const year = document.querySelector("#year");
if (year) year.textContent = new Date().getFullYear();

// Duplique les annonces pour créer un bandeau continu.
const tickerTrack = document.querySelector("#tickerTrack");
if (tickerTrack && !tickerTrack.dataset.cloned) {
  tickerTrack.insertAdjacentHTML("beforeend", tickerTrack.innerHTML);
  tickerTrack.dataset.cloned = "true";
}
const tickerControl = document.querySelector("#tickerControl");
let tickerPaused = false;
tickerControl?.addEventListener("click", () => {
  tickerPaused = !tickerPaused;
  if (tickerTrack) tickerTrack.style.animationPlayState = tickerPaused ? "paused" : "running";
  tickerControl.textContent = tickerPaused ? "▶" : "Ⅱ";
  tickerControl.setAttribute("aria-label", tickerPaused ? "Reprendre les annonces" : "Mettre les annonces en pause");
});

// Recherche et filtres du catalogue vidéo.
const search = document.querySelector("#videoSearch");
const filterButtons = [...document.querySelectorAll("#categoryFilters [data-category]")];
const videoCards = [...document.querySelectorAll(".video-card")];
const emptyVideos = document.querySelector("#emptyVideos");
let selectedCategory = "Tous";
function filterVideos() {
  const query = (search?.value || "").trim().toLocaleLowerCase("fr");
  let shown = 0;
  videoCards.forEach(card => {
    const title = (card.dataset.title || card.textContent).toLocaleLowerCase("fr");
    const category = card.dataset.category || "";
    const matches = (selectedCategory === "Tous" || category === selectedCategory) && title.includes(query);
    card.hidden = !matches;
    if (matches) shown++;
  });
  if (emptyVideos) emptyVideos.hidden = shown !== 0;
}
search?.addEventListener("input", filterVideos);
filterButtons.forEach(button => button.addEventListener("click", () => {
  selectedCategory = button.dataset.category || "Tous";
  filterButtons.forEach(other => other.classList.toggle("active", other === button));
  filterVideos();
}));

// Lecteur de démonstration : remplacez-le par une URL vidéo officielle.
const videoDialog = document.querySelector("#videoDialog");
const dialogVideoTitle = document.querySelector("#dialogVideoTitle");
document.querySelectorAll("[data-video-title]").forEach(button => button.addEventListener("click", () => {
  if (dialogVideoTitle) dialogVideoTitle.textContent = button.dataset.videoTitle || "Vidéo MARANATHA";
  if (videoDialog?.showModal) videoDialog.showModal();
}));
videoDialog?.addEventListener("click", event => {
  if (event.target === videoDialog) videoDialog.close();
});

// Formulaire de démonstration : pas d'envoi et pas de stockage local.
const contactForm = document.querySelector("#contactForm");
const formStatus = document.querySelector("#formStatus");
contactForm?.addEventListener("submit", event => {
  event.preventDefault();
  if (!contactForm.reportValidity()) return;
  if (formStatus) formStatus.textContent = "Le formulaire est valide. Connectez Base44 ou un service sécurisé pour transmettre le message à l’équipe.";
});
