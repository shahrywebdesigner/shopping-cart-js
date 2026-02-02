const products = [
  { id: 1, name: "Cargo Short", price: 29, image: "images/cargo-short.png" },
  { id: 2, name: "Hoodie", price: 29, image: "images/hoodie.png" },
  { id: 3, name: "Jeans", price: 59, image: "images/jeans.png" },
  { id: 4, name: "Leather Jacket", price: 34, image: "images/leather-jacket.png" },
  { id: 5, name: "Striped", price: 78, image: "images/striped-shirt.png" },
  { id: 6, name: "Summer Dress", price: 29, image: "images/summer-dress.png" },
  { id: 7, name: "Sweater", price: 29, image: "images/sweater.png" },
  { id: 8, name: "White T Shirt", price: 92, image: "images/white-t-shirt.png" },
];

// DOM Elements
const productGrid = document.querySelector("#productGrid");
const cartIcon = document.querySelector("#cartIcon");
const Sidebar = document.querySelector("#Sidebar");
const closeBtn = document.querySelector("#closeBtn");
const overlay = document.querySelector("#overlay");
const cartContent = document.querySelector("#cartContent");
const sidebarFooter = document.querySelector("#sidebarFooter");
const cartBadge = document.querySelector("#cartBadge");
const totalprice = document.querySelector("#totalprice");
const cartMessage = document.querySelector("#cartMessage");

// State
let cart = [];

// Sidebar Toggle
function togglesidebar() {
  Sidebar.classList.toggle("open");
  overlay.classList.toggle("active");
}

cartIcon.addEventListener("click", togglesidebar);
closeBtn.addEventListener("click", togglesidebar);
overlay.addEventListener("click", togglesidebar);

// Product Display
function prodcutDisplay() {
  productGrid.innerHTML = "";

  products.forEach((product) => {
    const productcard = document.createElement("div");
    productcard.className = "product-card";

    productcard.innerHTML = `
      <div class="product-image">
        <img src="${product.image}" alt="${product.name}">
      </div>
      <h2>${product.name}</h2>
      <p>$${product.price}</p>
      <button class="add-btn">Add To Cart</button>
    `;

    productcard
      .querySelector(".add-btn")
      .addEventListener("click", () => addtoCart(product));

    productGrid.appendChild(productcard);
  });
}

// Cart Render
function cartProducts() {
  cartContent.innerHTML = "";
  let total = 0;

  cartBadge.textContent = cart.reduce((sum, item) => sum + item.quantity, 0);

  if (cart.length === 0) {
    cartContent.innerHTML = `<div class="empty-cart">Your cart is empty</div>`;
    sidebarFooter.style.display = "none";
    totalprice.textContent = "$0.00";
    return;
  }

  sidebarFooter.style.display = "block";

  cart.forEach((product, index) => {
    total += product.price * product.quantity;

    const cartItem = document.createElement("div");
    cartItem.className = "cart-item";
    cartItem.dataset.index = index;

    cartItem.innerHTML = `
      <div class="cart-item-image">
        <img src="${product.image}" alt="${product.name}">
      </div>
      <div class="cart-items-details">
        <h3 class="cart-item-name">${product.name}</h3>
        <p class="cart-item-price">$${product.price}</p>
        <div class="quantity-controls">
          <button class="qty-btn qty-decrease">-</button>
          <div class="quantity">${product.quantity}</div>
          <button class="qty-btn qty-increase">+</button>
        </div>
      </div>
      <button class="remove-btn">&times;</button>
    `;

    cartContent.appendChild(cartItem);
  });

  totalprice.textContent = `$${total.toFixed(2)}`;
}

// Add to Cart
function addtoCart(product) {
  const existingProduct = cart.find((item) => item.id === product.id);

  if (existingProduct) {
    existingProduct.quantity++;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  cartProducts();
  messageshow("Product added to cart", "green");
}

// Cart Actions (Event Delegation)
cartContent.addEventListener("click", (e) => {
  const cartItem = e.target.closest(".cart-item");
  if (!cartItem) return;

  const index = Number(cartItem.dataset.index);

  if (e.target.classList.contains("qty-increase")) {
    cart[index].quantity++;
  }

  if (e.target.classList.contains("qty-decrease")) {
    cart[index].quantity > 1
      ? cart[index].quantity--
      : cart.splice(index, 1);
  }

  if (e.target.classList.contains("remove-btn")) {
    cart.splice(index, 1);
    messageshow("Product removed from cart", "red");
  }

  cartProducts();
});

// Message Toast
function messageshow(message, color) {
  cartMessage.textContent = message;
  cartMessage.style.backgroundColor = color;
  cartMessage.classList.add("show");

  setTimeout(() => {
    cartMessage.classList.remove("show");
  }, 1200);
}

// Init
window.addEventListener("DOMContentLoaded", () => {
  prodcutDisplay();
  cartProducts();
});
