const openMenu = document.getElementById("openMenu");
const closeMenu = document.getElementById("closeMenu");
const menu = document.getElementById("menuOverlay");
const menuLinks = document.querySelectorAll(".menu-nav a");
const burgerBtn = document.getElementById("openMenu");

openMenu.addEventListener("click", () => {
  menu.classList.add("active");
  burgerBtn.classList.add("active");
});

closeMenu.addEventListener("click", () => {
  menu.classList.remove("active");
  burgerBtn.classList.remove("active");
});

menuLinks.forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();

    const targetId = link.getAttribute("href");
    const targetSection = document.querySelector(targetId);

    if (targetSection) {
      menu.classList.remove("active");
      burgerBtn.classList.remove("active");

      setTimeout(() => {
        targetSection.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }, 200);
    }

    menuLinks.forEach((l) => l.classList.remove("active"));
    link.classList.add("active");
  });
});

const video = document.querySelector(".media-bg");
const playBtn = document.querySelector(".play-btn");

playBtn.addEventListener("click", () => {
  if (video.paused) {
    video.play();
    playBtn.style.display = "none";
  } else {
    video.pause();
    playBtn.style.display = "flex";
  }
});

const toggle = document.querySelector(".theme-toggle");
const hero = document.querySelector(".hero");

toggle.addEventListener("click", () => {
  hero.classList.toggle("light-mode");
});

const heroArrow = document.querySelector(".hero-arrow");
const nextSection = document.querySelector("#company");

heroArrow.addEventListener("click", () => {
  if (nextSection) {
    nextSection.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }
});
