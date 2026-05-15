'use strict';

// ── Schedule data ──────────────────────────────────────────────────────────────

const SCHEDULE = [
  {
    id: 'block-530',
    time: '5:30 AM',
    label: 'Wake Up',
    emoji: '🌅',
    color: '#FF9F0A',
    items: [
      { id: 's1', text: 'Thorne Basic Nutrients 2/Day', detail: '1 capsule with water' },
      { id: 's2', text: 'VEV D3 K2', detail: '1 softgel with water' },
      { id: 's3', text: 'Ashwagandha KSM-66', detail: '1 capsule with water' },
      { id: 's4', text: 'Acacia fiber', detail: '1 tsp stirred in water' },
    ],
  },
  {
    id: 'block-1100',
    time: '11:00 AM',
    label: 'Pre-workout',
    emoji: '🥤',
    color: '#30D158',
    items: [
      { id: 's5', text: 'Pre-workout smoothie', detail: 'Whey + berries + sweet potato powder + pumpkin seeds' },
      { id: 's6', text: 'Creatine', detail: '5g stirred in smoothie' },
      { id: 's7', text: 'Vitamin C powder', detail: '½ tsp in smoothie' },
    ],
  },
  {
    id: 'block-1330',
    time: '1:30 PM',
    label: 'Train',
    emoji: '💪',
    color: '#0A84FF',
    items: [
      { id: 's8', text: 'Workout', detail: 'Log in Strong app' },
    ],
  },
  {
    id: 'block-1500',
    time: '3:00 PM',
    label: 'Post-workout',
    emoji: '🍖',
    color: '#FF453A',
    items: [
      { id: 's9',  text: 'Meal 2', detail: '8–10oz beef or primal blend + ghee + cheese + beans + sweet potato powder' },
      { id: 's10', text: 'Thorne Basic Nutrients 2/Day', detail: '2nd capsule with meal' },
      { id: 's11', text: 'DIM + Curcumin', detail: '1 capsule with meal' },
      { id: 's12', text: 'Magnesium', detail: 'First dose with meal' },
    ],
  },
  {
    id: 'block-1830',
    time: '6:30 PM',
    label: 'Dinner',
    emoji: '🌙',
    color: '#BF5AF2',
    items: [
      { id: 's13', text: 'Meal 3', detail: '8–10oz pork or taco beef + ghee + cheese + pumpkin seeds' },
      { id: 's14', text: 'Acacia fiber', detail: '1 tsp in water' },
    ],
  },
  {
    id: 'block-2100',
    time: '9:00 PM',
    label: 'Wind Down',
    emoji: '😴',
    color: '#636366',
    items: [
      { id: 's15', text: 'Melatonin', detail: '0.5–1mg, 30 min before sleep' },
      { id: 's16', text: 'Magnesium', detail: 'Second dose before bed' },
    ],
  },
];

const TOTAL_ITEMS = SCHEDULE.reduce((n, b) => n + b.items.length, 0);

const NOTIFICATIONS = [
  { time: [5, 30],  title: '🌅 Wake Up',       body: 'Supplements + Acacia Fiber' },
  { time: [6, 0],   title: '💧 Hydration',      body: 'Time to fill your Hydro Flask' },
  { time: [8, 0],   title: '💧 Hydration',      body: 'Time to fill your Hydro Flask' },
  { time: [10, 0],  title: '💧 Hydration',      body: 'Time to fill your Hydro Flask' },
  { time: [11, 0],  title: '🥤 Pre-workout',    body: 'Smoothie + Creatine + Vitamin C' },
  { time: [12, 0],  title: '💧 Hydration',      body: 'Time to fill your Hydro Flask' },
  { time: [13, 30], title: '💪 Time to Train',  body: 'Open the Strong app' },
  { time: [14, 0],  title: '💧 Hydration',      body: 'Time to fill your Hydro Flask' },
  { time: [15, 0],  title: '🍖 Post-workout',   body: 'Meal 2 + Supplements' },
  { time: [16, 0],  title: '💧 Hydration',      body: 'Time to fill your Hydro Flask' },
  { time: [18, 0],  title: '💧 Hydration',      body: 'Time to fill your Hydro Flask' },
  { time: [18, 30], title: '🌙 Dinner Time',    body: 'Meal 3 + Acacia Fiber' },
  { time: [20, 0],  title: '💧 Hydration',      body: 'Time to fill your Hydro Flask' },
  { time: [21, 0],  title: '😴 Wind Down',      body: 'Melatonin + Magnesium' },
];

