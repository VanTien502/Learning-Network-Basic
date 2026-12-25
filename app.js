// Học mạng 26 tuần: đọc bai-hoc.js, vẽ tủ rack, trang tuần, chấm bài tổng kết và lưu tiến độ.
{
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
const PHAN = ['', 'Phần 1: Mạng văn phòng', 'Phần 2: Trung tâm dữ liệu', 'Phần 3: Không dây và vệ tinh', 'Phần 4: An ninh mạng'];
const PHU = ['', 'Đề bài: văn phòng 300 người trên 3 tầng, có họp trực tuyến, khách ra vào, camera và một phòng máy chủ nhỏ.', 'Đề bài mức vừa: 20 rack, khoảng 300 máy chủ. Mức tập đoàn: hai địa điểm chạy song song, thêm một địa điểm dự phòng.', 'Phủ sóng cho văn phòng, xác thực người dùng, và thêm vệ tinh làm đường Internet dự phòng.', 'Lấy ba bản thiết kế đã có và thêm lớp bảo vệ: mã hóa, truy cập, toàn vẹn và sẵn sàng, giám sát.'];
const THU = ['Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy', 'Chủ nhật'];
const KHOA = 'hoc-mang-v1';
let W = [], dangXem = 0;

/* ---------- Trạng thái: mỗi mục có mốc thời gian t, bản mới hơn thắng khi gộp ---------- */
let S = {tick: {}, quiz: {}, note: {}, ngay: {d: [1, 3, 5, 6], t: 0}};
const so = x => typeof x === 'number' && isFinite(x) ? x : 0;
function gop(x) {
  let doi = false;
  if (!x || typeof x !== 'object') return doi;
  for (const [k, v] of Object.entries(x.tick || {})) if (Math.abs(so(v)) > Math.abs(so(S.tick[k]))) { S.tick[k] = v; doi = true; }
  const dung = {quiz: v => Array.isArray(v.a), note: v => typeof v.x === 'string'};
  for (const nhom of ['quiz', 'note']) for (const [k, v] of Object.entries(x[nhom] || {})) if (v && dung[nhom](v) && so(v.t) > so(S[nhom][k]?.t)) { S[nhom][k] = v; doi = true; }
  if (x.ngay && so(x.ngay.t) > S.ngay.t && Array.isArray(x.ngay.d) && x.ngay.d.length === 4 && x.ngay.d.every(k => Number.isInteger(k) && k >= 0 && k < 7)) { S.ngay = x.ngay; doi = true; }
  return doi;
}
try { gop(JSON.parse(localStorage.getItem(KHOA))); } catch (e) { /* không có bộ nhớ thì vẫn học được */ }

let ref = null, san = false, ban = false, dangGhi = false, hen = 0, khongLuu = false;
const bao = t => { $('luu').textContent = $('td-trang').textContent = t; };
function giu() {
  try { localStorage.setItem(KHOA, JSON.stringify(S)); khongLuu = false; } catch (e) { khongLuu = true; }
  if (tep) { banTep = true; clearTimeout(henTep); henTep = setTimeout(ghiTep, 700); }
}
function luu() { giu(); ban = true; clearTimeout(hen); hen = setTimeout(ghi, 1200); if (MAY && khongLuu) veTep(); }
// Nhận tiến độ từ nơi khác (tài khoản, tệp, tab khác), gộp vào rồi vẽ lại những chỗ đổi
function nhan(x) {
  const cu = JSON.stringify(S.quiz[dangXem] || null), doi = gop(x);
  if (!doi) return false;
  giu(); veNgay();
  if (dangXem) {
    if (JSON.stringify(S.quiz[dangXem] || null) !== cu) veHoi(W[dangXem - 1]);
    if (document.activeElement !== $('ghi-chu')) $('ghi-chu').value = String(S.note[dangXem]?.x || '');
  }
  capNhat();
  return true;
}
async function ghi() {
  if (!ref || !san || dangGhi || !ban) return;
  dangGhi = true; ban = false;
  try { await ref.set(JSON.parse(JSON.stringify(S))); bao('Tiến độ đã đồng bộ với tài khoản của bạn, mở trên máy khác vẫn thấy.'); }
  catch (e) { ban = true; bao('Chưa đồng bộ được. Tiến độ vẫn lưu trong trình duyệt này.'); }
  dangGhi = false;
  if (ban) { clearTimeout(hen); hen = setTimeout(ghi, 15000); }
}
async function noiTaiKhoan() {
  try {
    const [db, user] = await Promise.all([self.claude?.use('db'), self.claude?.use('user')]);
    if (!db || !user) return;
    const id = await user.id();
    if (!id) return;
    ref = db.doc('data/users/' + id + '/progress');
    ref.onSnapshot(s => {
      const xa = s.exists ? s.data() : null;
      nhan(xa);
      if (!s.metadata?.fromCache) san = true;
      if (san && JSON.stringify(xa && {tick: xa.tick, quiz: xa.quiz, note: xa.note, ngay: xa.ngay}) !== JSON.stringify(S)) { ban = true; clearTimeout(hen); hen = setTimeout(ghi, 1200); }
      else if (san) bao('Tiến độ đã đồng bộ với tài khoản của bạn, mở trên máy khác vẫn thấy.');
    }, () => { ref = null; });
  } catch (e) { /* chỉ lưu trong trình duyệt */ }
}

/* ---------- Tệp tiến độ: bản tải về máy tự ghi vào một tệp .json, bản nào cũng xuất và nạp được ---------- */
const MAY = location.protocol === 'file:' || ['localhost', '127.0.0.1'].includes(location.hostname);
const TU_GHI = MAY && self === top && 'showSaveFilePicker' in self;
const TEP = 'hoc-mang-tep', LOAI = [{description: 'Tiến độ học mạng', accept: {'application/json': ['.json']}}];
let tep = null, tenTep = '', quyen = false, banTep = false, dangGhiTep = false, henTep = 0, lucGhi = 0, loiTep = '', taiVe = null;
const goi = () => JSON.stringify({ung_dung: 'hoc-mang-26-tuan', v: 1, luc: new Date().toISOString(), ...S}, null, 1);
function mo(chu) {
  const x = JSON.parse(chu);
  if (x?.ung_dung !== 'hoc-mang-26-tuan') throw new Error('khac');
  return x;
}
// IndexedDB giữ được "tay cầm" của tệp, để lần sau không phải chọn lại
const kho = (kieu, lam) => new Promise((duoc, hong) => {
  const q = indexedDB.open('hoc-mang', 1);
  q.onupgradeneeded = () => q.result.createObjectStore('tep');
  q.onerror = () => hong(q.error);
  q.onsuccess = () => { const t = q.result.transaction('tep', kieu), r = lam(t.objectStore('tep')); t.oncomplete = () => { q.result.close(); duoc(r.result); }; t.onerror = t.onabort = () => { q.result.close(); hong(t.error); }; };
});
async function coQuyen(xin) {
  const o = {mode: 'readwrite'};
  let q = tep.queryPermission ? await tep.queryPermission(o) : 'granted';
  if (q !== 'granted' && xin) q = await tep.requestPermission(o);
  return quyen = q === 'granted';
}
async function docTep() { const t = await (await tep.getFile()).text(); if (t.trim()) nhan(mo(t)); }
async function ghiTep() {
  if (!tep || !quyen || !banTep || dangGhiTep) return;
  dangGhiTep = true; banTep = false;
  try {
    await docTep(); clearTimeout(henTep); banTep = false; // gộp trước khi ghi, phòng khi tệp đã đổi từ máy khác
    const w = await tep.createWritable(); await w.write(goi()); await w.close();
    lucGhi = Date.now(); loiTep = '';
  } catch (e) {
    banTep = true;
    if (e.name === 'NotAllowedError') quyen = false;
    else loiTep = e.name === 'NotFoundError' ? `Không thấy tệp ${tenTep}, có thể đã bị đổi tên hoặc chuyển chỗ.` : e.message === 'khac' || e.name === 'SyntaxError' ? `Tệp ${tenTep} không phải tệp tiến độ của trang này nên trang không ghi đè.` : `Chưa ghi được vào tệp ${tenTep}.`;
  }
  dangGhiTep = false; veTep();
  if (banTep && quyen && !loiTep) { clearTimeout(henTep); henTep = setTimeout(ghiTep, 700); }
}
async function nhanTep(h) {
  tep = h; tenTep = h.name; loiTep = '';
  if (!await coQuyen(true)) { veTep(); return; }
  await docTep();
  try { localStorage.setItem(TEP, tenTep); } catch (e) { /* bỏ qua */ }
  try { await kho('readwrite', s => s.put(h, 'tep')); } catch (e) { /* lần sau trang nhắc chọn lại */ }
  banTep = true; await ghiTep();
}
function veTep() {
  const hien = (id, x) => { $(id).hidden = !x; };
  const mat = MAY && !!tenTep && (!quyen || !!loiTep), noi = !!tep && quyen && !loiTep;
  hien('tep-moi', TU_GHI && !tenTep); hien('tep-cu', TU_GHI && !tenTep); hien('tep-noi', TU_GHI && mat); hien('tep-bo', TU_GHI && !!tenTep);
  hien('tep-xuat', MAY || !!taiVe); hien('nhac', TU_GHI && mat);
  if (mat) $('nhac-chu').textContent = loiTep || `Tệp ${tenTep} chưa được nối lại. Thay đổi mới đang giữ trong trình duyệt.`;
  if (!MAY) { $('td-y').textContent = 'Muốn học tiếp bằng bản tải về máy: bấm Tải bản sao lưu ở đây, rồi mở bản trên máy và bấm Nạp từ bản sao lưu. Chiều ngược lại cũng vậy.'; return; }
  const g = new Date(lucGhi);
  bao(noi ? `Đang tự lưu vào tệp ${tenTep}${lucGhi ? `, lần cuối lúc ${hai(g.getHours())}:${hai(g.getMinutes())}` : ''}.` : mat ? $('nhac-chu').textContent : khongLuu ? 'Trình duyệt này không cho trang lưu dữ liệu. Tiến độ sẽ mất khi đóng trang.' : 'Tiến độ đang lưu trong trình duyệt này, trên máy này.');
  $('td-y').textContent = noi ? 'Trang ghi vào tệp ngay sau mỗi lần bạn đánh dấu, chấm bài hoặc viết ghi chú. Để tiếp tục trên máy khác, chép tệp này sang rồi bấm Dùng tệp đã có.'
    : mat ? 'Trình duyệt hỏi lại quyền ghi tệp sau khi đóng trang. Bấm Nối lại tệp để trang gộp thay đổi và ghi tiếp.'
    : TU_GHI ? 'Xóa dữ liệu duyệt web hoặc đổi trình duyệt là mất. Tạo một tệp tiến độ để trang tự ghi vào đó sau mỗi thay đổi. Nếu đã có tệp từ trước, bấm Dùng tệp đã có.'
    : 'Trình duyệt này không cho trang tự ghi tệp. Hãy mở bằng Chrome hoặc Edge để tự lưu, hoặc bấm Tải bản sao lưu sau mỗi buổi.';
}
const loi = t => { $('td-bao').textContent = t; };
async function viecTep(viec) {
  loi('');
  try {
    if (viec === 'moi') await nhanTep(await showSaveFilePicker({id: 'hocmang', suggestedName: 'tien-do-hoc-mang.json', types: LOAI}));
    // Tệp đã có phải mở bằng hộp thoại Mở: hộp thoại Lưu sẽ xóa trắng tệp cũ
    else if (viec === 'cu' || (viec === 'noi' && (!tep || loiTep))) await nhanTep((await showOpenFilePicker({id: 'hocmang', types: LOAI}))[0]);
    else if (viec === 'noi') await nhanTep(tep);
    else if (viec === 'bo') { clearTimeout(henTep); tep = null; tenTep = ''; quyen = false; loiTep = ''; try { localStorage.removeItem(TEP); await kho('readwrite', s => s.delete('tep')); } catch (e) { /* bỏ qua */ } loi('Đã ngừng ghi. Tệp cũ vẫn còn nguyên trên máy.'); }
    else if (viec === 'nap') $('chon-tep').click();
    else if (viec === 'xuat') {
      const d = new Date(), ten = `tien-do-hoc-mang-${d.getFullYear()}-${hai(d.getMonth() + 1)}-${hai(d.getDate())}.json`, tepMoi = new Blob([goi()], {type: 'application/json'});
      if (taiVe) await taiVe.save({filename: ten, data: tepMoi});
      else { const a = document.createElement('a'); a.href = URL.createObjectURL(tepMoi); a.download = ten; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); }
      loi(`Đã xuất ${ten}.`);
    }
  } catch (e) {
    if (e.name === 'AbortError') { /* người học đóng hộp thoại */ }
    else if (e.message === 'khac' || e.name === 'SyntaxError') { tep = null; quyen = false; tenTep = localStorage.getItem(TEP) || ''; loi('Tệp này không phải tệp tiến độ của trang. Không có gì bị thay đổi.'); }
    else loi(viec === 'xuat' ? 'Chưa tải được bản sao lưu. Hãy thử lại.' : 'Chưa dùng được tệp này. Hãy thử lại hoặc chọn tệp khác.');
  }
  veTep();
}
async function napTep(f) {
  try {
    const x = mo(await f.text()), cu = $('tong').textContent, doi = nhan(x);
    if (doi) { ban = true; clearTimeout(hen); hen = setTimeout(ghi, 300); }
    loi(doi ? `Đã gộp ${f.name}. Số phần đã xong: trước ${cu}, giờ ${$('tong').textContent}.` : `${f.name} không có gì mới hơn tiến độ hiện tại.`);
  } catch (e) { loi('Tệp này không phải tệp tiến độ của trang. Không có gì bị thay đổi.'); }
}
async function khoiDongTep() {
  veTep();
  if (!MAY) { try { taiVe = await self.claude?.use('downloads'); } catch (e) { taiVe = null; } veTep(); return; }
  if (!TU_GHI) return;
  try { tenTep = localStorage.getItem(TEP) || ''; } catch (e) { /* bỏ qua */ }
  try { tep = await kho('readonly', s => s.get('tep')) || null; } catch (e) { tep = null; }
  if (tep) { tenTep = tep.name; try { if (await coQuyen(false)) { banTep = true; await ghiTep(); } } catch (e) { quyen = false; } }
  veTep();
}

