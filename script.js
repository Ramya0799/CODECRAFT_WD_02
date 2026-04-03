// ── State ──────────────────────────────────────────────
let startTime = 0;
let elapsed = 0;
let timerInterval = null;
let isRunning = false;
let lapStart = 0;
let laps = [];

// ── Elements ───────────────────────────────────────────
const timeDisplay  = document.getElementById('timeDisplay');
const msDisplay    = document.getElementById('msDisplay');
const ringProgress = document.getElementById('ringProgress');
const statusDot    = document.getElementById('statusDot');
const statusText   = document.getElementById('statusText');
const lapCountBar  = document.getElementById('lapCountBar');
const elapsedVal   = document.getElementById('elapsedVal');
const bestVal      = document.getElementById('bestVal');
const lastVal      = document.getElementById('lastVal');
const lapList      = document.getElementById('lapList');
const btnStart     = document.getElementById('btnStart');
const btnPause     = document.getElementById('btnPause');
const btnLap       = document.getElementById('btnLap');

const RING_CIRCUM = 2 * Math.PI * 120; // 754

// ── Draw tick marks on the SVG ring ───────────────────
(function drawTicks() {
  const g = document.getElementById('ticks');
  for (let i = 0; i < 60; i++) {
    const angle   = (i / 60) * 2 * Math.PI - Math.PI / 2;
    const isMajor = i % 5 === 0;
    const r1 = isMajor ? 106 : 110;
    const r2 = 118;
    const x1 = 130 + r1 * Math.cos(angle);
    const y1 = 130 + r1 * Math.sin(angle);
    const x2 = 130 + r2 * Math.cos(angle);
    const y2 = 130 + r2 * Math.sin(angle);
    const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
    line.setAttribute('x1', x1); line.setAttribute('y1', y1);
    line.setAttribute('x2', x2); line.setAttribute('y2', y2);
    line.setAttribute('stroke', isMajor ? 'rgba(68,136,255,0.35)' : 'rgba(68,136,255,0.12)');
    line.setAttribute('stroke-width', isMajor ? '2' : '1');
    line.setAttribute('stroke-linecap', 'round');
    g.appendChild(line);
  }
})();

// ── Format helpers ─────────────────────────────────────
function pad(n, z = 2) { return String(Math.floor(n)).padStart(z, '0'); }

function formatTime(ms) {
  const h = Math.floor(ms / 3600000);
  const m = Math.floor((ms % 3600000) / 60000);
  const s = Math.floor((ms % 60000) / 1000);
  return `${pad(h)}:${pad(m)}:${pad(s)}`;
}

function formatMs(ms) {
  return '.' + pad(Math.floor((ms % 1000) / 10));
}

function formatLapTime(ms) {
  const m  = Math.floor(ms / 60000);
  const s  = Math.floor((ms % 60000) / 1000);
  const cs = Math.floor((ms % 1000) / 10);
  return `${pad(m)}:${pad(s)}.${pad(cs)}`;
}

// ── Update display every 30ms ──────────────────────────
function updateDisplay() {
  const now   = Date.now();
  const total = elapsed + (isRunning ? now - startTime : 0);

  timeDisplay.textContent = formatTime(total);
  msDisplay.textContent   = formatMs(total);

  const em = Math.floor(total / 60000);
  const es = Math.floor((total % 60000) / 1000);
  elapsedVal.textContent = `${pad(em)}:${pad(es)}`;

  const secs   = (total / 1000) % 60;
  const offset = RING_CIRCUM - (secs / 60) * RING_CIRCUM;
  ringProgress.style.strokeDashoffset = offset;
}

// ── Start ──────────────────────────────────────────────
function startTimer() {
  if (isRunning) return;
  isRunning = true;
  startTime = Date.now();
  if (lapStart === 0) lapStart = startTime;

  timerInterval = setInterval(updateDisplay, 30);

  btnStart.style.display = 'none';
  btnPause.style.display = 'flex';
  btnLap.disabled = false;
  statusDot.classList.add('running');
  statusText.textContent = 'RUNNING';
  timeDisplay.classList.add('running');
  ringProgress.classList.add('running');
  ringProgress.classList.remove('paused');
}

