// Small interactions: speed meter, finish picker (swaps photos), highlights carousel.

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Make one button in a group "pressed" and the rest not.
function pressOnly(group, button) {
  group.querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", String(b === button)));
}

// --- Speed picker: fill the meter bars up to the chosen speed ---
const speeds = document.getElementById("speeds");
const meterBars = document.querySelectorAll("#speed-meter span");
const readout = document.getElementById("speed-readout");

// Only the published figures are used: a 50–63 dB noise range and a 6 m/s,
// 7,500 RPM top speed. JisuLife doesn't list numbers for the middle speeds.
const speedFacts = {
  1: "Quietest setting, at the low end of the 50–63 dB range.",
  2: "A gentle breeze, between the 50 dB low and 63 dB high.",
  3: "An everyday breeze, between the 50 dB low and 63 dB high.",
  4: "A strong breeze, between the 50 dB low and 63 dB high.",
  5: "Full power: up to 6 m/s airflow at 7,500 RPM, about 63 dB.",
};

function setSpeed(level) {
  meterBars.forEach((bar, i) => bar.classList.toggle("on", i < level));
  readout.innerHTML = `<strong>Speed ${level} of 5.</strong> ${speedFacts[level]}`;
}
speeds.addEventListener("click", (e) => {
  const btn = e.target.closest("button");
  if (!btn) return;
  pressOnly(speeds, btn);
  setSpeed(Number(btn.dataset.speed));
});
setSpeed(3);

// --- Finish picker: recolors every fan render on the page ---
const finishes = document.getElementById("finishes");
finishes.addEventListener("click", (e) => {
  const btn = e.target.closest("button");
  if (!btn) return;
  pressOnly(finishes, btn);
  document.body.dataset.finish = btn.dataset.finish;
  // Swap every product photo to the chosen finish.
  document.querySelectorAll("img[data-product]").forEach((img) => {
    img.src = `images/fan-${btn.dataset.finish}.jpg`;
  });
});

// --- Highlights carousel: dots + play/pause ---
const carousel = document.getElementById("carousel");
const cards = [...carousel.querySelectorAll(".card")];
const dotsWrap = document.getElementById("dots");

const dots = cards.map((card, i) => {
  const dot = document.createElement("button");
  dot.className = "dot";
  dot.setAttribute("aria-label", `Show highlight ${i + 1}`);
  dot.addEventListener("click", () => goTo(i));
  dotsWrap.appendChild(dot);
  return dot;
});

const playBtn = document.createElement("button");
playBtn.className = "play";
dotsWrap.appendChild(playBtn);

let current = 0;
let playing = !reduceMotion;
let timer = null;

function goTo(i) {
  const card = cards[i];
  carousel.scrollTo({
    left: card.offsetLeft - (carousel.clientWidth - card.clientWidth) / 2,
    behavior: reduceMotion ? "auto" : "smooth",
  });
}

function markCurrent(i) {
  current = i;
  dots.forEach((d, j) => d.setAttribute("aria-current", String(j === i)));
}

// Work out which card is closest to the middle as the user scrolls.
carousel.addEventListener("scroll", () => {
  const mid = carousel.scrollLeft + carousel.clientWidth / 2;
  let best = 0;
  cards.forEach((c, i) => {
    const d = Math.abs(c.offsetLeft + c.clientWidth / 2 - mid);
    const bd = Math.abs(cards[best].offsetLeft + cards[best].clientWidth / 2 - mid);
    if (d < bd) best = i;
  });
  if (best !== current) markCurrent(best);
}, { passive: true });

function renderPlay() {
  playBtn.textContent = playing ? "❚❚" : "▶";
  playBtn.setAttribute("aria-label", playing ? "Pause highlights" : "Play highlights");
}
function tick() { goTo((current + 1) % cards.length); }
function setPlaying(on) {
  playing = on;
  clearInterval(timer);
  if (on) timer = setInterval(tick, 4000);
  renderPlay();
}
playBtn.addEventListener("click", () => setPlaying(!playing));
// Stop auto-advance as soon as someone takes control.
carousel.addEventListener("pointerdown", () => setPlaying(false));

markCurrent(0);
setPlaying(playing);