/* ---------- Hoàn thành ---------- */
const dat = (k) => so(S.tick[k]) > 0;
const du = (n, b, m) => m.every((_, i) => dat(`${n}.${b}.${i}`));
const quizDat = n => so(S.quiz[n]?.cao) >= 4;
const xong = (n, b) => b < 4 ? du(n, b, W[n - 1].buoi[b - 1].dat) : quizDat(n) && du(n, 4, W[n - 1].bt.dat);
const tieuDe = (n, b) => b < 4 ? W[n - 1].buoi[b - 1].ten : 'Bài tổng kết tuần';
const lienKet = (n, b) => b < 4 ? `#tuan-${n}-buoi-${b}` : `#tuan-${n}-tong-ket`;

/* ---------- Ngày học ---------- */
const ngay = (n, b) => new Date(2026, 11, 28 + 7 * (n - 1) + (b ? S.ngay.d[b - 1] : 0));
const hai = x => String(x).padStart(2, '0');
const nm = d => `${hai(d.getDate())}/${hai(d.getMonth() + 1)}`;
const dayDu = d => `${THU[(d.getDay() + 6) % 7]} ${nm(d)}/${d.getFullYear()}`;
const khoang = n => { const a = ngay(n, 0), b = new Date(a); b.setDate(b.getDate() + 6); return `${nm(a)}–${nm(b)}`; };
const tuanNay = () => { const n = new Date(), h = Math.floor((new Date(n.getFullYear(), n.getMonth(), n.getDate()) - ngay(1, 0)) / 6048e5 + 1e-6) + 1; return h >= 1 && h <= 26 ? h : 0; };

