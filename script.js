const streakEl = document.getElementById("streak");
const progressBar = document.getElementById("progressBar");
const statusEl = document.getElementById("status");
const widget = document.getElementById("widget");

let streak = Number(localStorage.getItem("streak")) || 0;
let lastRead = localStorage.getItem("lastRead");

const WEEKLY_GOAL = 7;

function getToday() {
  return new Date().toISOString().split("T")[0];
}

function getYesterday() {
  const d = new Date();

  d.setDate(d.getDate() - 1);

  return d.toISOString().split("T")[0];
}

function logReading() {

  const today = getToday();

  if (lastRead === today) {
    return;
  }

  if (lastRead === getYesterday()) {

    streak++;

  } else {

    streak = 1;
  }

  lastRead = today;

  localStorage.setItem("streak", streak);
  localStorage.setItem("lastRead", lastRead);

  animateWidget();

  updateUI();
}

function updateUI() {

  streakEl.textContent = streak;

  const progress =
    (streak % WEEKLY_GOAL) / WEEKLY_GOAL * 100;

  progressBar.style.width = progress + "%";

  if (lastRead === getToday()) {

    statusEl.textContent =
      "you read today ✿";

  } else {

    statusEl.textContent =
      "no reading today yet";
  }
}

function animateWidget() {

  widget.classList.add("pop");

  setTimeout(() => {

    widget.classList.remove("pop");

  }, 250);
}

updateUI();