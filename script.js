"use strict";

const intro = document.getElementById("intro");
const celebration = document.getElementById("celebration");
const startButton = document.getElementById("start-button");
const stage = document.getElementById("stage");
const heartUniverse = document.getElementById("heart-universe");
const heartDepth = document.querySelector(".heart-depth");
const ambientHearts = document.getElementById("ambient-hearts");
const starfield = document.getElementById("starfield");
const floatingWords = document.getElementById("floating-words");
const floatingStickers = document.getElementById("floating-stickers");
const clickHearts = document.getElementById("click-hearts");
const clickMarks = document.getElementById("click-marks");
const backgroundMusic = document.getElementById("bg-music");
const audioIndicator = document.getElementById("audio-indicator");
let musicHasStarted = false;

const phrases = [
  "Happy Birthday, Houda! ❤️",
  "Feliz Cumpleaños 🎂",
  "Te Amo 💗",
  "My Love ♥",
  "Amor de mi vida",
  "You are special ✨",
  "Que la pases genial",
  "Forever in my heart 💘",
  "You make life brighter",
  "A day as lovely as you 🌹",
  "Lots of love, Houda",
  "Stay magical ✨"
];

const stickers = ["💗", "💕", "💖", "🎂", "🌹", "🧸", "💝", "✨", "❤️", "🎀"];

function random(min, max) {
  return Math.random() * (max - min) + min;
}

function addAmbientHearts() {
  const symbols = ["♡", "♥", "ღ", "❤"];
  for (let i = 0; i < 34; i += 1) {
    const heart = document.createElement("span");
    heart.className = "ambient-heart";
    heart.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    heart.style.left = `${random(0, 100)}%`;
    heart.style.fontSize = `${random(17, 62)}px`;
    heart.style.setProperty("--duration", `${random(13, 27)}s`);
    heart.style.setProperty("--delay", `${random(-25, 0)}s`);
    heart.style.setProperty("--sway", `${random(-90, 90)}px`);
    ambientHearts.appendChild(heart);
  }
}

function addStars() {
  const count = window.innerWidth < 650 ? 95 : 165;
  const fragment = document.createDocumentFragment();
  for (let i = 0; i < count; i += 1) {
    const star = document.createElement("i");
    star.className = "star";
    star.style.left = `${random(0, 100)}%`;
    star.style.top = `${random(0, 100)}%`;
    star.style.setProperty("--size", `${random(1, 2.8)}px`);
    star.style.setProperty("--opacity", random(.2, .9).toFixed(2));
    star.style.setProperty("--duration", `${random(1.2, 4.5)}s`);
    star.style.setProperty("--delay", `${random(-4, 0)}s`);
    star.style.setProperty("--drift-duration", `${random(4, 10)}s`);
    star.style.setProperty("--drift-delay", `${random(-8, 0)}s`);
    star.style.setProperty("--drift-x", `${random(-16, 16)}px`);
    star.style.setProperty("--drift-y", `${random(-22, 22)}px`);
    fragment.appendChild(star);
  }
  starfield.appendChild(fragment);
}

function addFloatingWords() {
  const positions = [
    [5, 25], [66, 25], [4, 43], [69, 43],
    [7, 68], [64, 72], [24, 83], [49, 27],
    [40, 86], [66, 58], [13, 56], [58, 88]
  ];

  phrases.forEach((phrase, index) => {
    const word = document.createElement("span");
    const [left, top] = positions[index];
    word.className = "floating-word";
    word.textContent = phrase;
    word.style.left = `${left}%`;
    word.style.top = `${top}%`;
    word.style.setProperty("--duration", `${random(3.8, 7)}s`);
    word.style.setProperty("--delay", `${random(0, 2.8)}s`);
    word.style.setProperty("--word-sway", `${random(-16, 16)}px`);
    floatingWords.appendChild(word);
  });
}

