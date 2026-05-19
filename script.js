// Show Welcome Message
function showMessage() {
    alert("Welcome to Suneel Portfolio Website!");
}


// Smooth Scroll Effect
document.querySelectorAll('nav a').forEach(link => {

    link.addEventListener('click', function(e) {

        e.preventDefault();

        const targetId = this.getAttribute('href');

        const targetSection = document.querySelector(targetId);

        targetSection.scrollIntoView({
            behavior: 'smooth'
        });

    });

});


// Dynamic Text Animation
const roles = [
    "Data Analyst",
    "Python Developer",
    "SQL Developer",
    "Power BI Developer"
];

let roleIndex = 0;

const roleElement = document.querySelector(".home-content h3");

function changeRole() {

    roleElement.innerHTML = roles[roleIndex];

    roleIndex++;

    if(roleIndex >= roles.length){
        roleIndex = 0;
    }

}

setInterval(changeRole, 2000);


// Dark Mode Toggle
const darkBtn = document.createElement("button");

darkBtn.innerText = "Dark Mode";

darkBtn.style.position = "fixed";
darkBtn.style.bottom = "20px";
darkBtn.style.right = "20px";
darkBtn.style.padding = "10px";

document.body.appendChild(darkBtn);

darkBtn.addEventListener("click", () => {

    document.body.classList.toggle("light-mode");

});


// Typing Effect
const text = "Welcome To My Portfolio";

let index = 0;

function typingEffect() {

    if(index < text.length){

        document.querySelector(".logo").innerHTML += text.charAt(index);

        index++;

        setTimeout(typingEffect, 100);

    }

}

document.querySelector(".logo").innerHTML = "";

typingEffect();