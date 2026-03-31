document.addEventListener("DOMContentLoaded", function () {

  const menuContainer = document.getElementById("menuContainer");

  if (!menuContainer) {
    console.error("menuContainer not found");
    return;
  }

  const menuItems = [
    { name: "Chocolate Cake", price: 450 },
    { name: "Vanilla Cake", price: 400 },
    { name: "Fresh Bread Loaf", price: 60 },
    { name: "Butter Cookies Pack", price: 120 },
    { name: "Cream Pastry", price: 90 },
    { name: "Chocolate Pastry", price: 110 },
    { name: "Cup Cake", price: 70 },
    { name: "Garlic Bread", price: 80 }
  ];

  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  menuItems.forEach(item => {

    const card = document.createElement("div");
    card.className = "card";

    card.innerHTML = `
      <h3>${item.name}</h3>
      <p>₹${item.price}</p>
      <button class="btn">Add to Cart</button>
    `;

    card.querySelector("button").addEventListener("click", function () {
      cart.push(item);
      localStorage.setItem("cart", JSON.stringify(cart));
      alert(item.name + " added to cart!");
    });

    menuContainer.appendChild(card);
  });

});