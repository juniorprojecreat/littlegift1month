const config = {
  openingDuration: 5200,
  letterText:
    "Hai Liu..\n\nNicho mau ngucapin terima kasih banyak karena Liu udah kasih kesempatan buat Nicho ada di hati Liu. Terima kasih juga karena selalu ada buat Nicho sampai sekarang. Nicho selalu bangga dan bersyukur bisa ada di sisi Liu dan punya Liu yang selalu nemenin Nicho di setiap keadaan.\n\nNicho seneng banget karena di sisi Liu, Nicho bisa jadi diri sendiri tanpa takut dihujat siapa pun. Maafin sikap Nicho yang kadang manja, bandel, alay, dan keras kepala yg bikin Liu repot.\n\nTerima kasih sudah jadi obat terbaik buat Nicho, dan terima kasih juga karena udah jadi rumah ternyaman di hidup ini. Liu itu kayak bintang yang selama ini Nicho cari. Dari triliunan bintang yang bersinar, akhirnya Nicho nemuin Liu sebagai bintang paling cerah yang bisa menerangi gelapnya dunia malam Nicho.\n\nLembut belaian Liu selalu bikin Nicho candu dan gak berhenti bersyukur karena punya Liu yang selalu sayang sama Nicho apa adanya. Nicho bakal terus berusaha jadi orang yang ceria, layaknya matahari yang menyinari bumi dan memberi kehangatan untuk orang-orang di sekitarnya.\n\nNicho juga selalu berdoa semoga Liu diberi perlindungan di setiap saat, di mana pun, dan dengan siapa pun Liu berada. Semoga Liu selalu bahagia walaupun ada sedikit percikan kesedihan dalam hidup. Dan semoga hubungan kita jadi salah satu momen terbaik yang pernah ada sampai akhir cerita kita nanti.\n\nDari : Nicho (your doudou)\nUntuk : Liu (My Bella, my angel, my bolu susu premium, hia cantik imut lucu menggemaskan mempesona indah)\n\nHappy 1st mensive, my Bella\n\nThank you for coming into my life and slowly turning it into a place I no longer want to escape from.\n\nI hope this is only our first little month out of many more stories we'll create together.\n\nI love you, always my Bella",
};

const screens = [...document.querySelectorAll("[data-screen]")];
const startButton = document.querySelector("#startButton");
const musicButton = document.querySelector("#musicButton");
const momentButton = document.querySelector("#momentButton");
const lastButton = document.querySelector("#lastButton");
const song = document.querySelector("#song");
const momentVideo = document.querySelector(".video-section video");
const typedLetter = document.querySelector("#typedLetter");
const letterPanel = document.querySelector(".letter-panel");
const canvas = document.querySelector("#rainCanvas");
const ctx = canvas.getContext("2d");

let typingTimer;
let rainDrops = [];
let musicStarted = false;
let letterStarted = false;

function showScreen(id) {
  screens.forEach((screen) => {
    screen.classList.toggle("active", screen.id === id);
  });
  window.scrollTo({ top: 0, behavior: "auto" });
}

async function playSong() {
  try {
    await song.play();
    musicStarted = true;
    musicButton.textContent = "pause song";
  } catch {
    musicButton.textContent = "tap to play song";
  }
}

function typeLetter() {
  if (letterStarted) {
    return;
  }

  letterStarted = true;
  window.clearInterval(typingTimer);
  typedLetter.textContent = "";
  typedLetter.classList.remove("done");
  momentButton.disabled = true;
  momentButton.style.opacity = "0.52";

  let index = 0;
  typingTimer = window.setInterval(() => {
    typedLetter.textContent += config.letterText[index] || "";
    index += 1;

    if (index > config.letterText.length) {
      window.clearInterval(typingTimer);
      typedLetter.classList.add("done");
      momentButton.disabled = false;
      momentButton.style.opacity = "1";
    }
  }, 36);
}

function startLetterIfVisible() {
  if (letterStarted) {
    return;
  }

  const rect = letterPanel.getBoundingClientRect();
  const visibleEnough = rect.top < window.innerHeight * 0.78 && rect.bottom > window.innerHeight * 0.2;

  if (visibleEnough) {
    typeLetter();
  }
}

function resizeRain() {
  const ratio = window.devicePixelRatio || 1;
  canvas.width = Math.floor(window.innerWidth * ratio);
  canvas.height = Math.floor(window.innerHeight * ratio);
  canvas.style.width = `${window.innerWidth}px`;
  canvas.style.height = `${window.innerHeight}px`;
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

  const count = Math.max(80, Math.floor(window.innerWidth / 8));
  rainDrops = Array.from({ length: count }, () => ({
    x: Math.random() * window.innerWidth,
    y: Math.random() * window.innerHeight,
    length: 12 + Math.random() * 34,
    speed: 3 + Math.random() * 7,
    glow: 0.35 + Math.random() * 0.65,
  }));
}

function drawRain() {
  ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
  ctx.lineWidth = 1.4;
  rainDrops.forEach((drop) => {
    ctx.beginPath();
    ctx.strokeStyle = `rgba(255, 79, 216, ${drop.glow})`;
    ctx.shadowColor = "#ff4fd8";
    ctx.shadowBlur = 12;
    ctx.moveTo(drop.x, drop.y);
    ctx.lineTo(drop.x + 8, drop.y + drop.length);
    ctx.stroke();

    drop.y += drop.speed;
    drop.x += 0.7;

    if (drop.y > window.innerHeight + 60) {
      drop.y = -60;
      drop.x = Math.random() * window.innerWidth;
    }
  });
  requestAnimationFrame(drawRain);
}

startButton.addEventListener("click", () => {
  showScreen("opening");
  playSong();
  window.setTimeout(() => {
    showScreen("story");
    if (!musicStarted) {
      musicButton.textContent = "tap to play song";
    }
    typedLetter.textContent = "";
    typedLetter.classList.remove("done");
    momentButton.disabled = true;
    momentButton.style.opacity = "0.52";
  }, config.openingDuration);
});

musicButton.addEventListener("click", () => {
  if (song.paused) {
    playSong();
  } else {
    song.pause();
    musicButton.textContent = "play song";
  }
});

momentButton.addEventListener("click", () => {
  showScreen("moments");
});

lastButton.addEventListener("click", () => {
  showScreen("finale");
});

momentVideo.addEventListener("play", () => {
  if (!song.paused) {
    song.pause();
    musicButton.textContent = "play song";
  }
});

momentVideo.addEventListener("ended", () => {
  if (musicStarted) {
    playSong();
  }
});

window.addEventListener("resize", resizeRain);
window.addEventListener("scroll", startLetterIfVisible, { passive: true });

const letterObserver = new IntersectionObserver(
  (entries) => {
    if (entries.some((entry) => entry.isIntersecting)) {
      typeLetter();
    }
  },
  { threshold: 0.35 }
);

letterObserver.observe(letterPanel);

resizeRain();
drawRain();
