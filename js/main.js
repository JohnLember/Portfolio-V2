// Phone menu: the button shows/hides the page links (on wider screens CSS keeps them always visible).
const menuButton = document.getElementById("menu-button");
const menuLinks = document.getElementById("menu-links");

// Open or close the menu, and tell screen readers which state it is in.
function setMenu(open) {
  menuLinks.classList.toggle("hidden", !open);
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.setAttribute("aria-label", open ? "Close menu" : "Open menu");
}

menuButton.addEventListener("click", () => {
  setMenu(menuButton.getAttribute("aria-expanded") !== "true");
});

// Close the menu after tapping a link, so the page is visible again.
menuLinks.addEventListener("click", (event) => {
  if (event.target.closest("a")) setMenu(false);
});
