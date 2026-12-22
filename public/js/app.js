import {
  PROGRAM_META,
  USER_PROFILE,
  HR_ZONES,
  DAY_META,
  DAY_ORDER,
  WEEKS,
  BASELINE_ITEMS,
  NUTRITION_HABITS,
  ACL_TRAFFIC_LIGHT,
  AVOIDED_MOVEMENTS,
  SUNDAY_DATES,
  getWeekInfo,
  detectWeekFromDate,
  getDayWorkout,
  getYoutubeSearchUrl,
  extractYoutubeId,
} from './data.js?v=6';
import { getExerciseSvg } from './illustrations.js?v=6';
import { WorkoutTimer, formatTime } from './timers.js?v=6';

const STORAGE_KEY = 'gym_acl_tracker_v1';

const DEFAULT_STATE = () => ({
  activeWeek: detectWeekFromDate() || 1,
  longRunDay: 6, // 6 = Sabtu, 0 = Minggu
  theme: 'dark',
  // workoutChecks: { "w1_d1": { mon_rdl: { done: true, sets: [true, true, true] } } }
  workoutChecks: {},
  // selectedOption: { "w1_d2": "A" | "B" }
  selectedOption: {},
  // attendance: { "w1": { 1: true, 2: false, ... } }
  attendance: {},
  // weights: { mon_rdl: "10 kg", ... }
  weights: {},
  // customVideos: { rdl: "dQw4w9WgXcQ", ... } (user-pinned YouTube IDs per videoKey)
  customVideos: {},
  // kneeStatus: { "w1": "H" | "K" | "M" }
  kneeStatus: { w0: 'H' },
  // baselineChecks: { b_weight: true }
  baselineChecks: {},
  // nutritionChecks: { "2026-12-21": { n_drink: true } }
  nutritionChecks: {},
  // progressLog: { "0": { weight: "85", waist: "", rhr: "", balance: "", testResult: "", hr10: "", hr1: "", hrr: "", knee: "H" } }
  progressLog: {
    '0': { weight: '85', waist: '', rhr: '', balance: '', testResult: '', hr10: '', hr1: '', hrr: '', knee: 'H' },
  },
  updatedAt: 0,
});

// App runtime state
const todayDate = new Date();
const todayDayOfWeek = todayDate.getDay(); // 0=Sun..6=Sat
const todayKey = `${todayDate.getFullYear()}-${String(todayDate.getMonth() + 1).padStart(2, '0')}-${String(todayDate.getDate()).padStart(2, '0')}`;

let state = loadLocalState();
let ui = {
  tab: 'today',
  selectedDay: todayDayOfWeek,
  calMonth: 0, // 0=all, 1,2,3
  syncMode: 'local', // 'local' | 'synced' | 'saving'
  balanceRunning: false,
  balanceSec: 0,
  balanceRaf: null,
  balanceStart: 0,
  hrrA: '',
  hrrB: '',
  progressWeek: String(state.activeWeek),
};

let serverAvailable = false;
let syncDebounce = null;
let toastTimer = null;

// DOM refs (must be initialized before WorkoutTimer invokes renderTimerBar)
const mainEl = document.getElementById('appMain');
const timerBarEl = document.getElementById('timerBar');
const modalBackdropEl = document.getElementById('modalBackdrop');
const modalTitleEl = document.getElementById('modalTitle');
const modalKickerEl = document.getElementById('modalKicker');
const modalBodyEl = document.getElementById('modalBody');
const toastEl = document.getElementById('toast');

// Timer instance
const timer = new WorkoutTimer(renderTimerBar);

function loadLocalState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE();
    const parsed = JSON.parse(raw);
    return { ...DEFAULT_STATE(), ...parsed };
  } catch {
    return DEFAULT_STATE();
  }
}

function saveState(skipServer = false) {
  state.updatedAt = Date.now();
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors
  }
  if (!skipServer && serverAvailable) {
    setSyncBadge('saving');
    clearTimeout(syncDebounce);
    syncDebounce = setTimeout(pushStateToServer, 350);
  }
}

function setSyncBadge(mode) {
  ui.syncMode = mode;
  const label = mode === 'synced' ? 'Server Sync' : mode === 'saving' ? 'Menyimpan…' : 'Lokal';
  document.querySelectorAll('#syncBadgeSide, #syncBadgeMobile').forEach((el) => {
    el.classList.toggle('is-synced', mode === 'synced');
    el.classList.toggle('is-saving', mode === 'saving');
    const txt = el.querySelector('.sync-text');
    if (txt) txt.textContent = label;
  });
}

async function initServerSync() {
  try {
    const res = await fetch('/api/state', { cache: 'no-store' });
    if (!res.ok) return;
    const remote = await res.json();
    serverAvailable = true;
    if (remote && typeof remote === 'object' && remote.updatedAt) {
      if (remote.updatedAt >= (state.updatedAt || 0)) {
        state = { ...DEFAULT_STATE(), ...remote };
        applyTheme(state.theme);
        saveState(true);
        render();
      } else {
        await pushStateToServer();
      }
    } else if (state.updatedAt > 0) {
      await pushStateToServer();
    }
    setSyncBadge('synced');
  } catch {
    serverAvailable = false;
    setSyncBadge('local');
  }
}

async function pushStateToServer() {
  if (!serverAvailable) return;
  try {
    const res = await fetch('/api/state', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(state),
    });
    if (res.ok) setSyncBadge('synced');
    else setSyncBadge('local');
  } catch {
    setSyncBadge('local');
  }
}

function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add('is-show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove('is-show'), 2200);
}

function applyTheme(theme) {
  const t = theme === 'light' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', t);
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', t === 'light' ? '#f4f6f9' : '#0b0f14');
}

function toggleTheme() {
  state.theme = state.theme === 'dark' ? 'light' : 'dark';
  applyTheme(state.theme);
  saveState();
}

