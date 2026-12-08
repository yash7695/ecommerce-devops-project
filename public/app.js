let cart = [];

async function loadProducts() {
    const response = await fetch("/api/products");
    const products = await response.json();

    const container = document.getElementById("products");

    container.innerHTML = products.map(product => `
        <div class="product">
            <h3>${product.name}</h3>
            <p>Price: ₹${product.price}</p>
            <button onclick="addToCart(${product.id})">
                Add to Cart
            </button>
        </div>
    `).join("");
}

async function addToCart(id) {
    const response = await fetch("/api/products");
    const products = await response.json();

    const product = products.find(p => p.id === id);
    cart.push(product);

    displayCart();
}

function displayCart() {
    const container = document.getElementById("cart");

    const total = cart.reduce((sum, item) => sum + item.price, 0);

    container.innerHTML = `
        <p>Items in cart: ${cart.length}</p>
        <p><strong>Total: ₹${total}</strong></p>
    `;
}

loadProducts();
