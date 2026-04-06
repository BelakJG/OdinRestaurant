import "./normalize.css";
import "./style.css";

import { loadHome } from "./home.js";
import { loadMenu } from "./menu.js";
import { loadAbout } from "./about.js";

console.log("Loaded");

const content = document.querySelector("#content");

function clearContent() {
    content.replaceChildren();
}
clearContent();
loadHome();

document.querySelector("#home-btn").addEventListener("click", () => {
    clearContent();
    loadHome();
});

document.querySelector("#menu-btn").addEventListener("click", () => {
    clearContent();
    loadMenu();
});

document.querySelector("#about-btn").addEventListener("click", () => {
    clearContent();
    loadAbout();
});