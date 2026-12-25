
// Select HTML elements
let cards = document.querySelectorAll(".destination-card");

let buttons = document.querySelectorAll(".filter-btn");

let searchInput = document.getElementById("searchInput");

let wishlistDisplay = document.getElementById("wishlist-container");

let wishlistButtons = document.querySelectorAll(".wishlist-btn");


// Get saved wishlist from localStorage
let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];


// Function to create a wishlist card
function createWishlistCard(card, name, originalButton) {

    // Copy the original destination card
    let wishlistCard = card.cloneNode(true);

    // Remove the Add to Wishlist button from copied card
    wishlistCard.querySelector(".wishlist-btn").remove();

    // Create Remove button
    let removeButton = document.createElement("button");

    removeButton.innerText = "Remove from Wishlist";

    removeButton.classList.add("remove-btn");

    wishlistCard.appendChild(removeButton);


    // Remove destination from wishlist
    removeButton.addEventListener("click", function () {

        wishlist = wishlist.filter(function (item) {
            return item !== name;
        });

        // Update localStorage
        localStorage.setItem("wishlist", JSON.stringify(wishlist));

        // Remove card from wishlist section
        wishlistCard.remove();

        // Change original button text
        originalButton.innerText = "Add to Wishlist";
    });


    // Display card in wishlist section
    wishlistDisplay.appendChild(wishlistCard);
}


// Add to Wishlist functionality
wishlistButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        let card = button.parentElement;

        let name = card.querySelector("h3").innerText;

        if (!wishlist.includes(name)) {

            wishlist.push(name);

            // Save wishlist in localStorage
            localStorage.setItem("wishlist", JSON.stringify(wishlist));

            createWishlistCard(card, name, button);
        }

        button.innerText = "Added";
    });

});


// Search functionality
searchInput.addEventListener("input", function () {

    let searchText = searchInput.value.toLowerCase();

    cards.forEach(function (card) {

        let name = card.querySelector("h3").innerText.toLowerCase();

        if (name.includes(searchText)) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }

    });

});


// Category filter functionality
buttons.forEach(function (button) {

    button.addEventListener("click", function () {

        let category = button.getAttribute("data-category");

        cards.forEach(function (card) {

            if (
                category === "All" ||
                card.getAttribute("data-category") === category
            ) {
                card.style.display = "block";
            } else {
                card.style.display = "none";
            }

        });

    });

});


// Display previously saved wishlist after page refresh
wishlist.forEach(function (name) {

    cards.forEach(function (card) {

        let cardName = card.querySelector("h3").innerText;

        if (cardName === name) {

            let originalButton = card.querySelector(".wishlist-btn");

            originalButton.innerText = "Added";

            createWishlistCard(card, name, originalButton);
        }

    });

});
