const entrance = document.getElementById("entrance");
const museum = document.getElementById("museum");
const enterBtn = document.getElementById("enterBtn");
const surpriseBtn = document.getElementById("surpriseBtn");
const secretNote = document.getElementById("secretNote");

enterBtn.addEventListener("click", () => {
  entrance.classList.add("leaving");
  entrance.style.transition = "opacity .55s ease, transform .55s ease";
  entrance.style.opacity = "0";
  entrance.style.transform = "translateY(-12px)";

  setTimeout(() => {
    entrance.classList.add("hidden");
    museum.classList.remove("hidden");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, 560);
});

surpriseBtn.addEventListener("click", () => {
  const isHidden = secretNote.classList.contains("hidden");
  secretNote.classList.toggle("hidden");
  surpriseBtn.textContent = isHidden
    ? "Close the secret note ↑"
    : "Open the secret note ♡";

  if (isHidden) {
    secretNote.scrollIntoView({ behavior: "smooth", block: "center" });
    burstHearts();
  }
});

// Gentle floating hearts, kept light so they don't distract from the page.
function makeHeart() {
  const heart = document.createElement("span");
  heart.className = "floating-heart";
  heart.textContent = Math.random() > 0.5 ? "♡" : "✧";
  heart.style.cssText = `
    position: fixed;
    left: ${Math.random() * 100}vw;
    bottom: -25px;
    color: #c98291;
    opacity: .65;
    font-size: ${12 + Math.random() * 12}px;
    pointer-events: none;
    z-index: 10;
    transition: transform 6s linear, opacity 6s linear;
  `;
  document.body.appendChild(heart);
  requestAnimationFrame(() => {
    heart.style.transform = `translateY(-${window.innerHeight + 60}px) rotate(${Math.random() * 90 - 45}deg)`;
    heart.style.opacity = "0";
  });
  setTimeout(() => heart.remove(), 6100);
}
setInterval(makeHeart, 1500);

function burstHearts() {
  for (let i = 0; i < 12; i++) {
    setTimeout(makeHeart, i * 90);
  }
}
