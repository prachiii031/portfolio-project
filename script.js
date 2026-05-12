// TYPING EFFECT

const typing = document.querySelector(".typing");

const words = [
    "Frontend Developer",
    "BSc IT Student",
    "UI Designer",
    "JavaScript Learner"
];

let wordIndex = 0;
let charIndex = 0;
let currentWord = "";
let isDeleting = false;

function type(){

    currentWord = words[wordIndex];

    if(isDeleting){
        typing.textContent =
        currentWord.substring(0,charIndex--);
    }
    else{
        typing.textContent =
        currentWord.substring(0,charIndex++);
    }

    if(!isDeleting && charIndex === currentWord.length){
        isDeleting = true;
        setTimeout(type,1000);
        return;
    }

    if(isDeleting && charIndex === 0){
        isDeleting = false;
        wordIndex++;

        if(wordIndex === words.length){
            wordIndex = 0;
        }
    }

    setTimeout(type,isDeleting ? 50 : 100);
}

type();


// SCROLL ANIMATION

const cards = document.querySelectorAll(
    ".skill-card, .project-card, .about-box"
);

window.addEventListener("scroll",()=>{

    cards.forEach(card=>{

        const cardTop = card.getBoundingClientRect().top;

        if(cardTop < window.innerHeight - 100){
            card.style.opacity = "1";
            card.style.transform = "translateY(0)";
        }

    });

});

cards.forEach(card=>{

    card.style.opacity = "0";
    card.style.transform = "translateY(100px)";
    card.style.transition = ".6s";

});