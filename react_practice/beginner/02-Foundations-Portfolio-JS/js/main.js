// Select the DOM elements we need to work with
const menuToggle = document.querySelector('.menu-toggle');
const navMenu = document.querySelector('.nav-menu');

// Add a 'click' event listener to the menu toggle button
menuToggle.addEventListener('click', () => {
    // When the button is clicked, toggle the 'is-active' class on the nav menu
    // This will either add the class (if it's not there) or remove it (if it is).
    // Our CSS handles the actual showing and hiding based on this class.
    navMenu.classList.toggle('is-active');
});
