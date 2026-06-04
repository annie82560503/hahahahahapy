const playButton = document.querySelector("#playButton");
const form = document.querySelector(".notify-form");
const message = document.querySelector("#formMessage");

playButton?.addEventListener("click", () => {
  playButton.classList.toggle("is-playing");
  playButton.setAttribute(
    "aria-label",
    playButton.classList.contains("is-playing") ? "暫停概念預告" : "播放概念預告"
  );
});

form?.addEventListener("submit", (event) => {
  event.preventDefault();
  message.textContent = "已收到，上映與預告更新會優先通知您。";
  form.reset();
});
