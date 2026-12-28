(() => {
const nut = el('button', '👣 Chạy từng bước', $('tools'));
const bang = el('div', '', document.querySelector('main')); bang.id = 'buoc'; bang.hidden = true;
let vet = [], k = 0, dong = [], khoi = [];
function layCode() {
  if (!locked) { khoi = []; return $('code').value; }
  G.STATEMENT_PREFIX = '#@%1\n';
  const tho = G.workspaceToCode(ws); G.STATEMENT_PREFIX = null;
  const out = []; khoi = []; let id = null;
  for (const l of tho.split('\n')) {
    const m = l.match(/^\s*#@'(.*)'$/);
    if (m) id = m[1]; else { out.push(l); khoi.push(id); }
  }
  return out.join('\n');
}
const xem = v => { try { return Sk.builtin.repr(v).v } catch (e) { return null } };
function bien(c) {
  const kq = {};
  for (const nguon of [c.$gbl, c.$loc, c.$tmps]) for (const [ten, v] of Object.entries(nguon || {}))
    if (!/^(\$|__)/.test(ten) && v && v.tp$name !== 'function' && xem(v) !== null && !/^<(function|module|class)/.test(xem(v))) kq[ten] = xem(v);
  return kq;
}
async function chay() {
  const src = layCode(); dong = src.split('\n'); vet = []; let out = '', loi = '';
  Sk.configure({ __future__: Sk.python3, debugging: true, breakpoints: () => true, output: t => out += t, inputfunTakesPrompt: true,
    read: f => Sk.builtinFiles.files[f],
    inputfun: p => { const v = window.prompt(p || 'Nhập dữ liệu') ?? ''; out += p + v + '\n'; return v; } });
  Sk.execLimit = null;
  try {
    await Sk.misceval.asyncToPromise(() => Sk.importMainWithBody('<stdin>', false, src, true), {
      'Sk.debug': s => {
        if (vet.length >= 500) throw new Error('Dừng ở 500 bước, có thể vòng lặp không kết thúc.');
        vet.push({ line: s.child.$lineno, bien: bien(s.child), out });
        return Promise.resolve(s.resume());
      }
    });
    vet.push({ line: 0, bien: vet.length ? bien({ $gbl: Sk.globals }) : {}, out });
  } catch (e) { loi = e.toString(); vet.push({ line: e.traceback?.[0]?.lineno || 0, bien: vet.at(-1)?.bien || {}, out, loi }); }
  Sk.configure({ debugging: false }); Sk.execLimit = 5000;
  k = 0; ve();
}
function ve() {
  const b = vet[k]; bang.hidden = false; bang.textContent = '';
  const dau = el('div', '', bang);
  for (const [t, f] of [['◀', () => k > 0 && (k--, ve())], ['Bước tiếp ▶', () => k < vet.length - 1 && (k++, ve())], ['✕', dong_]]) el('button', t, dau).onclick = f;
  el('span', ` ${k + 1}/${vet.length}`, dau);
  el('pre', b.loi ? '❌ ' + b.loi : b.line ? `Sắp chạy dòng ${b.line}: ${dong[b.line - 1].trim()}` : '✔ Chạy xong', bang);
  const tb = el('table', '', bang);
  for (const [t, v] of Object.entries(b.bien)) { const r = el('tr', '', tb); el('th', t, r); el('td', v, r); }
  if (b.out) { el('b', 'In ra:', bang); el('pre', b.out, bang); }
  ws.highlightBlock(b.line ? khoi[b.line - 1] || null : null);
  const bd = dong.slice(0, b.line - 1).join('\n').length + (b.line > 1 ? 1 : 0);
  if (b.line) $('code').setSelectionRange(bd, bd + dong[b.line - 1].length), $('code').focus();
}
function dong_() { bang.hidden = true; ws.highlightBlock(null); }
nut.onclick = chay;
document.querySelectorAll('#rail button').forEach(b => b.addEventListener('click', dong_));
})();
