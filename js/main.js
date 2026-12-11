document.getElementById("year").textContent = String(new Date().getFullYear());

const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

if (menuToggle && navMenu) {
  menuToggle.addEventListener("click", () => {
    navMenu.classList.toggle("open");
  });

  navMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => navMenu.classList.remove("open"));
  });
}

const filterButtons = document.querySelectorAll(".filter-btn");
const obraCards = document.querySelectorAll(".obra-card");

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    const filter = btn.dataset.filter;
    obraCards.forEach((card) => {
      const match = filter === "all" || card.dataset.category === filter;
      card.style.display = match ? "block" : "none";
    });
  });
});

const form = document.getElementById("cotizacionForm");
const statusText = document.getElementById("formStatus");

if (form && statusText) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const nombre = String(data.get("nombre") || "").trim();
    statusText.textContent = "Gracias, " + nombre + ". Tu consulta quedo registrada para revision.";
    form.reset();
  });
}