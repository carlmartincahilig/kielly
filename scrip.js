
let cart = [];

function addToCart(name, price) {
    cart.push({
        name: name,
        price: Number(price)
    });

    updateCart();
}

function updateCart() {
    const cartItems = document.getElementById("cart-items");
    const cartCount = document.getElementById("cart-count");
    const cartTotal = document.getElementById("cart-total");

    let total = 0;

    cart.forEach(item => {
        total += item.price;
    });

    if (cartCount) {
        cartCount.textContent = cart.length;
    }

    if (cartTotal) {
        cartTotal.textContent = total.toLocaleString("en-PH");
    }

    if (!cartItems) return;

    cartItems.innerHTML = "";

    cart.forEach((item, index) => {
        const li = document.createElement("li");

        li.textContent =
            item.name + " - ₱" +
            item.price.toLocaleString("en-PH") + " ";

        const removeButton = document.createElement("button");

        removeButton.textContent = "Remove";
        removeButton.type = "button";

        removeButton.addEventListener("click", function () {
            removeItem(index);
        });

        li.appendChild(removeButton);
        cartItems.appendChild(li);
    });
}

function removeItem(index) {
    if (index >= 0 && index < cart.length) {
        cart.splice(index, 1);
        updateCart();
    }
}

function clearCart() {
    cart = [];
    updateCart();
}

function searchProducts() {
    const searchInput = document.getElementById("search");

    if (!searchInput) return;

    const searchValue = searchInput.value.trim().toLowerCase();

    const products = document.querySelectorAll(".product-card");

    products.forEach(function (product) {
        const productName =
            (product.dataset.name || product.textContent).toLowerCase();

        product.style.display =
            productName.includes(searchValue) ? "" : "none";
    });
}

document.addEventListener("DOMContentLoaded", function () {
    updateCart();

    const searchInput = document.getElementById("search");

    if (searchInput) {
        searchInput.addEventListener("input", searchProducts);
    }
});