function esc(str) {
  return String(str ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function getDayKey(week, day) {
  return `w${week}_d${day}`;
}

function getItemCheck(week, day, itemId, totalSets) {
  const dk = getDayKey(week, day);
  const entry = state.workoutChecks[dk]?.[itemId];
  if (!entry) return { done: false, sets: Array(totalSets).fill(false) };
  const sets = Array.isArray(entry.sets) ? entry.sets.slice(0, totalSets) : Array(totalSets).fill(Boolean(entry.done));
  while (sets.length < totalSets) sets.push(false);
  return { done: Boolean(entry.done), sets };
}

function setItemCheck(week, day, itemId, done, sets) {
  const dk = getDayKey(week, day);
  if (!state.workoutChecks[dk]) state.workoutChecks[dk] = {};
  state.workoutChecks[dk][itemId] = { done, sets };
  syncDayAttendance(week, day);
  saveState();
}

function getDayCompletion(week, day) {
  const workout = getDayWorkout(week, day, state.longRunDay);
  const required = [];
  const chosenOpt = state.selectedOption[getDayKey(week, day)] || 'A';

  for (const sec of workout.sections) {
    for (const item of sec.items) {
      if (item.optional) continue;
      if (workout.optionGroup && item.optionKey && item.optionKey !== chosenOpt) continue;
      required.push(item);
    }
  }
  let doneCount = 0;
  for (const item of required) {
    if (getItemCheck(week, day, item.id, item.sets).done) doneCount += 1;
  }
  return { done: doneCount, total: required.length, isComplete: required.length > 0 && doneCount === required.length };
}

function syncDayAttendance(week, day) {
  const lrDay = Number(state.longRunDay) === 0 ? 0 : 6;
  const targetSlot = day === lrDay ? 6 : day;
  if (targetSlot === 0) return; // Tabel 6 tracks 6 main sessions: Sen–Jum + Long Run
  const comp = getDayCompletion(week, day);
  const wk = `w${week}`;
  if (!state.attendance[wk]) state.attendance[wk] = {};
  state.attendance[wk][targetSlot] = comp.isComplete;
}

function getWeekAttendanceCount(week) {
  const wk = state.attendance[`w${week}`] || {};
  return [1, 2, 3, 4, 5, 6].filter((d) => wk[d]).length;
}

function getKneeStatus(week) {
  return state.kneeStatus[`w${week}`] || state.progressLog[String(week)]?.knee || 'H';
}

function cycleKneeStatus(week) {
  const curr = getKneeStatus(week);
  const next = curr === 'H' ? 'K' : curr === 'K' ? 'M' : 'H';
  state.kneeStatus[`w${week}`] = next;
  if (!state.progressLog[String(week)]) {
    state.progressLog[String(week)] = { weight: '', waist: '', rhr: '', balance: '', testResult: '', hr10: '', hr1: '', hrr: '', knee: next };
  } else {
    state.progressLog[String(week)].knee = next;
  }
  saveState();
  const labels = { H: 'Lutut Hijau (Aman)', K: 'Lutut Kuning (Waspada — alihkan ke sepeda)', M: 'Lutut Merah (Hentikan lari!)' };
  showToast(labels[next]);
  render();
}

function setActiveTab(tab) {
  ui.tab = tab;
  document.querySelectorAll('[data-tab]').forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.tab === tab);
  });
  render();
  window.scrollTo({ top: 0, behavior: 'instant' });
}

// ---------------- Render Router ----------------
function render() {
  if (ui.tab === 'today') renderTodayTab();
  else if (ui.tab === 'calendar') renderCalendarTab();
  else if (ui.tab === 'progress') renderProgressTab();
  else if (ui.tab === 'guide') renderGuideTab();
}

