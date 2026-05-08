let cart = JSON.parse(localStorage.getItem("cart")) || [];
let container = document.getElementById("cart-items");

function displayCart() {
  container.innerHTML = "";

  if (cart.length === 0) {
    container.innerHTML = "<p>Your cart is empty</p>";
    updateTotal();
    return;
  }

  cart.forEach((item, index) => {
    let card = document.createElement("div");
    card.className = "product-card";
    card.innerHTML = `
      <img src="${item.image}" alt="${item.name}">
      <h3>${item.name}</h3>
      <p class="price">$${parseFloat(item.price).toFixed(2)}</p>
      <button class="delete-btn" onclick="removeItem(${index})">Remove</button>
    `;
    container.appendChild(card);
  });

  updateTotal();
}

function updateTotal() {
  let total = cart.reduce((sum, item) => sum + parseFloat(item.price), 0);
  let totalEl = document.getElementById("cart-total");
  if (totalEl) {
    totalEl.textContent = cart.length > 0
      ? "Total: $" + total.toFixed(2) + " (" + cart.length + " items)"
      : "";
  }
}

function removeItem(index) {
  cart.splice(index, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  displayCart();
}

displayCart();
