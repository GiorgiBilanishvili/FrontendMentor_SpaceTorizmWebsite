let BURGERMENUICON = document.querySelector("#BURGER_MENU_ICON");
let HamBurgerMenu = document.querySelector("#HamBurger_Menu");
let CloseIcon = document.querySelector("#Close_Icon");

BURGERMENUICON.addEventListener("click", () => {
  HamBurgerMenu.classList.remove("translate-x-full", "opacity-0");
  HamBurgerMenu.classList.add("translate-x-0", "opacity-100");
});

CloseIcon.addEventListener("click", () => {
  HamBurgerMenu.classList.add("translate-x-full", "opacity-0");
  HamBurgerMenu.classList.remove("translate-x-0", "opacity-100");
});
