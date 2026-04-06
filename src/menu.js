function loadMenu() {
    const content = document.querySelector("#content");

    const header = document.createElement("h1");
    header.textContent = "Menu";
    content.appendChild(header);
}

export { loadMenu };