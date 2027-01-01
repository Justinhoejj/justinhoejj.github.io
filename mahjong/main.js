// Adapted for the portfolio from Justinhoejj/mahjong_clock, commit 2f30841.
const limit = document.querySelector('#time-limit');
const time = document.querySelector('#time');
const play = document.querySelector('#startStop');
const settings = document.querySelector('#settings');
const players = document.querySelectorAll('player-component');
const shortcuts = new Map();
let binding = null;
let startedAt = 0;
let elapsed = 0;
let interval = null;

function formatTime(seconds) {
  const parts = [Math.floor(seconds / 60) % 60, seconds % 60];
  if (seconds >= 3600) parts.unshift(Math.floor(seconds / 3600));
  return parts.map(part => String(part).padStart(2, '0')).join(':');
}

function turnMs() {
  return elapsed + (interval === null ? 0 : performance.now() - startedAt);
}

function render() {
  const seconds = Math.floor(turnMs() / 1000);
  time.textContent = formatTime(seconds);
  time.classList.toggle('long', seconds >= 3600);
  const running = interval !== null;
  play.className = running ? 'pause-button' : 'play-button';
  play.title = running ? 'Pause timer' : 'Start timer';
  play.setAttribute('aria-label', play.title);
}

function lockSettings(locked) {
  limit.disabled = locked;
  settings.querySelectorAll('select').forEach(select => { select.disabled = locked; });
  document.querySelector('#locked').hidden = !locked;
}

function start() {
  if (!limit.disabled) {
    for (const seat of players) {
      const position = seat.dataset.position;
      seat.audio.src = document.querySelector('#' + position + '-sound-input select').value;
    }
    lockSettings(true);
  }
  startedAt = performance.now();
  interval = setInterval(render, 200);
  render();
}

play.addEventListener('click', () => {
  if (interval === null) return start();
  elapsed = turnMs();
  clearInterval(interval);
  interval = null;
  render();
});

function consumeTime() {
  if (interval === null) {
    start();
    return 0;
  }
  const spent = turnMs();
  elapsed = 0;
  startedAt = performance.now();
  render();
  return Math.floor(spent / 1000);
}

document.querySelector('#reset').addEventListener('click', () => {
  clearInterval(interval);
  interval = null;
  elapsed = 0;
  for (const seat of players) seat.resetTime();
  lockSettings(false);
  render();
});

document.querySelector('#settings-open').addEventListener('click', () => settings.showModal());
settings.addEventListener('close', () => {
  if (binding) binding.cancel();
  if (!limit.validity.valid || !limit.value) limit.value = limit.defaultValue;
  const seconds = Number(limit.value);
  document.querySelector('#allowance').textContent =
    (seconds % 60 === 0 ? seconds / 60 + ' min' : seconds + ' sec') + ' per player';
});
document.addEventListener('keydown', event => {
  if (event.metaKey || event.ctrlKey || event.altKey || event.repeat) return;
  if (settings.open) {
    if (binding && !['Shift', 'Control', 'Alt', 'Meta', 'Tab'].includes(event.key)) {
      event.preventDefault();
      if (event.key === 'Escape') binding.cancel();
      else binding.assign(event.code);
    }
    return;
  }
  const seat = shortcuts.get(event.code);
  if (seat) {
    event.preventDefault();
    seat.click();
  }
});
