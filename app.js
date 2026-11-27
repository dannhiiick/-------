// Загрузить SVG спрайт если его нет на странице
(() => {
  if (!document.getElementById('icons-sprite')) {
    const svg = `<svg id="icons-sprite" aria-hidden="true" style="position:absolute;width:0;height:0;overflow:hidden;" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"><symbol id="cart" viewBox="0 0 24 24" fill="none"><path d="M3.25 5.25h3l2 11.5a2 2 0 0 0 2 1.75h9a2 2 0 0 0 2-1.5L21.75 10H8" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"/><circle cx="10" cy="20" r="1.5" stroke="currentColor" stroke-width="1.75"/><circle cx="18.5" cy="20" r="1.5" stroke="currentColor" stroke-width="1.75"/></symbol><symbol id="heart" viewBox="0 0 24 24" fill="none"><path d="M12 20s-7-4.9-7-10.2C5 7.45 7.46 5.5 10.1 5.5c1.55 0 2.98.78 3.9 2.05a4.55 4.55 0 0 1 3.9-2.05C20.54 5.5 23 7.45 23 9.8 23 15.1 12 20 12 20Z" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"/></symbol><symbol id="heart-filled" viewBox="0 0 24 24"><path d="M12 20s-7-4.9-7-10.2C5 7.45 7.46 5.5 10.1 5.5c1.55 0 2.98.78 3.9 2.05a4.55 4.55 0 0 1 3.9-2.05C20.54 5.5 23 7.45 23 9.8 23 15.1 12 20 12 20Z" fill="currentColor" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></symbol><symbol id="user" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="8.5" r="3.5" stroke="currentColor" stroke-width="1.75"/><path d="M5.5 20.25v-.5a5 5 0 0 1 5-5h3a5 5 0 0 1 5 5v.5" stroke="currentColor" stroke-width="1.75" stroke-linecap="round"/></symbol><symbol id="map-pin" viewBox="0 0 24 24" fill="none"><path d="M12 21s6-5.4 6-11a6 6 0 1 0-12 0c0 5.6 6 11 6 11Z" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"/><circle cx="12" cy="10" r="2.25" stroke="currentColor" stroke-width="1.75"/></symbol><symbol id="search" viewBox="0 0 24 24" fill="none"><circle cx="10.5" cy="10.5" r="5.75" stroke="currentColor" stroke-width="1.75"/><path d="M21 21l-4.35-4.35" stroke="currentColor" stroke-width="1.75" stroke-linecap="round"/></symbol><symbol id="trash" viewBox="0 0 24 24" fill="none"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 12a2 2 0 0 0 2 1.75h6a2 2 0 0 0 2-1.75l1-12M9 7V5.5A1.5 1.5 0 0 1 10.5 4h3A1.5 1.5 0 0 1 15 5.5V7" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"/></symbol><symbol id="lock" viewBox="0 0 24 24" fill="none"><rect x="5" y="10.5" width="14" height="11" rx="2" stroke="currentColor" stroke-width="1.75"/><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3" stroke="currentColor" stroke-width="1.75" stroke-linecap="round"/><circle cx="12" cy="15.5" r="1.25" fill="currentColor" stroke="none"/></symbol><symbol id="zap" viewBox="0 0 24 24" fill="none"><path d="M13 2 4 13.5h7L11 22l9-11.5h-7L13 2Z" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"/></symbol><symbol id="share" viewBox="0 0 24 24" fill="none"><circle cx="18" cy="5" r="2.75" stroke="currentColor" stroke-width="1.75"/><circle cx="6" cy="12" r="2.75" stroke="currentColor" stroke-width="1.75"/><circle cx="18" cy="19" r="2.75" stroke="currentColor" stroke-width="1.75"/><path d="M8.59 13.51 15.42 17.49M15.41 6.51 8.59 10.49" stroke="currentColor" stroke-width="1.75" stroke-linecap="round"/></symbol><symbol id="external-link" viewBox="0 0 24 24" fill="none"><path d="M14 5h5v5M10 14 19 5M7 19h10a2 2 0 0 0 2-2V9" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"/></symbol><symbol id="star" viewBox="0 0 24 24" fill="none"><path d="M12 3.25 14.62 9l6.63.58-5.06 4.06 1.74 6.61L12 17.93 6.06 20.24l1.74-6.61L2.74 9.58 9.38 9 12 3.25Z" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"/></symbol><symbol id="truck" viewBox="0 0 24 24" fill="none"><path d="M14 16V6H3v11h3.5m7.5 0h5V11l-3-3h-2M3 17h13" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"/><circle cx="8" cy="17" r="1.75" stroke="currentColor" stroke-width="1.75"/><circle cx="17" cy="17" r="1.75" stroke="currentColor" stroke-width="1.75"/></symbol><symbol id="shield" viewBox="0 0 24 24" fill="none"><path d="M12 21c4.67-2.67 8-7 8-12V5l-8-3-8 3v4c0 5 3.33 9.33 8 12Z" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"/></symbol><symbol id="home" viewBox="0 0 24 24" fill="none"><path d="M3 10.5 12 3l9 7.5V21a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1V10.5Z" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"/></symbol><symbol id="rotate-ccw" viewBox="0 0 24 24" fill="none"><path d="M3 12a9 9 0 1 0 3-6.7" stroke="currentColor" stroke-width="1.75" stroke-linecap="round"/><path d="M3 4v5h5" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"/></symbol><symbol id="grid" viewBox="0 0 24 24" fill="none"><rect x="3" y="3" width="7.5" height="7.5" rx="1.5" stroke="currentColor" stroke-width="1.75"/><rect x="13.5" y="3" width="7.5" height="7.5" rx="1.5" stroke="currentColor" stroke-width="1.75"/><rect x="3" y="13.5" width="7.5" height="7.5" rx="1.5" stroke="currentColor" stroke-width="1.75"/><rect x="13.5" y="13.5" width="7.5" height="7.5" rx="1.5" stroke="currentColor" stroke-width="1.75"/></symbol><symbol id="list" viewBox="0 0 24 24" fill="none"><path d="M9 6h12M9 12h12M9 18h12" stroke="currentColor" stroke-width="1.75" stroke-linecap="round"/><circle cx="5" cy="6" r="1.25" fill="currentColor"/><circle cx="5" cy="12" r="1.25" fill="currentColor"/><circle cx="5" cy="18" r="1.25" fill="currentColor"/></symbol><symbol id="play" viewBox="0 0 24 24" fill="none"><path d="M8 5.5v13l11-6.5-11-6.5Z" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"/></symbol><symbol id="coin" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="8.25" stroke="currentColor" stroke-width="1.75"/><path d="M12 7.75v8.5M9.75 12h4.5" stroke="currentColor" stroke-width="1.75" stroke-linecap="round"/></symbol><symbol id="clipboard" viewBox="0 0 24 24" fill="none"><path d="M9 5h-.5a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2H18" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"/><rect x="8" y="3" width="8" height="4" rx="1.25" stroke="currentColor" stroke-width="1.75"/><path d="M9 11h10M9 15h10M9 19h6" stroke="currentColor" stroke-width="1.75" stroke-linecap="round"/></symbol><symbol id="gift" viewBox="0 0 24 24" fill="none"><rect x="3" y="11" width="18" height="12" rx="2" stroke="currentColor" stroke-width="1.75"/><path d="M12 11v12M3 16h18" stroke="currentColor" stroke-width="1.75" stroke-linecap="round"/><path d="M12 11h-1.5a3.25 3.25 0 0 1 0-6.5c1.85 0 2.9 1 3.5 2.2.6-1.2 1.65-2.2 3.5-2.2a3.25 3.25 0 0 1 0 6.5H12" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"/></symbol><symbol id="check" viewBox="0 0 24 24" fill="none"><path d="m5 12.5 4.5 4L19 7" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"/></symbol><symbol id="medal" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="14" r="5.25" stroke="currentColor" stroke-width="1.75"/><path d="M8.5 8.5 6 3l4.5 2L12 9l1.5-4L18 3l-2.5 5.5" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"/><path d="M10.5 14.25 12 15.5l2.5-3" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"/></symbol><symbol id="age-1" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="1.75"/><text x="12" y="16" text-anchor="middle" fill="currentColor" font-family="Nunito,system-ui,sans-serif" font-size="13" font-weight="800">1</text></symbol><symbol id="age-2" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="1.75"/><text x="12" y="16" text-anchor="middle" fill="currentColor" font-family="Nunito,system-ui,sans-serif" font-size="13" font-weight="800">2</text></symbol><symbol id="age-3" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="1.75"/><text x="12" y="16" text-anchor="middle" fill="currentColor" font-family="Nunito,system-ui,sans-serif" font-size="13" font-weight="800">3</text></symbol><symbol id="age-4" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="1.75"/><text x="12" y="16" text-anchor="middle" fill="currentColor" font-family="Nunito,system-ui,sans-serif" font-size="13" font-weight="800">4</text></symbol><symbol id="age-5" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="1.75"/><text x="12" y="16" text-anchor="middle" fill="currentColor" font-family="Nunito,system-ui,sans-serif" font-size="13" font-weight="800">5</text></symbol><symbol id="age-6" viewBox="0 0 24 24" fill="none"><circle cx="8" cy="9" r="2.5" stroke="currentColor" stroke-width="1.5"/><circle cx="16" cy="9" r="2.5" stroke="currentColor" stroke-width="1.5"/><circle cx="8" cy="16" r="2.5" stroke="currentColor" stroke-width="1.5"/><circle cx="16" cy="16" r="2.5" stroke="currentColor" stroke-width="1.5"/></symbol></svg>`;
    document.body.insertAdjacentHTML('afterbegin', svg);
  }
})();