/* ---------- Đọc văn bản bài học (cú pháp Markdown rút gọn), luôn thoát ký tự trước ---------- */
function dong(s) {
  const giu = [];
  return esc(s).replace(/`([^`]+)`/g, (_, c) => `\u0001${giu.push(c) - 1}\u0001`)
    .replace(/\[([^\]]+)\]\((https:\/\/[^)\s]+)\)/g, '<a href="$2">$1</a>')
    .replace(/\*\*(.+?)\*\*/g, '<b>$1</b>')
    .replace(/\u0001(\d+)\u0001/g, (_, i) => `<code>${giu[i]}</code>`);
}
const o = l => l.trim().replace(/^\||\|$/g, '').split('|').map(x => x.trim());
function md(s) {
  const L = s.split('\n'); let h = '', i = 0;
  while (i < L.length) {
    const l = L[i]; let m;
    if (!l.trim()) { i++; continue; }
    if (l.startsWith('```')) {
      const c = []; i++;
      while (i < L.length && !L[i].startsWith('```')) c.push(L[i++]);
      i++; h += `<div class="ma"><div><button type="button" data-chep>Chép</button></div><pre tabindex="0"><code>${esc(c.join('\n'))}</code></pre></div>`;
    } else if (l.startsWith('+++')) {
      const c = [], t = l.slice(3).trim(); i++;
      while (i < L.length && L[i].trim() !== '+++') c.push(L[i++]);
      i++; h += `<details><summary>${dong(t)}</summary>${md(c.join('\n'))}</details>`;
    } else if (l.startsWith('|')) {
      const r = []; while (i < L.length && L[i].startsWith('|')) r.push(o(L[i++]));
      const d = r[0];
      h += `<div class="scroll"><table class="stack"><thead><tr>${d.map(x => `<th>${dong(x)}</th>`).join('')}</tr></thead><tbody>${r.slice(2).map(x => `<tr>${x.map((y, k) => `<td data-l="${esc(d[k] || '')}">${dong(y) || '&nbsp;'}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
    } else if (l.startsWith('- ')) {
      h += '<ul>'; while (i < L.length && L[i].startsWith('- ')) h += `<li>${dong(L[i++].slice(2))}</li>`; h += '</ul>';
    } else if ((m = l.match(/^(\d+)\. /))) {
      h += `<ol start="${m[1]}">`; while (i < L.length && (m = L[i].match(/^\d+\. (.*)/))) { h += `<li>${dong(m[1])}</li>`; i++; } h += '</ol>';
    } else {
      const c = []; while (i < L.length && L[i].trim() && !/^(```|\+\+\+|\||- |\d+\. )/.test(L[i])) c.push(L[i++]);
      h += `<p>${dong(c.join(' '))}</p>`;
    }
  }
  return h;
}

