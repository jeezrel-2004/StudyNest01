/* =========================================================
   STUDYNEST — prototype interactivity
   ========================================================= */

// ---- mock data: study spaces around Cebu City ----
const SPACES = [
  {
    name: "Kape Isla",
    area: "IT Park",
    swatch: "🌿", swatchBg: "#E4EDD6",
    tags: ["wifi", "quiet", "outlets"],
    price: "₱₱", rating: 4.8, hours: "7AM–10PM"
  },
  {
    name: "Brew & Books",
    area: "Banilad",
    swatch: "📚", swatchBg: "#F3E1C9",
    tags: ["quiet", "group", "outlets"],
    price: "₱₱₱", rating: 4.6, hours: "8AM–9PM"
  },
  {
    name: "The Study Nook",
    area: "Lahug",
    swatch: "🪴", swatchBg: "#E4EDD6",
    tags: ["wifi", "budget", "quiet"],
    price: "₱", rating: 4.5, hours: "6AM–11PM"
  },
  {
    name: "Sablay Coffee Co.",
    area: "Mabolo",
    swatch: "☕", swatchBg: "#F1D9C6",
    tags: ["wifi", "group", "budget"],
    price: "₱₱", rating: 4.7, hours: "7AM–10PM"
  },
  {
    name: "Green Bean Hideaway",
    area: "Capitol Site",
    swatch: "🌱", swatchBg: "#E4EDD6",
    tags: ["quiet", "outlets", "budget"],
    price: "₱", rating: 4.4, hours: "7AM–8PM"
  },
  {
    name: "Kapehan sa Kanto",
    area: "Talamban",
    swatch: "🏠", swatchBg: "#F3E1C9",
    tags: ["group", "budget", "wifi"],
    price: "₱", rating: 4.3, hours: "6AM–9PM"
  }
];

const TAG_LABELS = {
  wifi: "Fast Wi‑Fi",
  quiet: "Quiet",
  budget: "Budget",
  group: "Group‑friendly",
  outlets: "Lots of outlets"
};

const state = {
  activeTags: new Set(),
  query: "",
  favorites: new Set()
};

const cardGrid = document.getElementById("cardGrid");
const searchInput = document.getElementById("searchInput");
const chipRow = document.getElementById("chipRow");

function renderCards(){
  const query = state.query.trim().toLowerCase();

  const filtered = SPACES.filter(space => {
    const matchesQuery = !query ||
      space.name.toLowerCase().includes(query) ||
      space.area.toLowerCase().includes(query);

    const matchesTags = [...state.activeTags].every(tag => space.tags.includes(tag));

    return matchesQuery && matchesTags;
  });

  if(filtered.length === 0){
    cardGrid.innerHTML = `<p class="no-results">No spots match yet — try clearing a filter ☕</p>`;
    return;
  }

  cardGrid.innerHTML = filtered.map(space => {
    const isFav = state.favorites.has(space.name);
    return `
      <article class="space-card">
        <div class="space-card-top">
          <div class="space-swatch" style="background:${space.swatchBg}">${space.swatch}</div>
          <button class="fav-btn ${isFav ? "active" : ""}" data-name="${space.name}" aria-label="Save ${space.name}">
            ${isFav ? "♥" : "♡"}
          </button>
        </div>
        <h4>${space.name}</h4>
        <p class="space-meta">${space.area} · Open ${space.hours}</p>
        <div class="space-tags">
          ${space.tags.map(t => `<span class="tag">${TAG_LABELS[t]}</span>`).join("")}
        </div>
        <div class="space-foot">
          <span class="stars">${"★".repeat(Math.round(space.rating))}${"☆".repeat(5 - Math.round(space.rating))} ${space.rating}</span>
          <span>${space.price}</span>
        </div>
      </article>
    `;
  }).join("");

  // wire up favorite buttons for the cards just rendered
  cardGrid.querySelectorAll(".fav-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const name = btn.dataset.name;
      if(state.favorites.has(name)) state.favorites.delete(name);
      else state.favorites.add(name);
      renderCards();
    });
  });
}

// ---- search ----
searchInput.addEventListener("input", e => {
  state.query = e.target.value;
  renderCards();
});

// ---- filter chips ----
chipRow.querySelectorAll(".chip").forEach(chip => {
  chip.addEventListener("click", () => {
    const tag = chip.dataset.tag;
    if(state.activeTags.has(tag)){
      state.activeTags.delete(tag);
      chip.classList.remove("active");
    } else {
      state.activeTags.add(tag);
      chip.classList.add("active");
    }
    renderCards();
  });
});

// ---- explore button scrolls to spaces ----
document.getElementById("exploreBtn").addEventListener("click", () => {
  document.getElementById("spaces").scrollIntoView({ behavior: "smooth" });
});

// ---- mobile nav toggle ----
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");
hamburger.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});
navLinks.querySelectorAll("a").forEach(a => {
  a.addEventListener("click", () => navLinks.classList.remove("open"));
});

// ---- login modal ----
const modalBackdrop = document.getElementById("modalBackdrop");
const loginBtn = document.getElementById("loginBtn");
const modalClose = document.getElementById("modalClose");
const modalSubmit = document.getElementById("modalSubmit");

function openModal(){ modalBackdrop.classList.add("open"); }
function closeModal(){ modalBackdrop.classList.remove("open"); }

loginBtn.addEventListener("click", openModal);
modalClose.addEventListener("click", closeModal);
modalBackdrop.addEventListener("click", e => {
  if(e.target === modalBackdrop) closeModal();
});
modalSubmit.addEventListener("click", e => {
  e.preventDefault();
  closeModal();
});

// ---- init ----
renderCards();