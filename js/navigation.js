const toggle = document.querySelector(".nav-toggle");
const menu = document.querySelector("#site-menu");
if (toggle && menu) {
  toggle.addEventListener("click", () => {
    const open = menu.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(open));
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && menu.classList.contains("is-open")) {
      menu.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.focus();
    }
  });
}

// Identificação da página atual, inclusive em hospedagem por subdiretório.
const normalizePath = path => path.replace(/\/index\.html$/, "/").replace(/\/$/, "");
const currentPath = normalizePath(location.pathname);
document.querySelectorAll(".site-header a[href], .site-footer a[href]").forEach(link => {
  const url = new URL(link.getAttribute("href"), document.baseURI);
  if (url.origin === location.origin && !url.hash && normalizePath(url.pathname) === currentPath && !link.classList.contains("iris-button")) {
    link.setAttribute("aria-current", "page");
    const group = link.closest("details");
    if (group) group.classList.add("has-current");
  }
});
