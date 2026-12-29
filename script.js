/* Bradford Prayer Times – Vanilla JS
   Row = 11 values: [FajrS,FajrI,Sunrise,DhuhrS,DhuhrI,AsrS,AsrI,MaghribS,MaghribI,IshaS,IshaI] */
const $ = s => document.querySelector(s);
const pad = n => String(n).padStart(2, '0');
const PR = ['fajr', 'dhuhr', 'asr', 'maghrib', 'isha'];
const IQ = { fajr: 1, dhuhr: 4, asr: 6, maghrib: 8, isha: 10 };
const ST = { fajr: 0, dhuhr: 3, asr: 5, maghrib: 7, isha: 9 };
const HEAD = ['Fajr S', 'Fajr Iqama', 'Sunrise', 'Dhuhr S', 'Dhuhr Iqama', 'Asr S', 'Asr Iqama', 'Maghrib S', 'Maghrib Iqama', 'Isha S', 'Isha Iqama'];
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const OK = t => /^([01]\d|2[0-3]):[0-5]\d$/.test(t);
const hm = s => s.slice(0, 2) + ':' + s.slice(2);

/* دالة لعرض التنبيهات للمستخدم بشكل أنيق بدون استخدام alert */
let toastTimer = null;
function showToast(msg, duration = 4000) {
  const t = $('#toast');
  if (!t) return;
  t.textContent = msg;
  t.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { t.hidden = true; }, duration);
}

/* ---------- جدول ديسمبر 2026 ---------- */
const DECEMBER_2026 = {
  1:['05:52','07:00','07:58','11:56','13:00','13:34','14:45','15:51','15:56','18:00','19:00'],
  2:['05:53','07:00','07:59','11:56','13:00','13:33','14:45','15:51','15:56','17:59','19:00'],
  3:['05:54','07:00','08:01','11:57','13:00','13:33','14:45','15:50','15:55','17:59','19:00'],
  4:['05:56','07:00','08:02','11:57','13:00','13:32','14:45','15:49','15:54','17:59','19:00'],
  5:['05:57','07:00','08:03','11:58','13:00','13:32','14:45','15:48','15:53','17:58','19:00'],
  6:['05:58','07:00','08:05','11:58','13:00','13:32','14:45','15:48','15:53','17:58','19:00'],
  7:['05:59','07:00','08:06','11:58','13:00','13:32','14:45','15:47','15:52','17:58','19:00'],
  8:['06:00','07:00','08:07','11:59','13:00','13:31','14:45','15:47','15:52','17:58','19:00'],
  9:['06:01','07:00','08:08','11:59','13:00','13:31','14:45','15:47','15:52','17:58','19:00'],
  10:['06:02','07:00','08:10','12:00','13:00','13:31','14:45','15:47','15:52','17:58','19:00'],
  11:['06:03','07:00','08:11','12:00','13:00','13:31','14:45','15:46','15:51','17:58','19:00'],
  12:['06:04','07:00','08:12','12:01','13:00','13:31','14:45','15:46','15:51','17:58','19:00'],
  13:['06:04','07:00','08:13','12:01','13:00','13:31','14:45','15:46','15:51','17:58','19:00'],
  14:['06:05','07:00','08:14','12:02','13:00','13:32','14:45','15:46','15:51','17:58','19:00'],
  15:['06:06','07:30','08:15','12:02','13:00','13:32','14:45','15:46','15:51','17:58','19:00'],
  16:['06:07','07:30','08:15','12:03','13:00','13:32','14:45','15:46','15:51','17:58','19:00'],
  17:['06:08','07:30','08:16','12:03','13:00','13:32','14:45','15:46','15:51','17:59','19:00'],
  18:['06:08','07:30','08:17','12:04','13:00','13:33','14:45','15:47','15:52','17:59','19:00'],
  19:['06:09','07:30','08:18','12:04','13:00','13:33','14:45','15:47','15:52','17:59','19:00'],
  20:['06:09','07:30','08:18','12:05','13:00','13:33','14:45','15:48','15:53','18:00','19:00'],
  21:['06:10','07:30','08:19','12:05','13:00','13:34','14:45','15:48','15:53','18:00','19:00'],
  22:['06:10','07:30','08:19','12:06','13:00','13:34','14:45','15:49','15:54','18:01','19:00'],
  23:['06:11','07:30','08:20','12:06','13:00','13:35','14:45','15:49','15:54','18:01','19:00'],
  24:['06:11','07:30','08:20','12:07','13:00','13:35','14:45','15:50','15:55','18:02','19:00'],
  25:['06:12','07:30','08:20','12:07','13:00','13:36','14:45','15:50','15:55','18:02','19:00'],
  26:['06:12','07:30','08:21','12:08','13:00','13:37','14:45','15:51','15:56','18:03','19:00'],
  27:['06:12','07:30','08:21','12:08','13:00','13:37','14:45','15:52','15:57','18:04','19:00'],
  28:['06:13','07:30','08:21','12:09','13:00','13:38','14:45','15:53','15:58','18:05','19:00'],
  29:['06:13','07:30','08:21','12:09','13:00','13:39','14:45','15:54','15:59','18:05','19:00'],
  30:['06:13','07:30','08:21','12:10','13:00','13:40','14:45','15:55','16:00','18:06','19:00'],
  31:['06:13','07:30','08:21','12:10','13:00','13:41','14:45','15:56','16:01','18:07','19:00']
};

