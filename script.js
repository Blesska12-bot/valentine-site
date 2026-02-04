const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");
const success = document.getElementById("success");
const playArea = document.getElementById("playArea");

function moveNoButton() {
  if (!noBtn || !playArea) return;

  // Make sure the No button can move freely inside the play area
  playArea.style.position = "relative";
  noBtn.style.position = "absolute";

  const areaRect = playArea.getBoundingClientRect();
  const btnRect = noBtn.getBoundingClientRect();

  const padding = 10;

  const maxX = areaRect.width - btnRect.width - padding;
  const maxY = areaRect.height - btnRect.height - padding;

  const x = Math.max(padding, Math.random() * Math.max(1, maxX));
  const y = Math.max(padding, Math.random() * Math.max(1, maxY));

  noBtn.style.left = `${x}px`;
  noBtn.style.top = `${y}px`;
}

// Run away on hover (desktop) and on touch (mobile)
if (noBtn) {
  noBtn.addEventListener("mouseenter", moveNoButton);
  noBtn.addEventListener("mouseover", moveNoButton);
  noBtn.addEventListener("touchstart", (e) => {
    e.preventDefault();
    moveNoButton();
  }, { passive: false });

  // If she somehow clicks it, still run away
  noBtn.addEventListener("click", (e) => {
    e.preventDefault();
    moveNoButton();
  });
}

if (yesBtn) {
  yesBtn.addEventListener("click", () => {
    if (success) success.classList.remove("hidden");
    if (playArea) playArea.classList.add("hidden");
  });
}

// Put the "No" button somewhere random at the start too
window.addEventListener("load", () => {
  setTimeout(moveNoButton, 200);
});
