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
