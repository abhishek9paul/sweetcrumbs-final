document.addEventListener("DOMContentLoaded", function () {

  console.log("review.js loaded");

  // ===== HANDLE FEEDBACK =====
  const form = document.getElementById("feedbackForm");

  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();

      const name = document.getElementById("name").value;
      const message = document.getElementById("message").value;

      console.log("Saving:", name, message);

      let reviews = JSON.parse(localStorage.getItem("reviews")) || [];

      reviews.push({ name, message });

      localStorage.setItem("reviews", JSON.stringify(reviews));

      alert("Feedback submitted successfully!");

      form.reset();
    });
  }

  // ===== DISPLAY REVIEWS =====
  const container = document.getElementById("reviewContainer");

  if (container) {
    let reviews = JSON.parse(localStorage.getItem("reviews")) || [];

    if (reviews.length === 0) {
      container.innerHTML = "<p>No reviews yet.</p>";
      return;
    }

    container.innerHTML = "";

    reviews.forEach(r => {
      const div = document.createElement("div");
      div.className = "review-card";

      div.innerHTML = `
        <strong>${r.name}</strong>
        <p>${r.message}</p>
      `;

      container.appendChild(div);
    });
  }

});