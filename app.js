// ---------- Typing effect: "Level up in <skill>" ----------
const skills = ["AI & Agents", "Cloud", "Data Science", "Web Development", "Cyber Security"];

// Decides which skill is typed next.
function pickNextSkill(list, currentIndex) {
  // TODO(human): choose the next index (in order? random without repeating?)
  return (currentIndex + 1) % list.length;
}

const skillEl = document.getElementById("skill");
let index = 0;

async function typeLoop() {
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  while (true) {
    const word = skills[index];
    for (let i = 1; i <= word.length; i++) { skillEl.textContent = word.slice(0, i); await sleep(80); }
    await sleep(1600);
    for (let i = word.length; i >= 0; i--) { skillEl.textContent = word.slice(0, i); await sleep(40); }
    await sleep(300);
    index = pickNextSkill(skills, index);
  }
}
typeLoop();

// ---------- Agent eyes follow the mouse ----------
const pupils = document.getElementById("pupils");
const agent = document.getElementById("agent");

window.addEventListener("mousemove", (e) => {
  const box = agent.getBoundingClientRect();
  const dx = e.clientX - (box.left + box.width / 2);
  const dy = e.clientY - (box.top + box.height / 2);
  const dist = Math.hypot(dx, dy) || 1;
  const max = 6; // how far the eyes can move (in SVG units)
  pupils.style.transform = `translate(${(dx / dist) * max}px, ${(dy / dist) * max}px)`;
});

// ---------- Click the agent: it bounces and says something new ----------
const bubble = document.getElementById("bubble");
const lines = [
  "Hi friend! Click me 👋",
  "Ready to learn something new today? 🚀",
  "Small steps every day = big skills 💪",
  "I'll guide you, one lesson at a time 🧭",
  "Welcome to AmIzent Tech! ✨",
];
let line = 0;

function talk() {
  line = (line + 1) % lines.length;
  bubble.textContent = lines[line];
  bubble.classList.remove("swap"); void bubble.offsetWidth; bubble.classList.add("swap");
  agent.classList.remove("bounce"); void agent.offsetWidth; agent.classList.add("bounce");
}

agent.addEventListener("click", talk);
document.getElementById("meet").addEventListener("click", (e) => { e.preventDefault(); talk(); });

// ---------- Mobile menu (hamburger) ----------
const menu = document.getElementById("menu");
const menuToggle = document.getElementById("menuToggle");

function setMenu(open) {
  menu.classList.toggle("open", open);
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
}
menuToggle.addEventListener("click", () => setMenu(!menu.classList.contains("open")));
menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setMenu(false)));

// ---------- Highlight the menu link of the section on screen ----------
const menuLinks = [...menu.querySelectorAll("a")];
const sectionWatcher = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    menuLinks.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + entry.target.id));
  });
}, { rootMargin: "-45% 0px -50% 0px" }); // "on screen" = crossing the middle of the viewport
document.querySelectorAll("section[id]").forEach((s) => sectionWatcher.observe(s));

// ---------- Fade cards in as they scroll into view ----------
const revealWatcher = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) { entry.target.classList.add("visible"); revealWatcher.unobserve(entry.target); }
  });
}, { threshold: 0.15 });
document.querySelectorAll(".reveal").forEach((el, i) => {
  el.style.transitionDelay = `${(i % 5) * 80}ms`; // small stagger between cards
  revealWatcher.observe(el);
});

// ---------- Contact form ----------
// Put the address enquiries should go to here, e.g. "info@yourdomain.com".
const CONTACT_EMAIL = "";

const form = document.getElementById("contactForm");
const formNote = document.getElementById("formNote");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  if (!CONTACT_EMAIL) {
    formNote.textContent = "Our contact email is coming soon — please check back shortly!";
    return;
  }
  const data = new FormData(form);
  const subject = `Course enquiry: ${data.get("course")}`;
  const body = `Name: ${data.get("name")}\nEmail: ${data.get("email")}\nCourse: ${data.get("course")}\n\n${data.get("message")}`;
  // Opens the visitor's email app with the message pre-filled
  window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  formNote.textContent = "Opening your email app… thanks for reaching out! 💌";
});

document.getElementById("year").textContent = new Date().getFullYear();
