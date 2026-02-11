const DAY_INDEX = 27;
const MONTH_INDEX = 5; // June (0-based index)

const daysEl = document.getElementById('days');
const hoursEl = document.getElementById('hours');
const minutesEl = document.getElementById('minutes');
const secondsEl = document.getElementById('seconds');
const messageEl = document.getElementById('message');
const targetDateEl = document.getElementById('target-date');

function getNextTargetDate(now = new Date()) {
  let year = now.getFullYear();
  let target = new Date(year, MONTH_INDEX, DAY_INDEX, 0, 0, 0, 0);

  if (now > target) {
    year += 1;
    target = new Date(year, MONTH_INDEX, DAY_INDEX, 0, 0, 0, 0);
  }

  return target;
}

function updateCountdown() {
  const now = new Date();
  const targetDate = getNextTargetDate(now);
  const diffMs = targetDate - now;

  targetDateEl.textContent = `Target date: ${targetDate.toLocaleDateString(undefined, {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })}`;

  if (diffMs <= 0) {
    daysEl.textContent = '0';
    hoursEl.textContent = '0';
    minutesEl.textContent = '0';
    secondsEl.textContent = '0';
    messageEl.textContent = 'It is your marriage departure day! 🎉';
    return;
  }

  const totalSeconds = Math.floor(diffMs / 1000);
  const days = Math.floor(totalSeconds / (24 * 3600));
  const hours = Math.floor((totalSeconds % (24 * 3600)) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  daysEl.textContent = String(days);
  hoursEl.textContent = String(hours).padStart(2, '0');
  minutesEl.textContent = String(minutes).padStart(2, '0');
  secondsEl.textContent = String(seconds).padStart(2, '0');
  messageEl.textContent = 'Every second brings your special day closer ❤️';
}

updateCountdown();
setInterval(updateCountdown, 1000);
