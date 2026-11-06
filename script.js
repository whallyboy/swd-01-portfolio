const button = document.querySelector(".menu-toggle");
const menu = document.querySelector(".nav-menu");

document.body.classList.add("has-js");
button.addEventListener("click", () => {
  const isExpanded = button.getAttribute("aria-expanded") === "true";
  button.setAttribute("aria-expanded", String(!isExpanded));
  menu.classList.toggle("is-open", !isExpanded);
});
