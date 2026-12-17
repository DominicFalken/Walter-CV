const walter = document.querySelector(".walter");
const image = walter.querySelector("img");

window.addEventListener("scroll", function() {

    let scroll = window.scrollY;

    image.style.transform = `translateY(${scroll * 0.5}px)`;

});