// ---------------- Tab 1: Hari Ini ----------------
function renderTodayTab() {
  const week = state.activeWeek;
  const wInfo = getWeekInfo(week);
  const day = ui.selectedDay;
  const lrDay = Number(state.longRunDay) === 0 ? 0 : 6;
  const workout = getDayWorkout(week, day, lrDay);
  const comp = getDayCompletion(week, day);
  const pct = comp.total ? Math.round((comp.done / comp.total) * 100) : 0;
  const knee = getKneeStatus(week);
  const dayInfo = DAY_META.find((d) => d.day === day);
  const chosenOpt = state.selectedOption[getDayKey(week, day)] || 'A';

  const dayStripHtml = DAY_ORDER.map((d) => {
    const meta = DAY_META.find((m) => m.day === d);
    const isToday = d === todayDayOfWeek;
    const isActive = d === day;
    const dComp = getDayCompletion(week, d);
    const attDone = (d >= 1 && d <= 5 && state.attendance[`w${week}`]?.[d])
      || (d === lrDay && state.attendance[`w${week}`]?.[6]);
    const isDone = dComp.isComplete || attDone;
    const dynLabel = d === 6 ? (lrDay === 6 ? 'Long' : 'Rest') : d === 0 ? (lrDay === 0 ? 'Long' : 'Tes') : meta.shortLabel;
    return `
      <button type="button" class="day-chip ${isActive ? 'is-active' : ''} ${isDone ? 'is-done' : ''}" data-day="${d}" aria-label="${meta.name}: ${dynLabel}">
        ${isDone ? '<span class="d-check" aria-hidden="true">✓</span>' : ''}
        <span class="d-short">${meta.short}</span>
        <span class="d-label">${dynLabel}</span>
        ${isToday ? '<span class="d-dot" title="Hari ini"></span>' : ''}
      </button>`;
  }).join('');

  const phasePillClass = wInfo.isDeload ? 'pill-amber' : wInfo.isTaper ? 'pill-sky' : wInfo.isPeak ? 'pill-rose' : 'pill-emerald';

  const zonePill = workout.zone
    ? `<span class="pill pill-${workout.zone.color}">${esc(workout.zone.shortName)} · ${esc(workout.zone.hrRange)}</span>`
    : '';

  const bannerHtml = workout.banner
    ? `<div class="banner banner-${workout.banner.type}"><span>${esc(workout.banner.text)}</span></div>`
    : '';

  const kneeWarnHtml = knee === 'K'
    ? `<div class="banner banner-amber"><strong>Status Lutut Kuning (Waspada):</strong> Alihkan sesi lari ke sepeda statis selama 48 jam dan fokus hamstring curl beban ringan.</div>`
    : knee === 'M'
      ? `<div class="banner banner-rose"><strong>Status Lutut Merah (Bahaya):</strong> Hentikan seluruh sesi lari segera dan periksakan lutut ke dokter ortopedi / Sp.KO / fisioterapis.</div>`
      : '';

  const backupHtml = workout.backupNote
    ? `<details class="info-collapse">
         <summary><span>⚠ ${esc(workout.backupNote.title)}</span><span>Lihat ▾</span></summary>
         <p>${esc(workout.backupNote.text)}</p>
       </details>`
    : '';

  const completeBanner = comp.isComplete
    ? `<div class="banner-done">
         <span>Mantap! Sesi ${esc(dayInfo.name)} Minggu ${week} selesai (${comp.done}/${comp.total}).</span>
         <span class="pill pill-emerald">Tercatat ✓</span>
       </div>`
    : '';

  const sectionsHtml = workout.sections.map((sec) => {
    const cardsHtml = sec.items.map((item) => {
      const check = getItemCheck(week, day, item.id, item.sets);
      const isSelectedOption = workout.optionGroup && item.optionKey === chosenOpt;
      const savedWeight = item.weightKey ? state.weights[item.weightKey] : '';
      const pinnedYtId = item.videoKey ? state.customVideos?.[item.videoKey] : '';
      const ytUrl = item.youtubeQuery ? getYoutubeSearchUrl(item.youtubeQuery) : '';
      const setPrefix = item.setLabelPrefix || 'Set';

      const setsHtml = item.sets > 1
        ? `<div class="set-row">
            ${check.sets.map((sDone, idx) => `
              <button type="button" class="set-pill ${sDone ? 'is-done' : ''}" data-set-toggle="${item.id}" data-set-idx="${idx}" data-total-sets="${item.sets}">
                ${setPrefix} ${idx + 1}${sDone ? ' ✓' : ''}
              </button>`).join('')}
            ${savedWeight ? `<span class="weight-tag">${esc(savedWeight)}</span>` : ''}
          </div>`
        : savedWeight
          ? `<div class="set-row"><span class="weight-tag">${esc(savedWeight)}</span></div>`
          : '';

      const segmentsHtml = item.segments && item.segments.length > 0
        ? `<div class="seg-list">
            ${item.segments.map((s) => `<div class="seg-item"><strong>${s.durationMin} mnt ${esc(s.label)}</strong><span>${esc(s.speed)}</span></div>`).join('')}
          </div>`
        : '';

      const optionBtn = workout.optionGroup
        ? `<button type="button" class="btn ${isSelectedOption ? 'btn-primary' : 'btn-ghost'}" data-select-opt="${item.optionKey}">
             ${isSelectedOption ? 'Opsi Dipilih ✓' : `Pilih Opsi ${item.optionKey}`}
           </button>`
        : '';

      const timerBtns = [];
      if (item.intervalPreset) {
        timerBtns.push(`<button type="button" class="btn btn-rose" data-start-interval="${item.id}">▶ ${esc(item.timerLabel || 'Timer Interval')}</button>`);
      } else if (item.holdSeconds) {
        timerBtns.push(`<button type="button" class="btn btn-primary" data-start-timer="${item.holdSeconds}" data-timer-label="${esc(item.name)}">⏱ ${esc(item.timerLabel || `Timer ${item.holdSeconds} dtk`)}</button>`);
      }
      if (item.restSeconds > 0) {
        timerBtns.push(`<button type="button" class="btn btn-ghost" data-start-timer="${item.restSeconds}" data-timer-label="Istirahat · ${esc(item.name)}">⏱ Istirahat ${item.restSeconds} dtk</button>`);
      }

      return `
        <article class="ex-card ${check.done ? 'is-done' : ''} ${isSelectedOption ? 'is-selected-option' : ''}">
          <div class="ex-top">
            <button type="button" class="check-btn ${check.done ? 'is-checked' : ''}" data-toggle-item="${item.id}" data-total-sets="${item.sets}" aria-label="Tandai selesai: ${esc(item.name)}" aria-pressed="${check.done}">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
            </button>
            <button type="button" class="ex-thumb" data-open-modal="${item.id}" aria-label="Lihat bentuk gerakan ${esc(item.name)}">
              ${getExerciseSvg(item.svgId)}
            </button>
            <div class="ex-info">
              <h3 class="ex-name">${esc(item.name)}</h3>
              <span class="ex-dosage">${esc(item.dosage)}</span>
              <p class="ex-summary">${esc(item.summary)}</p>
            </div>
          </div>
          ${segmentsHtml}
          ${setsHtml}
          <div class="ex-actions">
            ${optionBtn}
            <button type="button" class="btn btn-ghost" data-open-modal="${item.id}">Bentuk Gerakan</button>
            ${ytUrl ? `<a class="btn btn-yt" href="${esc(ytUrl)}" target="_blank" rel="noopener">▶ Video YouTube ↗</a>` : ''}
            ${pinnedYtId ? `<button type="button" class="btn btn-ghost" data-open-modal="${item.id}" title="Buka video YouTube yang sudah disematkan">📌 Putar Video</button>` : ''}
            ${timerBtns.join('')}
          </div>
        </article>`;
    }).join('');

    return `
      <section class="workout-section">
        <div class="section-head">
          <h2 class="section-title">${esc(sec.title)}</h2>
          <span class="section-dur">${esc(sec.duration)}</span>
        </div>
        <div class="exercise-grid ${sec.items.length >= 2 && !workout.optionGroup ? 'cols-2' : ''}">
          ${cardsHtml}
        </div>
      </section>`;
  }).join('');

  mainEl.innerHTML = `
    <div class="week-bar">
      <div class="week-stepper">
        <button type="button" class="stepper-btn" id="weekPrev" ${week <= 1 ? 'disabled' : ''} aria-label="Minggu sebelumnya">‹</button>
        <select id="weekSelect" aria-label="Pilih minggu latihan">
          ${WEEKS.map((w) => `<option value="${w.week}" ${w.week === week ? 'selected' : ''}>Minggu ${w.week} (${w.dateRange})</option>`).join('')}
        </select>
        <button type="button" class="stepper-btn" id="weekNext" ${week >= 12 ? 'disabled' : ''} aria-label="Minggu berikutnya">›</button>
      </div>
      <div class="week-meta-pills">
        <span class="pill ${phasePillClass}">${esc(wInfo.phase)}</span>
        <span class="pill">Hadir: ${getWeekAttendanceCount(week)}/6</span>
      </div>
    </div>

    <div class="day-strip" role="tablist" aria-label="Pilih hari latihan">
      ${dayStripHtml}
    </div>

    <section class="hero-card">
      <div class="hero-top">
        <div>
          <div class="hero-kicker">${esc(dayInfo.name)} · ${esc(workout.location)} · ${esc(workout.duration)}</div>
          <h1 class="hero-title">${esc(workout.title)}</h1>
        </div>
        ${workout.isWeekendLongRunSlot ? `
          <div class="longrun-switch" role="group" aria-label="Pilih hari Long Run">
            <span class="lr-label">Long Run:</span>
            <button type="button" class="lr-btn ${lrDay === 6 ? 'is-active' : ''}" data-lr-day="6">Sabtu</button>
            <button type="button" class="lr-btn ${lrDay === 0 ? 'is-active' : ''}" data-lr-day="0">Minggu</button>
          </div>` : ''}
      </div>
      <p class="hero-goal">${esc(workout.goal)}</p>
      <div class="hero-chips">
        ${zonePill}
        <span class="pill">Jam gym ideal: 11.00–14.00 WIB</span>
      </div>
      ${bannerHtml}
      ${kneeWarnHtml}
      <div class="progress-wrap">
        <div class="progress-row">
          <span>Progres Latihan Hari Ini</span>
          <span>${comp.done}/${comp.total} (${pct}%)</span>
        </div>
        <div class="progress-track">
          <div class="progress-fill" style="width:${pct}%"></div>
        </div>
      </div>
    </section>

    ${completeBanner}
    ${backupHtml}
    ${sectionsHtml}
  `;

  // Bind listeners
  document.getElementById('weekPrev')?.addEventListener('click', () => {
    if (state.activeWeek > 1) { state.activeWeek -= 1; saveState(); render(); }
  });
  document.getElementById('weekNext')?.addEventListener('click', () => {
    if (state.activeWeek < 12) { state.activeWeek += 1; saveState(); render(); }
  });
  document.getElementById('weekSelect')?.addEventListener('change', (e) => {
    state.activeWeek = Number(e.target.value);
    saveState();
    render();
  });
  document.getElementById('kneeToggleBtn')?.addEventListener('click', () => cycleKneeStatus(week));

  mainEl.querySelectorAll('[data-lr-day]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const next = Number(btn.dataset.lrDay);
      if (state.longRunDay !== next) {
        state.longRunDay = next;
        saveState();
        showToast(`Jadwal Long Run dipindah ke ${next === 0 ? 'Minggu' : 'Sabtu'}`);
        renderTodayTab();
      }
    });
  });

  mainEl.querySelectorAll('[data-day]').forEach((btn) => {
    btn.addEventListener('click', () => {
      ui.selectedDay = Number(btn.dataset.day);
      renderTodayTab();
    });
  });

  mainEl.querySelectorAll('[data-toggle-item]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.toggleItem;
      const totalSets = Number(btn.dataset.totalSets);
      const curr = getItemCheck(week, day, id, totalSets);
      const nextDone = !curr.done;
      setItemCheck(week, day, id, nextDone, Array(totalSets).fill(nextDone));
      renderTodayTab();
    });
  });

  mainEl.querySelectorAll('[data-set-toggle]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.setToggle;
      const idx = Number(btn.dataset.setIdx);
      const totalSets = Number(btn.dataset.totalSets);
      const curr = getItemCheck(week, day, id, totalSets);
      curr.sets[idx] = !curr.sets[idx];
      const allDone = curr.sets.every(Boolean);
      setItemCheck(week, day, id, allDone, curr.sets);
      renderTodayTab();
    });
  });

  mainEl.querySelectorAll('[data-select-opt]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.selectedOption[getDayKey(week, day)] = btn.dataset.selectOpt;
      syncDayAttendance(week, day);
      saveState();
      renderTodayTab();
    });
  });

  mainEl.querySelectorAll('[data-open-modal]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const itemId = btn.dataset.openModal;
      const found = findWorkoutItem(workout, itemId);
      if (found) openExerciseModal(found);
    });
  });

  mainEl.querySelectorAll('[data-start-timer]').forEach((btn) => {
    btn.addEventListener('click', () => {
      timer.startCountdown(Number(btn.dataset.startTimer), btn.dataset.timerLabel || 'Timer');
    });
  });

  mainEl.querySelectorAll('[data-start-interval]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const found = findWorkoutItem(workout, btn.dataset.startInterval);
      if (found?.intervalPreset) {
        timer.startInterval(found.intervalPreset, `Interval Minggu ${week}`);
      }
    });
  });
}

