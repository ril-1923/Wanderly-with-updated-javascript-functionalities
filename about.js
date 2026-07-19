
document.addEventListener("DOMContentLoaded", function () {

    
    const subscribeBtn = document.getElementById("subscribeBtn");

    
    const cards = document.getElementsByClassName("card");

    
    const headings = document.getElementsByTagName("h3");

    
    const aboutTitle = document.querySelector(".about h1");

    
    const navLinks = document.querySelectorAll(".nav-links a");

    
    aboutTitle.innerHTML = "About Wanderly";

    
    document.querySelector(".features h2").textContent = "Why Choose Wanderly?";

    
    document.querySelector(".login-btn").innerText = "Login";

    
    document.querySelector(".login-btn").setAttribute("title", "Login Here");

    
    console.log(document.querySelector(".login-btn").getAttribute("title"));

    
    setTimeout(function () {
        document.querySelector(".login-btn").removeAttribute("title");
    }, 5000);

    
    aboutTitle.classList.add("highlight");

    setTimeout(function () {
        aboutTitle.classList.remove("highlight");
    }, 3000);

    
    document.querySelector(".login-btn").addEventListener("click", function () {
        document.body.classList.toggle("dark-mode");
    });

    
    aboutTitle.style.color = "darkblue";

    
    for (let card of cards) {

        card.addEventListener("mouseover", function () {
            this.style.transform = "scale(1.05)";
            this.style.transition = "0.3s";
        });

        card.addEventListener("mouseout", function () {
            this.style.transform = "scale(1)";
        });

        card.addEventListener("dblclick", function () {
            this.style.background = "#f0f8ff";
        });
    }

    
    document.querySelector(".login-btn").addEventListener("click", function () {
        alert("Login Button Clicked");
    });

    
    document.addEventListener("mousemove", function (e) {
        console.log("X:", e.clientX, "Y:", e.clientY);
    });

    
    document.addEventListener("keydown", function () {
        console.log("Key Down");
    });

    document.addEventListener("keyup", function () {
        console.log("Key Up");
    });

    document.addEventListener("keypress", function () {
        console.log("Key Press");
    });

    // Newsletter Input
    const email = document.querySelector(".newsletter input");

    email.addEventListener("input", function () {
        console.log(this.value);
    });

    email.addEventListener("change", function () {
        console.log("Changed:", this.value);
    });

    email.addEventListener("focus", function () {
        this.style.border = "2px solid blue";
    });

    email.addEventListener("blur", function () {
        this.style.border = "";
    });

    
    const counter = document.createElement("p");
    counter.id = "counter";
    counter.textContent = "0 characters";
    document.querySelector(".newsletter").appendChild(counter);

    email.addEventListener("input", function () {
        counter.textContent = this.value.length + " characters";
    });

    
    const newCard = document.createElement("div");
    newCard.classList.add("card");

    newCard.innerHTML = `
        <i class="fa-solid fa-plane-departure"></i>
        <h3>Safe Journey</h3>
        <p>Travel safely with our trusted partners.</p>
    `;

    document.querySelector(".feature-box").appendChild(newCard);

    
    setTimeout(function () {
        alert("Welcome to Wanderly About Page");
    }, 3000);


    const clock = document.createElement("h3");
    document.querySelector(".footer-container").appendChild(clock);

    setInterval(function () {
        clock.innerText = new Date().toLocaleTimeString();
    }, 1000);

});


window.addEventListener("load", function () {
    console.log("Page Loaded");
});


window.addEventListener("scroll", function () {
    console.log(window.scrollY);
});


window.addEventListener("resize", function () {
    console.log(window.innerWidth);
});

window.addEventListener("load",function(){
confirm("Would you like to explore more destinations?");


prompt("Enter your favorite travel destination:");
})