function scrollToMenu() {
  document.getElementById("products").scrollIntoView({
    behavior: "smooth"
  });
}

/* Fade-in animation on scroll */
const cards = document.querySelectorAll(".card");

window.addEventListener("scroll", () => {
  cards.forEach(card => {
    const cardTop = card.getBoundingClientRect().top;
    if (cardTop < window.innerHeight - 50) {
      card.style.opacity = "1";
      card.style.transform = "translateY(0)";
    }
  });
});

/* Initial hidden state */
cards.forEach(card => {
  card.style.opacity = "0";
  card.style.transform = "translateY(50px)";
  card.style.transition = "0.5s";
});
document.querySelectorAll(".order-btn").forEach(button => {
  button.addEventListener("click", () => {
    alert("Order feature coming soon!");
  });
});