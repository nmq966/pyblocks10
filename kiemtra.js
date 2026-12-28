(() => {
const rail = $('rail'), main = document.querySelector('main');
const btn = el('button', '⏱️', rail); el('span', 'Kiểm tra', btn);
const page = el('div', '', main); page.id = 'exam'; page.hidden = true;
const clockEl = el('b', '', document.querySelector('header')); clockEl.id = 'clock';
const backBar = el('div', '', document.querySelector('aside')); backBar.id = 'back'; backBar.hidden = true;
el('button', '← Quay lại bài kiểm tra', backBar).onclick = () => show();
document.querySelector('aside').prepend(backBar);
const warn = el('div', '', document.body); warn.id = 'warn'; warn.hidden = true;
let de = null, st = null, cur = null, timer = null, sending = false, leftAt = 0;
const key = () => 'pyblocks-kt-' + st.ma + '-' + st.de;
const keep = () => { try { localStorage.setItem(key(), JSON.stringify(st)) } catch (e) {} };
async function api(data) {   // nghẽn mạng hay quá tải thì tự thử lại
  if (!window.API_URL) throw new Error('Chưa dán URL vào cauhinh.js');
  for (let n = 1; ; n++) {
    try { return await (await fetch(API_URL, { method: 'POST', body: JSON.stringify(data) })).json(); }
    catch (e) {
      if (n === 5) throw e;
      await new Promise(r => setTimeout(r, n * 1000 + Math.random() * 3000));
    }
  }
}
const hash = s => [...s].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7);
const mix = (arr, f) => [...arr].sort((a, b) => hash(st.ma + f(a)) - hash(st.ma + f(b)));
const done = c => c.dungSai ? /^[ĐS]{4}$/.test(st.tl[c.id] || '') : !!st.tl[c.id];
function stash() {
  if (!cur) return;
  st.works[cur.id] = { ws: Blockly.serialization.workspaces.save(ws), code: $('code').value, locked };
  keep();
}
function openTask(b) {
  stash(); cur = null;
  const w = st.works[b.id];
  Blockly.serialization.workspaces.load(w ? w.ws : {}, ws);
  locked = w ? w.locked : true; $('code').readOnly = locked;
  $('lock').textContent = locked ? '🔒 Đang khóa' : '🔓 Đang sửa tay';
  if (!locked) $('code').value = w.code;
  sync(); cur = b;
  page.hidden = true; backBar.hidden = false; $('title').textContent = b.ten; $('desc').textContent = b.de;
}
function show() {
  stash(); cur = null; ws.hideChaff(); $('page').hidden = true; backBar.hidden = true;
  const y = page.scrollTop; page.hidden = false; page.textContent = '';
  rail.querySelectorAll('button').forEach(b => b.classList.toggle('on', b === btn));
  if (!de) return login();
  el('h1', de.tenDe, page); el('p', `${de.ten} · Lớp ${de.lop}`, page).className = 'who';
  const wrap = el('div', '', page); wrap.className = 'wrap';
  const list = el('div', '', wrap), map = el('nav', '', wrap);
  el('b', 'Bản đồ câu hỏi', map);
  const grid = el('div', '', map), items = [];
  const paint = () => items.forEach(([b, ok, id]) => b.className = (ok() ? 'ok ' : '') + (st.flags[id] ? 'flag' : ''));
  const card = (id, label, ok) => {
    const c = el('div', '', list); c.className = 'card';
    const f = el('button', st.flags[id] ? '🚩 Bỏ cờ' : '⚑ Gắn cờ', c); f.className = 'flagbtn';
    f.onclick = () => { st.flags[id] = !st.flags[id]; keep(); f.textContent = st.flags[id] ? '🚩 Bỏ cờ' : '⚑ Gắn cờ'; paint(); };
    const m = el('button', label, grid); m.onclick = () => c.scrollIntoView({ behavior: 'smooth', block: 'center' });
    items.push([m, ok, id]);
    return c;
  };
  mix(de.cau, c => String(c.id).replace(/[abcd]$/, '')).forEach((c, n) => {
    const box = card('c' + c.id, n + 1, () => done(c));
    hienDe(box, `Câu ${n + 1}. `, c.hoi);
    if (c.dungSai) c.chon.forEach((t, k) => {
      const row = el('div', '', box); row.className = 'ds'; el('span', `${'abcd'[k]}) ${t}`, row);
      for (const v of ['Đ', 'S']) radio(row, c.id + '-' + k, v === 'Đ' ? 'Đúng' : 'Sai', (st.tl[c.id] || '----')[k] === v, () => {
        const a = [...(st.tl[c.id] || '----')]; a[k] = v; st.tl[c.id] = a.join(''); paint();
      });
    });
    else (c.haiY ? ['A', 'B'] : mix(['A', 'B', 'C', 'D'], l => c.id + l)).forEach(l =>
      radio(el('div', '', box), c.id, c.chon['ABCD'.indexOf(l)], st.tl[c.id] === l, () => { st.tl[c.id] = l; paint(); }));
  });
  de.bai.forEach((b, n) => {
    const box = card('b' + b.id, 'TH' + (n + 1), () => !!st.works[b.id]?.code.trim());
    el('h3', `Thực hành ${n + 1}: ${b.ten}`, box); el('p', b.de, box);
    const w = st.works[b.id];
    if (w?.code.trim()) { el('b', 'Bài em đang làm:', box); el('pre', w.code, box); }
    el('button', w ? 'Sửa bài ▶' : 'Làm bằng Blockly ▶', box).onclick = () => openTask(b);
  });
  paint();
  const s = el('button', '✔ Nộp bài kiểm tra', map); s.id = 'send';
  s.onclick = () => {
    const thieu = items.filter(([, ok]) => !ok()).map(([b]) => b.textContent);
    const co = items.filter(([, , id]) => st.flags[id]).map(([b]) => b.textContent);
    if (confirm((thieu.length ? `⚠️ CHƯA LÀM XONG: ${thieu.join(', ')}\n` : '') + (co.length ? `🚩 Đang gắn cờ: ${co.join(', ')}\n` : '') + 'Nộp bài? Nộp rồi không sửa được.')) submit();
  };
  page.scrollTop = y;
}
// Dòng nào là code thì gom vào khung riêng
function hienDe(box, so, text) {
  const laCode = l => /^(\s+\S|(for|if|while|def|elif|else|print|return|import)\b|[A-Za-z_]\w*\s*([-+*/]?=|\.\w|\[|\())/.test(l);
  const lines = text.split('\n').map(l => l.replace(/^ (?=\S)/, '')), khoi = [];
  const them = (code, l) => {
    const cuoi = khoi[khoi.length - 1];
    if (cuoi && cuoi.code === code) cuoi.l.push(l); else khoi.push({ code, l: [l] });
  };
  for (const l of lines) {
    const m = lines.length > 1 && l.match(/^(.*\))\s+(in ra gì.*)$/i);
    if (m) { them(true, m[1]); them(false, 'Đoạn code trên in ra gì?'); }
    else them(lines.length > 1 && laCode(l), l);
  }
  if (khoi[0].code) khoi.unshift({ code: false, l: ['Cho đoạn code:'] });
  khoi.forEach((k, i) => el(k.code ? 'pre' : 'p', (i ? '' : so) + k.l.join('\n'), box));
}
function radio(parent, name, text, checked, pick) {
  const lab = el('label', '', parent), i = document.createElement('input');
  i.type = 'radio'; i.name = name; i.checked = checked; i.onchange = () => { pick(); keep(); };
  lab.append(i, ' ' + text);
}
function login(msg) {
  page.textContent = '';
  el('h1', 'Kiểm tra', page); el('p', msg || 'Nhập mã giáo viên phát cho em.', page).className = 'who';
  const box = el('div', '', page); box.className = 'login';
  const ma = el('input', '', box); ma.placeholder = 'Mã học sinh';
  const go = el('button', 'Xem đề', box);
  go.onclick = async () => {
    const m = ma.value.trim(); if (!m) return;
    go.disabled = true; go.textContent = 'Đang tải…';
    try {
      const d = await api({ viec: 'dsde', ma: m });
      if (d.loi) return login(d.loi);
      login(`Chào ${d.ten} (${d.lop}). ${d.de.length ? 'Chọn đề, thời gian tính từ lúc bấm. Trong lúc làm không được mở tab khác.' : 'Hiện chưa có đề nào mở.'}`);
      for (const x of d.de) {
        const b = el('button', `${x.ten} · ${x.phut} phút`, page); b.className = 'pick';
        b.onclick = async () => {
          b.disabled = true;
          try {
            const r = await api({ viec: 'batdau', ma: m, de: x.ma });
            if (r.loi) return login(r.loi);
            start(r, m, x.ma);
          } catch (e) { login('Không kết nối được: ' + e.message); }
        };
      }
    } catch (e) { login('Không kết nối được: ' + e.message); }
  };
}
function lockUI(on) {
  rail.querySelectorAll('[data-v]').forEach(b => b.disabled = on);
  $('open').disabled = on; if (on) setBai(null); else backBar.hidden = true;
}
function start(d, ma, maDe) {
  de = d; st = { ma, de: maDe, tl: {}, flags: {}, works: {}, roi: { lan: 0, giay: 0, khai: [] } };
  try {
    const old = JSON.parse(localStorage.getItem(key()));
    if (old) { st = old; st.roi.khai.push('Tải lại trang hoặc mở lại đề'); }
  } catch (e) {}
  keep(); lockUI(true); cur = null;
  const end = Date.now() + d.conLai * 1000;
  const tick = () => {
    const s = Math.max(0, Math.round((end - Date.now()) / 1000));
    clockEl.textContent = `⏱ ${String(s / 60 | 0).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
    if (!s) { clearInterval(timer); submit(); }
  };
  show(); timer = setInterval(tick, 1000); tick();
}
document.addEventListener('visibilitychange', () => {
  if (!de || sending) return;
  if (document.hidden) { leftAt = Date.now(); st.roi.lan++; keep(); return; }
  if (!leftAt) return;
  const giay = Math.round((Date.now() - leftAt) / 1000); leftAt = 0; st.roi.giay += giay;
  st.roi.khai.push(`${new Date().toLocaleTimeString('vi-VN')} rời ${giay}s`); keep();
  api({ viec: 'roi', ma: st.ma, de: st.de, roi: st.roi }).catch(() => {});
  warn.textContent = ''; warn.hidden = false;
  const box = el('div', '', warn);
  el('h2', '⚠️ Em vừa rời trang làm bài', box);
  el('p', `Lần thứ ${st.roi.lan}, ${giay} giây. Việc này được ghi lại cho giáo viên.`, box);
  el('button', 'Quay lại làm bài', box).onclick = () => { warn.hidden = true; };
});
addEventListener('beforeunload', e => { if (de) e.preventDefault(); });
async function submit() {
  if (sending) return; sending = true;
  stash(); cur = null; warn.hidden = true; backBar.hidden = true; page.hidden = false; page.textContent = '';
  el('p', 'Đang nộp bài, em đừng tắt trang…', page);
  try {
    if (!$('stop').disabled) $('stop').onclick();
    $('console').hidden = true;
    const ketQua = {}, code = {};
    for (const b of de.bai) {
      const w = st.works[b.id]; if (!w) continue;
      ketQua[b.id] = []; code[b.id] = w.code;
      for (const input of b.inputs) { const r = await runTest(w.code, input); ketQua[b.id].push(r.err ? null : r.out); }
    }
    const k = await api({ viec: 'nop', ma: st.ma, de: st.de, traLoi: st.tl, ketQua, code, roi: st.roi });
    if (k.loi) throw new Error(k.loi);
    clearInterval(timer); clockEl.textContent = ''; lockUI(false);
    try { localStorage.removeItem(key()) } catch (e) {}
    de = null; page.textContent = ''; el('h1', `Điểm: ${k.diem} / 10`, page);
    el('p', k.yeu.length ? 'Em nên ôn lại: ' + k.yeu.join(', ') : 'Phần trắc nghiệm đúng hết!', page).className = 'who';
  } catch (e) {
    page.textContent = ''; el('p', 'Chưa nộp được: ' + e.message, page);
    el('button', 'Nộp lại', page).onclick = submit;
  }
  sending = false;
}
btn.onclick = show;
rail.querySelectorAll('[data-v]').forEach(b => b.addEventListener('click', () => { page.hidden = true; btn.classList.remove('on'); }));
})();
