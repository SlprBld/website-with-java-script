// Select the hero content element
const heroContent =
    document.querySelector(".hero-content");

/*
Add a scroll event listener
that watches the user's scroll movement
*/
window.addEventListener("scroll", function () {

    // Get current scroll position
    let scrollPosition = window.scrollY;

    /*
    Move the hero content downward
    as the user scrolls.

    This creates a subtle parallax effect.
    */
    heroContent.style.transform =
        `translateY(${scrollPosition * 0.4}px)`;
});