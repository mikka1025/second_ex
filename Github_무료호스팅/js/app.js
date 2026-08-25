// Renders attraction cards, courses, filters, and the detail modal

let activeCategory = "all";

function findAttraction(id) {
  return ATTRACTIONS.find((a) => a.id === id);
}

function renderCategoryFilters() {
  const container = document.getElementById("category-filters");
  container.innerHTML = "";
  CATEGORIES.forEach((cat) => {
    const btn = document.createElement("button");
    btn.className = "filter-btn" + (cat.id === activeCategory ? " active" : "");
    btn.textContent = t(cat.label);
    btn.addEventListener("click", () => {
      activeCategory = cat.id;
      renderCategoryFilters();
      renderAttractions();
    });
    container.appendChild(btn);
  });
}

function renderAttractions() {
  const grid = document.getElementById("attractions-grid");
  grid.innerHTML = "";
  const list = ATTRACTIONS.filter(
    (a) => activeCategory === "all" || a.category === activeCategory
  );
  list.forEach((a) => {
    const card = document.createElement("div");
    card.className = "card";
    const media = a.image
      ? `<img class="card-img" src="${a.image}" alt="${t(a.name)}" loading="lazy" />`
      : `<div class="card-img card-icon-${a.category}"><span>${a.icon}</span></div>`;
    card.innerHTML = `
      ${media}
      <div class="card-body">
        <h3>${t(a.name)}</h3>
        <p class="card-tagline">${t(a.tagline)}</p>
      </div>
    `;
    card.addEventListener("click", () => openModal(a.id));
    grid.appendChild(card);
  });
}

function renderCourses() {
  const container = document.getElementById("courses-list");
  container.innerHTML = "";
  COURSES.forEach((course) => {
    const card = document.createElement("div");
    card.className = "course-card";
    const stopsHtml = course.stops
      .map((id) => {
        const a = findAttraction(id);
        return a ? `<li>${t(a.name)}</li>` : "";
      })
      .join("");
    card.innerHTML = `
      <div class="course-header">
        <h3>${t(course.title)}</h3>
        <span class="course-duration">${t(course.duration)}</span>
      </div>
      <p>${t(course.description)}</p>
      <p class="stops-label">${t(UI_STRINGS.stopsLabel)}:</p>
      <ol class="stops-list">${stopsHtml}</ol>
    `;
    container.appendChild(card);
  });
}

function openModal(id) {
  const a = findAttraction(id);
  if (!a) return;
  const modal = document.getElementById("detail-modal");
  const modalImg = document.getElementById("modal-img");
  if (a.image) {
    modalImg.className = "modal-img";
    modalImg.innerHTML = `<img src="${a.image}" alt="${t(a.name)}" />`;
  } else {
    modalImg.className = "modal-img card-icon-" + a.category;
    modalImg.innerHTML = `<span>${a.icon}</span>`;
  }
  document.getElementById("modal-title").textContent = t(a.name);
  document.getElementById("modal-description").textContent = t(a.description);
  document.getElementById("modal-address-label").textContent = t(UI_STRINGS.addressLabel);
  document.getElementById("modal-address").textContent = t(a.address);
  document.getElementById("modal-hours-label").textContent = t(UI_STRINGS.hoursLabel);
  document.getElementById("modal-hours").textContent = t(a.hours);
  document.getElementById("modal-map-link").href = `https://www.openstreetmap.org/?mlat=${a.lat}&mlon=${a.lng}#map=15/${a.lat}/${a.lng}`;
  document.getElementById("modal-map-link").textContent = t(UI_STRINGS.viewOnMap);
  modal.classList.add("open");
}

function closeModal() {
  document.getElementById("detail-modal").classList.remove("open");
}

function renderAll() {
  applyStaticStrings();
  renderCategoryFilters();
  renderAttractions();
  renderCourses();
  if (typeof refreshMapLanguage === "function") refreshMapLanguage();
}

document.addEventListener("DOMContentLoaded", () => {
  initLangToggle(renderAll);
  renderAll();
  initMap();

  document.getElementById("modal-close").addEventListener("click", closeModal);
  document.getElementById("detail-modal").addEventListener("click", (e) => {
    if (e.target.id === "detail-modal") closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
  });
});
