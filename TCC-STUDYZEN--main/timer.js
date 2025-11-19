const studyTimeEl = document.getElementById("studyTime");
const startBtn = document.getElementById("startTimer");
const pauseBtn = document.getElementById("pauseTimer");
const resetBtn = document.getElementById("resetTimer");

let timerInterval = null;
let startTime = null; 
let pausedTime = 0;   
let pauseStart = null;

loadTimerState();
updateDisplay();
updateButtons();

startBtn.addEventListener("click", startTimer);
pauseBtn.addEventListener("click", pauseTimer);
resetBtn.addEventListener("click", resetTimer);

function startTimer() {
  const state = getSavedState();

  if (!state.running) {
    const now = Date.now();

    if (state.startTime === null) {
      startTime = now;
      pausedTime = 0;
    } else {
      startTime = state.startTime;
      pausedTime += now - (pauseStart || now);
    }

    saveState({ running: true, startTime, pausedTime, pauseStart: null });
  }

  runTimer();
}

function pauseTimer() {
  const state = getSavedState();
  if (!state.running) return;

  pauseStart = Date.now();
  saveState({ ...state, running: false, pauseStart });
  clearInterval(timerInterval);
  updateButtons();
}

function resetTimer() {
  clearInterval(timerInterval);
  startTime = null;
  pausedTime = 0;
  pauseStart = null;
  saveState({ running: false, startTime: null, pausedTime: 0, pauseStart: null });
  updateDisplay(0);
  updateButtons();
}

function runTimer() {
  clearInterval(timerInterval);
  timerInterval = setInterval(() => {
    const state = getSavedState();
    if (!state.startTime) return;

    const now = Date.now();
    const elapsed = now - state.startTime - state.pausedTime;
    updateDisplay(elapsed);
  }, 1000);

  updateButtons();
}

function updateDisplay(ms = null) {
  const state = getSavedState();
  let elapsed;

  if (ms !== null) {
    elapsed = ms;
  } else if (state.startTime) {
    const now = Date.now();
    const base = state.startTime;
    elapsed = state.running
      ? now - base - state.pausedTime
      : (state.pauseStart || now) - base - state.pausedTime;
  } else {
    elapsed = 0;
  }

  const hours = Math.floor(elapsed / 3600000);
  const minutes = Math.floor((elapsed % 3600000) / 60000);
  const seconds = Math.floor((elapsed % 60000) / 1000);

  studyTimeEl.textContent = 
    `${String(hours).padStart(2, '0')}:` +
    `${String(minutes).padStart(2, '0')}:` +
    `${String(seconds).padStart(2, '0')}`;
}

function updateButtons() {
  const state = getSavedState();
  if (state.running) {
    startBtn.disabled = true;
    pauseBtn.disabled = false;
  } else {
    startBtn.disabled = false;
    pauseBtn.disabled = true;
  }
}

function saveState(state) {
  localStorage.setItem("studyTimerState", JSON.stringify(state));
}

function getSavedState() {
  return JSON.parse(localStorage.getItem("studyTimerState")) || {
    running: false,
    startTime: null,
    pausedTime: 0,
    pauseStart: null
  };
}

function loadTimerState() {
  const state = getSavedState();
  if (state.running) {
    startTime = state.startTime;
    pausedTime = state.pausedTime;
    runTimer();
  } else {
    updateDisplay();
  }
}


// pomodoro
const pomodoroBtn = document.getElementById("pomodoroMode");
let pomodoroActive = false;
const POMODORO_DURATION = 25 * 60 * 1000; 
const BREAK_DURATION = 5 * 60 * 1000;     
let pomodoroInterval = null;
let onBreak = false;

pomodoroBtn.addEventListener("click", togglePomodoroMode);

function togglePomodoroMode() {
  pomodoroActive = !pomodoroActive;
  if (pomodoroActive) {
    pomodoroBtn.classList.replace("btn-primary", "btn-secondary");
    pomodoroBtn.innerHTML = '<i class="fas fa-stopwatch"></i> Pomodoro Ativo';
    startPomodoro();
  } else {
    pomodoroBtn.classList.replace("btn-secondary", "btn-primary");
    pomodoroBtn.innerHTML = '<i class="fas fa-hourglass-half"></i> Pomodoro';
    stopPomodoro();
  }
}

function startPomodoro() {
  resetTimer();
  startTimer();
  clearInterval(pomodoroInterval);
  onBreak = false;

  pomodoroInterval = setInterval(() => {
    const state = getSavedState();
    if (!state.startTime) return;

    const elapsed = Date.now() - state.startTime - state.pausedTime;
    const currentDuration = onBreak ? BREAK_DURATION : POMODORO_DURATION;

    if (elapsed >= currentDuration) {
      if (!onBreak) {
        alert("Pomodoro concluído! Hora de uma pausa de 5 minutos ");
        onBreak = true;
        resetTimer();
        startTimer();
      } else {
        alert("Pausa concluída! Hora de voltar ao foco ");
        onBreak = false;
        resetTimer();
        startTimer();
      }
    }
  }, 1000);
}

function stopPomodoro() {
  clearInterval(pomodoroInterval);
  resetTimer();
  onBreak = false;
}