/* ---------- Tủ rack ---------- */
const cong = (n, b) => `<i class="p" data-p="${n}.${b}" style="--k:${4 - b}"></i>`;
function veRack(id) {
  $(id).innerHTML = W.map((w, i) => (i && W[i - 1].phan === w.phan ? '' : `<div class="nhom">${PHAN[w.phan]}</div>`) +
    `<a class="u" href="#tuan-${w.n}" data-u="${w.n}"><b>${w.n}</b><span>${esc(w.ngan)}</span><i class="cong">${[1, 2, 3, 4].map(b => cong(w.n, b)).join('')}</i></a>`).join('');
}
function capNhat() {
  if (!W.length) return;
  const nay = tuanNay(); let tong = 0, tiep = null, cuoi = 0;
  const X = {};
  for (const w of W) for (let b = 1; b <= 4; b++) {
    const x = X[`${w.n}.${b}`] = xong(w.n, b);
    if (x) { tong++; cuoi = w.n; } else tiep ||= [w.n, b];
  }
  document.querySelectorAll('[data-p]').forEach(e => e.classList.toggle('on', X[e.dataset.p]));
  document.querySelectorAll('[data-u]').forEach(e => {
    const n = +e.dataset.u, d = [1, 2, 3, 4].filter(b => X[`${n}.${b}`]).length;
    e.classList.toggle('nay', n === nay);
    n === dangXem ? e.setAttribute('aria-current', 'page') : e.removeAttribute('aria-current');
    e.setAttribute('aria-label', `Tuần ${n}: ${W[n - 1].ngan}, xong ${d} trên 4${n === nay ? ', tuần này' : ''}`);
  });
  const r = $('rack'), u = cuoi && r.querySelector(`[data-u="${cuoi}"]`);
  r.style.setProperty('--cao', u && r.offsetHeight ? (u.offsetTop + 29) + 'px' : '0');
  $('tong').textContent = `${tong}/104`;
  document.querySelectorAll('[data-t]').forEach(e => { if (document.activeElement !== e || e.type === 'checkbox') e.checked = dat(e.dataset.t); });
  document.querySelectorAll('[data-x]').forEach(e => {
    const [n, b] = e.dataset.x.split('.').map(Number);
    if (X[e.dataset.x]) e.textContent = b < 4 ? `Đã xong buổi ${b}. Cổng này đã cắm cáp.` : `Đã xong tuần ${n}.`;
    else if (b === 4) {
      const t = []; if (!quizDat(n)) t.push('đúng từ 4 trên 5 câu hỏi'); if (!du(n, 4, W[n - 1].bt.dat)) t.push('đạt đủ tiêu chí của sản phẩm');
      e.textContent = `Để hoàn thành tuần: ${t.join(' và ')}.`;
    } else e.textContent = '';
  });
  document.querySelectorAll('[data-ngay]').forEach(e => { const [n, b] = e.dataset.ngay.split('.').map(Number); e.textContent = dayDu(ngay(n, b)); });
  if (tiep) {
    const [n, b] = tiep, d = ngay(n, b), h = new Date(), tre = d < new Date(h.getFullYear(), h.getMonth(), h.getDate());
    $('tiep-nhan').textContent = tong ? 'Phần tiếp theo' : 'Bắt đầu từ đây';
    $('tiep-ten').textContent = `Tuần ${n}, ${b < 4 ? 'buổi ' + b : 'tổng kết'}: ${b < 4 ? tieuDe(n, b) : W[n - 1].bt.ten}`;
    $('tiep-ngay').textContent = tre ? `Theo lịch là ${dayDu(d)}, đang trễ.` : `Theo lịch: ${dayDu(d)}.`;
    $('tiep-nut').href = lienKet(n, b); $('tiep-nut').textContent = b < 4 ? 'Vào buổi học' : 'Làm bài tổng kết';
  } else {
    $('tiep-nhan').textContent = 'Hoàn thành'; $('tiep-ten').textContent = 'Bạn đã xong cả 26 tuần';
    $('tiep-ngay').textContent = 'Xem lại hồ sơ cuối khóa hoặc chọn chứng chỉ tiếp theo.'; $('tiep-nut').href = '#chung-chi'; $('tiep-nut').textContent = 'Xem chứng chỉ';
  }
}

