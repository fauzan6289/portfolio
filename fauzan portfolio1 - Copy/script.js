I// Select navigation elements
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

// Open and close mobile menu
menuBtn.addEventListener("click", function () {
navLinks.classList.toggle("show");
});

// Close menu after clicking a link
const links = document.querySelectorAll("#navLinks a");

links.forEach(function (link) {
link.addEventListener("click", function () {
navLinks.classList.remove("show");
});
});

// Update copyright year automatically
document.getElementById("year").textContent =
new Date().getFullYear();