const WATER_FLASKS   = 6;
const OZ_PER_FLASK   = 21;
const WATER_GOAL_OZ  = 126;

// ── State ──────────────────────────────────────────────────────────────────────

let state = { date: '', checked: {}, water: 0 };

function todayStr() {
  return new Date().toISOString().slice(0, 10);
}

function loadState() {
  try {
    const raw = JSON.parse(localStorage.getItem('wellness-state') || '{}');
    const today = todayStr();
    state = raw.date === today
      ? { date: today, checked: raw.checked || {}, water: raw.water || 0 }
      : { date: today, checked: {}, water: 0 };
  } catch {
    state = { date: todayStr(), checked: {}, water: 0 };
  }
}

function saveState() {
  localStorage.setItem('wellness-state', JSON.stringify(state));
}

// ── Rendering ──────────────────────────────────────────────────────────────────

function renderSchedule() {
  document.getElementById('schedule-blocks').innerHTML = SCHEDULE.map(block => `
    <section class="block-card" style="--block-color:${block.color}">
      <div class="block-header">
        <span class="block-time">${block.time}</span>
        <span class="block-label">${block.emoji} ${block.label}</span>
      </div>
      <ul class="block-items">
        ${block.items.map(item => `
          <li class="check-item${state.checked[item.id] ? ' checked' : ''}" data-id="${item.id}">
            <button class="check-btn" aria-label="Toggle ${item.text}" aria-checked="${!!state.checked[item.id]}">
              <svg viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="2">
                <circle class="check-ring" cx="14" cy="14" r="11"/>
                <path class="check-mark" d="M9 14l3.5 3.5L19 10"
                      stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </button>
            <div class="item-text">
              <span class="item-name">${item.text}</span>
              <span class="item-detail">${item.detail}</span>
            </div>
          </li>
        `).join('')}
      </ul>
    </section>
  `).join('');

  document.getElementById('schedule-blocks').querySelectorAll('.check-item').forEach(el => {
    el.addEventListener('click', () => toggleItem(el.dataset.id, el));
  });
}

function renderWater() {
  const row = document.getElementById('flask-row');
  row.innerHTML = '';
  for (let i = 0; i < WATER_FLASKS; i++) {
    const filled = i < state.water;
    const btn = document.createElement('button');
    btn.className = 'flask-btn' + (filled ? ' filled' : '');
    btn.setAttribute('aria-label', `Flask ${i + 1} of ${WATER_FLASKS}`);
    btn.setAttribute('aria-pressed', filled ? 'true' : 'false');
    btn.innerHTML = flaskSVG(filled);
    btn.addEventListener('click', () => toggleWater(i));
    row.appendChild(btn);
  }
  updateWaterStats();
}

function flaskSVG(filled) {
  const waterFill = filled ? '#0A84FF' : 'none';
  const stroke = 'currentColor';
  return `<svg viewBox="0 0 36 54" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="11" y="1" width="14" height="5" rx="2.5" fill="${stroke}" opacity="0.7"/>
    <path d="M11 6 L25 6 L25 9 L29 16 L29 47 Q29 52 24 52 L12 52 Q7 52 7 47 L7 16 L11 9 Z"
          fill="${waterFill}" stroke="${stroke}" stroke-width="1.8" stroke-linejoin="round" opacity="${filled ? 1 : 0.35}"/>
    ${filled ? `<path d="M7 30 Q13 27 18 30 Q23 33 29 30" stroke="rgba(255,255,255,0.2)" stroke-width="1.2" fill="none"/>` : ''}
  </svg>`;
}

