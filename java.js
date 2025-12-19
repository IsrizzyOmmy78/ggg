let startButton = document.getElementById('startBtn');
let stopButton = document.getElementById('stopBtn');
let resetButton = document.getElementById('resetBtn');
let timeDisplay = document.getElementById('time-display');

let timer;
let minutes = 0;
let seconds = 0;
let isRunning = false;

function formatTime(minutes, seconds) {
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

function startStopwatch() {
  if (isRunning) return;
  isRunning = true;
  startButton.textContent = "Pause";
  timer = setInterval(function () {
    seconds++;
    if (seconds === 60) {
      seconds = 0;
      minutes++;
    }
    timeDisplay.textContent = formatTime(minutes, seconds);
  }, 1000);
}

function stopStopwatch() {
  isRunning = false;
  clearInterval(timer);
  startButton.textContent = "Start";
}

function resetStopwatch() {
  isRunning = false;
  clearInterval(timer);
  minutes = 0;
  seconds = 0;
  timeDisplay.textContent = formatTime(minutes, seconds);
  startButton.textContent = "Start";
}

startButton.addEventListener('click', function () {
  if (isRunning) {
    stopStopwatch();
  } else {
    startStopwatch();
  }
});

stopButton.addEventListener('click', stopStopwatch);
resetButton.addEventListener('click', resetStopwatch);
