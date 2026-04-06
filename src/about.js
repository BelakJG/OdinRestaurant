const content = document.querySelector("#content");
const aboutSection = document.createElement("div");
aboutSection.classList.add("aboutSection");

function loadHeader() {
    const header = document.createElement("h1");
    header.textContent = "About Us";
    content.appendChild(header);
}

function loadStory() {
    const item = document.createElement("div");
    item.classList.add("about", "item");

    const header = document.createElement("h2");
    header.textContent = "Our Story";
    item.appendChild(header);

    const story = document.createElement("p");
    story.textContent = `Welcome to our bar, where good food and great company come together. 
        What started as a small idea—to create a relaxed place to grab a drink
        and a bite—has grown into a local hangout for friends, families, and anyone looking to unwind.
        We believe that a great bar doesn't have to be complicated. It just needs solid food, cold drinks, and a welcoming atmosphere.`;
    item.appendChild(story);

    aboutSection.appendChild(item);
}

function loadMessage() {
    const item = document.createElement("div");
    item.classList.add("about", "item");

    const header = document.createElement("h2");
    header.textContent = "What We Serve";
    item.appendChild(header);

    const message = document.createElement("p");
    message.textContent = `Our menu is built around classic bar favorites made right. 
        From loaded nachos and crispy wings to burgers and sandwiches, everything is prepared fresh and served hot.
        Whether you're here for a quick snack or a full meal, we aim to keep things simple, satisfying, and full of flavor.`;
    item.appendChild(message);

    aboutSection.appendChild(item);
}

function loadWhy() {
    const item = document.createElement("div");
    item.classList.add("about", "item");

    const header = document.createElement("h2");
    header.textContent = "Why Visit Us";
    item.appendChild(header);

    const list = document.createElement("ul");
    item.appendChild(list);

    const reasons = [
        "Friendly, laid-back environment",
        "Classic bar food done right",
        "Great spot to catch up with friends",
        "Consistent quality and service"
    ];

    for (const reason of reasons) {
        const text = document.createElement("li");
        text.textContent = reason;
        list.appendChild(text);
    }

    aboutSection.appendChild(item);
}

function loadAbout() {
    aboutSection.replaceChildren();
    loadHeader();
    content.appendChild(aboutSection);
    loadStory();
    loadMessage();
    loadWhy();
}

export { loadAbout };