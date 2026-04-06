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
        item.classList.add("menu", "item");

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
        item.classList.add("menu", "item");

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

function loadSides() {
    const sidesSection = document.createElement("ul");
    sidesSection.classList.add("menuSection");

    const sidesTitle = document.createElement("h2");
    sidesTitle.textContent = "Sides";
    sidesSection.appendChild(sidesTitle);

    const foods = [
        {name: "French Fries", description: "Crispy and lightly salted"},
        {name: "Sweet Potato Fries", description: "Served with a honey dipping sauce"},
        {name: "Side Salad", description: "Mixed greens with your choice of dressing"}
    ];

    for (const food of foods) {
        const item = document.createElement("li");
        item.classList.add("menu", "item");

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

        sidesSection.appendChild(item);
    }

    content.appendChild(sidesSection);
}

function loadDrinks() {
    const drinksSection = document.createElement("ul");
    drinksSection.classList.add("menuSection");

    const drinksTitle = document.createElement("h2");
    drinksTitle.textContent = "Drinks";
    drinksSection.appendChild(drinksTitle);

    const drinks = [
        {name: "Draft Beer", description: "Ask about our rotating taps"},
        {name: "Bottled Beer", description: "Domestic and imported options"},
        {name: "House Cocktails", description: "Simple classics made fresh"},
        {name: "Soft Drinks", description: "Coke, Diet Coke, Sprite, Lemonade, Etc."}
    ];

    for (const drink of drinks) {
        const item = document.createElement("li");
        item.classList.add("menu", "item");

        const name = document.createElement("h3");
        name.textContent = drink.name;
        item.appendChild(name);

        if (Object.hasOwn(drink, "image")) {
            const image = document.createElement("img");
            image.src = drink.image;

            item.appendChild(image);
        }

        const description = document.createElement("p");
        description.textContent = drink.description;
        item.appendChild(description);

        drinksSection.appendChild(item);
    }

    content.appendChild(drinksSection);
}

function loadMenu() {
    addHeader();
    loadApps();
    loadMains();
    loadSides();
    loadDrinks();
}

export { loadMenu };