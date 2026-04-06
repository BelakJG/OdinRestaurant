function loadHome() {
    const content = document.querySelector("#content");

    const header = document.createElement("h1");
    header.textContent = "Gumshoe's Restaurant";
    content.appendChild(header);
}

export { loadHome };