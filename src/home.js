const content = document.querySelector("#content");

function addHeader() {
    const header = document.createElement("h1");
    header.classList.add("homepage", "header");
    header.textContent = "Gumshoe's Restaurant";
    content.appendChild(header);
}

function addDescription() {
    const description = document.createElement("p");
    description.classList.add("homepage", "description");
    description.textContent = `We serve handcrafted meals made from the freshest local ingredients.
        Whether you're here for a quick lunch or a cozy dinner, our menu is
        designed to bring comfort and flavor to every bite.`;
    content.appendChild(description);
}

function addSchedule() {
    const schedule = document.createElement("ul");
    schedule.classList.add("homepage", "schedule");

    const scheduleTitle = document.createElement("h3");
    scheduleTitle.textContent = "Hours";
    schedule.appendChild(scheduleTitle);

    const weekdays = document.createElement("li");
    weekdays.textContent = "Weekdays: 8AM - 8PM, Kitchen closes at 7PM";
    schedule.appendChild(weekdays);

    const weekends = document.createElement("li");
    weekends.textContent = "Weekends: 9AM - 10PM, Kitchen closes at 9PM";
    schedule.appendChild(weekends);

    content.appendChild(schedule);
}

function loadHome() {
    addHeader();
    addDescription();
    addSchedule();
}

export { loadHome };