/* ---------- التخزين المحلي ---------- */
let db;
try { db = JSON.parse(localStorage.bpt); } catch (_e) { db = null; }
if (!db) {
  db = {
    data: {},
    set: {
      on: { fajr: 1, dhuhr: 1, asr: 1, maghrib: 1, isha: 1 },
      mode: 'full',
      vol: 0.8,
      rem: 0,
      notif: 0,
      jtime: '13:00',
      jmsg: "Jummah Prayer at 1:00 PM InshaAllah.",
      fired: {}
    }
  };
  const S = `0511 0704 1151 1405 1634 1639 1829|0512 0705 1151 1404 1632 1637 1829|0512 0707 1151 1402 1630 1635 1828|0513 0709 1151 1401 1628 1633 1828|0514 0711 1151 1400 1626 1631 1827|0515 0713 1151 1358 1625 1630 1825|0517 0715 1151 1357 1623 1628 1824|0519 0717 1151 1355 1621 1626 1822|0520 0719 1151 1354 1619 1624 1821|0522 0721 1151 1353 1618 1623 1819|0523 0723 1151 1351 1616 1621 1818|0525 0725 1151 1350 1614 1619 1817|0527 0726 1151 1349 1613 1618 1815|0528 0728 1151 1348 1611 1616 1814|0530 0730 1152 1347 1609 1614 1813|0531 0732 1152 1346 1608 1613 1812|0533 0734 1152 1344 1608 1613 1811|0534 0736 1152 1343 1605 1610 1809|0536 0738 1152 1342 1604 1609 1808|0537 0739 1153 1341 1602 1607 1807|0539 0741 1153 1341 1601 1606 1807|0540 0743 1153 1340 1600 1605 1806|0541 0745 1153 1339 1559 1604 1805|0543 0746 1154 1338 1557 1602 1804|0544 0748 1154 1337 1556 1601 1803|0546 0750 1154 1336 1555 1600 1803|0547 0751 1155 1336 1554 1559 1802|0548 0753 1155 1335 1553 1558 1801|0549 0755 1155 1335 1553 1558 1801|0551 0756 1156 1334 1552 1557 1800`;
  db.data['2026-11'] = {};
  S.split('|').forEach((r, i) => {
    const [f, sr, d, a, m, mi, is] = r.split(' ').map(hm);
    db.data['2026-11'][i + 1] = [f, i < 14 ? '06:00' : '06:30', sr, d, '13:00', a, '15:00', m, mi, is, '19:00'];
  });
}
db.data = db.data || {};
if (!db.data['2026-12']) db.data['2026-12'] = DECEMBER_2026;
if (!db.set) db.set = { on: { fajr: 1, dhuhr: 1, asr: 1, maghrib: 1, isha: 1 }, mode: 'full', vol: 0.8, rem: 0, notif: 0, jtime: '13:00', jmsg: "Jummah Prayer at 1:00 PM InshaAllah.", fired: {} };
if (!db.set.fired) db.set.fired = {};

function save() {
  try { localStorage.bpt = JSON.stringify(db); }
  catch (e) { showToast('Storage full: ' + e.message); }
}
save();

const key = d => d.getFullYear() + '-' + (d.getMonth() + 1);
const rowOf = d => (db.data[key(d)] || {})[d.getDate()];

const PRAYER_DATA_URL = new URL('prayer-data.json', document.baseURI).toString();
let remotePrayerDataLoaded = false;

function validPrayerMonth(monthKey, days) {
  if (!/^\d{4}-(1[0-2]|[1-9])$/.test(monthKey) || !days || typeof days !== 'object' || Array.isArray(days)) return false;
  for (const [day, row] of Object.entries(days)) {
    if (!/^(?:[1-9]|[12]\d|3[01])$/.test(day) || !Array.isArray(row) || row.length !== 11) return false;
    if (!row.every((value, i) => typeof value === 'string' && (OK(value) || (i === 10 && value === '-----')))) return false;
  }
  return true;
}

