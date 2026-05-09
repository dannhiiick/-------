(() => {
  const root = document.querySelector("[data-catalog-root]");
  if (!root) return;

  const grid = root.querySelector("[data-catalog-grid]");
  const cards = () => [...grid.querySelectorAll("[data-product-card]")];
  const tagCountEl = root.querySelector("[data-catalog-count]");
  const shownEl = root.querySelector("[data-catalog-shown]");
  const resetLink = root.querySelector("[data-filter-reset]");
  const panel = root.querySelector("#catalog-filter-panel");
  const pillWrap = root.querySelector("[data-category-pills]");
  const ageWrap = root.querySelector("[data-age-chips]");
  const applyBtn = root.querySelector("[data-catalog-apply]");
  const viewToggle = root.querySelector("[data-view-toggle]");

  const categorySelect = panel.querySelector('select[name="filter-category"]');
  const brandSelect = panel.querySelector('select[name="filter-brand"]');
  const ratingSelect = panel.querySelector('select[name="filter-rating"]');
  const priceMin = panel.querySelector('input[name="price-min"]');
  const priceMax = panel.querySelector('input[name="price-max"]');

  const pillLabelToSlug = {
    "Все товары": "all",
    Конструкторы: "constructor",
    "Мягкие игрушки": "soft",
    Куклы: "dolls",
    Машинки: "cars",
    Развивающие: "edu",
    Творчество: "craft",
  };

  function activeAgeRange() {
    const btn = ageWrap.querySelector("button.active[data-age-range]");
    if (!btn) return null;
    const v = btn.dataset.ageRange;
    if (!v || v === "any") return null;
    const parts = v.split("-").map(Number);
    if (parts.length < 2 || parts.some((n) => Number.isNaN(n))) return null;
    return { min: parts[0], max: parts[1] };
  }

  function intersectsAge(pMin, pMax, chip) {
    if (!chip) return true;
    return !(pMax < chip.min || pMin > chip.max);
  }

  function parsePrice(el) {
    const v = parseInt(String(el.value).replace(/\D/g, ""), 10);
    return Number.isFinite(v) ? v : 0;
  }

  function activePillCategory() {
    const pill = pillWrap.querySelector(".pill.active");
    if (!pill) return "all";
    const label = pill.textContent.trim();
    return pillLabelToSlug[label] || "all";
  }

  function effectiveCategory() {
    const fromSelect = categorySelect.value.trim();
    if (fromSelect) return fromSelect;
    return activePillCategory();
  }

  function minRating() {
    const v = parseFloat(ratingSelect.value);
    return Number.isFinite(v) ? v : 0;
  }

  function brandOk(cardBrand) {
    const sel = brandSelect.value.trim().toLowerCase();
    if (!sel) return true;
    return cardBrand.toLowerCase() === sel;
  }

  function applyFilters() {
    const cat = effectiveCategory();
    const ageChip = activeAgeRange();
    const minP = parsePrice(priceMin);
    const maxP = parsePrice(priceMax);
    const maxCorrect = Math.max(minP, maxP);
    const minCorrect = Math.min(minP, maxP);
    const rMin = minRating();

    let visible = 0;
    cards().forEach((card) => {
      const cSlug = card.dataset.category || "all";
      const ageMin = parseFloat(card.dataset.ageMin || "0");
      const ageMax = parseFloat(card.dataset.ageMax || "99");
      const price = parseFloat(card.dataset.price || "0");
      const rating = parseFloat(card.dataset.rating || "0");
      const brand = card.dataset.brand || "";

      let ok = true;
      if (cat !== "all" && cSlug !== cat) ok = false;
      if (ok && !intersectsAge(ageMin, ageMax, ageChip)) ok = false;
      if (ok && (price < minCorrect || price > maxCorrect)) ok = false;
      if (ok && rating < rMin) ok = false;
      if (ok && !brandOk(brand)) ok = false;

      card.style.display = ok ? "" : "none";
      if (ok) visible += 1;
    });

    if (tagCountEl) tagCountEl.textContent = String(visible);
    if (shownEl) shownEl.textContent = `На странице показывается ${visible} из ${cards().length} карточек`;
  }

  pillWrap.querySelectorAll(".pill").forEach((pill) => {
    pill.addEventListener("click", () => {
      pillWrap.querySelectorAll(".pill").forEach((p) => p.classList.remove("active"));
      pill.classList.add("active");
      categorySelect.value = "";
      applyFilters();
    });
  });

  ageWrap.querySelectorAll("button[data-age-range]").forEach((btn) => {
    btn.addEventListener("click", () => {
      ageWrap.querySelectorAll("button").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      applyFilters();
    });
  });

  [categorySelect, brandSelect, ratingSelect].forEach((el) => {
    el.addEventListener("change", () => {
      if (el === categorySelect && categorySelect.value) {
        pillWrap.querySelectorAll(".pill").forEach((p) => p.classList.remove("active"));
        pillWrap.querySelector(".pill")?.classList.add("active");
      }
      applyFilters();
    });
  });

  priceMin.addEventListener("change", applyFilters);
  priceMax.addEventListener("change", applyFilters);

  applyBtn.addEventListener("click", (e) => {
    e.preventDefault();
    applyFilters();
  });

  resetLink.addEventListener("click", (e) => {
    e.preventDefault();
    pillWrap.querySelectorAll(".pill").forEach((p) => p.classList.remove("active"));
    pillWrap.querySelector(".pill")?.classList.add("active");
    categorySelect.value = "";
    brandSelect.value = "";
    ratingSelect.value = "";
    priceMin.value = "0";
    priceMax.value = "500000";
    ageWrap.querySelectorAll("button").forEach((b) => b.classList.remove("active"));
    ageWrap.querySelector('button[data-age-range="any"]')?.classList.add("active");
    applyFilters();
  });

  if (viewToggle) {
    viewToggle.querySelectorAll("button").forEach((btn, i) => {
      btn.addEventListener("click", () => {
        viewToggle.querySelectorAll("button").forEach((b) => b.classList.remove("on"));
        btn.classList.add("on");
        grid.classList.toggle("catalog-list-view", i === 1);
      });
    });
  }

  applyFilters();
})();