function findWorkoutItem(workout, itemId) {
  for (const sec of workout.sections) {
    for (const item of sec.items) {
      if (item.id === itemId) return item;
    }
  }
  return null;
}

// ---------------- Exercise Detail Modal ----------------
function openExerciseModal(item) {
  modalKickerEl.textContent = item.muscles?.join(' · ') || 'Panduan Gerakan';
  modalTitleEl.textContent = item.name;
  const savedWeight = item.weightKey ? (state.weights[item.weightKey] || '') : '';
  const pinnedYtId = item.videoKey ? (state.customVideos?.[item.videoKey] || '') : '';
  const ytTutorialUrl = item.youtubeQuery ? getYoutubeSearchUrl(item.youtubeQuery) : '';
  const ytShortsUrl = item.youtubeShortsQuery ? getYoutubeSearchUrl(item.youtubeShortsQuery) : '';

  modalBodyEl.innerHTML = `
    <div class="modal-svg-wrap">${getExerciseSvg(item.svgId)}</div>
    <span class="ex-dosage">${esc(item.dosage)}</span>

    ${item.videoKey ? `
      <div class="yt-box">
        <div class="yt-box-head">
          <h4>Simulasi Video (YouTube)</h4>
          ${pinnedYtId ? '<span class="yt-pin-badge">📌 Video Terpin</span>' : ''}
        </div>
        ${pinnedYtId ? `
          <div class="yt-embed-wrap">
            <iframe
              src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(pinnedYtId)}?rel=0"
              title="Demo ${esc(item.name)}"
              loading="lazy"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerpolicy="strict-origin-when-cross-origin"
              allowfullscreen></iframe>
          </div>` : ''}
        <div class="yt-actions">
          ${ytTutorialUrl ? `<a class="btn btn-yt" href="${esc(ytTutorialUrl)}" target="_blank" rel="noopener">▶ Tutorial YouTube ↗</a>` : ''}
          ${ytShortsUrl ? `<a class="btn btn-ghost" href="${esc(ytShortsUrl)}" target="_blank" rel="noopener">⚡ Video Singkat (Shorts) ↗</a>` : ''}
          ${pinnedYtId ? `<a class="btn btn-ghost" href="https://www.youtube.com/watch?v=${encodeURIComponent(pinnedYtId)}" target="_blank" rel="noopener">Buka di YouTube ↗</a>` : ''}
          ${pinnedYtId ? `<button type="button" class="btn btn-danger" id="modalClearVideo">Hapus Pin</button>` : ''}
        </div>
        <div class="yt-pin-row">
          <input type="url" id="modalYtInput" placeholder="Tempel link YouTube / Shorts untuk disematkan...">
          <button type="button" class="btn btn-primary" id="modalPinVideo">Sematkan</button>
        </div>
        <p class="yt-hint">Klik "Tutorial YouTube" atau "Shorts" untuk melihat contoh gerakan asli. Jika ada video favorit, tempel link-nya di atas agar bisa langsung diputar di dalam aplikasi.</p>
      </div>` : ''}

    <div class="modal-section">
      <h4>Cara Melakukan</h4>
      <ol class="modal-steps">
        ${item.howTo.map((step) => `<li>${esc(step)}</li>`).join('')}
      </ol>
    </div>

    ${item.aclNote ? `<div class="banner banner-emerald"><strong>Tips Form:</strong> ${esc(item.aclNote)}</div>` : ''}

    ${item.trackWeight ? `
      <div class="modal-section">
        <h4>Catatan Beban Terakhir (Tersimpan Otomatis)</h4>
        <div class="weight-input-row">
          <input type="text" id="modalWeightInput" value="${esc(savedWeight)}" placeholder="mis: 10 kg / lvl 4">
          <button type="button" class="btn btn-primary" id="modalSaveWeight">Simpan</button>
        </div>
      </div>` : ''}

    <div class="ex-actions" style="margin-top:16px">
      ${item.intervalPreset
        ? `<button type="button" class="btn btn-rose" id="modalStartInterval">▶ Mulai Timer Interval</button>`
        : item.holdSeconds
          ? `<button type="button" class="btn btn-primary" id="modalStartHold">⏱ ${esc(item.timerLabel || 'Mulai Timer')}</button>`
          : ''}
      ${item.restSeconds > 0
        ? `<button type="button" class="btn btn-ghost" id="modalStartRest">⏱ Istirahat ${item.restSeconds} dtk</button>`
        : ''}
    </div>
  `;

  modalBackdropEl.classList.remove('hidden');

  document.getElementById('modalPinVideo')?.addEventListener('click', () => {
    const raw = document.getElementById('modalYtInput')?.value || '';
    const ytId = extractYoutubeId(raw);
    if (!ytId) {
      showToast('Link YouTube tidak valid');
      return;
    }
    if (!state.customVideos) state.customVideos = {};
    state.customVideos[item.videoKey] = ytId;
    saveState();
    showToast('Video YouTube disematkan!');
    openExerciseModal(item);
    render();
  });

  document.getElementById('modalClearVideo')?.addEventListener('click', () => {
    if (state.customVideos && item.videoKey) {
      delete state.customVideos[item.videoKey];
      saveState();
      showToast('Pin video dihapus');
      openExerciseModal(item);
      render();
    }
  });

  document.getElementById('modalSaveWeight')?.addEventListener('click', () => {
    const val = document.getElementById('modalWeightInput').value.trim();
    state.weights[item.weightKey] = val;
    saveState();
    showToast('Catatan beban disimpan');
    render();
  });

  document.getElementById('modalStartInterval')?.addEventListener('click', () => {
    timer.startInterval(item.intervalPreset, `Interval Minggu ${state.activeWeek}`);
    closeModal();
  });
  document.getElementById('modalStartHold')?.addEventListener('click', () => {
    timer.startCountdown(item.holdSeconds, item.name);
    closeModal();
  });
  document.getElementById('modalStartRest')?.addEventListener('click', () => {
    timer.startCountdown(item.restSeconds, `Istirahat · ${item.name}`);
    closeModal();
  });
}

