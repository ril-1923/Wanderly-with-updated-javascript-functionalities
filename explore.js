document.addEventListener("DOMContentLoaded", function () {

    // Elements
    const loginBtn = document.getElementById("login-btn");
    const searchInput = document.getElementById("searchInput");
    const cards = document.querySelectorAll(".destination");
    const heading = document.querySelector(".heading h1");
    const filterButtons = document.querySelectorAll(".filter-btn");
    const destinations = document.querySelectorAll(".destination");

    // Heading
    heading.innerHTML = "Explore Beautiful Destinations";
    heading.style.color = "darkblue";
    heading.classList.add("highlight");

    setTimeout(function () {
        heading.classList.remove("highlight");
    }, 3000);

    // Login Button
    loginBtn.textContent = "Login";
    loginBtn.setAttribute("title", "Login to your account");

    console.log(loginBtn.getAttribute("title"));

    setTimeout(function () {
        loginBtn.removeAttribute("title");
    }, 5000);

    loginBtn.addEventListener("click", function () {
        document.body.classList.toggle("dark-mode");
    });

    // Card Hover & Double Click
    cards.forEach(function (card) {

        card.addEventListener("mouseover", function () {
            this.style.transform = "scale(1.05)";
            this.style.transition = "0.3s";
        });

        card.addEventListener("mouseout", function () {
            this.style.transform = "scale(1)";
        });

        card.addEventListener("dblclick", function () {
            alert(this.querySelector("h3").innerText);
        });

    });

    // Filter Buttons
    filterButtons.forEach(function (btn) {

        btn.addEventListener("click", function () {

            filterButtons.forEach(function (button) {
                button.classList.remove("active-btn");
            });

            this.classList.add("active-btn");

            const filter = this.dataset.filter;

            destinations.forEach(function (destination) {

                if (filter === "all") {
                    destination.style.display = "block";
                }
                else if (destination.classList.contains(filter)) {
                    destination.style.display = "block";
                }
                else {
                    destination.style.display = "none";
                }

            });

        });

    });

    // Search
    searchInput.addEventListener("input", function () {

        const value = this.value.toLowerCase();

        cards.forEach(function (card) {

            const city = card.querySelector("h3").innerText.toLowerCase();

            if (city.includes(value)) {
                card.style.display = "block";
            } else {
                card.style.display = "none";
            }

        });

    });

    // Keyboard Events
    document.addEventListener("keydown", function () {
        console.log("Key Down");
    });

    document.addEventListener("keyup", function () {
        console.log("Key Up");
    });

    document.addEventListener("keypress", function () {
        console.log("Key Press");
    });

    // Mouse Move
    document.addEventListener("mousemove", function (e) {
        console.log(e.clientX, e.clientY);
    });

    // Newsletter
    const email = document.querySelector(".newsletter input");

    email.addEventListener("focus", function () {
        this.style.border = "2px solid blue";
    });

    email.addEventListener("blur", function () {
        this.style.border = "";
    });

    email.addEventListener("input", function () {
        console.log(this.value);
    });

    email.addEventListener("change", function () {
        console.log("Changed");
    });

    // Character Counter
    const counter = document.createElement("p");
    counter.innerText = "0 characters";
    document.querySelector(".newsletter").appendChild(counter);

    email.addEventListener("input", function () {
        counter.innerText = this.value.length + " characters";
    });

    // Add New Card
    const newCard = document.createElement("div");

    newCard.className = "destination city";

    newCard.innerHTML = `
        <img src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e">
        <h3>Sydney, Australia</h3>
        <p>From $899</p>
    `;

    const destinationContainer = document.querySelector(".destinations");
    destinationContainer.appendChild(newCard);

    // Replace First Card
    const replaceCard = document.createElement("div");

    replaceCard.className = "destination city";

    replaceCard.innerHTML = `
        <img src="https://images.unsplash.com/photo-1525625293386-3f8f99389edd?w=600">
        <h3>Singapore</h3>
        <p>From $799</p>
    `;

    destinationContainer.replaceChild(replaceCard, destinationContainer.firstElementChild);

    // Welcome Message
    setTimeout(function () {
        alert("Welcome to Explore Page");
    }, 3000);

    // Clock
    const clock = document.createElement("h3");
    document.querySelector(".footer").appendChild(clock);

    setInterval(function () {
        clock.innerText = new Date().toLocaleTimeString();
    }, 1000);

    // Page Events
    window.addEventListener("load", function () {
        console.log("Page Loaded");
    });

    window.addEventListener("scroll", function () {
        console.log(window.scrollY);
    });

    window.addEventListener("resize", function () {
        console.log(window.innerWidth);
    });

    // Dialogs
    confirm("Do you want to explore more destinations?");
    prompt("Enter your favourite destination:");

});