async function syncPrayerData() {
  if (!navigator.onLine) return false;
  try {
    const response = await fetch(PRAYER_DATA_URL, { cache: 'no-cache' });
    if (!response.ok) throw new Error('HTTP ' + response.status);
    const payload = await response.json();
    if (!payload || !payload.data || typeof payload.data !== 'object' || Array.isArray(payload.data)) {
      throw new Error('Invalid prayer-data.json structure');
    }
    let changed = false;
    for (const [monthKey, days] of Object.entries(payload.data)) {
      if (!validPrayerMonth(monthKey, days)) {
        console.warn('Skipped invalid prayer month:', monthKey);
        continue;
      }
      const current = db.data[monthKey] || {};
      const merged = { ...current, ...days };
      if (JSON.stringify(current) !== JSON.stringify(merged)) {
        db.data[monthKey] = merged;
        changed = true;
      }
    }
    if (changed) save();
    remotePrayerDataLoaded = true;
    cards();
    month();
    tick();
    return true;
  } catch (error) {
    console.warn('Could not refresh prayer-data.json; using saved timetable.', error);
    return false;
  }
}


/* ---------- التنقل بين التبويبات ---------- */
document.querySelectorAll('nav button').forEach(b => b.onclick = () => {
  document.querySelectorAll('nav button').forEach(x => x.classList.toggle('on', x == b));
  document.querySelectorAll('main section').forEach(s => s.hidden = s.id != b.dataset.v);
});

/* ---------- الساعة والعد التنازلي ---------- */
let view = new Date();
function tick() {
  const n = new Date();
  $('#clock').textContent = n.toLocaleTimeString('en-GB');
  let h = '';
  try { h = ' · ' + n.toLocaleDateString('en-u-ca-islamic', { day: 'numeric', month: 'long', year: 'numeric' }); } catch (_e) {}
  $('#dates').textContent = n.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }) + h;

  const r = rowOf(n);
  if (!r) {
    $('#next').textContent = 'No timetable saved for this month – go to Upload.';
    return;
  }

  let nx = null;
  for (const p of PR) {
    const t = at(n, r[ST[p]]);
    if (t > n) { nx = { p, t }; break; }
  }
  if (!nx) {
    const d = new Date(n);
    d.setDate(d.getDate() + 1);
    const r2 = rowOf(d);
    if (r2) nx = { p: 'fajr', t: at(d, r2[0]) };
  }
  if (nx) {
    const s = Math.floor((nx.t - n) / 1000);
    $('#next').innerHTML = `Next Prayer: <b style="font-size:1.2rem">${nx.p.toUpperCase()}</b>Time Remaining<b>${pad(s / 3600 | 0)}:${pad(s % 3600 / 60 | 0)}:${pad(s % 60)}</b>`;
    document.querySelectorAll('.cards .card').forEach(c => c.classList.toggle('hl', c.dataset.p == nx.p));
  }
  check(n, r);
}

function at(d, t) {
  const x = new Date(d);
  x.setHours(+t.slice(0, 2), +t.slice(3, 5), 0, 0);
  return x;
}

function cards() {
  const n = new Date(), r = rowOf(n);
  if (!r) { $('#cards').innerHTML = ''; return; }
  $('#cards').innerHTML = PR.map(p => `
    <div class="card" data-p="${p}">
      <div style="font-size:1.8rem">${{ fajr: '🌙', dhuhr: '☀️', asr: '🌤️', maghrib: '🌇', isha: '🌌' }[p]}</div>
      <h3>${p[0].toUpperCase() + p.slice(1)}</h3>
      Start <b>${r[ST[p]]}</b><br>
      Iqama <b>${r[IQ[p]]}</b><br>
      <small>${db.set.on[p] ? '🔔 On' : '🔕 Off'}</small>
    </div>`).join('') + `
    <div class="card">
      <div style="font-size:1.8rem">🌅</div>
      <h3>Sunrise</h3>
      <b>${r[2]}</b><br>
      <small>No Adhan</small>
    </div>`;
  $('#jummah').innerHTML = `<h3>🕋 Jummah (Friday)</h3>${db.set.jmsg}<br><small>Time: ${db.set.jtime}${new Date().getDay() == 5 ? ' — <b>Today!</b>' : ''}</small>`;
}

/* ---------- نظام تشغيل الآذان والتنبيهات الصوتية ---------- */
let actx = null, stopSynth = false, audioUnlocked = false;
let primed = false, priming = false, playToken = 0, blockedAt = 0;
const adhanEl = $('#adhanAudio');
// رابط آذان احتياطي موثوق يعمل مباشرة إذا لم يجد المتصفح ملف azan.mp3 المحلي
const FALLBACK_ADHAN_URL = 'https://www.islamcan.com/audio/adhan/azan1.mp3';

