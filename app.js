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
