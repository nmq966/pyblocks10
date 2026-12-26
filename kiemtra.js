(() => {
const rail = $('rail'), main = document.querySelector('main');
const btn = el('button', '⏱️', rail); el('span', 'Kiểm tra', btn);
const page = el('div', '', main); page.id = 'exam'; page.hidden = true;
const clockEl = el('b', '', document.querySelector('header')); clockEl.id = 'clock';
let de = null, st = null, cur = null, timer = null, sending = false;
const key = () => 'pyblocks-kt-' + st.ma + '-' + st.hk;
const keep = () => { try { localStorage.setItem(key(), JSON.stringify(st)) } catch (e) {} };
async function api(data) {
  if (!window.API_URL) throw new Error('Chưa dán URL vào cauhinh.js');
  return (await fetch(API_URL, { method: 'POST', body: JSON.stringify(data) })).json();
}
const hash = s => [...s].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7);
const mix = (arr, f) => [...arr].sort((a, b) => hash(st.ma + f(a)) - hash(st.ma + f(b)));

function stash() {
  if (!cur) return;
  st.works[cur.id] = { ws: Blockly.serialization.workspaces.save(ws), code: $('code').value, locked };
  keep();
}
function setLock(v) { locked = v; $('code').readOnly = v; $('lock').textContent = v ? '🔒 Đang khóa' : '🔓 Đang sửa tay'; }
function openTask(b) {
  stash(); cur = null;
  const w = st.works[b.id];
  Blockly.serialization.workspaces.load(w ? w.ws : {}, ws);
  setLock(w ? w.locked : true);
  if (w && !w.locked) $('code').value = w.code;
  sync(); cur = b; keep();
  page.hidden = true; $('title').textContent = b.ten; $('desc').textContent = b.de;
}
function show() {
  stash(); ws.hideChaff(); $('page').hidden = true; page.hidden = false; page.textContent = '';
  rail.querySelectorAll('button').forEach(b => b.classList.toggle('on', b === btn));
  if (!de) return login();
  el('h2', `${de.ten} - ${de.lop} (HK${st.hk})`, page);
  mix(de.cau, c => c.id).forEach((c, n) => {
    const card = el('div', '', page); card.className = 'card';
    el('p', `Câu ${n + 1}. ${c.hoi}`, card);
    if (c.dungSai) c.chon.forEach((t, k) => {
      const row = el('div', '', card); el('span', `${'abcd'[k]}) ${t} `, row);
      for (const v of ['Đ', 'S']) radio(row, c.id + '-' + k, v === 'Đ' ? 'Đúng' : 'Sai', (st.tl[c.id] || '----')[k] === v, () => {
        const a = [...(st.tl[c.id] || '----')]; a[k] = v; st.tl[c.id] = a.join('');
      });
    });
    else mix(['A', 'B', 'C', 'D'], l => c.id + l).forEach(l => {
      radio(el('div', '', card), c.id, String(c.chon['ABCD'.indexOf(l)]), st.tl[c.id] === l, () => st.tl[c.id] = l);
    });
  });
  de.bai.forEach(b => {
    const card = el('div', '', page); card.className = 'card';
    el('h3', (st.works[b.id] ? '✏️ ' : '') + b.ten, card); el('p', b.de, card);
    el('button', 'Làm bằng Blockly ▶', card).onclick = () => openTask(b);
  });
  el('button', '✔ Nộp bài kiểm tra', page).onclick = () => { if (confirm('Nộp bài? Nộp rồi không sửa được.')) submit(); };
}
function radio(parent, name, text, checked, pick) {
  const lab = el('label', '', parent), i = document.createElement('input');
  i.type = 'radio'; i.name = name; i.checked = checked; i.onchange = () => { pick(); keep(); };
  lab.append(i, ' ' + text + ' ');
}
function login(msg) {
  page.textContent = '';
  el('h2', 'Kiểm tra học kỳ', page); el('p', msg || 'Nhập mã giáo viên phát cho em. Thời gian bắt đầu tính khi bấm nút.', page);
  const ma = el('input', '', page); ma.placeholder = 'Mã học sinh';
  const hk = el('select', '', page);
  for (const k of [1, 2]) el('option', 'HK' + k, hk).value = k;
  const go = el('button', 'Bắt đầu', page);
  go.onclick = async () => {
    if (!ma.value.trim()) return;
    go.disabled = true;
    try {
      const d = await api({ viec: 'batdau', ma: ma.value.trim(), hk: Number(hk.value) });
      if (d.loi) return login(d.loi);
      start(d, ma.value.trim(), Number(hk.value));
    } catch (e) { login('Không kết nối được: ' + e.message); }
  };
}
function lockUI(on) {
  rail.querySelectorAll('[data-v=learn],[data-v=practice]').forEach(b => b.disabled = on);
  $('open').disabled = on; if (on) setBai(null);
}
function start(d, ma, hk) {
  de = d; st = { ma, hk, tl: {}, works: {} };
  try { st = JSON.parse(localStorage.getItem(key())) || st } catch (e) {}
  lockUI(true); cur = null;
  const end = Date.now() + d.conLai * 1000;
  const tick = () => {
    const s = Math.max(0, Math.round((end - Date.now()) / 1000));
    clockEl.textContent = `⏱ ${String(s / 60 | 0).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
    if (!s) { clearInterval(timer); submit(); }
  };
  show(); timer = setInterval(tick, 1000); tick();
}
async function submit() {
  if (sending) return; sending = true;
  stash(); cur = null; page.hidden = false; page.textContent = '';
  el('p', 'Đang chấm, em chờ chút…', page);
  try {
    if (!$('stop').disabled) $('stop').onclick();
    $('console').hidden = true;
    const ketQua = {};
    for (const b of de.bai) {
      const w = st.works[b.id]; if (!w) continue;
      ketQua[b.id] = [];
      for (const input of b.inputs) { const r = await runTest(w.code, input); ketQua[b.id].push(r.err ? null : r.out); }
    }
    const k = await api({ viec: 'nop', ma: st.ma, hk: st.hk, traLoi: st.tl, ketQua });
    if (k.loi) throw new Error(k.loi);
    clearInterval(timer); clockEl.textContent = ''; lockUI(false); de = null;
    try { localStorage.removeItem(key()) } catch (e) {}
    page.textContent = ''; el('h2', `Điểm: ${k.diem} / 10`, page);
    el('p', k.yeu.length ? 'Em nên ôn lại: ' + k.yeu.join(', ') : 'Phần trắc nghiệm đúng hết!', page);
  } catch (e) {
    page.textContent = ''; el('p', 'Chưa nộp được: ' + e.message, page);
    el('button', 'Nộp lại', page).onclick = submit;
  }
  sending = false;
}
btn.onclick = show;
rail.querySelectorAll('[data-v]').forEach(b => b.addEventListener('click', () => { page.hidden = true; btn.classList.remove('on'); }));
})();
