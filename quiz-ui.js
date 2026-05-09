(() => {
  const wrap = document.querySelector(".age-picker");
  if (!wrap) return;
  wrap.querySelectorAll(".age-card").forEach((btn) => {
    btn.addEventListener("click", () => {
      wrap.querySelectorAll(".age-card").forEach((b) => b.classList.remove("selected"));
      btn.classList.add("selected");
    });
  });
})();