function setAudioSrc(useFallback = false) {
  const src = db.set.custom || (useFallback ? FALLBACK_ADHAN_URL : 'azan.mp3');
  if (adhanEl && adhanEl.getAttribute('data-current') !== src) {
    adhanEl.setAttribute('data-current', src);
    adhanEl.src = src;
    adhanEl.load();
  }
}
setAudioSrc(false);

/* فتح قفل الصوت عند أول تفاعل للمستخدم مع الصفحة.
   لا نشغّل ملف الأذان بصوت مكتوم هنا حتى لا تتسابق عمليتا unlock و play. */
/* تجهيز عنصر الصوت نفسه أثناء لمسة المستخدم، حتى يسمح المتصفح بتشغيله لاحقاً تلقائياً */
function primeAdhan() {
  // إذا مُنع الأذان قبل قليل، شغّله الآن مع أول لمسة
  if (blockedAt && Date.now() - blockedAt < 5 * 6e4) { play('full'); return; }
  if (primed || priming) return;
  if (!adhanEl.paused) { primed = true; return; }
  priming = true;
  const token = playToken;
  adhanEl.muted = true;
  const attempt = adhanEl.play();
  if (!attempt) { priming = false; return; }
  attempt.then(() => {
    primed = true;
    if (token === playToken) { adhanEl.pause(); adhanEl.currentTime = 0; adhanEl.muted = false; }
  }).catch(() => {
    if (token === playToken) adhanEl.muted = false;
  }).finally(() => { priming = false; });
}

async function unlock() {
  primeAdhan(); // يجب أن يُستدعى مباشرة قبل أي await
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (AudioCtx) {
      actx = actx || new AudioCtx();
      if (actx.state === 'suspended') await actx.resume();
    }
    audioUnlocked = true;
    if ($('#snd')) $('#snd').hidden = true;
    return true;
  } catch (_e) {
    return false;
  }
}

/* نغمة احتياطية مدمجة في حال انقطاع الإنترنت وفقدان الملف المحلي معاً */
function beep(count) {
  try {
    actx = actx || new (window.AudioContext || window.webkitAudioContext)();
    if (actx.state === 'suspended') actx.resume();
  } catch (_e) {}
  if (!actx) return;
  stopSynth = false;
  for (let i = 0; i < count; i++) {
    setTimeout(() => {
      if (stopSynth) return;
      const o = actx.createOscillator(), g = actx.createGain();
      o.frequency.value = 660;
      g.gain.value = db.set.vol * 0.3;
      o.connect(g); g.connect(actx.destination);
      o.start(); o.stop(actx.currentTime + 0.6);
    }, i * 900);
  }
}

function play(mode, isRetry = false) {
  stopAdhan();
  if (mode == 'silent') return;
  if (mode == 'full') {
    setAudioSrc(isRetry);
    adhanEl.muted = false;
    adhanEl.volume = db.set.vol;
    adhanEl.currentTime = 0;

    // إذا فشل تحميل azan.mp3 المحلي، جرب الرابط الاحتياطي فوراً قبل اللجوء للصفارة
    adhanEl.onerror = () => {
      if (!isRetry && !db.set.custom) {
        console.warn('Local azan.mp3 not found, switching to online Adhan...');
        play('full', true);
      } else {
        beep(8);
      }
    };

    adhanEl.play().then(() => { primed = true; }).catch(e => {
      console.warn('Adhan play issue:', e);
      if (e.name == 'AbortError') return; // تم إيقافه عمداً
      if (e.name == 'NotAllowedError') {
        primed = false;
        blockedAt = Date.now();
        if ($('#snd')) $('#snd').hidden = false;
        beep(8);
      } else if (!isRetry && !db.set.custom) {
        play('full', true);
      } else {
        beep(8);
      }
    });
  } else {
    beep(2);
  }
}

function stopAdhan() {
  playToken++;
  blockedAt = 0;
  stopSynth = true;
  if (adhanEl) {
    adhanEl.pause();
    adhanEl.currentTime = 0;
  }
}

function fire(p, title, body, sound) {
  if (sound) play(db.set.mode);
  $('#at').textContent = title;
  $('#ac').textContent = body;
  $('#alert').hidden = false;
  if (db.set.notif && 'Notification' in window && Notification.permission == 'granted') {
    new Notification(title, { body });
  }
}

function check(n, r) {
  const today = n.toDateString();
  const due = (t, mins) => { const d = n - at(n, t); return d >= 0 && d < mins * 6e4; };
  for (const p of PR) {
    if (!db.set.on[p]) continue;
    const st = r[ST[p]], iq = r[IQ[p]], mark = today + p + 's', remK = today + p + 'r';
    if (OK(st) && due(st, 5) && !db.set.fired[mark]) {
      db.set.fired[mark] = 1; pruneFired(); save();
      fire(p, `IT'S TIME FOR ${p.toUpperCase()}`, 'Scheduled: ' + st, true);
    }
    if (db.set.rem && OK(iq)) {
      const rt = new Date(at(n, iq) - db.set.rem * 6e4);
      const rs = pad(rt.getHours()) + ':' + pad(rt.getMinutes());
      if (due(rs, 2) && !db.set.fired[remK]) {
        db.set.fired[remK] = 1; save();
        fire(p, `${p.toUpperCase()} Iqama in ${db.set.rem} min`, 'Iqama: ' + iq, false);
        beep(1);
      }
    }
  }
}