/* ---------- Trang tuần ---------- */
const tieuChi = (n, b, ds) => `<ul class="tc">${ds.map((x, i) => `<li><label for="t-${n}-${b}-${i}"><input type="checkbox" id="t-${n}-${b}-${i}" data-t="${n}.${b}.${i}"><span>${dong(x)}</span></label></li>`).join('')}</ul>`;
function veTuan(w) {
  const n = w.n;
  $('noi-dung').innerHTML = `<header class="bang ngoc"><div class="cot"><p style="margin:0 0 6px">${PHAN[w.phan]}. ${khoang(n)}</p><h1 tabindex="-1">Tuần ${n}: ${esc(w.ten)}</h1><p style="font-size:19px">${dong(w.muc)}</p><p style="margin:0"><b>Sản phẩm cuối tuần:</b> ${dong(w.sp)}</p>
<nav class="muc" aria-label="Các buổi trong tuần">${[1, 2, 3, 4].map(b => `<a href="${lienKet(n, b)}">${cong(n, b)}${b < 4 ? 'Buổi ' + b : 'Tổng kết'}</a>`).join('')}</nav></div></header>
<div class="bang" style="padding-top:0"><div class="cot">
${w.buoi.map((x, i) => { const b = i + 1; return `<section class="buoi" id="tuan-${n}-buoi-${b}"><p class="ngay">Buổi ${b}, <span data-ngay="${n}.${b}"></span></p><h2>${esc(x.ten)}</h2><p class="y">${dong(x.muc)}</p>${md(x.bai)}
<div class="lam"><p class="nhan">Thực hành cuối buổi</p><h3>${esc(x.th)}</h3>${md(x.lam)}${x.kt ? `<p class="kt"><b>Kiểm chứng.</b> ${dong(x.kt)}</p>` : ''}<h4>Đạt khi</h4>${tieuChi(n, b, x.dat)}<p class="xong" data-x="${n}.${b}" aria-live="polite"></p></div></section>`; }).join('')}
<section class="buoi tk" id="tuan-${n}-tong-ket"><p class="ngay">Bài tổng kết, <span data-ngay="${n}.4"></span>, 1 giờ</p><h2>Tổng kết tuần ${n}</h2><h3>Ba điều cần nhớ</h3><ul class="nho">${w.nho.map(x => `<li>${dong(x)}</li>`).join('')}</ul>
<h3 style="margin-top:30px">Năm câu hỏi</h3><p>Trả lời không xem lại bài. Đúng từ 4 câu là đạt, làm lại bao nhiêu lần cũng được.</p><form id="hoi"></form>
<div class="lam"><p class="nhan">Sản phẩm nộp cuối tuần</p><h3>${esc(w.bt.ten)}</h3>${md(w.bt.lam)}<h4>Đạt khi</h4>${tieuChi(n, 4, w.bt.dat)}
<h4><label for="ghi-chu">Ghi chú và đường dẫn bằng chứng</label></h4><textarea id="ghi-chu" rows="4" data-n="${n}" placeholder="Ví dụ: đường dẫn commit, số đo, câu hỏi cho đàn anh"></textarea><p class="xong" data-x="${n}.4" aria-live="polite"></p></div></section>
<nav class="toi" aria-label="Chuyển tuần">${n > 1 ? `<a href="#tuan-${n - 1}">Tuần ${n - 1}: ${esc(W[n - 2].ngan)}</a>` : '<span></span>'}${n < 26 ? `<a href="#tuan-${n + 1}">Tuần ${n + 1}: ${esc(W[n].ngan)}</a>` : ''}</nav></div></div>`;
  $('ghi-chu').value = String(S.note[n]?.x || '');
  veHoi(w);
}
// Thứ tự lựa chọn đổi theo lần làm nhưng cố định trong một lần
function thuTu(n, i, lan) {
  let g = n * 7919 + i * 104729 + lan * 1299709 + 17; const a = [0, 1, 2, 3];
  for (let k = 3; k > 0; k--) { g = (g * 48271) % 2147483647; const j = g % (k + 1); [a[k], a[j]] = [a[j], a[k]]; }
  return a;
}
function veHoi(w) {
  const n = w.n, q = S.quiz[n] || {a: [], lan: 0}, a = q.a || [], cham = !!q.cham;
  $('hoi').innerHTML = w.hoi.map((h, i) => {
    const lc = [h.d, ...h.s];
    return `<fieldset><legend>${i + 1}. ${dong(h.q)}</legend>${thuTu(n, i, so(q.lan)).map(k => `<label class="lc${cham && k === 0 ? ' dung' : cham && a[i] === k ? ' sai' : ''}" for="h-${n}-${i}-${k}"><input type="radio" id="h-${n}-${i}-${k}" name="h-${n}-${i}" value="${k}" data-h="${i}"${a[i] === k ? ' checked' : ''}${cham ? ' disabled' : ''}><span>${dong(lc[k])}</span></label>`).join('')}${cham ? `<p class="vi"><b>${a[i] === 0 ? 'Đúng.' : 'Chưa đúng.'}</b> ${dong(h.v)}</p>` : ''}</fieldset>`;
  }).join('') + `<p class="kq" id="diem" aria-live="polite">${cham ? `Đúng ${so(q.diem)}/5. ${q.diem >= 4 ? 'Đạt phần câu hỏi.' : 'Đọc lại phần giải thích rồi làm lại.'}` : ''}</p><div class="hang">${cham ? '<button type="button" class="phu" id="lam-lai">Làm lại</button>' : '<button type="submit">Chấm bài</button>'}${so(q.cao) ? `<span>Điểm cao nhất: ${so(q.cao)}/5</span>` : ''}</div>`;
}

