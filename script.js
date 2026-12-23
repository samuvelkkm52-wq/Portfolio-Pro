const hero = document.getElementById("hero");
const explore = document.getElementById("explore");
const hole = document.getElementById("hole");
const aboutBtn = document.getElementById("aboutBtn");
const backBtn = document.getElementById("backBtn");
const reveals = document.querySelectorAll(".reveal");

// scroll reveal for Skills / Projects / Contact
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) e.target.classList.add("in");
  });
}, { threshold: 0.2 });
reveals.forEach(el => observer.observe(el));

// About Me -> black hole -> profile
aboutBtn.addEventListener("click", () => {
  const r = aboutBtn.getBoundingClientRect();
  const x = r.left + r.width / 2;
  const y = r.top + r.height / 2;

  hole.style.left = x + "px";
  hole.style.top = y + "px";
  hero.style.transformOrigin = x + "px " + y + "px";

  hole.classList.add("go");
  hero.classList.add("suck");

  setTimeout(() => {
    hero.style.display = "none";
    explore.classList.add("show");
    window.scrollTo(0, 0);
    hole.classList.add("fade");
  }, 1500);

  setTimeout(() => {
    hole.classList.remove("go", "fade");
    hero.classList.remove("suck");
  }, 2600);
});

// Back to home
backBtn.addEventListener("click", () => {
  explore.classList.remove("show");
  hero.style.display = "";
  window.scrollTo(0, 0);
});