function pruneFired() {
  const k = Object.keys(db.set.fired);
  if (k.length > 60) k.slice(0, 30).forEach(x => delete db.set.fired[x]);
}

$('#stop').onclick = stopAdhan;
$('#close').onclick = () => { stopAdhan(); $('#alert').hidden = true; };

/* ---------- الجدول الشهري ---------- */
function month() {
  const y = view.getFullYear(), m = view.getMonth();
  const days = new Date(y, m + 1, 0).getDate();
  const D = db.data[y + '-' + (m + 1)], n = new Date();
  $('#mt').textContent = MONTHS[m] + ' ' + y;
  if (!D) { $('#tbl').innerHTML = '<tr><td>No data for this month. Use Upload.</td></tr>'; return; }
  let h = '<tr><th>Date</th>' + HEAD.map(x => `<th>${x}</th>`).join('') + '</tr>';
  for (let d = 1; d <= days; d++) {
    const t = n.getFullYear() == y && n.getMonth() == m && n.getDate() == d;
    h += `<tr class="${t ? 'today' : ''}"><td>${d}</td>${(D[d] || Array(11).fill('–')).map(x => `<td>${x}</td>`).join('')}</tr>`;
  }
  $('#tbl').innerHTML = h;
}
$('#pm').onclick = () => { view = new Date(view.getFullYear(), view.getMonth() - 1, 1); month(); };
$('#nm').onclick = () => { view = new Date(view.getFullYear(), view.getMonth() + 1, 1); month(); };

function printMonth() {
  // The print stylesheet limits output to the monthly timetable.
  window.print();
}
const printButton = $('#printMonth');
if (printButton) {
  printButton.removeAttribute('onclick');
  printButton.addEventListener('click', printMonth);
}

/* ---------- رفع الصور والتعرف الضوئي OCR ---------- */
const drop = $('#drop');
drop.ondragover = e => { e.preventDefault(); drop.classList.add('over'); };
drop.ondragleave = () => drop.classList.remove('over');
drop.ondrop = e => { e.preventDefault(); drop.classList.remove('over'); handle(e.dataTransfer.files[0]); };
$('#file').onchange = e => handle(e.target.files[0]);

function binarize(img) {
  const w = img.width, h = img.height, d = img.data, g = new Uint8Array(w * h);
  for (let i = 0; i < w * h; i++) g[i] = Math.max(d[4 * i], d[4 * i + 1], d[4 * i + 2]);
  const W = w + 1, I = new Float64Array(W * (h + 1));
  for (let y = 0; y < h; y++) {
    let row = 0;
    for (let x = 0; x < w; x++) { row += g[y * w + x]; I[(y + 1) * W + x + 1] = I[y * W + x + 1] + row; }
  }
  const R = 25, dark = new Uint8Array(w * h);
  for (let y = 0; y < h; y++) {
    const y0 = Math.max(0, y - R), y1 = Math.min(h, y + R + 1);
    for (let x = 0; x < w; x++) {
      const x0 = Math.max(0, x - R), x1 = Math.min(w, x + R + 1);
      const mean = (I[y1 * W + x1] - I[y0 * W + x1] - I[y1 * W + x0] + I[y0 * W + x0]) / ((y1 - y0) * (x1 - x0));
      dark[y * w + x] = g[y * w + x] < mean - 15 ? 1 : 0;
    }
  }
  const kill = new Uint8Array(w * h), minH = Math.max(40, Math.round(w * 0.03)), minV = Math.max(30, Math.round(h * 0.018));
  for (let y = 0; y < h; y++) {
    let x = 0;
    while (x < w) {
      if (dark[y * w + x]) {
        const s = x; while (x < w && dark[y * w + x]) x++;
        if (x - s >= minH) for (let k = s; k < x; k++) kill[y * w + k] = 1;
      } else x++;
    }
  }
  for (let x = 0; x < w; x++) {
    let y = 0;
    while (y < h) {
      if (dark[y * w + x]) {
        const s = y; while (y < h && dark[y * w + x]) y++;
        if (y - s >= minV) for (let k = s; k < y; k++) kill[k * w + x] = 1;
      } else y++;
    }
  }
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      let k = 0;
      for (let dy = -1; dy <= 1 && !k; dy++) {
        for (let dx = -1; dx <= 1; dx++) {
          const yy = y + dy, xx = x + dx;
          if (yy >= 0 && yy < h && xx >= 0 && xx < w && kill[yy * w + xx]) { k = 1; break; }
        }
      }
      const v = dark[y * w + x] && !k ? 0 : 255, i = 4 * (y * w + x);
      d[i] = d[i + 1] = d[i + 2] = v; d[i + 3] = 255;
    }
  }
  return img;
}

