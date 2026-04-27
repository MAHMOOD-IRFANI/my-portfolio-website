// here i write a code to toggle the nav bar when i click on the toggle button
const toggle = document.getElementById("toggle");
const nav_bar = document.getElementById("nav");
const header = document.getElementById("header");
const body = document.getElementById("body");
console.log("this is body: ", body);
toggle.addEventListener("click", () => {
  nav_bar.classList.toggle("active");
  toggle.classList.toggle("active");
  header.classList.toggle("active");
});

// here i write a code to close the nav bar when i click outside of it

body.addEventListener("click", (e) => {
  if (!nav_bar.contains(e.target) && !toggle.contains(e.target)) {
    nav_bar.classList.remove("active");
    toggle.classList.remove("active");
    header.classList.remove("active");
  }
});

// @@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@

const track = document.querySelector(".slider-track");
const cards = document.querySelectorAll(".card");
const nextBtn = document.querySelector(".next");
const prevBtn = document.querySelector(".prev");

let currentIndex = 1;

function updateSlider() {
  const cardStyle = window.getComputedStyle(cards[0]);
  const cardWidth =
    cards[0].offsetWidth +
    parseInt(cardStyle.marginLeft) +
    parseInt(cardStyle.marginRight);

  const centerOffset =
    (track.parentElement.offsetWidth - cards[0].offsetWidth) / 2;

  track.style.transform = `translateX(${
    -cardWidth * currentIndex + centerOffset
  }px)`;

  cards.forEach((card) => card.classList.remove("active"));
  cards[currentIndex].classList.add("active");
}

// nextBtn.addEventListener("click", () => {
//   if (currentIndex < cards.length - 1) {
//     currentIndex++;
//     updateSlider();
//   }
// });

// prevBtn.addEventListener("click", () => {
//   if (currentIndex > 0) {
//     currentIndex--;
//     updateSlider();
//   }
// @@@@@@@@@@@@@@@@@@@@@@@@@@@
nextBtn.addEventListener("click", () => {
  currentIndex++;

  if (currentIndex >= cards.length) {
    currentIndex = 0;
  }

  updateSlider();
});

prevBtn.addEventListener("click", () => {
  currentIndex--;

  if (currentIndex < 0) {
    currentIndex = cards.length - 1;
  }
  updateSlider();
});

window.addEventListener("resize", updateSlider);

updateSlider();

// @@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@
// here i write a code to create a slider for the second section of the website Testimonials section

const track2 = document.querySelector(".slider2-track");
const cards2 = document.querySelectorAll(".card2");

const nextBtn2 = document.querySelector(".next2");
const prevBtn2 = document.querySelector(".prev2");

let currentIndex2 = 1;

function updateSlider2() {
  const cardStyle = window.getComputedStyle(cards2[0]);

  const cardWidth =
    cards2[0].offsetWidth +
    parseInt(cardStyle.marginLeft) +
    parseInt(cardStyle.marginRight);

  const centerOffset =
    (track2.parentElement.offsetWidth - cards2[0].offsetWidth) / 2.1;

  track2.style.transform = `translateX(${
    -cardWidth * currentIndex2 + centerOffset
  }px)`;

  cards2.forEach((card) => card.classList.remove("active2"));
  cards2[currentIndex2].classList.add("active2");
}

nextBtn2.addEventListener("click", () => {
  currentIndex2++;

  if (currentIndex2 >= cards2.length) {
    currentIndex2 = 0;
  }

  updateSlider2();
});

prevBtn2.addEventListener("click", () => {
  currentIndex2--;

  if (currentIndex2 < 0) {
    currentIndex2 = cards2.length - 1;
  }

  updateSlider2();
});

window.addEventListener("resize", updateSlider2);

updateSlider2();

// subscribe btn

const subscribe = document.getElementById("email");

function borderRemove() {
  subscribe.style.border = "none";
  subscribe.style.outline = "none";
}