(() => {
  const storage = {
    get(key, fallback) {
      try {
        const raw = localStorage.getItem(key);
        return raw ? JSON.parse(raw) : fallback;
      } catch {
        return fallback;
      }
    },
    set(key, value) {
      localStorage.setItem(key, JSON.stringify(value));
    }
  };

  const state = {
    cartCount: storage.get("toyjoy_cart_count", 0),
    favoritesCount: storage.get("toyjoy_favorites_count", 0)
  };

  function saveState() {
    storage.set("toyjoy_cart_count", state.cartCount);
    storage.set("toyjoy_favorites_count", state.favoritesCount);
  }

  function toast(text) {
    const el = document.createElement("div");
    el.className = "toast";
    el.textContent = text;
    document.body.appendChild(el);
    requestAnimationFrame(() => el.classList.add("show"));
    setTimeout(() => {
      el.classList.remove("show");
      setTimeout(() => el.remove(), 250);
    }, 1800);
  }

  function updateBadges() {
    document.querySelectorAll(".chip").forEach((chip) => {
      const text = chip.textContent.trim().toLowerCase();
      if (text.includes("корзина")) chip.textContent = `Корзина (${state.cartCount})`;
      if (text.includes("избранное")) chip.textContent = `Избранное (${state.favoritesCount})`;
    });
    document.querySelectorAll('a.icon-pill[href="favorites.html"] .badge').forEach((el) => {
      el.textContent = String(state.favoritesCount);
    });
    document.querySelectorAll('a.icon-pill[href="cart.html"] .badge').forEach((el) => {
      el.textContent = String(state.cartCount);
    });
  }

  function makeCardsClickable() {
    document.querySelectorAll(".product").forEach((card) => {
      card.style.cursor = "pointer";
      card.addEventListener("click", (e) => {
        if (e.target.closest("button,a,input,textarea,select")) return;
        if (!location.pathname.endsWith("product.html")) {
          location.href = "product.html";
        }
      });
    });
  }

  function skipGenericButton(node) {
    if (node.classList.contains("cart-add-btn") || node.classList.contains("wish-btn")) return true;
    if (node.closest("#catalog-filter-panel")) return true;
    if (node.closest(".pagination-bar")) return true;
    if (node.closest(".pill-grid")) return true;
    if (node.closest(".age-chips")) return true;
    if (node.closest("[data-view-toggle]")) return true;
    return false;
  }

  document.body.addEventListener("click", (e) => {
    const cartBtn = e.target.closest(".cart-add-btn");
    if (cartBtn) {
      e.preventDefault();
      state.cartCount += 1;
      saveState();
      updateBadges();
      toast("Товар добавлен в корзину");
      return;
    }
    const wishBtn = e.target.closest(".wish-btn");
    if (wishBtn) {
      e.preventDefault();
      state.favoritesCount += 1;
      saveState();
      updateBadges();
      toast("Добавлено в избранное");
      return;
    }
  });

  function handleButtons() {
    document.querySelectorAll("button,.btn").forEach((node) => {
      node.addEventListener("click", (e) => {
        const text = (node.textContent || "").trim().toLowerCase();
        if (node.tagName === "A") return;
        if (skipGenericButton(node)) return;
        e.preventDefault();

        if (text.includes("в корзину")) {
          state.cartCount += 1;
          saveState();
          updateBadges();
          toast("Товар добавлен в корзину");
          return;
        }
        if (text.includes("избран")) {
          state.favoritesCount += 1;
          saveState();
          updateBadges();
          toast("Товар добавлен в избранное");
          return;
        }
        if (text.includes("оформ")) {
          location.href = "checkout.html";
          return;
        }
        if (text.includes("оплат")) {
          toast("Оплата успешно выполнена (демо)");
          return;
        }
        if (text.includes("подобрать")) {
          location.href = "quiz.html";
          return;
        }
        toast("Действие выполнено");
      });
    });
  }

  function makeChipLinks() {
    document.querySelectorAll(".chip").forEach((chip) => {
      chip.style.cursor = "pointer";
      chip.addEventListener("click", () => {
        const text = chip.textContent.trim().toLowerCase();
        if (text.includes("корзина")) location.href = "cart.html";
        else if (text.includes("избранное")) location.href = "favorites.html";
        else if (text.includes("администратор")) location.href = "admin.html";
        else if (text.includes("казахстан")) toast("Регион: Казахстан");
      });
    });
  }

  updateBadges();
  makeCardsClickable();
  handleButtons();
  makeChipLinks();
})();