function closeModal() {
  modalBackdropEl.classList.add('hidden');
}

// ---------------- Tab 2: Kalender 12 Minggu ----------------
function renderCalendarTab() {
  let totalDone = 0;
  for (let w = 1; w <= 12; w++) totalDone += getWeekAttendanceCount(w);
  const totalPct = Math.round((totalDone / 72) * 100);

  const visibleWeeks = ui.calMonth === 0 ? WEEKS : WEEKS.filter((w) => w.month === ui.calMonth);
  const shortDay = { 1: 'Sen', 2: 'Sel', 3: 'Rab', 4: 'Kam', 5: 'Jum', 6: 'Long' };

  mainEl.innerHTML = `
    <div class="page-header">
      <div>
        <h1 class="page-title">Kalender 12 Minggu</h1>
        <p class="page-sub">4 Januari – 28 Maret 2027 · Ceklis kehadiran Senin–Sabtu (Tabel 6)</p>
      </div>
      <span class="pill pill-emerald">${totalDone} / 72 sesi (${totalPct}%)</span>
    </div>

    <div class="progress-track" style="margin-bottom:16px">
      <div class="progress-fill" style="width:${totalPct}%"></div>
    </div>

    <div class="filter-pills">
      ${[
        { v: 0, l: 'Semua (12 Mgg)' },
        { v: 1, l: 'Bulan 1 (Jan)' },
        { v: 2, l: 'Bulan 2 (Feb)' },
        { v: 3, l: 'Bulan 3 (Mar)' },
      ].map((f) => `<button type="button" class="filter-pill ${ui.calMonth === f.v ? 'is-active' : ''}" data-cal-month="${f.v}">${f.l}</button>`).join('')}
    </div>

    <div class="week-grid">
      ${visibleWeeks.map((w) => {
        const badgeCls = w.isDeload ? 'pill-amber' : w.isTaper ? 'pill-sky' : w.isPeak ? 'pill-rose' : 'pill-emerald';
        const wkAtt = state.attendance[`w${w.week}`] || {};
        const count = getWeekAttendanceCount(w.week);
        return `
          <article class="cal-card ${w.week === state.activeWeek ? 'is-current' : ''}">
            <div class="cal-head">
              <div>
                <h2 class="cal-week-title">Minggu ${w.week}</h2>
                <div class="cal-dates">${esc(w.dateRange)} 2027 · ${esc(w.gymRule)}</div>
              </div>
              <span class="pill ${badgeCls}">${esc(w.phase)}</span>
            </div>
            <div class="cal-lines">
              <div><strong>Rabu (Norwegian):</strong> ${esc(w.wednesday.summary)}</div>
              <div><strong>Long Run (Sab/Min):</strong> ${esc(w.saturday.summary)}</div>
              <div><strong>Minggu:</strong> ${esc(w.sunday.title)} ${w.sunday.type === '5k' ? `(${esc(w.sunday.target)})` : ''}</div>
            </div>
            <div class="att-row">
              ${[1, 2, 3, 4, 5, 6].map((d) => `
                <button type="button" class="att-cell ${wkAtt[d] ? 'is-done' : ''}" data-att-w="${w.week}" data-att-d="${d}">
                  <span>${shortDay[d]}</span>
                  <span>${wkAtt[d] ? '✓' : '○'}</span>
                </button>`).join('')}
            </div>
            <div class="cal-foot">
              <span class="pill">Total: ${count}/6</span>
              <button type="button" class="btn btn-primary" data-jump-week="${w.week}">Buka Minggu ${w.week}</button>
            </div>
          </article>`;
      }).join('')}
    </div>
  `;

  mainEl.querySelectorAll('[data-cal-month]').forEach((btn) => {
    btn.addEventListener('click', () => {
      ui.calMonth = Number(btn.dataset.calMonth);
      renderCalendarTab();
    });
  });

  mainEl.querySelectorAll('[data-att-w]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const w = Number(btn.dataset.attW);
      const d = Number(btn.dataset.attD);
      const wk = `w${w}`;
      if (!state.attendance[wk]) state.attendance[wk] = {};
      state.attendance[wk][d] = !state.attendance[wk][d];
      saveState();
      renderCalendarTab();
    });
  });

  mainEl.querySelectorAll('[data-jump-week]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.activeWeek = Number(btn.dataset.jumpWeek);
      saveState();
      setActiveTab('today');
    });
  });
}

// ---------------- Tab 3: Log Progres ----------------
function buildTrendChart(title, unit, keys, targetVal = null) {
  const pts = [];
  for (let i = 0; i <= 12; i++) {
    const val = parseFloat(String(state.progressLog[String(i)]?.[keys] ?? '').replace(',', '.'));
    if (!Number.isNaN(val)) pts.push({ i, val });
  }
  const latest = pts.length ? `${pts[pts.length - 1].val} ${unit}` : 'Belum ada data';
  const W = 280;
  const H = 96;
  const pad = 16;

  if (pts.length === 0) {
    return `
      <div class="chart-card">
        <div class="chart-head"><h4>${esc(title)}</h4><span>${esc(latest)}</span></div>
        <svg viewBox="0 0 ${W} ${H}" width="100%" aria-label="${esc(title)}">
          <line x1="${pad}" y1="${H - 18}" x2="${W - pad}" y2="${H - 18}" stroke="var(--border-strong)" stroke-dasharray="3 3"/>
          <text x="${W / 2}" y="${H / 2}" text-anchor="middle" fill="var(--text-soft)" font-size="10">Isi angka di tabel bawah untuk grafik</text>
        </svg>
      </div>`;
  }

  const vals = pts.map((p) => p.val);
  if (targetVal != null) vals.push(targetVal);
  let minV = Math.min(...vals);
  let maxV = Math.max(...vals);
  if (minV === maxV) { minV -= 1; maxV += 1; }

  const xOf = (i) => pad + (i / 12) * (W - pad * 2);
  const yOf = (v) => H - 18 - ((v - minV) / (maxV - minV)) * (H - 32);

  const linePath = pts.map((p, idx) => `${idx === 0 ? 'M' : 'L'}${xOf(p.i).toFixed(1)},${yOf(p.val).toFixed(1)}`).join(' ');
  const targetLine = targetVal != null
    ? `<line x1="${pad}" y1="${yOf(targetVal).toFixed(1)}" x2="${W - pad}" y2="${yOf(targetVal).toFixed(1)}" stroke="var(--amber)" stroke-dasharray="4 3" stroke-width="1.2"/>
       <text x="${W - pad}" y="${Math.max(10, yOf(targetVal) - 4).toFixed(1)}" text-anchor="end" fill="var(--amber-text)" font-size="8.5" font-weight="700">Target ${targetVal}</text>`
    : '';

  return `
    <div class="chart-card">
      <div class="chart-head"><h4>${esc(title)}</h4><span>${esc(latest)}</span></div>
      <svg viewBox="0 0 ${W} ${H}" width="100%" aria-label="${esc(title)}">
        <line x1="${pad}" y1="${H - 18}" x2="${W - pad}" y2="${H - 18}" stroke="var(--border)"/>
        ${targetLine}
        <path d="${linePath}" fill="none" stroke="var(--emerald)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
        ${pts.map((p) => `<circle cx="${xOf(p.i).toFixed(1)}" cy="${yOf(p.val).toFixed(1)}" r="3.5" fill="var(--emerald)"/>`).join('')}
        <text x="${pad}" y="${H - 4}" fill="var(--text-soft)" font-size="8">Awal</text>
        <text x="${W - pad}" y="${H - 4}" text-anchor="end" fill="var(--text-soft)" font-size="8">Mgg 12</text>
      </svg>
    </div>`;
}