function addFloatingStickers() {
  const positions = [
    [18, 30], [82, 32], [14, 75], [86, 72],
    [30, 18], [68, 19], [32, 80], [73, 83], [8, 55], [91, 52]
  ];

  stickers.forEach((sticker, index) => {
    const item = document.createElement("span");
    const [left, top] = positions[index];
    item.className = "floating-sticker";
    item.textContent = sticker;
    item.style.left = `${left}%`;
    item.style.top = `${top}%`;
    item.style.setProperty("--duration", `${random(2.8, 5.5)}s`);
    item.style.setProperty("--delay", `${random(0, 2)}s`);
    item.style.setProperty("--word-sway", `${random(-12, 12)}px`);
    floatingStickers.appendChild(item);
  });
}

function startSurprise() {
  if (celebration.classList.contains("is-running")) return;

  // Try again on the start-button click. This is a user gesture,
  // so it usually allows audio even when automatic playback was blocked.
  playBackgroundMusic();

  intro.classList.add("fade-away");
  window.setTimeout(() => {
    intro.hidden = true;
    celebration.hidden = false;
    celebration.classList.add("is-running");
    addStars();
    addFloatingWords();
    addFloatingStickers();
    const center = getStagePoint(stage.clientWidth / 2, stage.clientHeight * .52);
    sprinkleHearts(center.x, center.y, 24);
    stage.focus({ preventScroll: true });
  }, 780);
}

function getStagePoint(clientX, clientY) {
  const rect = stage.getBoundingClientRect();
  return {
    x: Math.max(6, Math.min(stage.clientWidth - 6, clientX - rect.left)),
    y: Math.max(6, Math.min(stage.clientHeight - 6, clientY - rect.top))
  };
}

function sprinkleHearts(x, y, amount = 7) {
  const palette = ["#ff2454", "#ff76b4", "#ffb7d2", "#ff003c", "#ffe0eb", "#ffd978"];
  const symbols = ["♥", "♡", "✦", "✧", "❤"];
  for (let i = 0; i < amount; i += 1) {
    const particle = document.createElement("span");
    const angle = random(0, Math.PI * 2);
    const distance = random(55, 175);
    particle.className = "burst-heart";
    particle.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    particle.style.left = `${x}px`;
    particle.style.top = `${y}px`;
    particle.style.setProperty("--color", palette[Math.floor(Math.random() * palette.length)]);
    particle.style.setProperty("--size", `${random(12, 25)}px`);
    particle.style.setProperty("--duration", `${random(1.05, 1.85)}s`);
    particle.style.setProperty("--dx", `${Math.cos(angle) * distance}px`);
    particle.style.setProperty("--dy", `${Math.sin(angle) * distance}px`);
    particle.style.setProperty("--spin", `${random(-180, 180)}deg`);
    clickHearts.appendChild(particle);
    particle.addEventListener("animationend", () => particle.remove(), { once: true });
  }
}

let clickTone = 0;
function addTemporaryHouda(x, y) {
  const token = document.createElement("span");
  const isGold = clickTone % 2 === 1;
  clickTone += 1;

  token.className = `click-keepsake ${isGold ? "tone-gold" : "tone-pearl"}`;
  token.innerHTML = '<span class="keepsake-spark">✦</span><span class="keepsake-name">HOUDA</span><span class="keepsake-heart">♥</span>';
  token.style.left = `${x}px`;
  token.style.top = `${y}px`;
  clickMarks.appendChild(token);

  token.addEventListener("animationend", () => token.remove(), { once: true });

  // Safety cap for very rapid repeated clicks.
  while (clickMarks.children.length > 24) {
    clickMarks.removeChild(clickMarks.firstElementChild);
  }
}

function addClickRipple(x, y) {
  const ripple = document.createElement("span");
  const isGold = clickTone % 2 === 0;
  ripple.className = "click-ripple";
  ripple.style.left = `${x}px`;
  ripple.style.top = `${y}px`;
  ripple.style.setProperty("--ripple-color", isGold ? "#ffd978" : "#fff7fb");
  clickHearts.appendChild(ripple);
  ripple.addEventListener("animationend", () => ripple.remove(), { once: true });
}

function createClickEffect(clientX, clientY) {
  const point = getStagePoint(clientX, clientY);
  addTemporaryHouda(point.x, point.y);
  addClickRipple(point.x, point.y);
  sprinkleHearts(point.x, point.y, 15);
}

