let count = 0;
let timerInterval = null;

const timer = document.getElementById("timer");
const startUp = document.getElementById("startUp");
const startDown = document.getElementById("startDown");
const stop = document.getElementById("stop");
const stepUp = document.getElementById("stepUp");
const stepDown = document.getElementById("stepDown");

startUp.addEventListener("click", () => {
  clearInterval(timerInterval);
  timerInterval = setInterval(() => {
    count++;
    timer.textContent = count;
    timer.style.textShadow = "0 0 15px #00fff7, 0 0 30px #00fff7";
  }, 1000);
});

startDown.addEventListener("click", () => {
  clearInterval(timerInterval);
  timerInterval = setInterval(() => {
    count--;
    timer.textContent = count;
    timer.style.textShadow = "0 0 15px #00fff7, 0 0 30px #00fff7";
  }, 1000);
});

stop.addEventListener("click", () => {
  clearInterval(timerInterval);
  timer.style.textShadow = "0 0 10px #00fff7";
});

stepUp.addEventListener("click", () => {
  count++;
  timer.textContent = count;
  timer.style.textShadow = "0 0 15px #00fff7, 0 0 30px #00fff7";
});

stepDown.addEventListener("click", () => {
  count--;
  timer.textContent = count;
  timer.style.textShadow = "0 0 15px #00fff7, 0 0 30px #00fff7";
});