function renderProgressTab() {
  const baseDone = BASELINE_ITEMS.filter((b) => state.baselineChecks[b.id]).length;
  const hrrDiff = ui.hrrA !== '' && ui.hrrB !== '' ? Number(ui.hrrA) - Number(ui.hrrB) : null;

  const rowsHtml = [];
  for (let i = 0; i <= 12; i++) {
    const key = String(i);
    const r = state.progressLog[key] || {};
    const isTest = i === 4 || i === 8 || i === 12;
    const label = i === 0 ? `Awal (${SUNDAY_DATES[0]})` : `Mgg ${i} (${SUNDAY_DATES[i]})`;
    const placeholder = i === 4 ? '5K 33:00–34:30' : i === 8 ? '5K 31:00–32:30' : i === 12 ? '5K 29:00–31:00' : 'HR 10 mnt';
    rowsHtml.push(`
      <tr class="${isTest ? 'is-test-row' : ''}">
        <td style="white-space:nowrap;font-weight:700">${label}</td>
        <td><input data-log-w="${key}" data-log-f="weight" value="${esc(r.weight || '')}" placeholder="kg" inputmode="decimal"></td>
        <td><input data-log-w="${key}" data-log-f="waist" value="${esc(r.waist || '')}" placeholder="cm" inputmode="decimal"></td>
        <td><input data-log-w="${key}" data-log-f="rhr" value="${esc(r.rhr || '')}" placeholder="bpm" inputmode="numeric"></td>
        <td><input data-log-w="${key}" data-log-f="balance" value="${esc(r.balance || '')}" placeholder="dtk" inputmode="numeric"></td>
        <td><input data-log-w="${key}" data-log-f="testResult" value="${esc(r.testResult || '')}" placeholder="${placeholder}" style="min-width:110px"></td>
        <td><input data-log-w="${key}" data-log-f="hrr" value="${esc(r.hrr || '')}" placeholder="bpm" inputmode="numeric"></td>
        <td>
          <select data-log-w="${key}" data-log-f="knee">
            <option value="" ${!r.knee ? 'selected' : ''}>-</option>
            <option value="H" ${r.knee === 'H' ? 'selected' : ''}>H</option>
            <option value="K" ${r.knee === 'K' ? 'selected' : ''}>K</option>
            <option value="M" ${r.knee === 'M' ? 'selected' : ''}>M</option>
          </select>
        </td>
      </tr>`);
  }

  mainEl.innerHTML = `
    <div class="page-header">
      <div>
        <h1 class="page-title">Log Progres Minggu</h1>
        <p class="page-sub">Catatan cek pagi, HRR 1 menit, keseimbangan lutut kiri, dan Tes 5 KM (Tabel 5)</p>
      </div>
    </div>

    <div class="tools-grid">
      <div class="panel" style="margin-bottom:0">
        <h3 class="panel-title">Stopwatch Keseimbangan Lutut Kiri</h3>
        <p class="panel-sub">Target 3 bulan: tahan stabil ≥ 60 detik tanpa goyang.</p>
        <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:10px">
          <div class="stopwatch-display" id="balClock">${formatTime(ui.balanceSec)}</div>
          <div class="field" style="width:120px">
            <label for="balWeek">Simpan ke</label>
            <select id="balWeek">
              <option value="0" ${ui.progressWeek === '0' ? 'selected' : ''}>Awal (3 Jan)</option>
              ${WEEKS.map((w) => `<option value="${w.week}" ${ui.progressWeek === String(w.week) ? 'selected' : ''}>Mgg ${w.week}</option>`).join('')}
            </select>
          </div>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:8px">
          <button type="button" class="btn btn-primary" id="balToggle">${ui.balanceRunning ? '⏸ Berhenti' : '▶ Mulai'}</button>
          <button type="button" class="btn btn-ghost" id="balSave">Simpan Detik</button>
          <button type="button" class="btn btn-ghost" id="balReset">Reset</button>
        </div>
      </div>

      <div class="panel" style="margin-bottom:0">
        <h3 class="panel-title">Kalkulator HRR 1 Menit</h3>
        <p class="panel-sub">HRR = HR akhir menit ke-10 (A) − HR setelah diam 1 menit (B).</p>
        <div class="hrr-grid">
          <div class="field">
            <label for="hrrA">HR Mnt ke-10 (A)</label>
            <input id="hrrA" type="number" inputmode="numeric" placeholder="mis: 158" value="${esc(ui.hrrA)}">
          </div>
          <div class="field">
            <label for="hrrB">HR +1 Mnt (B)</label>
            <input id="hrrB" type="number" inputmode="numeric" placeholder="mis: 132" value="${esc(ui.hrrB)}">
          </div>
          <div class="hrr-result" id="hrrOut">${hrrDiff !== null ? `${hrrDiff}` : '—'}</div>
        </div>
        <div style="display:flex;gap:8px;margin-top:10px;align-items:center">
          <button type="button" class="btn btn-primary" id="hrrSave">Simpan ke Baris Terpilih</button>
          <button type="button" class="btn btn-ghost" id="hrrTimerBtn">⏱ Timer 1 Mnt</button>
        </div>
      </div>
    </div>

    <div class="charts-grid">
      ${buildTrendChart('Berat Badan', 'kg', 'weight')}
      ${buildTrendChart('Lingkar Pinggang', 'cm', 'waist', 90)}
      ${buildTrendChart('Keseimbangan 1 Kaki Kiri', 'dtk', 'balance', 60)}
      ${buildTrendChart('Heart Rate Recovery (HRR 1 Mnt)', 'bpm', 'hrr')}
    </div>

    <details class="info-collapse" ${baseDone < 5 ? 'open' : ''}>
      <summary><span>Checklist Cek Awal (Baseline) — Minggu, 3 Jan 2027 (${baseDone}/5)</span><span>Lihat ▾</span></summary>
      <div class="baseline-list" style="margin-top:10px">
        ${BASELINE_ITEMS.map((b) => {
          const checked = Boolean(state.baselineChecks[b.id]);
          return `
            <button type="button" class="check-row ${checked ? 'is-done' : ''}" data-base-id="${b.id}">
              <span>${checked ? '✅' : '⬜'}</span>
              <span>${esc(b.label)}</span>
            </button>`;
        }).join('')}
      </div>
    </details>

    <div class="panel">
      <h3 class="panel-title">Tabel Cek Progres (3 Jan – 28 Mar 2027)</h3>
      <p class="panel-sub">Geser ke samping di HP untuk mengisi semua kolom. Semua input tersimpan otomatis.</p>
      <div class="log-table-wrap">
        <table class="log-table">
          <thead>
            <tr>
              <th>Mgg &amp; Tgl</th>
              <th>Berat (kg)</th>
              <th>Pinggang (cm)</th>
              <th>Nadi Bangun</th>
              <th>1 Kaki Kiri (dtk)</th>
              <th>Hasil Tes (7 km/j / 5K)</th>
              <th>HRR 1 Mnt</th>
              <th>Lutut H/K/M</th>
            </tr>
          </thead>
          <tbody>${rowsHtml.join('')}</tbody>
        </table>
      </div>
    </div>
  `;

  // Balance stopwatch listeners
  document.getElementById('balWeek')?.addEventListener('change', (e) => { ui.progressWeek = e.target.value; });
  document.getElementById('balToggle')?.addEventListener('click', toggleBalanceStopwatch);
  document.getElementById('balReset')?.addEventListener('click', () => {
    stopBalanceStopwatch();
    ui.balanceSec = 0;
    renderProgressTab();
  });
  document.getElementById('balSave')?.addEventListener('click', () => {
    const sec = Math.round(ui.balanceSec);
    const wk = ui.progressWeek;
    if (!state.progressLog[wk]) state.progressLog[wk] = {};
    state.progressLog[wk].balance = String(sec);
    saveState();
    showToast(`Keseimbangan ${sec} dtk disimpan ke ${wk === '0' ? 'Awal' : `Mgg ${wk}`}`);
    renderProgressTab();
  });

  // HRR calculator listeners
  const updateHrrPreview = () => {
    const out = document.getElementById('hrrOut');
    if (ui.hrrA !== '' && ui.hrrB !== '') out.textContent = String(Number(ui.hrrA) - Number(ui.hrrB));
    else out.textContent = '—';
  };
  document.getElementById('hrrA')?.addEventListener('input', (e) => { ui.hrrA = e.target.value; updateHrrPreview(); });
  document.getElementById('hrrB')?.addEventListener('input', (e) => { ui.hrrB = e.target.value; updateHrrPreview(); });
  document.getElementById('hrrTimerBtn')?.addEventListener('click', () => timer.startCountdown(60, 'Tunggu 1 Mnt (Cek HR B)'));
  document.getElementById('hrrSave')?.addEventListener('click', () => {
    if (ui.hrrA === '' || ui.hrrB === '') { showToast('Isi angka A dan B dulu'); return; }
    const wk = ui.progressWeek;
    const diff = Number(ui.hrrA) - Number(ui.hrrB);
    if (!state.progressLog[wk]) state.progressLog[wk] = {};
    state.progressLog[wk].hrr = String(diff);
    state.progressLog[wk].hr10 = ui.hrrA;
    state.progressLog[wk].hr1 = ui.hrrB;
    if (!state.progressLog[wk].testResult) state.progressLog[wk].testResult = `HR10: ${ui.hrrA}`;
    saveState();
    showToast(`HRR ${diff} bpm disimpan ke ${wk === '0' ? 'Awal' : `Mgg ${wk}`}`);
    renderProgressTab();
  });

  // Baseline checks
  mainEl.querySelectorAll('[data-base-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.baseId;
      state.baselineChecks[id] = !state.baselineChecks[id];
      saveState();
      renderProgressTab();
    });
  });

  // Table inline editing
  mainEl.querySelectorAll('[data-log-w]').forEach((el) => {
    el.addEventListener('change', () => {
      const w = el.dataset.logW;
      const f = el.dataset.logF;
      if (!state.progressLog[w]) state.progressLog[w] = {};
      state.progressLog[w][f] = el.value.trim();
      if (f === 'knee' && el.value) state.kneeStatus[`w${w}`] = el.value;
      saveState();
      showToast('Data progres tersimpan');
      if (['weight', 'waist', 'balance', 'hrr'].includes(f)) renderProgressTab();
    });
  });
}

