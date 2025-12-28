document.querySelectorAll("a").forEach(btn => {
  btn.addEventListener("click", e => {
    if (btn.getAttribute("href") === "#") {
      e.preventDefault();
      alert("Aqui você vai colocar o link do checkout da Hotmart / UTMify");
    }
  });
});
