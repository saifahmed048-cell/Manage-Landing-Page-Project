"use strict";


// const links = document.querySelectorAll(".nav-link");
// const content = document.querySelectorAll(".content");
// const close = document.querySelectorAll(".close");
const reviewSection = document.querySelector(".review-section");


// const hideContent = function () {
//     for (let i = 0; i < content.length; i++) {
//         content[i].classList.add("hidden");
//     }
// }




// for (let i = 0; i < links.length; i++) {
//     links[i].addEventListener("click", function () {
//         content[i].classList.remove("hidden");
//     })
// }

// for (let i = 0; i < close.length; i++) {
//     close[i].addEventListener("click", hideContent);
// }


// document.addEventListener("keydown", function (e) {
//     if (e.key === "Escape") {
//         for (let i = 0; i < content.length; i++) {
//             hideContent();
//         }
//     }
// })




// document.querySelector(".nav-link").addEventListener("click", function () {
//     document.querySelector(".content").classList.remove("hidden");
// });



// const links = document.querySelectorAll(".nav-link");
// const linkContent = document.querySelectorAll(".content");
// const closeButtons = document.querySelectorAll(".close");

// const closeAll = function () {
//     for (let i = 0; i < linkContent.length; i++) {
//         linkContent[i].classList.add("hidden");
//     }
// }


// for (let i = 0; i < links.length; i++) {
//     links[i].addEventListener("click", function () {
//         closeAll();
//         linkContent[i].classList.remove("hidden");
//     });
// }

// for (let i = 0; i < closeButtons.length; i++) {
//     closeButtons[i].addEventListener("click", closeAll)
// }



// document.addEventListener("keydown", function (e) {
//     if (e.key === "Escape") {
//         closeAll();
//     }
// });






// -------------- adding navigation animation fading  (logic is = first store the target element in a variable, then all its siblings element which you want to fade, then loop over a siblings element and reduce the opacity but leave the current element)

// const hoverAnimation = function (e, opacity) {

//     if (e.target.classList.contains("nav-link")) {
//         const currentLink = e.target;
//         const siblingLinks = currentLink.closest(".navigation").querySelectorAll(".nav-link");
//         const logo = currentLink.closest(".navigation").querySelector("img");
//         const button = currentLink.closest(".navigation").querySelector(".nav-button");

//         siblingLinks.forEach(el => {
//             if (el !== currentLink) {
//                 el.style.opacity = opacity;
//             }
//         });

//         logo.style.opacity = opacity;
//         button.style.opacity = opacity;
//     }
// };


// navigation.addEventListener("mouseover", function (e) {
//     hoverAnimation(e, 0.7);
// });

// navigation.addEventListener("mouseout", function (e) {
//     hoverAnimation(e, 1);
// });





//-------------- making navigation stick

// const header = document.querySelector("header");
const navigation = document.querySelector(".navigation");
const firstSection = document.querySelector(".first-section");



const sticky = function (entries) {
    const [entry] = entries;
    // console.log(entry);

    if (!entry.isIntersecting) {
        navigation.classList.add("sticky");
    } else {
        navigation.classList.remove("sticky");
    }
};

const Observer = new IntersectionObserver(sticky, {
    root: null,
    threshold: 0,
})

Observer.observe(firstSection);






// adding smooth popup of review section

reviewSection.classList.add("section-hidden");

const revealSection = function (entries, observer) {
    const entry = entries[0];
    console.log(entry);

    if (!entry.isIntersecting) return;

    // reviewSection.classList.remove("section-hidden");
    entry.target.classList.remove("section-hidden");
    observer.unobserve(reviewSection);
};

const sectionObserver = new IntersectionObserver(revealSection, {
    root: null,            //mltb pura viewport dekho
    threshold: 0.10,       // mtlb agar 10% section ka aaye to revealsection fucntion ko call kro 
});

sectionObserver.observe(reviewSection);




// adding slider
// logix - the visible section will have transform: translateX() 0%

const btnLeft = document.querySelector(".card-btn-left");
const btnRight = document.querySelector(".card-btn-right");
const slides = document.querySelectorAll(".item");
const dotContainer = document.querySelector(".dot-parent");


let currentSlide = 0;
let maxSlide = slides.length - 1;

// creating dot element and adding dot active functionality
slides.forEach(function (s, i) {

    dotContainer.insertAdjacentHTML("beforeend",
        `<div class="dot-child" data-slide="${i}"></div>`
    );
});

const alldots = document.querySelectorAll(".dot-child");

const dotActive = function (slide) {
    alldots.forEach(dot => dot.classList.remove("dot-active"));

    document.querySelector(`.dot-child[data-slide="${currentSlide}"]`).classList.add("dot-active");
};

dotActive();

const goToSlide = function (slideNum) {
    slides.forEach((slide, i) => slide.style.transform = `translateX(-${100 * slideNum}%)`);
}


const nextSlide = function () {
    if (currentSlide >= maxSlide) currentSlide = 0;
    else currentSlide++;

    dotActive(currentSlide);
    goToSlide(currentSlide);
};


const previousSlide = function () {
    if (currentSlide <= 0) currentSlide = maxSlide;
    else currentSlide--;

    dotActive(currentSlide);
    goToSlide(currentSlide);
}


btnRight.addEventListener("click", nextSlide);
btnLeft.addEventListener("click", previousSlide);

document.addEventListener("keydown", function (e) {
    console.log(e.target);
    if (e.key === "ArrowRight") {
        nextSlide();
    } else if (e.key === "ArrowLeft") {
        previousSlide();
    }
});

dotContainer.addEventListener("click", function (e) {

    if (e.target.classList.contains("dot-child")) {
        currentSlide = e.target.dataset.slide;

        dotActive(currentSlide);
        goToSlide(currentSlide);
    }
});





















// document.addEventListener("keydown", function (e) {
//     if(e.key === "ArrowRight") {

//     }
// });