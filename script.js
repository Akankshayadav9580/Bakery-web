
// =====================================
// MALLOW & CRUMB - JAVASCRIPT
// =====================================

// DOM Elements
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const cartButton = document.getElementById("cartButton");
const cartOverlay = document.getElementById("cartOverlay");
const closeCart = document.getElementById("closeCart");
const cartCount = document.getElementById("cartCount");
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");
const toast = document.getElementById("toast");

let cart = [];

// =====================================
// MOBILE NAVIGATION
// =====================================

menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");

    const icon = menuToggle.querySelector("i");

    icon.classList.toggle("fa-bars");
    icon.classList.toggle("fa-xmark");
});

document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");

        const icon = menuToggle.querySelector("i");
        icon.classList.add("fa-bars");
        icon.classList.remove("fa-xmark");
    });
});

// =====================================
// PRODUCT FILTERING
// =====================================

const filterButtons = document.querySelectorAll(".filter-btn");
const productCards = document.querySelectorAll(".product-card");

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        // Remove active class
        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        const filterValue = button.getAttribute("data-filter");

        productCards.forEach(card => {

            const category = card.getAttribute("data-category");

            if (filterValue === "all" || category === filterValue) {
                card.classList.remove("hidden");
            } else {
                card.classList.add("hidden");
            }

        });

    });

});

// =====================================
// TOAST MESSAGE
// =====================================

let toastTimer;

function showToast(message) {

    toast.textContent = message;
    toast.classList.add("show");

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {
        toast.classList.remove("show");
    }, 2500);

}

// =====================================
// ADD PRODUCTS TO CART
// =====================================

document.querySelectorAll(".add-btn, .quick-add").forEach(button => {

    button.addEventListener("click", () => {

        const name = button.dataset.name;
        const price = Number(button.dataset.price);

        if (!name || !Number.isFinite(price) || price <= 0) {
            showToast("Unable to add this product.");
            return;
        }

        addToCart(name, price);

    });

});

function addToCart(name, price) {

    const existingItem = cart.find(item => item.name === name);

    if (existingItem) {

        existingItem.quantity++;

    } else {

        cart.push({
            name: name,
            price: price,
            quantity: 1
        });

    }

    updateCart();

    showToast(name + " added to your sweet cart! ♡");

}

// =====================================
// UPDATE CART
// =====================================

function updateCart() {

    let totalItems = 0;
    let totalPrice = 0;

    cart.forEach(item => {

        totalItems += item.quantity;
        totalPrice += item.price * item.quantity;

    });

    cartCount.textContent = totalItems;
    cartTotal.textContent = "₹" + totalPrice.toLocaleString("en-IN");

    if (cart.length === 0) {

        cartItems.innerHTML = `
            <p class="empty-cart">
                Your cart is looking a little empty! 🧁
            </p>
        `;

        return;

    }

    cartItems.innerHTML = cart.map((item, index) => `

        <div class="cart-item">

            <div>
                <h4>${escapeHTML(item.name)}</h4>
                <p>₹${item.price} × ${item.quantity}</p>
            </div>

            <div class="quantity-controls">

                <button onclick="changeQuantity(${index}, -1)">-</button>

                <span>${item.quantity}</span>

                <button onclick="changeQuantity(${index}, 1)">+</button>

                <button class="remove-item"
                    onclick="removeItem(${index})"
                    aria-label="Remove ${escapeHTML(item.name)}">
                    <i class="fa-solid fa-trash"></i>
                </button>

            </div>

        </div>

    `).join("");

}

// Escape product names before inserting into HTML
function escapeHTML(value) {

    return String(value).replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[character]);

}

// =====================================
// CHANGE PRODUCT QUANTITY
// =====================================

function changeQuantity(index, change) {

    if (!cart[index]) return;

    cart[index].quantity += change;

    if (cart[index].quantity <= 0) {

        cart.splice(index, 1);

    }

    updateCart();

}

// =====================================
// REMOVE ITEM
// =====================================

function removeItem(index) {

    if (!cart[index]) return;

    const itemName = cart[index].name;

    cart.splice(index, 1);

    updateCart();

    showToast(itemName + " removed from cart.");

}

// =====================================
// OPEN AND CLOSE CART
// =====================================

cartButton.addEventListener("click", () => {

    cartOverlay.classList.add("active");

});

closeCart.addEventListener("click", () => {

    cartOverlay.classList.remove("active");

});

cartOverlay.addEventListener("click", event => {

    if (event.target === cartOverlay) {

        cartOverlay.classList.remove("active");

    }

});

// =====================================
// CHECKOUT
// =====================================

document.getElementById("checkoutBtn").addEventListener("click", () => {

    if (cart.length === 0) {

        showToast("Your cart is empty! Add something sweet.");

        return;

    }

    const orderSummary = cart.map(item =>
        `${item.name} x ${item.quantity} = ₹${item.price * item.quantity}`
    ).join("\n");

    const total = cart.reduce((sum, item) =>
        sum + item.price * item.quantity, 0
    );

    alert(
        "Thank you for choosing Mallow & Crumb! ♡\n\n" +
        "Your order:\n" +
        orderSummary +
        "\n\nTotal: ₹" + total +
        "\n\nThis is a demo checkout. Online payment and order processing are not connected yet."
    );

});

// =====================================
// NEWSLETTER SUBSCRIPTION
// =====================================

const newsletterForm = document.getElementById("newsletterForm");

newsletterForm.addEventListener("submit", event => {

    event.preventDefault();

    const email = document.getElementById("newsletterEmail").value.trim();

    if (email === "") return;

    showToast("Yay! Thanks for subscribing. ♡");

    newsletterForm.reset();

});

// =====================================
// CONTACT FORM
// =====================================

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", event => {

    event.preventDefault();

    showToast("Thank you! Your message is ready to be connected.");

    contactForm.reset();

});

// =====================================
// INITIALIZE WEBSITE
// =====================================

updateCart();

console.log("Mallow & Crumb website loaded successfully! ♡");
