// Mobile Menu

const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");

menuBtn.addEventListener("click", function () {
    nav.classList.toggle("show");
});



// Contact Button

function contactMe() {
    alert("Thank you for visiting my portfolio! I look forward to working with you.");
}
/* Typing Animation */

const words = [
    "Websites",
    "AI Systems",
    "Mobile Apps",
    "Cloud Platforms",
    "Tech Solutions"
];

let wordIndex = 0;
let charIndex = 0;

function type() {

    if (charIndex < words[wordIndex].length) {

        document.getElementById("typing").innerHTML +=
            words[wordIndex].charAt(charIndex);

        charIndex++;

        setTimeout(type, 120);

    }
    else {

        setTimeout(erase, 1500);

    }

}

function erase() {

    if (charIndex > 0) {

        document.getElementById("typing").innerHTML =
            words[wordIndex].substring(0, charIndex - 1);

        charIndex--;

        setTimeout(erase, 60);

    }
    else {

        wordIndex++;

        if (wordIndex >= words.length) {
            wordIndex = 0;
        }

        setTimeout(type, 300);

    }

}

type();