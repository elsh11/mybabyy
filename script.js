let currentScreen = 1;
const totalScreens = 9;
const music = document.getElementById("bgMusic");

function showScreen(number) {
  document.querySelectorAll(".screen").forEach(screen => {
    screen.classList.remove("active");
  });

  document.getElementById("screen" + number).classList.add("active");
}

function openEnvelope() {
  const envelope = document.getElementById("envelope");
  envelope.classList.add("open");

  setTimeout(() => {
    nextScreen();
  }, 1300);
}

function nextScreen() {
  if (currentScreen < totalScreens) {
    currentScreen++;
    showScreen(currentScreen);
  }
}

function restart() {
  currentScreen = 1;
  document.getElementById("envelope").classList.remove("open");
  showScreen(currentScreen);
}

function playMusic() {
  music.play();
}

function pauseMusic() {
  music.pause();
}

function makeHeart() {
  const heart = document.createElement("div");
  const icons = ["♡", "💗", "💕", "💖", "🌸"];

  heart.className = "love";
  heart.textContent = icons[Math.floor(Math.random() * icons.length)];

  heart.style.left = Math.random() * 100 + "vw";
  heart.style.animationDuration = Math.random() * 3 + 4 + "s";
  heart.style.fontSize = Math.random() * 16 + 16 + "px";
  heart.style.opacity = Math.random() * 0.5 + 0.45;

  document.body.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 7000);
}

setInterval(makeHeart, 230);