const cards = document.querySelectorAll(".card");

const cartCount = document.getElementById("cart-count");
const cartModal = document.getElementById("cart-modal");
const cartItems = document.getElementById("cart-items");
const cartIcon = document.getElementById("cart-icon");

const toggleBtn = document.getElementById("theme-toggle-btn");
const body = document.body;

let totalCartItems = 0;
let cartData = [];

// OPEN CART
cartIcon.addEventListener("click", () => {
  cartModal.classList.toggle("hidden");
});

// PRODUCTS
cards.forEach((card) => {
  const addBtn = card.querySelector(".add-cart-btn");
  const counterDisplay = card.querySelector(".count-num");

  const productName = card.querySelector("h3").textContent;
  const productPrice = Number(card.querySelector(".product-rate").textContent);

  let count = 0;

  // ADD TO CART
  addBtn.addEventListener("click", () => {
    count++;

    totalCartItems++;
    cartCount.textContent = totalCartItems;

    // check product already exists
    let existing = cartData.find(item => item.name === productName);

    if (existing) {
      existing.quantity += 1;
    } else {
      cartData.push({
        name: productName,
        price: productPrice,
        quantity: 1
      });
    }

    counterDisplay.textContent = `${count} Items`;

    updateCartUI();
  });
});

// UPDATE CART UI
function updateCartUI() {
  cartItems.innerHTML = "";

  cartData.forEach((item) => {
    const div = document.createElement("div");

    div.className = "bg-gray-100 p-2 rounded flex justify-between";

    div.innerHTML = `
      <div>
        <p class="font-bold">${item.name}</p>
        <p>RS ${item.price}</p>
      </div>
      <span>x${item.quantity}</span>
    `;

    cartItems.appendChild(div);
  });
}

// DARK MODE
toggleBtn.addEventListener("change", () => {
  body.classList.toggle("bg-black");
  body.classList.toggle("text-white");
});