async function prep(f) {
  const bmp = await createImageBitmap(f), sc = Math.min(4, Math.max(1, 2550 / bmp.width));
  const c = document.createElement('canvas'), P = 30;
  c.width = Math.round(bmp.width * sc); c.height = Math.round(bmp.height * sc);
  const x = c.getContext('2d', { willReadFrequently: true });
  x.imageSmoothingQuality = 'high'; x.drawImage(bmp, 0, 0, c.width, c.height);
  x.putImageData(binarize(x.getImageData(0, 0, c.width, c.height)), 0, 0);
  const o = document.createElement('canvas');
  o.width = c.width + 2 * P; o.height = c.height + 2 * P;
  const ox = o.getContext('2d');
  ox.fillStyle = '#fff'; ox.fillRect(0, 0, o.width, o.height); ox.drawImage(c, P, P);
  return o;
}

const fixTok = t => t.replace(/[Oo]/g, '0').replace(/[lI|]/g, '1').replace(/S/g, '5').replace(/B/g, '8');

function parseTable(txt) {
  const mm = txt.match(new RegExp('(' + MONTHS.join('|') + ')\\s*(20\\d\\d)', 'i'));
  let y = new Date().getFullYear(), m = new Date().getMonth() + 1, gotM = false;
  if (mm) { m = MONTHS.findIndex(x => x.toLowerCase() == mm[1].toLowerCase()) + 1; y = +mm[2]; gotM = true; }
  const rows = {};
  txt.split('\n').forEach(l => {
    l = l.replace(/^[\s|_\[\]()!'"`.,;:-]+/, '');
    const a = l.match(/^(\d{1,2})\s*[*†‡]?[\s|]+(.*)$/);
    if (!a) return;
    const day = +a[1];
    if (day < 1 || day > 31) return;
    const t = [], re = /([0-9OoIlSB|]{1,2})\s*[:.;,]\s*([0-9OoIlSB|]{2})(?![0-9])/g;
    let k;
    while ((k = re.exec(a[2]))) { t.push(pad(+fixTok(k[1])) + ':' + fixTok(k[2])); }
    if (t.length >= 11) rows[day] = t.slice(0, 11);
  });
  return { y, m, rows, gotM };
}

function loadOCR() {
  return new Promise(function (res, rej) {
    if (window.Tesseract) return res();
    var t = document.createElement('script');
    t.src = 'https://cdnjs.cloudflare.com/ajax/libs/tesseract.js/5.0.4/tesseract.min.js';
    t.onload = function () { window.Tesseract ? res() : rej(new Error('no Tesseract')); };
    t.onerror = function () { rej(new Error('load failed')); };
    document.head.appendChild(t);
  });
}

async function handle(f) {
  if (!f || !/^image\/(jpe?g|png)$/.test(f.type)) {
    $('#status').textContent = '❌ Invalid file. Please upload a JPG or PNG image.';
    return;
  }
  const url = URL.createObjectURL(f);
  $('#prev').src = url; $('#prev').hidden = false;
  if (!window.Tesseract) {
    $('#status').textContent = '⏳ Loading OCR engine…';
    try { await loadOCR(); } catch (_e) {
      $('#status').textContent = '❌ OCR engine could not be loaded (offline or blocked). Check your connection, or fill the table manually.';
      return;
    }
  }
  let worker;
  try {
    $('#status').textContent = '⏳ Preparing image…';
    let step = '';
    worker = await Tesseract.createWorker('eng', 1, {
      logger: m => { if (m.status == 'recognizing text') $('#status').textContent = '⏳ Reading image' + step + '… ' + Math.round(m.progress * 100) + '%'; }
    });
    await worker.setParameters({ tessedit_pageseg_mode: '6', preserve_interword_spaces: '1' });
    let best = { y: 0, m: 0, rows: {} }, cleaned = null;
    try { cleaned = await prep(f); } catch (e) { console.warn('prep failed', e); }
    const attempts = [];
    if (cleaned) attempts.push(cleaned);
    attempts.push(f);
    for (let i = 0; i < attempts.length; i++) {
      step = i ? ' (2nd try)' : '';
      const r = await worker.recognize(attempts[i]), p = parseTable(r.data.text);
      if (Object.keys(p.rows).length > Object.keys(best.rows).length || !best.y) best = p;
      if (Object.keys(best.rows).length >= 25) break;
    }
    const found = Object.keys(best.rows).length;
    $('#status').textContent = found ? `✅ Recognised ${found} rows for ${MONTHS[best.m - 1]} ${best.y}.${best.gotM ? '' : ' (Month not detected – please check the month/year.)'} Please verify below.` : '⚠️ Could not recognise any rows. Try a sharper image, or fill the table manually.';
    openEditor(best.y, best.m, best.rows);
  } catch (e) {
    $('#status').textContent = '❌ OCR failed: ' + e.message;
  } finally {
    try { worker && await worker.terminate(); } catch (_e) {}
  }
}

let ed = {};
function openEditor(y, m, rows) {
  ed = { y, m };
  const days = new Date(y, m, 0).getDate();
  $('#editor').hidden = false;
  $('#et').textContent = MONTHS[m - 1] + ' ' + y;
  let h = '<tr><th>Day</th>' + HEAD.map(x => `<th>${x}</th>`).join('') + '</tr>';
  for (let d = 1; d <= days; d++) {
    const r = rows[d] || Array(11).fill('');
    h += `<tr><td>${d}</td>${r.map((v, i) => `<td><input data-d="${d}" data-i="${i}" value="${v}" placeholder="--:--"></td>`).join('')}</tr>`;
  }
  $('#etbl').innerHTML = h;
}

$('#save').onclick = () => {
  let bad = 0;
  const out = {};
  document.querySelectorAll('#etbl input').forEach(i => {
    const ok = OK(i.value.trim()) || (i.dataset.i === '10' && i.value.trim() === '-----');
    i.classList.toggle('bad', !ok);
    if (!ok) bad++;
    (out[i.dataset.d] = out[i.dataset.d] || [])[i.dataset.i] = i.value.trim();
  });
  if (bad) return showToast(`⚠️ ${bad} missing or invalid time(s) (format HH:MM). Highlighted in red.`);
  db.data[ed.y + '-' + ed.m] = out;
  save();
  $('#editor').hidden = true;
  $('#status').textContent = '💾 Saved.';
  view = new Date(ed.y, ed.m - 1, 1);
  month(); cards();
  showToast('✅ Timetable saved successfully!');
};

/* ---------- الإعدادات ---------- */
let confirmReset = false;
// إخفاء أدوات المسؤول افتراضياً (تظهر فقط بالنقر السري 5 مرات على عنوان Settings)
let isAdmin = false;

function settings() {
  const s = db.set;
  $('#set').innerHTML = `
    <fieldset><legend>Adhan per prayer</legend>${PR.map(p => `<label><input type="checkbox" data-p="${p}" ${s.on[p] ? 'checked' : ''}> ${p}</label>`).join('')}</fieldset>
    <label>Sound <select id="mode"><option value="full">Full Adhan</option><option value="short">Short notification</option><option value="silent">Silent</option></select></label>
    <label>Volume <input type="range" id="vol" min="0" max="1" step=".05" value="${s.vol}"></label>
    <label>Reminder before Iqama <select id="rem"><option value="0">Off</option><option value="5">5 min</option><option value="10">10 min</option></select></label>
    <label>Custom Adhan (MP3) <input type="file" id="mp3" accept="audio/mpeg"></label>
    <div style="margin: 12px 0; display: flex; gap: 8px; flex-wrap: wrap;">
      <button id="test">🔊 Test Adhan</button>
      <button id="notif">🔔 Enable browser notifications</button>
    </div>
    <p><small>ℹ️ Browsers need one click on the page to allow audio. Keep this tab open for automatic Adhan. Uses bundled <b>azan.mp3</b> unless you choose a custom MP3.</small></p>
    <label>Jummah time <input id="jt" type="time" value="${s.jtime}"></label>
    <label>Announcement <input id="jm" style="width:100%;padding:6px;border-radius:6px;border:1px solid #ccc;margin-top:4px;" value="${s.jmsg}"></label>
    <div style="margin-top: 16px; display: flex; gap: 8px; flex-wrap: wrap;">
      <button id="edit">Edit this month manually</button>
      <span id="adminTools" ${isAdmin ? '' : 'hidden'} style="display: inline-flex; gap: 8px; flex-wrap: wrap;">
        <button id="exp">Export JSON</button>
        <label class="btn" style="margin:0;">Import JSON<input id="imp" type="file" accept=".json" hidden></label>
      </span>
      <button id="reset" style="background:#b3261e">Reset month</button>
    </div>`;

  // طريقة سرية لإظهار الأزرار: اضغط 5 مرات متتالية على عنوان "Settings"
  const settingsTitle = $('#settings h2');
  if (settingsTitle && !settingsTitle.dataset.bound) {
    settingsTitle.dataset.bound = '1';
    let taps = 0, tapTimer;
    settingsTitle.onclick = () => {
      taps++;
      clearTimeout(tapTimer);
      tapTimer = setTimeout(() => { taps = 0; }, 1500);
      if (taps >= 5) {
        isAdmin = !isAdmin;
        taps = 0;
        if ($('#adminTools')) $('#adminTools').hidden = !isAdmin;
        showToast(isAdmin ? '🔓 تم تفعيل وضع المسؤول (Export / Import)' : '🔒 تم إخفاء أدوات المسؤول');
      }
    };
  }

  $('#mode').value = s.mode;
  $('#rem').value = s.rem;
  document.querySelectorAll('[data-p]').forEach(c => c.onchange = () => { s.on[c.dataset.p] = c.checked ? 1 : 0; save(); cards(); });
  $('#mode').onchange = e => { s.mode = e.target.value; save(); };
  $('#vol').oninput = e => { s.vol = +e.target.value; if (adhanEl) adhanEl.volume = s.vol; save(); };
  $('#rem').onchange = e => { s.rem = +e.target.value; save(); };
  $('#jt').onchange = e => { s.jtime = e.target.value; save(); cards(); };
  $('#jm').onchange = e => { s.jmsg = e.target.value; save(); cards(); };
  $('#test').onclick = () => {
    // Keep play() in the original click event: iOS/Chrome may reject it if delayed.
    unlock();
    const testMode = s.mode == 'silent' ? 'short' : s.mode;
    if (testMode === 'full') {
      stopAdhan();
      setAudioSrc(false);
      adhanEl.muted = false;
      adhanEl.volume = s.vol;
      try { adhanEl.currentTime = 0; } catch (_e) {}
      const attempt = adhanEl.play();
      if (attempt && typeof attempt.catch === 'function') {
        attempt.then(() => {
          audioUnlocked = true;
          if ($('#snd')) $('#snd').hidden = true;
        }).catch(err => {
          console.warn('Test Adhan could not start:', err);
          if ($('#snd')) $('#snd').hidden = false;
          showToast('اضغط على شريط تفعيل الصوت ثم أعد الاختبار.', 5000);
        });
      }
    } else {
      play(testMode);
    }
    showToast('🔊 Playing test Adhan...');
  };
  $('#mp3').onchange = e => {
    const f = e.target.files[0];
    if (!f) return;
    const r = new FileReader();
    r.onload = () => {
      s.custom = r.result;
      setAudioSrc(false);
      save();
      showToast('✅ Custom Adhan saved!');
    };
    r.readAsDataURL(f);
  };
  $('#notif').onclick = async () => {
    if (!('Notification' in window)) return showToast('❌ Notifications not supported in this browser.');
    s.notif = (await Notification.requestPermission()) == 'granted' ? 1 : 0;
    save();
    showToast(s.notif ? '✅ Notifications enabled.' : '⚠️ Permission denied.');
  };
  $('#edit').onclick = () => {
    const d = new Date(), D = db.data[key(d)] || {};
    document.querySelector('[data-v=upload]').click();
    openEditor(d.getFullYear(), d.getMonth() + 1, D);
  };
  $('#exp').onclick = () => {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([JSON.stringify(db)], { type: 'application/json' }));
    a.download = 'prayer-data.json';
    a.click();
  };
  $('#imp').onchange = e => {
    const f = e.target.files[0];
    if (!f) return;
    const r = new FileReader();
    r.onload = () => {
      try {
        const j = JSON.parse(r.result);
        if (!j.data || typeof j.data !== 'object') throw new Error('Missing data object');
        for (const [monthKey, days] of Object.entries(j.data)) {
          if (!/^\d{4}-(1[0-2]|[1-9])$/.test(monthKey) || !days || typeof days !== 'object') continue;
          db.data[monthKey] = { ...(db.data[monthKey] || {}), ...days };
        }
        save();
        showToast('✅ Timetable imported! Reloading...');
        setTimeout(() => location.reload(), 1200);
      } catch (_err) {
        showToast('❌ Invalid timetable JSON file.');
      }
    };
    r.readAsText(f);
  };
  $('#reset').onclick = () => {
    if (!confirmReset) {
      confirmReset = true;
      $('#reset').textContent = '⚠️ Click again to confirm delete';
      setTimeout(() => { confirmReset = false; $('#reset').textContent = 'Reset month'; }, 4000);
      return;
    }
    delete db.data[key(new Date())];
    save();
    location.reload();
  };
}

/* ---------- التشغيل الأولي ---------- */
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
syncPrayerData();
window.addEventListener('online', syncPrayerData);
['click', 'pointerup', 'touchend', 'keydown'].forEach(ev => document.addEventListener(ev, unlock));
document.addEventListener('visibilitychange', () => { if (!document.hidden) tick(); });

cards();
month();
settings();
tick();
setInterval(tick, 1000);
setInterval(cards, 60000);