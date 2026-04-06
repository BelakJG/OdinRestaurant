function loadAbout() {
    const content = document.querySelector("#content");

    const header = document.createElement("h1");
    header.textContent = "About Me";
    content.appendChild(header);
}

export { loadAbout };