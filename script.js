const startBtn = document.getElementById("startBtn");
const intro = document.getElementById("intro");
const reveal = document.getElementById("reveal");
const gift = document.getElementById("gift");
const giftStage = document.getElementById("giftStage");
const tapHint = document.getElementById("tapHint");
const letter = document.getElementById("letter");
const photoCaption = document.getElementById("photoCaption");
const photoFooter = document.getElementById("photoFooter");
const againBtn = document.getElementById("againBtn");

startBtn.addEventListener("click", () => {
  intro.classList.add("hidden");
  reveal.classList.remove("hidden");
  window.scrollTo({top: 0, behavior: "smooth"});
});

gift.addEventListener("click", () => {
  if (giftStage.classList.contains("opened")) return;
  gift.classList.add("open");
  giftStage.classList.add("opened");
  tapHint.classList.add("hidden");

  // A foto sobe de dentro da caixa como se fosse o próprio presente.
  window.setTimeout(() => {
    letter.classList.remove("hidden");
    requestAnimationFrame(() => letter.classList.add("visible"));
    photoCaption.classList.remove("hidden");
    photoFooter.classList.remove("hidden");
    againBtn.classList.remove("hidden");
    letter.scrollIntoView({behavior: "smooth", block: "start"});
  }, 950);
});

againBtn.addEventListener("click", () => {
  gift.classList.remove("open");
  giftStage.classList.remove("opened");
  letter.classList.remove("visible");
  letter.classList.add("hidden");
  photoCaption.classList.add("hidden");
  photoFooter.classList.add("hidden");
  againBtn.classList.add("hidden");
  tapHint.classList.remove("hidden");
  giftStage.scrollIntoView({behavior: "smooth", block: "center"});
});