function updateWaterStats() {
  const oz = state.water * OZ_PER_FLASK;
  document.getElementById('water-label').textContent = `${oz} / ${WATER_GOAL_OZ} oz`;
  document.getElementById('water-bar-fill').style.width = `${(state.water / WATER_FLASKS) * 100}%`;
}

function updateProgress() {
  const done = Object.values(state.checked).filter(Boolean).length;
  const badge = document.getElementById('progress-badge');
  if (done === 0) {
    badge.classList.add('hidden');
    badge.classList.remove('complete');
    return;
  }
  badge.classList.remove('hidden');
  badge.textContent = `${done} / ${TOTAL_ITEMS}`;
  badge.classList.toggle('complete', done === TOTAL_ITEMS);
}

// ── Interactions ───────────────────────────────────────────────────────────────

function toggleItem(id, el) {
  state.checked[id] = !state.checked[id];
  saveState();
  el.classList.toggle('checked', state.checked[id]);
  el.querySelector('.check-btn').setAttribute('aria-checked', String(!!state.checked[id]));
  updateProgress();
}

function toggleWater(index) {
  // Tap filled flask → unfill back to that index; tap empty → fill up to it
  state.water = index < state.water ? index : index + 1;
  saveState();
  renderWater();
}

// ── Tabs ───────────────────────────────────────────────────────────────────────

const PANEL_TITLES = { schedule: 'Today', meals: 'Meals', supplements: 'Supplements' };

function initTabs() {
  document.querySelectorAll('.tab').forEach(tab => {
    tab.addEventListener('click', () => switchTab(tab.dataset.panel));
  });
}

function switchTab(name) {
  document.querySelectorAll('.tab').forEach(t =>
    t.classList.toggle('active', t.dataset.panel === name)
  );
  document.querySelectorAll('.panel').forEach(p =>
    p.classList.toggle('active', p.id === `panel-${name}`)
  );
  document.getElementById('header-title').textContent = PANEL_TITLES[name] || name;
  const badge = document.getElementById('progress-badge');
  badge.style.visibility = name === 'schedule' ? '' : 'hidden';
}

// ── Meals content ──────────────────────────────────────────────────────────────

function renderMeals() {
  document.getElementById('meals-content').innerHTML = `
    <div class="macro-card">
      <div class="macro-grid">
        <div class="macro-item"><span class="macro-val">2,300</span><span class="macro-lbl">Calories</span></div>
        <div class="macro-item"><span class="macro-val">175g</span><span class="macro-lbl">Protein</span></div>
        <div class="macro-item"><span class="macro-val">120g</span><span class="macro-lbl">Fat</span></div>
        <div class="macro-item"><span class="macro-val">90g</span><span class="macro-lbl">Carbs</span></div>
      </div>
    </div>

    <div class="meal-card">
      <div class="meal-head">
        <span class="meal-time-tag">11:00 AM</span>
        <h3 class="meal-title">Meal 1 — Pre-workout Smoothie</h3>
      </div>
      <ul class="ingredient-list">
        <li><span>Rival Whey — 1 scoop</span><span class="ing-detail">25g protein · 120 cal</span></li>
        <li><span>Frozen berry medley — ½–1 cup</span><span class="ing-detail">70 cal · 17g carbs</span></li>
        <li><span>Purple sweet potato powder — 1 tbsp</span><span class="ing-detail">35 cal · 8g carbs</span></li>
        <li><span>Pumpkin seeds — 2 tbsp</span><span class="ing-detail">100 cal · 5g protein</span></li>
        <li><span>Creatine — 5g</span></li>
        <li><span>Vitamin C powder — ½ tsp</span></li>
      </ul>
    </div>

    <div class="meal-card">
      <div class="meal-head">
        <span class="meal-time-tag">3:00 PM</span>
        <h3 class="meal-title">Meal 2 — Post-workout</h3>
      </div>
      <ul class="ingredient-list">
        <li><span>Ground beef or primal blend — 8–10oz</span><span class="ing-detail">in 1.5 tbsp ghee</span></li>
        <li><span>Refried beans — ½ cup</span><span class="ing-detail">100 cal · 17g carbs</span></li>
        <li><span>Shredded cheese — 2 tbsp</span></li>
        <li><span>Purple sweet potato powder — 2 tbsp</span><span class="ing-detail">70 cal · 16g carbs</span></li>
      </ul>
    </div>

    <div class="meal-card">
      <div class="meal-head">
        <span class="meal-time-tag">6:30 PM</span>
        <h3 class="meal-title">Meal 3 — Dinner</h3>
      </div>
      <ul class="ingredient-list">
        <li><span>Ground pork or taco beef — 8–10oz</span><span class="ing-detail">in 1.5 tbsp ghee</span></li>
        <li><span>Shredded cheese — 3 tbsp</span></li>
        <li><span>Pumpkin seeds — 3 tbsp</span></li>
        <li><span>Acacia fiber — 1 tsp in water</span></li>
      </ul>
    </div>
  `;
}

