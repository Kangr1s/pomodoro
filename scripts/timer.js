// Get the btns and another elements from the DOM
const startBtn = document.getElementById("start");
const resetBtn = document.getElementById("reset");
const settingsBtn = document.getElementById("settings");
const timer = document.getElementById("timer");

let currentTimeLeftinSession = 1500000;
let isTimerRunning = false;

function start(timeLeft) {
  let sec = timeLeft * 1000;
  console.log("Start");
  isTimerRunning = true;
  startBtn.innerHTML = "Pause";
}

function pause() {
  console.log("Pause");
  startBtn.innerHTML = "Start";
  isTimerRunning = false;
}

// Start if the timer is not running
function resume() {
  console.log("Resume");
  if (!isTimerRunning) {
    isTimerRunning = true;
    startBtn.innerHTML = "Pause";
    start(currentTimeLeftinSession / 1000);
  } else {
    console.log("Timer is already running");
  }
}

// Check if the timer is running or not: if it is isTimerRunning is false, then start the timer, if the current time is 0, start a new session, otherwise pause it
function resumeOrPause() {
  if (!isTimerRunning) {
    if (currentTimeLeftinSession === 0) {
      console.log("Timer is already finished, starting a new session");
      start(currentTimeLeftinSession / 1000);
    } else {
      resume();
    }
  } else {
    pause();
  }
}

function reset() {
  console.log("Reset");
  document.getElementById("timer").innerHTML = "25:00";
  currentTimeLeftinSession = 1500000;
  isTimerRunning = false;
  startBtn.innerHTML = "Start";
}


// Add event listeners to the actions btns
//------------------------------------------
startBtn.addEventListener("click", () => {
  resumeOrPause();
});
//------------------------------------------
resetBtn.addEventListener("click", reset());
//------------------------------------------
settingsBtn.addEventListener("click", () => console.log("Settings"));