/* ---------- Sự kiện ---------- */
document.addEventListener('change', e => {
  const t = e.target;
  if (t.id === 'chon-tep') { if (t.files[0]) napTep(t.files[0]); t.value = ''; return; }
  if (t.dataset.t) { S.tick[t.dataset.t] = t.checked ? Date.now() : -Date.now(); luu(); capNhat(); }
  else if (t.dataset.h) { const q = S.quiz[dangXem] || {a: [], lan: 0}; q.a = [...(q.a || [])]; for (let i = 0; i < 5; i++) q.a[i] ??= -1; q.a[+t.dataset.h] = +t.value; S.quiz[dangXem] = {...q, t: Date.now()}; $('diem').textContent = ''; luu(); }
  else if (/^ngay\d$/.test(t.id)) {
    const i = +t.id.slice(4), d = [...S.ngay.d]; d[i] = +t.value;
    for (let k = i + 1; k < 4; k++) d[k] = Math.max(d[k], d[k - 1]);
    for (let k = i - 1; k >= 0; k--) d[k] = Math.min(d[k], d[k + 1]);
    S.ngay = {d, t: Date.now()}; luu(); veNgay(); capNhat();
  }
});
document.addEventListener('input', e => {
  if (e.target.id === 'ghi-chu') { S.note[e.target.dataset.n] = {x: e.target.value, t: Date.now()}; luu(); }
  if (e.target.id === 'o-tim') tim(e.target.value);
});
document.addEventListener('submit', e => {
  e.preventDefault(); const q = S.quiz[dangXem], a = q?.a || [], thieu = 5 - a.filter(x => x >= 0).length;
  if (thieu) { $('diem').textContent = `Còn ${thieu} câu chưa trả lời.`; return; }
  const d = a.filter(x => x === 0).length;
  S.quiz[dangXem] = {...q, cham: true, diem: d, cao: Math.max(so(q.cao), d), t: Date.now()};
  luu(); veHoi(W[dangXem - 1]); capNhat(); $('diem').scrollIntoView({block: 'center'});
});
document.addEventListener('click', async e => {
  const v = e.target.closest('[data-tep]'); if (v) { viecTep(v.dataset.tep); return; }
  if (e.target.id === 'lam-lai') { const q = S.quiz[dangXem]; S.quiz[dangXem] = {a: [], lan: so(q.lan) + 1, cao: so(q.cao), t: Date.now()}; luu(); veHoi(W[dangXem - 1]); $('hoi').scrollIntoView(); }
  const c = e.target.closest('[data-chep]');
  if (c) {
    const m = c.closest('.ma').querySelector('code');
    try { await navigator.clipboard.writeText(m.textContent); c.textContent = 'Đã chép'; }
    catch (x) { const r = document.createRange(); r.selectNodeContents(m); getSelection().removeAllRanges(); getSelection().addRange(r); c.textContent = 'Đã chọn, nhấn Ctrl+C'; }
    setTimeout(() => { c.textContent = 'Chép'; }, 2500);
  }
});
for (const s of ['pagehide', 'visibilitychange']) addEventListener(s, () => { ghi(); ghiTep(); });
addEventListener('storage', e => { if (e.key === KHOA && e.newValue) try { nhan(JSON.parse(e.newValue)); } catch (x) { /* bỏ qua */ } });

