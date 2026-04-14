// Example: Navbar background on scroll
window.addEventListener("scroll", () => {
  const nav = document.querySelector(".navbar");
  if (window.scrollY > 100) {
    nav.style.background = "black";
  } else {
    nav.style.background = "transparent";
  }
});
const rows = document.querySelectorAll(".row-container");

rows.forEach(row => {
  const leftBtn = row.querySelector(".left");
  const rightBtn = row.querySelector(".right");
  const slider = row.querySelector(".row-posters");

  rightBtn.addEventListener("click", () => {
    slider.scrollLeft += 500;
  });

  leftBtn.addEventListener("click", () => {
    slider.scrollLeft -= 500;
  });
});

document.querySelector(".login-btn").addEventListener("click", () => {
  alert("Login Successful (Demo)");
  window.location.href = "index.html";
});

window.addEventListener("scroll", () => {
  const nav = document.querySelector(".navbar");

  if (window.scrollY > 50) {
    nav.classList.add("scrolled");
  } else {
    nav.classList.remove("scrolled");
  }
});