function toggleBalanceStopwatch() {
  if (ui.balanceRunning) {
    stopBalanceStopwatch();
  } else {
    ui.balanceRunning = true;
    ui.balanceStart = performance.now() - ui.balanceSec * 1000;
    const tick = (now) => {
      if (!ui.balanceRunning) return;
      ui.balanceSec = (now - ui.balanceStart) / 1000;
      const el = document.getElementById('balClock');
      if (el) el.textContent = formatTime(ui.balanceSec);
      ui.balanceRaf = requestAnimationFrame(tick);
    };
    ui.balanceRaf = requestAnimationFrame(tick);
  }
  const btn = document.getElementById('balToggle');
  if (btn) btn.textContent = ui.balanceRunning ? '⏸ Berhenti' : '▶ Mulai';
}

function stopBalanceStopwatch() {
  ui.balanceRunning = false;
  if (ui.balanceRaf) {
    cancelAnimationFrame(ui.balanceRaf);
    ui.balanceRaf = null;
  }
}

// ---------------- Tab 4: Panduan & Pengaturan ----------------
function renderGuideTab() {
  if (!state.nutritionChecks[todayKey]) state.nutritionChecks[todayKey] = {};
  const todayNut = state.nutritionChecks[todayKey];

  mainEl.innerHTML = `
    <div class="page-header">
      <div>
        <h1 class="page-title">Panduan &amp; Pengaturan</h1>
        <p class="page-sub">${esc(PROGRAM_META.subtitle)}</p>
      </div>
      <a class="btn btn-ghost" href="${PROGRAM_META.docUrl}" target="_blank" rel="noopener">Buka Google Doc ↗</a>
    </div>

    <div class="panel">
      <h3 class="panel-title">Patokan Zona Latihan &amp; Tes Bicara (Tabel 2)</h3>
      ${HR_ZONES.map((z) => `
        <div class="zone-card ${z.color === 'emerald' ? '' : z.color}">
          <h4>${esc(z.name)} — ${esc(z.hrRange)} (RPE ${esc(z.rpe)})</h4>
          <p><strong>Hari:</strong> ${esc(z.days)}<br>${esc(z.talkTest)}</p>
        </div>`).join('')}
      <div class="banner banner-sky" style="margin-top:12px">
        <span><strong>Aturan Jam Latihan Siang (11.00–14.00 WIB):</strong> Aman di dalam gym/treadmill ber-AC. Khusus lari jalan raya (road) Sabtu/Minggu, geser ke pagi <strong>06.00–07.30 WIB</strong> agar bebas panas terik &amp; dehidrasi.</span>
      </div>
    </div>

    <div class="panel">
      <h3 class="panel-title">Checklist 4 Kebiasaan Nutrisi Gratis (Hari Ini)</h3>
      <p class="panel-sub">Tanpa suplemen atau anggaran diet khusus — centang setiap hari.</p>
      <div class="baseline-list">
        ${NUTRITION_HABITS.map((n) => {
          const done = Boolean(todayNut[n.id]);
          return `
            <button type="button" class="check-row ${done ? 'is-done' : ''}" data-nut-id="${n.id}" style="text-align:left">
              <span>${done ? '✅' : '⬜'}</span>
              <span><strong>${esc(n.title)}</strong><br><small style="color:var(--text-muted)">${esc(n.detail)}</small></span>
            </button>`;
        }).join('')}
      </div>
    </div>

    <div class="panel">
      <h3 class="panel-title">Profil Awal &amp; Target 3 Bulan (Tabel 1)</h3>
      <div class="profile-grid">
        ${USER_PROFILE.map((p) => `
          <div class="profile-item">
            <div class="p-label">${esc(p.label)}</div>
            <div class="p-val">${esc(p.value)}</div>
          </div>`).join('')}
      </div>
    </div>

    <details class="info-collapse" style="margin-bottom:16px">
      <summary><span>Catatan Keamanan Lutut &amp; Gerakan yang Dihindari</span><span>Lihat ▾</span></summary>
      <div style="margin-top:12px">
        ${ACL_TRAFFIC_LIGHT.map((a) => `
          <div class="zone-card ${a.color === 'emerald' ? '' : a.color}">
            <h4>${esc(a.title)}</h4>
            <p><strong>Gejala:</strong> ${esc(a.symptoms)}<br><strong>Tindakan:</strong> ${esc(a.action)}</p>
          </div>`).join('')}
        <h4 style="margin:14px 0 4px;font-size:0.86rem">4 Gerakan yang Sebaiknya Dihindari</h4>
        <ul class="avoid-list">
          ${AVOIDED_MOVEMENTS.map((m) => `<li>${esc(m)}</li>`).join('')}
        </ul>
      </div>
    </details>

    <div class="panel">
      <h3 class="panel-title">Pengaturan &amp; Backup Data</h3>
      <p class="panel-sub">Status sinkronisasi: <strong>${ui.syncMode === 'synced' ? 'Tersambung ke Server Pribadi (data/progress.json)' : 'Mode Browser Lokal (localStorage)'}</strong>.</p>
      <div class="settings-actions">
        <button type="button" class="btn btn-ghost" id="btnToggleTheme">Ganti Tema (${state.theme === 'dark' ? 'Terang' : 'Gelap'})</button>
        <button type="button" class="btn btn-primary" id="btnExport">Ekspor Backup JSON</button>
        <label class="btn btn-ghost" style="cursor:pointer">
          Impor JSON
          <input type="file" id="inputImport" accept="application/json" hidden>
        </label>
        <button type="button" class="btn btn-danger" id="btnResetDay">Reset Hari Ini</button>
        <button type="button" class="btn btn-danger" id="btnResetAll">Reset Semua Data</button>
      </div>
    </div>
  `;

  mainEl.querySelectorAll('[data-nut-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.nutId;
      if (!state.nutritionChecks[todayKey]) state.nutritionChecks[todayKey] = {};
      state.nutritionChecks[todayKey][id] = !state.nutritionChecks[todayKey][id];
      saveState();
      renderGuideTab();
    });
  });

  document.getElementById('btnToggleTheme')?.addEventListener('click', () => {
    toggleTheme();
    renderGuideTab();
  });

  document.getElementById('btnExport')?.addEventListener('click', () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `my-gym-backup-${todayKey}.json`;
    a.click();
    URL.revokeObjectURL(a.href);
    showToast('Backup JSON diunduh');
  });

  document.getElementById('inputImport')?.addEventListener('change', async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const parsed = JSON.parse(await file.text());
      state = { ...DEFAULT_STATE(), ...parsed };
      applyTheme(state.theme);
      saveState();
      showToast('Data backup berhasil diimpor');
      render();
    } catch {
      showToast('File JSON tidak valid');
    }
  });

  document.getElementById('btnResetDay')?.addEventListener('click', () => {
    if (!confirm(`Reset ceklis Minggu ${state.activeWeek} hari terpilih?`)) return;
    delete state.workoutChecks[getDayKey(state.activeWeek, ui.selectedDay)];
    syncDayAttendance(state.activeWeek, ui.selectedDay);
    saveState();
    showToast('Ceklis hari ini direset');
    render();
  });

  document.getElementById('btnResetAll')?.addEventListener('click', () => {
    if (!confirm('Hapus SEMUA progres, catatan beban, dan log mingguan?')) return;
    state = DEFAULT_STATE();
    saveState();
    showToast('Semua data direset');
    render();
  });
}

