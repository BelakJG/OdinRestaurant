import nachoImage from "./images/food/nachos.jpg";
import mozzarellaSticksImage from "./images/food/MozzarellaSticks.jpg"

const content = document.querySelector("#content");

function addHeader() {
    const header = document.createElement("h1");
    header.textContent = "Menu";
    content.appendChild(header);
}

function loadApps() {
    const appsSection = document.createElement("ul");
    appsSection.classList.add("menuSection")

    const sectionTitle = document.createElement("h2");
    sectionTitle.textContent = "Appetizers";
    appsSection.appendChild(sectionTitle);

    const foods = [
        {name: "Loaded Nachos", description: "Tortilla chips topped with melted cheese, jalapeños, sour cream, and salsa", image: nachoImage},
        {name: "Mozzarella Sticks", description: "Crispy fried mozzarella served with marinara sauce", image: mozzarellaSticksImage},
        {name: "Onion Rings", description: "Golden fried onion rings with house dipping sauce"},
        {name: "Buffalo Wings", description: "Tossed in your choice of mild, hot, or BBQ sauce"}
    ];

    for (let food of foods) {
        const item = document.createElement("li");
        item.classList.add("menu", "food");

        const name = document.createElement("h3");
        name.textContent = food.name;
        item.appendChild(name);

        if (Object.hasOwn(food, "image")) {
            const image = document.createElement("img");
            image.src = food.image;

            item.appendChild(image);
        }

        const description = document.createElement("p");
        description.textContent = food.description;
        item.appendChild(description);

        appsSection.appendChild(item);
    }

    content.appendChild(appsSection);
}

function loadMains() {
    const mainsSection = document.createElement("ul");
    mainsSection.classList.add("menuSection");

    const mainTitle = document.createElement("h2");
    mainTitle.textContent = "Burgers and Sandwiches";
    mainsSection.appendChild(mainTitle);

    const foods = [
        {name: "Classic Cheeseburger", description: "Beef patty, cheddar cheese, lettuce, tomato, pickles, and house sauce"},
        {name: "Bacon Burger", description: "Cheeseburger topped with crispy bacon and BBQ sauce"},
        {name: "Chicken Sandwich", description: "Fried or grilled chicken with lettuce, tomato, and mayo"},
        {name: "Pulled Pork Sandwich", description: "Slow-cooked pork with coleslaw and BBQ sauce"}
    ];

    for (const food of foods) {
        const item = document.createElement("li");
        item.classList.add("menu", "food");

        const name = document.createElement("h3");
        name.textContent = food.name;
        item.appendChild(name);

        if (Object.hasOwn(food, "image")) {
            const image = document.createElement("img");
            image.src = food.image;

            item.appendChild(image);
        }

        const description = document.createElement("p");
        description.textContent = food.description;
        item.appendChild(description);

        mainsSection.appendChild(item);
    }

    content.appendChild(mainsSection);
}

function loadMenu() {
    addHeader();
    loadApps();
    loadMains();
}

export { loadMenu };