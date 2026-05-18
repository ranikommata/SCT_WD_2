let timer = null;
let ms = 0;
let running = false;
let lapCount = 0;

// Format ms → HH:MM:SS
function format(ms) {
  let s = Math.floor(ms / 1000);
  let m = Math.floor(s / 60);
  let h = Math.floor(m / 60);
  return [h, m % 60, s % 60].map(v => String(v).padStart(2, "0")).join(":");
}

function startStop() {
  if (!running) {
    timer = setInterval(() => {
      ms += 10;
      document.getElementById("display").textContent = format(ms);
    }, 10);
    document.getElementById("startBtn").textContent = "Pause";
    running = true;
  } else {
    clearInterval(timer);
    document.getElementById("startBtn").textContent = "Start";
    running = false;
  }
}

function lapTime() {
  if (!running) return;
  lapCount++;
  const li = document.createElement("li");
  li.textContent = `Lap ${lapCount}: ${format(ms)}`;
  document.getElementById("laps").prepend(li);
}

function reset() {
  clearInterval(timer);
  running = false;
  ms = 0;
  lapCount = 0;
  document.getElementById("display").textContent = "00:00:00";
  document.getElementById("startBtn").textContent = "Start";
  document.getElementById("laps").innerHTML = "";
}