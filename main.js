// getElementById()
const searchBtn = document.getElementById("searchBtn");

// getElementsByClassName()
const cards = document.getElementsByClassName("card");

// getElementsByTagName()
const buttons = document.getElementsByTagName("button");

// querySelector()
const hero = document.querySelector(".hero");

// querySelectorAll()
const allLinks = document.querySelectorAll(".nav-links a");

const newCard = document.createElement("div");
newCard.classList.add("card");

newCard.innerHTML = `
<img src="https://www.bing.com/th/id/OIP.OINRF_r_JyOH80rC0WzxCAHaEK?w=193&h=135&c=8&rs=1&qlt=90&o=6&dpr=1.3&pid=ImgAns&rm=2" alt="Bali">

<div class="card-content">
    <h3>Bali, Indonesia</h3>
    <p>From $499</p>
</div>
`;

document.querySelector(".destination-grid").appendChild(newCard);

const grid = document.querySelector(".destination-grid");

if(grid.lastElementChild){
    grid.removeChild(grid.lastElementChild);
}


const newDestination = document.createElement("div");
newDestination.className = "card";
newDestination.innerHTML = "<h3>Paris</h3>";

grid.replaceChild(newDestination, grid.firstElementChild);
document.querySelector(".section-header h2").innerHTML = "Top Travel Destinations";
document.querySelector(".explore-btn").textContent = "Book Now";
document.querySelector(".learn").innerText = "Know More";
const location = document.getElementById("location");

console.log(location.value);

document.querySelector(".explore-btn")
.setAttribute("title","Explore Destinations");
console.log(document.querySelector(".explore-btn")
.getAttribute("title"));

document.querySelector(".hero").classList.add("active");
document.querySelector(".hero").classList.remove("active");
document.body.classList.toggle("dark-mode");

document.querySelector(".hero").style.backgroundColor="lightblue";

document.querySelector(".hero").style.color="white";

searchBtn.addEventListener("click",function(){

alert("Searching Destination");

});

document.querySelector(".hero").addEventListener("dblclick",function(){

this.style.background="orange";

});
document.querySelector(".card").addEventListener("mouseover",function(){

this.style.transform="scale(1.05)";

});

document.querySelector(".card").addEventListener("mouseout",function(){

this.style.transform="scale(1)";

});

document.addEventListener("mousemove",function(e){

console.log(e.clientX,e.clientY);

});

document.addEventListener("keydown",function(){

console.log("Key Down");

});
document.addEventListener("keyup",function(){

console.log("Key UP");

});

document.addEventListener("keypress",function(){

console.log("Key Press");

});

location.addEventListener("input",function(){

console.log(this.value);

});

location.addEventListener("change",function(){

console.log(this.value);

});

location.addEventListener("focus",function(){

this.style.border="2px solid blue";

});

location.addEventListener("blur",function(){

this.style.border="";

});

form.addEventListener("submit",function(e){

e.preventDefault();

alert("Form Submitted");

});
form.addEventListener("reset",function(){

alert("Form Reset");

});
window.addEventListener("scroll",function(){

console.log(window.scrollY);

});

window.addEventListener("resize",function(){

console.log(window.innerWidth);

});
window.addEventListener("load",function(){

alert("Website Loaded");

});

document.addEventListener("DOMContentLoaded",function(){

console.log("DOM Ready");

});
const timer = setTimeout(function(){

alert("Welcome to Wanderly");

},3000);

clearTimeout(timer);

const clock = setInterval(function(){

console.log(new Date().toLocaleTimeString());

},1000);
clearInterval(clock);

alert("Welcome");

confirm("Do you want to continue?");
prompt("Enter your name");