// ── Supplements content ────────────────────────────────────────────────────────

function renderSupplements() {
  const groups = [
    {
      time: '5:30 AM — Morning',
      color: '#FF9F0A',
      items: [
        { name: 'Thorne Basic Nutrients 2/Day', dose: '1 capsule with water' },
        { name: 'VEV D3 K2',                   dose: '1 softgel with water' },
        { name: 'Ashwagandha KSM-66',           dose: '1 capsule (600mg) with water' },
        { name: 'Acacia Fiber',                 dose: '1 tsp stirred in water' },
      ],
    },
    {
      time: '11:00 AM — Pre-workout',
      color: '#30D158',
      items: [
        { name: 'Creatine',         dose: '5g stirred in smoothie' },
        { name: 'Vitamin C Powder', dose: '½ tsp (500mg) in smoothie' },
      ],
    },
    {
      time: '3:00 PM — Post-workout',
      color: '#FF453A',
      items: [
        { name: 'Thorne Basic Nutrients 2/Day', dose: '2nd capsule with meal' },
        { name: 'DIM + Curcumin',               dose: '1 capsule with meal' },
        { name: 'Magnesium',                    dose: 'First dose with meal' },
      ],
    },
    {
      time: '9:00 PM — Before Bed',
      color: '#636366',
      items: [
        { name: 'Melatonin', dose: '0.5–1mg, 30 min before sleep' },
        { name: 'Magnesium', dose: 'Second dose before bed' },
      ],
    },
  ];

  document.getElementById('supplements-content').innerHTML = groups.map(g => `
    <div class="supp-card" style="--group-color:${g.color}">
      <div class="supp-time">${g.time}</div>
      <ul class="supp-list">
        ${g.items.map(item => `
          <li>
            <span class="supp-name">${item.name}</span>
            <span class="supp-dose">${item.dose}</span>
          </li>
        `).join('')}
      </ul>
    </div>
  `).join('');
}

// ── Notifications ──────────────────────────────────────────────────────────────

// Set this to your Worker URL after running worker/deploy.ps1
// e.g. 'https://wellness-push.yourname.workers.dev'
const WORKER_URL = 'https://wellness-push.andrewmanzano88.workers.dev';

const VAPID_PUBLIC_KEY = 'BGD_3_tAyIw4DXWK5-Z-eRL0z6F1ou_FJskJ72gqTKv5J5R7bJjLr86MdmCvu7HjPG_lt9fNCBGiFisIrE-ahvM';

let _notifTimers = [];