// ── Pause ──────────────────────────────────────────────
function pauseTimer() {
  if (!isRunning) return;
  isRunning = false;
  elapsed += Date.now() - startTime;
  clearInterval(timerInterval);

  btnPause.style.display = 'none';
  btnStart.style.display = 'flex';
  btnStart.innerHTML = '<span class="btn-icon">▶</span> RESUME';
  statusDot.classList.remove('running');
  statusText.textContent = 'PAUSED';
  timeDisplay.classList.remove('running');
  ringProgress.classList.remove('running');
  ringProgress.classList.add('paused');
}

// ── Reset ──────────────────────────────────────────────
function resetTimer() {
  isRunning = false;
  clearInterval(timerInterval);
  elapsed  = 0;
  lapStart = 0;
  laps     = [];

  timeDisplay.textContent = '00:00:00';
  msDisplay.textContent   = '.00';
  elapsedVal.textContent  = '00:00';
  bestVal.textContent     = '--:--';
  lastVal.textContent     = '--:--';
  lapCountBar.textContent = 'LAPS: 00';
  ringProgress.style.strokeDashoffset = RING_CIRCUM;

  btnStart.style.display = 'flex';
  btnStart.innerHTML     = '<span class="btn-icon">▶</span> START';
  btnPause.style.display = 'none';
  btnLap.disabled        = true;
  statusDot.classList.remove('running');
  statusText.textContent = 'STANDBY';
  timeDisplay.classList.remove('running');
  ringProgress.classList.remove('running');
  ringProgress.classList.remove('paused');

  renderLaps();
}

// ── Lap ────────────────────────────────────────────────
function recordLap() {
  if (!isRunning) return;
  const now     = Date.now();
  const total   = elapsed + (now - startTime);
  const lapTime = now - lapStart;
  lapStart      = now;

  laps.unshift({ num: laps.length + 1, total, split: lapTime });
  laps.forEach((l, i) => l.num = laps.length - i);

  lapCountBar.textContent = `LAPS: ${pad(laps.length)}`;

  const splits = laps.map(l => l.split);
  const best   = Math.min(...splits);
  const worst  = Math.max(...splits);
  bestVal.textContent = formatLapTime(best);
  lastVal.textContent = formatLapTime(laps[0].split);

  renderLaps(best, worst);
}

function renderLaps(best, worst) {
  if (!laps.length) { lapList.innerHTML = ''; return; }
  const splits = laps.map(l => l.split);
  const b = best  ?? Math.min(...splits);
  const w = worst ?? Math.max(...splits);

  lapList.innerHTML = laps.map(l => {
    let badge = '';
    if (l.split === b && laps.length > 1) badge = '<span class="badge badge-best">BEST</span>';
    else if (l.split === w && laps.length > 1) badge = '<span class="badge badge-worst">SLOW</span>';
    return `<div class="lap-item">
      <span class="lap-num">#${pad(l.num)}</span>
      <span class="lap-time">${formatLapTime(l.total)}</span>
      <span class="lap-split">+${formatLapTime(l.split)}</span>
      <span class="lap-badge">${badge}</span>
    </div>`;
  }).join('');
}

function clearLaps() {
  laps = [];
  if (isRunning) lapStart = Date.now();
  bestVal.textContent     = '--:--';
  lastVal.textContent     = '--:--';
  lapCountBar.textContent = 'LAPS: 00';
  renderLaps();
}

// ── Keyboard shortcuts ─────────────────────────────────
document.addEventListener('keydown', e => {
  if (e.target.tagName === 'INPUT') return;
  if (e.code === 'Space')           { e.preventDefault(); isRunning ? pauseTimer() : startTimer(); }
  if (e.key.toLowerCase() === 'l' && isRunning) recordLap();
  if (e.key.toLowerCase() === 'r') resetTimer();
});