// ======== MOBILE MENU TOGGLE ========
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", () => {
  if (navLinks.style.display === "flex") {
    navLinks.style.display = "none";
  } else {
    navLinks.style.display = "flex";
    navLinks.style.flexDirection = "column";
  }
});

// ======== SCROLL ANIMATIONS ========
const animatedElements = document.querySelectorAll(".animate");

function showOnScroll() {
  const triggerBottom = window.innerHeight * 0.8;

  animatedElements.forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < triggerBottom) {
      el.classList.add("show");
    }
  });
}

window.addEventListener("scroll", showOnScroll);
showOnScroll(); // run on load
