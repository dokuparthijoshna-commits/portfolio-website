function toggleMenu() {
  const menu = document.getElementById("mobile-links");
  menu.style.display = menu.style.display === "flex" ? "none" : "flex";
}

function toggleTheme() {
  document.body.classList.toggle("light-mode");

  const icon = document.getElementById("themeIcon");
  if (document.body.classList.contains("light-mode")) {
    icon.className = "fas fa-moon";
    localStorage.setItem("theme", "light");
  } else {
    icon.className = "fas fa-sun";
    localStorage.setItem("theme", "dark");
  }
}

// Load Theme Preference
window.onload = () => {
  const savedTheme = localStorage.getItem("theme");
  const icon = document.getElementById("themeIcon");

  if (savedTheme === "light") {
    document.body.classList.add("light-mode");
    icon.className = "fas fa-moon";
  }
};

function copyText(text) {
  navigator.clipboard.writeText(text);
  alert("Email copied to clipboard 📋");
}

// CONTACT FORM
document.getElementById("contactForm").addEventListener("submit", function(e) {
  e.preventDefault();
  alert("Thank you! Your message has been sent 🚀");
  this.reset();
});
