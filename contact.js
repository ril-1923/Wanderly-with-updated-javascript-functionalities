document.addEventListener("DOMContentLoaded", function () {

    
    const form = document.getElementById("contactForm");
    const loginBtn = document.getElementById("loginBtn");
    const sendBtn = document.getElementById("sendBtn");

    const name = document.getElementById("name");
    const email = document.getElementById("email");
    const subject = document.getElementById("subject");
    const message = document.getElementById("message");
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

if (!emailPattern.test(email.value)) {

    alert("Enter a valid email address");

    return;

}


    const newsletter = document.getElementById("newsletterEmail");

    const inputs = document.getElementsByTagName("input");
    const heading = document.querySelector(".contact h1");

    
    heading.textContent = "Contact Wanderly";


    sendBtn.textContent = "Send Message";

    
    document.querySelector(".follow").innerText = "Follow Us";

    
    sendBtn.setAttribute("title","Click to Send");

    
    console.log(sendBtn.getAttribute("title"));

    
    setTimeout(function(){

        sendBtn.removeAttribute("title");

    },5000);

    
    heading.classList.add("highlight");

    setTimeout(function(){

        heading.classList.remove("highlight");

    },3000);
    form.addEventListener("reset", function () {

    counter.innerText = "Characters : 0";

    alert("Form Reset");

});

    
    loginBtn.addEventListener("click",function(){

        document.body.classList.toggle("dark-mode");

    });

    
    heading.style.color="darkblue";

    
    for (let input of inputs) {

    input.addEventListener("focus", function () {
        this.style.border = "2px solid blue";
    });

    input.addEventListener("blur", function () {
        this.style.border = "";
    });

}



    
    const counter=document.createElement("p");

    message.parentNode.appendChild(counter);

    message.addEventListener("input",function(){

        counter.innerText="Characters : "+this.value.length;
         if (this.value.length > 200) {

        counter.style.color = "red";

    } else {

        counter.style.color = "green";

    }


    });

    
    sendBtn.addEventListener("mouseover",function(){

        this.style.transform="scale(1.05)";

    });

    sendBtn.addEventListener("mouseout",function(){

        this.style.transform="scale(1)";

    });

    
    sendBtn.addEventListener("dblclick",function(){

        alert("Double Click Detected");

    });
    sendBtn.disabled = true;

setTimeout(function(){

    sendBtn.disabled = false;

},3000);

    
    document.addEventListener("mousemove",function(e){

        console.log(e.clientX,e.clientY);

    });

    
    document.addEventListener("keydown",function(){

         console.log("Key Pressed:", e.key)

    });

    document.addEventListener("keyup",function(){

        console.log("Key Up");

    });

   document.addEventListener("keydown", function (e) {
    console.log("Key:", e.key);
    });

    
    form.addEventListener("submit",function(e){

        e.preventDefault();

        if(name.value==="" ||
           email.value==="" ||
           subject.value==="" ||
           message.value===""){

            alert("Please fill all fields.");

            return;

        }

        alert("Message Sent Successfully");
        alert(
`Name: ${name.value}
Email: ${email.value}
Subject: ${subject.value}
Message: ${message.value}`
);

    });

    
    form.addEventListener("reset",function(){

        alert("Form Reset");

    });

    
    newsletter.addEventListener("input",function(){

        console.log(this.value);

    });

    newsletter.addEventListener("change",function(){

        alert("Newsletter Updated");

    });

    
    const note=document.createElement("p");

    note.innerText="We usually reply within 24 hours.";

    document.querySelector(".contact-right").appendChild(note);

    
    setTimeout(function(){

        alert("Welcome to Contact Page");

    },3000);

    
    const clock=document.createElement("h3");

    document.querySelector(".footer").appendChild(clock);
    const date = document.createElement("h4");

document.querySelector(".footer").appendChild(date);

date.innerText = new Date().toDateString();

    setInterval(function(){

        clock.innerText=new Date().toLocaleTimeString();

    },1000);

});



window.addEventListener("load",function(){

    console.log("Page Loaded");

});

window.addEventListener("scroll",function(){

    console.log(window.scrollY);

});

window.addEventListener("resize",function(){

    console.log(window.innerWidth);

});



confirm("Do you want to contact us?");

prompt("Enter your favourite destination:");
