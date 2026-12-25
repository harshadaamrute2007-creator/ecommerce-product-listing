// PRODUCT DATA
const products = [
    {
        id: 1,
        name: "Wireless Headphones",
        category: "electronics",
        price: 2499,
        description: "Premium sound with comfortable design.",
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600"
    },
    {
        id: 2,
        name: "Smart Watch",
        category: "electronics",
        price: 1999,
        description: "Track your fitness and daily activities.",
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600"
    },
    {
        id: 3,
        name: "Men's Casual Jacket",
        category: "fashion",
        price: 1799,
        description: "Stylish jacket for everyday wear.",
        image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600"
    },
    {
        id: 4,
        name: "Women's Handbag",
        category: "fashion",
        price: 1499,
        description: "Elegant handbag for every occasion.",
        image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600"
    },
    {
        id: 5,
        name: "Silver Bracelet",
        category: "accessories",
        price: 899,
        description: "Beautiful accessory for your style.",
        image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=600"
    },
    {
        id: 6,
        name: "Backpack",
        category: "accessories",
        price: 1299,
        description: "Spacious backpack for daily use.",
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600"
    }
];

// HTML ELEMENTS
const productContainer = document.getElementById("product-container");
const productCount = document.getElementById("product-count");
const searchInput = document.getElementById("search-input");
const categoryFilter = document.getElementById("category-filter");
const sortFilter = document.getElementById("sort-filter");
const cartCount = document.getElementById("cart-count");

// CART
let cart = [];

const cartButton = document.getElementById("cart-btn");
const cartModal = document.getElementById("cart-modal");
const closeCart = document.getElementById("close-cart");
const cartItems = document.getElementById("cart-items");
const cartTotal = document.getElementById("cart-total");
const checkoutButton = document.getElementById("checkout-btn");
const clearCartButton = document.getElementById("clear-cart-btn");

// DISPLAY PRODUCTS
function displayProducts(productList) {
    productContainer.innerHTML = "";

    productCount.textContent = productList.length === 1 ? "1 product available": `${productList.length} products available`;

    if (productList.length === 0) {
    productContainer.innerHTML = `
        <div class="no-products">
            <h3>Oops! No Products Found</h3>
            <p>Try searching with a different product name.</p>
        </div>
    `;
    return;
}

    productList.forEach(product => {
        const productCard = document.createElement("div");
        productCard.className = "product-card";

        productCard.innerHTML = `
            <img src="${product.image}" alt="${product.name}">
            <div class="product-info">
                <h3>${product.name}</h3>
                <p>${product.description}</p>
                <div class="product-price">₹${product.price.toLocaleString("en-IN")}</div>
                <button class="add-cart-btn" onclick="addToCart(${product.id})">
                    Add to Cart
                </button>
            </div>
        `;

        productContainer.appendChild(productCard);
    });
}

// SEARCH AND FILTER
function filterProducts() {
    let filteredProducts = [...products];

    const searchText = searchInput.value.toLowerCase();
    const selectedCategory = categoryFilter.value;
    const selectedSort = sortFilter.value;

    filteredProducts = filteredProducts.filter(product => {
        const matchesSearch = product.name.toLowerCase().includes(searchText);
        const matchesCategory = selectedCategory === "all" ||
            product.category === selectedCategory;

        return matchesSearch && matchesCategory;
    });

    if (selectedSort === "low-high") {
        filteredProducts.sort((a, b) => a.price - b.price);
    } else if (selectedSort === "high-low") {
        filteredProducts.sort((a, b) => b.price - a.price);
    }

    displayProducts(filteredProducts);
}

// ADD TO CART
function addToCart(productId) {
    cart.push(productId);
    cartCount.textContent = cart.length;
    alert("Product added to cart successfully!");
    updateCart();
}

// UPDATE CART DISPLAY
function updateCart() {
    cartItems.innerHTML = "";

    let total = 0;

    if (cart.length === 0) {
    cartItems.innerHTML = "<p class='empty-cart'>Your cart is empty.</p>";
    cartTotal.textContent = "0";
    return;
} 

    cart.forEach((productId, index) => {
        const product = products.find(item => item.id === productId);

        if (!product) return;

        total += product.price;

        const item = document.createElement("div");
        item.className = "cart-item";

        item.innerHTML = `
            <div>
                <h4>${product.name}</h4>
                <p>₹${product.price.toLocaleString("en-IN")}</p>
            </div>
            <button class="remove-item" onclick="removeFromCart(${index})">
                Remove
            </button>
        `;

        cartItems.appendChild(item);
    });

    cartTotal.textContent = total.toLocaleString("en-IN");
}

// REMOVE PRODUCT FROM CART
function removeFromCart(index) {
    cart.splice(index, 1);

    cartCount.textContent = cart.length;

    updateCart();
}

// OPEN CART
cartButton.addEventListener("click", () => {
    updateCart();
    cartModal.classList.add("active");
});

// CLOSE CART
closeCart.addEventListener("click", () => {
    cartModal.classList.remove("active");
});

// CLOSE CART WHEN CLICKING OUTSIDE
cartModal.addEventListener("click", (event) => {
    if (event.target === cartModal) {
        cartModal.classList.remove("active");
    }
});

// CLEAR CART
clearCartButton.addEventListener("click", () => {
    cart = [];
    cartCount.textContent = 0;
    updateCart();
    alert("Your cart has been cleared!");
});

// CHECKOUT BUTTON
checkoutButton.addEventListener("click", () => {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    alert("Thank you for shopping with ShopEase! This is a demo checkout.");
});

// EVENT LISTENERS
searchInput.addEventListener("input", filterProducts);
categoryFilter.addEventListener("change", filterProducts);
sortFilter.addEventListener("change", filterProducts);

// INITIAL DISPLAY
displayProducts(products);