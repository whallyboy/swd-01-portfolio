const button = document.querySelector(".menu-toggle");
const menu = document.querySelector("#primary-navigation");

document.body.classList.add("has-js");
button.addEventListener("click", () => {
  const isExpanded = button.getAttribute("aria-expanded") === "true";
  button.setAttribute("aria-expanded", String(!isExpanded));
  menu.classList.toggle("is-open", !isExpanded);
});
menu.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    button.setAttribute("aria-expanded", "false");
    menu.classList.remove("is-open");
  }
});
