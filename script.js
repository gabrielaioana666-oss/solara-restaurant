
// Menu filtering

const filterButtons = document.querySelectorAll(".filter-btn");
const menuCards = document.querySelectorAll(".menu-card");

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        const category = button.dataset.filter;

        menuCards.forEach(card => {

            card.style.display =
                category === "all" ||
                card.dataset.category === category
                ? "" : "none";

        });

    });

});

// Reservation form

const reservationForm =
    document.getElementById("reservation-form");

const dateInput = document.getElementById("date");
const formMessage = document.getElementById("form-message");

const today = new Date();
const year = today.getFullYear();
const month = String(today.getMonth() + 1).padStart(2, "0");
const day = String(today.getDate()).padStart(2, "0");

dateInput.min = `${year}-${month}-${day}`;

reservationForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const guests = document.getElementById("guests").value;

    formMessage.textContent =
        `Thank you, ${name}! Your demo reservation request for ${guests} guest(s) has been completed.`;

    reservationForm.reset();

});

// Mobile navigation

const hamburger = document.getElementById("hamburger");
const navLinks = document.querySelector(".nav-links");

hamburger.addEventListener("click", () => {

    const isOpen = navLinks.classList.toggle("active");

    hamburger.classList.toggle("active", isOpen);
    hamburger.setAttribute("aria-expanded", isOpen);

    hamburger.setAttribute(
        "aria-label",
        isOpen ? "Close menu" : "Open menu"
    );

});

navLinks.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", () => {

        hamburger.classList.remove("active");
        navLinks.classList.remove("active");

        hamburger.setAttribute("aria-expanded", "false");
        hamburger.setAttribute("aria-label", "Open menu");

    });

});
