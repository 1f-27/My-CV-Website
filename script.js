const themeToggle = document.getElementById("themeToggle");

themeToggle.addEventListener("click", function() {
  document.body.classList.toggle("dark-mode");

  if (document.body.classList.contains("dark-mode")) {
   themeToggle.textContent = "Light Mode"
  } else {
   themeToggle.textContent = "Dark Mode"
  }
});

const backToTop = document.getElementById("backToTop");

 window.addEventListener("scroll", function() {
  if (window.scrollY > 300) {
   backToTop.style.display = "block"
  } else {
   backToTop.style.display = "none"
  }
});

 backToTop.addEventListener("click", function() {
  window.scrollTo({
  top: 0,
  behavior: "smooth"
 });
});