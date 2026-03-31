document.addEventListener("DOMContentLoaded", function () {

  const messages = [
    "Freshly Baked Everyday 🍞",
    "Delicious Cakes & Pastries 🎂",
    "Made with Love ❤️"
  ];

  const heroText = document.querySelector(".hero-text p");

  if (!heroText) return;

  let index = 0;

  heroText.textContent = messages[index];

  setInterval(() => {

    heroText.classList.add("fade-out");

    setTimeout(() => {
      index = (index + 1) % messages.length;
      heroText.textContent = messages[index];
      heroText.classList.remove("fade-out");
    }, 500);

  }, 2500);

});
