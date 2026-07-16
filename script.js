// I added some comments to explain the code and added a clear cart button functionality
//Jomar I. Honoridez BSIT-3C
/* =========================================================================
   MINI PRODUCT STORE
   ========================================================================= */
//1.
const products = [
  { name: "Apple", price: 20 },
  { name: "Orange", price: 15 },
  { name: "Banana", price: 10 },
  { name: "Mango", price: 25 },
];

const cart = [];
let total = 0;

//2.
// Get elements
const productListEl = document.getElementById("product-list");
const cartEl = document.getElementById("cart");
const totalEl = document.getElementById("total");
// I added this line to get the clear cart button element
const clearCartBtn = document.getElementById("clear-cart");


//function#1
// Create one product card
function createCard(product) {
  const card = document.createElement("div");
  card.className = "card";

  card.innerHTML = `
    <strong>${product.name}</strong>
    <p>Price: ₱${product.price}</p>
    <button>Add to Cart</button>
  `;

  const button = card.querySelector("button");

  button.addEventListener("click", function () {
    addToCart(product);
  });

  return card;
}

// Add event listener to the clear cart button
clearCartBtn.addEventListener("click", clearCart);

//display all products
//function#2
function renderProducts() {
  productListEl.innerHTML = "";

  for (let i = 0; i < products.length; i++) {
    const card = createCard(products[i]);
    productListEl.appendChild(card);
  }
}

//function#3
// Add item to cart
function addToCart(product) {
  cart.push(product);   
  renderCart();
}

// Clear the cart
function clearCart() {
  cart.length = 0;   // Removes all items from the cart
  total = 0;
  renderCart();      // Refresh the display
}

//function#4
// Display cart and total
function renderCart() {
  cartEl.innerHTML = "";
  total = 0;

  if (cart.length === 0) {
    cartEl.innerHTML = "<li>Your cart is empty.</li>";
    totalEl.textContent = "Total: ₱0";
    return;
  }

  cart.forEach(function (item) {
    const li = document.createElement("li");
    li.textContent = `${item.name} - ₱${item.price}`;

    cartEl.appendChild(li);

    total += item.price;
  });

  totalEl.textContent = `Total: ₱${total}`;
}

// Start the app
renderProducts();
renderCart();