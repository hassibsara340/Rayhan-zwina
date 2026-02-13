// Page navigation
function goToPage(pageNumber) {
  document.querySelectorAll(".page").forEach(p => p.classList.remove("active"));
  document.getElementById(`page${pageNumber}`).classList.add("active");

  if (pageNumber === 3) startGame();
  if (pageNumber === 4) launchConfetti();
}

// 🎁 Find the Gift Game
let correctGift;

function startGame() {
  const grid = document.getElementById("giftGrid");
  const message = document.getElementById("gameMessage");
  grid.innerHTML = "";
  message.textContent = "";

  correctGift = Math.floor(Math.random() * 9);

  for (let i = 0; i < 9; i++) {
    const gift = document.createElement("div");
    gift.classList.add("gift");
    gift.textContent = "🎁";

    gift.onclick = () => {
      if (i === correctGift) {
        gift.textContent = "🎂";
        gift.classList.add("correct");
        message.textContent = "YES! You found it 🎉";
        setTimeout(() => goToPage(4), 1200);
      } else {
        gift.classList.add("wrong");
        message.textContent = "Nope 😆 try again!";
      }
    };

    grid.appendChild(gift);
  }
}

// Confetti
function launchConfetti() {
  const container = document.getElementById("confetti");

  for (let i = 0; i < 50; i++) {
    const confetti = document.createElement("div");
    confetti.classList.add("confetti");
    confetti.style.left = Math.random() * 100 + "vw";
    confetti.style.background = `hsl(${Math.random() * 360},100%,70%)`;
    confetti.style.animationDuration = Math.random() * 2 + 2 + "s";

    container.appendChild(confetti);
    setTimeout(() => confetti.remove(), 4000);
  }
}

function toggleSound() {
  const video = document.getElementById("birthdayVideo");
  const btn = document.querySelector(".sound-btn");

  if (video.muted) {
    video.muted = false;
    video.volume = 1;
    video.play();
    btn.textContent = "🔇";
  } else {
    video.muted = true;
    btn.textContent = "🔊";
  }
}
