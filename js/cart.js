document.addEventListener("DOMContentLoaded", function () {

  const container = document.getElementById("cartContainer");
  const totalDisplay = document.getElementById("total");

  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  function renderCart() {
    container.innerHTML = "";
    let total = 0;

    cart.forEach((item, index) => {
      total += item.price;

      const div = document.createElement("div");
      div.className = "cart-item";

      div.innerHTML = `
        <span>${item.name} - ₹${item.price}</span>
        <button onclick="removeItem(${index})">❌</button>
      `;

      container.appendChild(div);
    });

    totalDisplay.textContent = "Total: ₹" + total;
  }

  window.removeItem = function(index) {
    cart.splice(index, 1);
    localStorage.setItem("cart", JSON.stringify(cart));
    renderCart();
  };

  renderCart();
});