function initNotifications() {
  if (!('Notification' in window)) return;

  if (Notification.permission === 'granted') {
    subscribeToPush();
    scheduleNotifications();
    return;
  }

  if (Notification.permission === 'default' && !localStorage.getItem('wellness-notif-dismissed')) {
    const bar = document.getElementById('notif-bar');
    bar.classList.remove('hidden');

    document.getElementById('btn-notif-allow').addEventListener('click', async () => {
      bar.classList.add('hidden');
      const perm = await Notification.requestPermission();
      if (perm === 'granted') {
        await subscribeToPush();
        scheduleNotifications();
      }
    });

    document.getElementById('btn-notif-close').addEventListener('click', () => {
      bar.classList.add('hidden');
      localStorage.setItem('wellness-notif-dismissed', '1');
    });
  }
}

// Register a Web Push subscription and send it to the Worker
async function subscribeToPush() {
  if (!WORKER_URL || !('serviceWorker' in navigator) || !('PushManager' in window)) return;
  try {
    const reg = await navigator.serviceWorker.ready;
    let sub = await reg.pushManager.getSubscription();
    if (!sub) {
      const keyBytes = urlBase64ToUint8Array(VAPID_PUBLIC_KEY);
      sub = await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: keyBytes });
    }
    await fetch(`${WORKER_URL}/subscribe`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(sub),
    });
  } catch (e) {
    console.warn('Push subscribe failed:', e);
  }
}

function urlBase64ToUint8Array(base64String) {
  const padding = '='.repeat((4 - base64String.length % 4) % 4);
  const base64 = (base64String + padding).replace(/-/g, '+').replace(/_/g, '/');
  const raw = atob(base64);
  return Uint8Array.from(raw, c => c.charCodeAt(0));
}

// Fallback: schedule in-app notifications for when the app is open
function scheduleNotifications() {
  if (Notification.permission !== 'granted') return;
  _notifTimers.forEach(clearTimeout);
  _notifTimers = [];

  const now = Date.now();
  const startOfDay = new Date();
  startOfDay.setHours(0, 0, 0, 0);

  NOTIFICATIONS.forEach(({ time: [h, m], title, body }) => {
    const fireAt = new Date(startOfDay);
    fireAt.setHours(h, m, 0, 0);
    const delay = fireAt.getTime() - now;
    if (delay > 0) {
      _notifTimers.push(setTimeout(() => fireNotification(title, body), delay));
    }
  });
}

async function fireNotification(title, body) {
  try {
    const reg = await navigator.serviceWorker.ready;
    reg.showNotification(title, {
      body,
      icon: '/icons/icon.svg',
      badge: '/icons/icon.svg',
      vibrate: [180, 80, 180],
      tag: title,
      renotify: true,
    });
  } catch {
    new Notification(title, { body });
  }
}

// ── Midnight reset ─────────────────────────────────────────────────────────────

function scheduleMidnightReset() {
  const now = new Date();
  const tomorrow = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
  const delay = tomorrow.getTime() - now.getTime() + 500;

  setTimeout(() => {
    state = { date: todayStr(), checked: {}, water: 0 };
    saveState();
    renderSchedule();
    renderWater();
    updateProgress();
    scheduleNotifications();
    scheduleMidnightReset();
  }, delay);
}

// ── Service Worker ─────────────────────────────────────────────────────────────

async function registerSW() {
  if (!('serviceWorker' in navigator)) return;
  try {
    await navigator.serviceWorker.register('/sw.js');
  } catch (e) {
    console.warn('SW registration failed:', e);
  }
}

// ── Init ───────────────────────────────────────────────────────────────────────

async function init() {
  loadState();
  renderSchedule();
  renderWater();
  renderMeals();
  renderSupplements();
  updateProgress();
  initTabs();
  scheduleMidnightReset();
  await registerSW();
  initNotifications();
}

document.addEventListener('DOMContentLoaded', init);

document.addEventListener('visibilitychange', () => {
  if (!document.hidden) scheduleNotifications();
});
