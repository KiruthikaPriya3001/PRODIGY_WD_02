let startTime = 0;
let elapsed = 0;
let running = false;
let rafId;

const timeEl = document.getElementById("time");
const circle = document.querySelector(".progress-circle");
const circumference = 2 * Math.PI * 95;

circle.style.strokeDasharray = circumference;

function format(ms) {
  const totalSeconds = ms / 1000;
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = Math.floor(totalSeconds % 60);
  const centi = Math.floor((ms % 1000) / 10);
  return `${String(minutes).padStart(2,"0")}:${String(seconds).padStart(2,"0")}.${String(centi).padStart(2,"0")}`;
}

function update() {
  elapsed = performance.now() - startTime;
  timeEl.textContent = format(elapsed);

  const progress = (elapsed % 60000) / 60000;
  circle.style.strokeDashoffset = circumference * (1 - progress);

  if (running) rafId = requestAnimationFrame(update);
}

function start() {
  if (!running) {
    running = true;
    startTime = performance.now() - elapsed;
    update();
  }
}

function pause() {
  running = false;
  cancelAnimationFrame(rafId);
}

function reset() {
  running = false;
  cancelAnimationFrame(rafId);
  elapsed = 0;
  timeEl.textContent = "00:00.00";
  circle.style.strokeDashoffset = circumference;
  document.getElementById("lapBox").innerHTML = "";
}

function lap() {
  if (!running) return;
  const lap = document.createElement("div");
  lap.textContent = format(elapsed);
  document.getElementById("lapBox").appendChild(lap);
}
