 document.addEventListener("DOMContentLoaded", function () {

 const form = document.getElementById("loginForm");
    const email = document.getElementById("email");
    const password = document.getElementById("password");
    const loginBtn = document.getElementById("loginBtn");

    const inputs = document.getElementsByTagName("input");

    const subtitle = document.querySelector(".subtitle");

    
    subtitle.textContent = "Login to continue your travel journey.";
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

if (!emailPattern.test(email.value)) {

    alert("Please enter a valid email.");

    return;

}

    
    loginBtn.textContent = "Login";

    
    document.querySelector(".signup").innerText =
        "Don't have an account? Register Now";

    
    loginBtn.setAttribute("title", "Click to Login");

    
    console.log(loginBtn.getAttribute("title"));

    
    setTimeout(function () {
        loginBtn.removeAttribute("title");
    }, 5000);

    
    loginBtn.classList.add("active");

    setTimeout(function () {
        loginBtn.classList.remove("active");
    }, 3000);

    
    loginBtn.addEventListener("dblclick", function () {
        document.body.classList.toggle("dark-mode");
    });

    
    subtitle.style.color = "darkblue";

    
   for (let input of inputs) {

    input.addEventListener("focus", function () {
        this.style.border = "2px solid blue";
    });

    input.addEventListener("blur", function () {
        this.style.border = "";
    });

}

    
    email.addEventListener("blur", function () {
        this.style.border = "";
    });

    password.addEventListener("blur", function () {
        this.style.border = "";
    });

    
    email.addEventListener("input", function () {
        console.log(this.value);
    });

    
    password.addEventListener("keydown", function () {
        console.log("Key Down");
    });

    password.addEventListener("keyup", function () {
        console.log("Key Up");
    });

    password.addEventListener("keydown", function (e) {
    console.log("Key:", e.key);
});


    
    loginBtn.addEventListener("mouseover", function () {
        this.style.transform = "scale(1.05)";
    });

    loginBtn.addEventListener("mouseout", function () {
        this.style.transform = "scale(1)";
    });


    
    const counter = document.createElement("p");

    password.parentNode.appendChild(counter);

    password.addEventListener("input", function () {

        counter.innerText = "Password Length : " + this.value.length;

    });

    
    const showBtn = document.createElement("button");
    showBtn.type = "button";

    showBtn.innerText = "Show Password";


    password.parentNode.appendChild(showBtn);

    showBtn.addEventListener("click", function (e) {

        e.preventDefault();

        if (password.type === "password") {

            password.type = "text";
            showBtn.innerText = "Hide Password";

        } else {

            password.type = "password";
            showBtn.innerText = "Show Password";

        }

    });

    
    form.addEventListener("submit", function (e) {

        e.preventDefault();

        if (email.value === "" || password.value === "") {

            alert("Please fill all fields.");

            return;

        }

        password.addEventListener("input", function(){

    counter.innerText = "Password Length : " + this.value.length;

    if(this.value.length < 6){

        counter.style.color = "red";

    }else{

        counter.style.color = "green";

    }

});
        alert("Login Successful");

    });

    
    
        form.addEventListener("reset", function () {

    counter.innerText = "Password Length : 0";


        alert("Form Reset");

    });

    
    setTimeout(function () {

        alert("Welcome to Wanderly Login Page");

    }, 3000);

    
    const clock = document.createElement("h3");

    document.querySelector(".left").appendChild(clock);
function updateClock() {
    clock.innerText = new Date().toLocaleTimeString();
}

updateClock();
setInterval(updateClock, 1000);
    



window.addEventListener("load", function () {

    console.log("Page Loaded");

});

window.addEventListener("scroll", function () {

    console.log(window.scrollY);

});

window.addEventListener("resize", function () {

    console.log(window.innerWidth);

});
 })
window.addEventListener("load",function(){



confirm("Remember your login details?");

prompt("Enter your favourite travel destination:");
})