// Dragging is deliberately limited to the central heart. The surrounding
// words, stars, background and orbital rings stay in place.
let gesture = null;
let heartYaw = 0;
let heartPitch = 0;

function applyHeartRotation() {
  heartDepth.style.setProperty("--heart-yaw", `${heartYaw}deg`);
  heartDepth.style.setProperty("--heart-pitch", `${heartPitch}deg`);
}

stage.addEventListener("pointerdown", (event) => {
  if (celebration.hidden || !event.isPrimary || (event.pointerType === "mouse" && event.button !== 0)) return;

  const isHeartDrag = Boolean(event.target.closest("#heart-universe"));
  gesture = {
    pointerId: event.pointerId,
    startX: event.clientX,
    startY: event.clientY,
    startYaw: heartYaw,
    startPitch: heartPitch,
    canRotate: isHeartDrag,
    moved: false
  };

  if (isHeartDrag) heartUniverse.classList.add("is-dragging");
  stage.setPointerCapture(event.pointerId);
  event.preventDefault();
});

stage.addEventListener("pointermove", (event) => {
  if (!gesture || event.pointerId !== gesture.pointerId) return;

  const dx = event.clientX - gesture.startX;
  const dy = event.clientY - gesture.startY;
  if (Math.abs(dx) + Math.abs(dy) > 6) gesture.moved = true;

  if (gesture.canRotate && gesture.moved) {
    heartYaw = gesture.startYaw + dx * .58;
    heartPitch = Math.max(-48, Math.min(48, gesture.startPitch - dy * .5));
    applyHeartRotation();
  }
});

function finishGesture(event) {
  if (!gesture || event.pointerId !== gesture.pointerId) return;

  const didMove = gesture.moved;
  gesture = null;
  heartUniverse.classList.remove("is-dragging");

  if (!didMove) createClickEffect(event.clientX, event.clientY);
}

stage.addEventListener("pointerup", finishGesture);
stage.addEventListener("pointercancel", (event) => {
  if (gesture && event.pointerId === gesture.pointerId) {
    gesture = null;
    heartUniverse.classList.remove("is-dragging");
  }
});
stage.addEventListener("lostpointercapture", () => {
  gesture = null;
  heartUniverse.classList.remove("is-dragging");
});

// Arrow keys rotate only the heart; R resets only the heart's manual angle.
stage.addEventListener("keydown", (event) => {
  const step = 8;
  if (event.key === "ArrowLeft") heartYaw -= step;
  else if (event.key === "ArrowRight") heartYaw += step;
  else if (event.key === "ArrowUp") heartPitch = Math.max(-48, heartPitch - step);
  else if (event.key === "ArrowDown") heartPitch = Math.min(48, heartPitch + step);
  else if (event.key.toLowerCase() === "r") {
    heartYaw = 0;
    heartPitch = 0;
  } else {
    return;
  }
  event.preventDefault();
  applyHeartRotation();
});

function playBackgroundMusic() {
  if (!backgroundMusic || musicHasStarted) return;

  backgroundMusic.volume = 0.65;
  const playAttempt = backgroundMusic.play();

  if (playAttempt && typeof playAttempt.then === "function") {
    playAttempt.then(() => {
      musicHasStarted = true;
      if (audioIndicator) {
        audioIndicator.hidden = false;
        audioIndicator.textContent = "♫ MUSIC PLAYING";
      }
    }).catch((error) => {
      if (audioIndicator) {
        audioIndicator.hidden = false;
        audioIndicator.textContent = error.name === "NotAllowedError"
          ? "♫ CLICK ONCE TO ENABLE MUSIC"
          : "♫ CHECK music.mp3 FILE";
      }
      console.warn("Music could not start:", error);
    });
  }
}

// Try to start as soon as the page loads. Some browsers block sound autoplay.
playBackgroundMusic();

// If autoplay is blocked, retry on the first real interaction with the page.
document.addEventListener("pointerdown", playBackgroundMusic, { once: true });
document.addEventListener("keydown", playBackgroundMusic, { once: true });

startButton.addEventListener("click", startSurprise);
addAmbientHearts();