/* ---------- Tìm kiếm: bỏ dấu, giữ nguyên độ dài chuỗi để cắt đoạn trích ---------- */
const bo = s => s.toLowerCase().replace(/[^\x00-\x7f]/g, c => c === 'đ' ? 'd' : c.normalize('NFD')[0]);
let muc = null;
function tim(v) {
  muc ||= W.flatMap(w => [...w.buoi.map((b, i) => ({h: lienKet(w.n, i + 1), t: `Tuần ${w.n}, buổi ${i + 1}: ${b.ten}`, x: [b.muc, b.bai, b.th, b.lam].join(' ')})), {h: lienKet(w.n, 4), t: `Tuần ${w.n}, tổng kết: ${w.bt.ten}`, x: [...w.nho, w.bt.lam].join(' ')}])
    .map(m => { const x = m.x.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/[`*|]|\+\+\+|---/g, ' ').replace(/\s+/g, ' ').normalize('NFC'); return {...m, x, k: bo(x), kt: bo(m.t.normalize('NFC'))}; });
  const q = bo(v.trim().normalize('NFC')); if (q.length < 2) { $('kq-tim').innerHTML = ''; $('so-tim').textContent = ''; return; }
  const r = muc.map(m => ({m, d: (m.kt.includes(q) ? 100 : 0) + Math.min(m.k.split(q).length - 1, 50)})).filter(x => x.d).sort((a, b) => b.d - a.d);
  $('so-tim').textContent = r.length ? `${r.length} buổi có từ này${r.length > 25 ? ', hiện 25 buổi khớp nhất' : ''}.` : 'Không thấy. Thử từ ngắn hơn hoặc tên tiếng Anh của thuật ngữ.';
  $('kq-tim').innerHTML = r.slice(0, 25).map(({m}) => { const i = Math.max(0, m.k.indexOf(q)), a = Math.max(0, i - 60), c = m.k.includes(q); return `<li><a href="${m.h}">${esc(m.t)}</a><p>${a ? '… ' : ''}${esc(m.x.slice(a, i))}${c ? `<mark>${esc(m.x.slice(i, i + q.length))}</mark>` : ''}${esc(m.x.slice(c ? i + q.length : i, i + 130))} …</p></li>`; }).join('');
}

/* ---------- Trang chủ, chương trình, hình vẽ ---------- */
function veNgay() { for (let i = 0; i < 4; i++) $('ngay' + i).innerHTML = THU.map((t, k) => `<option value="${k}"${S.ngay.d[i] === k ? ' selected' : ''}>${t}</option>`).join(''); }
function veDanhSach() {
  $('ds').innerHTML = [1, 2, 3, 4].map(p => `<section class="phan"><h2>${PHAN[p]}</h2><p>${PHU[p]}</p><div class="scroll"><table class="stack"><thead><tr><th>Tuần</th><th>Học gì</th><th>Sản phẩm</th></tr></thead><tbody>${W.filter(w => w.phan === p).map(w => `<tr><td data-l="Tuần">${w.n} (${khoang(w.n)})</td><td data-l="Học gì"><a href="#tuan-${w.n}">${esc(w.ten)}</a></td><td data-l="Sản phẩm">${/^Bản thiết kế|^Phương án bảo vệ|^Hồ sơ/.test(w.sp) ? `<b>${esc(w.sp)}</b>` : esc(w.sp)}</td></tr>`).join('')}</tbody></table></div></section>`).join('');
}
function veHinh() {
  const hop = (x, y, w, t, c = '') => `<rect class="${c}" x="${x - w / 2}" y="${y}" width="${w}" height="38" rx="4"/><text x="${x}" y="${y + 24}" text-anchor="middle">${t}</text>`;
  const day = (A, y1, B, y2) => A.flatMap(a => B.map(b => `<line x1="${a}" y1="${y1}" x2="${b}" y2="${y2}"/>`)).join('');
  const c = [130, 290], ac = [70, 210, 350], sp = [80, 210, 340], lf = [54, 158, 262, 366];
  $('ve1').innerHTML = day([210], 42, c, 84) + day(c, 122, c, 164) + day(c, 202, ac, 248) + hop(210, 4, 230, 'Tường lửa, hai nhà mạng', 'ph') + hop(130, 84, 130, 'Core 1') + hop(290, 84, 130, 'Core 2') + hop(130, 164, 130, 'Distribution 1') + hop(290, 164, 130, 'Distribution 2') + ac.map((x, i) => hop(x, 248, 126, 'Access tầng ' + (i + 1))).join('');
  $('ve2').innerHTML = day(sp, 62, lf, 144) + lf.map(x => `<line x1="${x}" y1="182" x2="${x}" y2="238"/>`).join('') + sp.map((x, i) => hop(x, 24, 104, 'Spine ' + (i + 1))).join('') + lf.map((x, i) => hop(x, 144, 96, i < 3 ? 'Leaf ' + (i + 1) : 'Border leaf')).join('') + lf.map((x, i) => hop(x, 238, 96, ['Máy chủ', 'Máy chủ', 'Lưu trữ', 'Tường lửa'][i], 'ph')).join('');
}

/* ---------- Điều hướng theo tên sau dấu # ---------- */
const TK = ['so-sanh', 'cong-cu', 'chung-chi', 'nghiem-thu', 'tin-cay', 'nguon'];
function dieuHuong(dau) {
  const h = location.hash.slice(1), m = h.match(/^tuan-(\d+)(?:-(buoi-[123]|tong-ket))?$/), n = m && +m[1] >= 1 && +m[1] <= 26 ? +m[1] : 0;
  const v = n ? 'tuan' : TK.includes(h) || h === 'tham-khao' ? 'tham-khao' : ['chuong-trinh', 'tim-bai'].includes(h) ? h : 'trang-chu';
  for (const x of ['trang-chu', 'chuong-trinh', 'tuan', 'tham-khao', 'tim-bai']) $('v-' + x).hidden = x !== v;
  document.querySelectorAll('.dau a').forEach(a => a.dataset.v === v ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  const cu = dangXem; dangXem = n;
  if (n && (cu !== n || !$('noi-dung').firstChild)) veTuan(W[n - 1]);
  capNhat();
  document.title = n ? `Tuần ${n}: ${W[n - 1].ngan}` : 'Học mạng 26 tuần';
  const dich = n ? m[2] && $(h) : (TK.includes(h) || h === 'tien-do') && $(h);
  if (dich) dich.scrollIntoView(); else if (!dau || h) scrollTo(0, 0);
  if (n) { const u = $('rack2').querySelector(`[data-u="${n}"]`), r = $('rack2'); if (r.offsetHeight) r.scrollTop = u.offsetTop - r.offsetHeight / 3; }
  if (!dau) (v === 'tim-bai' ? $('o-tim') : dich ? null : $('v-' + v).querySelector('h1'))?.focus({preventScroll: true});
}

if (Array.isArray(self.BAI_HOC)) {
  W = self.BAI_HOC; veRack('rack'); veRack('rack2'); veNgay(); veDanhSach(); veHinh(); dieuHuong(true);
  addEventListener('hashchange', () => dieuHuong(false));
  addEventListener('resize', capNhat);
  noiTaiKhoan();
  khoiDongTep();
} else { $('tong').textContent = ''; $('tiep-nhan').textContent = 'Chưa tải được bài học'; $('tiep-ten').textContent = 'Để ba tệp index.html, app.js, bai-hoc.js trong cùng một thư mục rồi tải lại trang'; $('tiep-nut').hidden = true; }
}