// ---------------- Floating Timer Renderer ----------------
function renderTimerBar(snap) {
  if (!timerBarEl) return;
  if (!snap.active) {
    timerBarEl.classList.add('hidden');
    timerBarEl.classList.remove('is-work', 'is-rest', 'is-done');
    return;
  }
  timerBarEl.classList.remove('hidden', 'is-work', 'is-rest', 'is-done');

  let sub = snap.label;
  let clock = formatTime(snap.mode === 'stopwatch' ? snap.elapsed : snap.remaining);
  if (snap.done) {
    timerBarEl.classList.add('is-done');
    sub = `${snap.label} — Selesai!`;
  } else if (snap.mode === 'interval' && snap.interval) {
    const iv = snap.interval;
    const isWork = iv.phase === 'work';
    timerBarEl.classList.add(isWork ? 'is-work' : 'is-rest');
    sub = `Ronde ${iv.round}/${iv.reps} · ${isWork ? `CEPAT (${iv.speedLabel})` : `JALAN (${iv.restSpeedLabel})`}`;
  }

  timerBarEl.innerHTML = `
    <div class="timer-main">
      <div class="timer-clock">${clock}</div>
      <div class="timer-info">
        <span class="timer-label">${snap.mode === 'interval' ? (snap.interval?.phase === 'work' ? 'FASE CEPAT 🔥' : 'FASE JALAN 🚶') : esc(snap.label)}</span>
        <span class="timer-sub">${esc(sub)}</span>
      </div>
    </div>
    <div class="timer-controls">
      ${!snap.done && snap.mode !== 'stopwatch' ? `<button type="button" class="btn btn-ghost" id="tmAdd15">+15d</button>` : ''}
      ${!snap.done && snap.mode === 'interval' ? `<button type="button" class="btn btn-ghost" id="tmSkip">Skip ⏭</button>` : ''}
      ${!snap.done ? `<button type="button" class="btn btn-primary" id="tmPause">${snap.paused ? 'Lanjut' : 'Jeda'}</button>` : ''}
      <button type="button" class="btn btn-ghost" id="tmClose" aria-label="Tutup timer">✕</button>
    </div>
  `;

  document.getElementById('tmAdd15')?.addEventListener('click', () => timer.addSeconds(15));
  document.getElementById('tmSkip')?.addEventListener('click', () => timer.skipPhase());
  document.getElementById('tmPause')?.addEventListener('click', () => timer.togglePause());
  document.getElementById('tmClose')?.addEventListener('click', () => timer.reset());
}

// ---------------- Boot ----------------
applyTheme(state.theme);

document.querySelectorAll('[data-tab]').forEach((btn) => {
  btn.addEventListener('click', () => setActiveTab(btn.dataset.tab));
});

document.getElementById('themeToggleSide')?.addEventListener('click', toggleTheme);
document.getElementById('themeToggleMobile')?.addEventListener('click', toggleTheme);
document.getElementById('modalClose')?.addEventListener('click', closeModal);
modalBackdropEl.addEventListener('click', (e) => {
  if (e.target === modalBackdropEl) closeModal();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !modalBackdropEl.classList.contains('hidden')) closeModal();
});

render();
initServerSync();

if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('./sw.js').catch(() => {});
}

