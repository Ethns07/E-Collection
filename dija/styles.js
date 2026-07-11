// ===============================
// Dija's Collection JavaScript
// ===============================

// Welcome Message
window.addEventListener("load", () => {
    setTimeout(() => {
        alert("🌸 Welcome to Dija's Collection!");
    }, 500);
});

// ===============================
// Add to Cart
// ===============================

let cartCount = 0;

// Select the cart icon
const cartIcon = document.querySelector(".fa-cart-shopping");

// Create cart counter
const cartBadge = document.createElement("span");
cartBadge.innerText = "0";
cartBadge.style.background = "#ff4fa3";
cartBadge.style.color = "white";
cartBadge.style.borderRadius = "50%";
cartBadge.style.padding = "3px 8px";
cartBadge.style.fontSize = "12px";
cartBadge.style.marginLeft = "5px";

cartIcon.parentElement.appendChild(cartBadge);

// Add to Cart buttons
const cartButtons = document.querySelectorAll(".card button");

cartButtons.forEach(button => {

    button.addEventListener("click", () => {

        cartCount++;

        cartBadge.innerText = cartCount;

        button.innerText = "Added ✓";

        button.style.background = "#28a745";
        button.style.color = "white";

        setTimeout(() => {
            button.innerText = "Add to Cart";
            button.style.background = "#d4af37";
            button.style.color = "black";
        }, 1500);

    });

});

// ===============================
// Wishlist
// ===============================

const heartIcon = document.querySelector(".fa-heart");

let liked = false;

heartIcon.addEventListener("click", () => {

    liked = !liked;

    if (liked) {

        heartIcon.style.color = "red";

    }

    else {

        heartIcon.style.color = "white";

    }

});

// ===============================
// Search Icon
// ===============================

const searchIcon = document.querySelector(".fa-magnifying-glass");

searchIcon.addEventListener("click", () => {

    let product = prompt("Search Dress:");

    if (product) {

        alert("Searching for: " + product);

    }

});

// ===============================
// Smooth Fade Animation
// ===============================

const cards = document.querySelectorAll(".card");

const observer = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0px)";

        }

    });

});

cards.forEach(card => {

    card.style.opacity = "0";

    card.style.transform = "translateY(50px)";

    card.style.transition = "0.8s";

    observer.observe(card);

});

// ===============================
// Back To Top Button
// ===============================

const topBtn = document.createElement("button");

topBtn.innerHTML = "⬆";

topBtn.style.position = "fixed";

topBtn.style.bottom = "20px";

topBtn.style.right = "20px";

topBtn.style.padding = "15px";

topBtn.style.border = "none";

topBtn.style.borderRadius = "50%";

topBtn.style.background = "#ff4fa3";

topBtn.style.color = "white";

topBtn.style.cursor = "pointer";

topBtn.style.display = "none";

document.body.appendChild(topBtn);

window.addEventListener("scroll", () => {

    if (window.scrollY > 300) {

        topBtn.style.display = "block";

    }

    else {

        topBtn.style.display = "none";

    }

});

topBtn.addEventListener("click", () => {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});

// ===============================
// Button Hover Effect
// ===============================

cartButtons.forEach(btn => {

    btn.addEventListener("mouseover", () => {

        btn.style.transform = "scale(1.05)";

    });

    btn.addEventListener("mouseout", () => {

        btn.style.transform = "scale(1)";

    });

});
// ===============================
// Hero Image Slider
// ===============================

const hero = document.querySelector(".hero");

const heroImages = [
    "hero1.jpg",
    "hero2.jpg",
    "hero3.jpg"
];

let currentImage = 0;

setInterval(() => {
    currentImage++;

    if (currentImage >= heroImages.length) {
        currentImage = 0;
    }

    hero.style.backgroundImage = `url('${heroImages[currentImage]}')`;

}, 4000);