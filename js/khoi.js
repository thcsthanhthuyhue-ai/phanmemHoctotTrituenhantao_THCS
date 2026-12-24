/* =====================================================================
   KHỐI LỚP 6 – 9: khai báo bài học, sơ đồ tư duy, ngân hàng câu hỏi
   themKhoi({ so: 7, ten: 'Lớp 7 …', bai: [ BAI({...}), … ] })
   Một bài:
     so, ten, en (tên tiếng Anh), ic (biểu tượng)
     tt: ['Chủ đề trung tâm', [['Nhánh 1', 'ý', 'ý'], ['Nhánh 2', 'ý', …], …]]   – sơ đồ tư duy
     nho: 'Điều cần ghi nhớ'                                                      – khung ghi nhớ
     hinh: { k: 'ai_flow', … }                                                    – hình minh hoạ (tuỳ chọn)
     mc, tf, sa: câu hỏi nhiều lựa chọn / đúng sai / trả lời ngắn (song ngữ ['vi', 'en'])
     mt, fl, ms, od, cl: dạng ôn tập thêm (ghép cột, điền khuyết, nhiều đáp án, sắp xếp, phân loại)
     yc: mã và nội dung yêu cầu cần đạt (QĐ 2422/QĐ-BGDĐT);  tl: câu tự luận, nhiệm vụ thực hành
     kt: { tf, sa } câu chỉ dùng khi kiểm tra; boOD, boCL: không lấy bài sắp xếp, phân loại làm câu kiểm tra
   ===================================================================== */
window.KP = window.KP || {};
function themKhoi(k) {
  const so = k.so;
  KP[so] = { so, ten: k.ten, bai: k.bai };
  themChuong({ so, thuMuc: 'lop' + so, ten: L(k.ten, k.en || k.ten, k.en || k.ten),
    kiemTra: { name: L(`Tổng hợp Lớp ${so} (12 bài)`, `Grade ${so} review test (12 lessons)`, `Contrôle de synthèse – niveau ${so}`), desc: L(`Câu hỏi trộn ngẫu nhiên từ cả 12 bài AI lớp ${so}.`, `Questions mixed from all 12 grade ${so} AI lessons.`, `Questions mélangées des 12 leçons.`) },
    bai: k.bai.map(b => ({ id: `L${so}B${b.so}`, icon: b.ic || '🤖', name: L(`Bài ${b.so}. ${b.ten}`, `Lesson ${b.so}. ${b.en || b.ten}`, `Leçon ${b.so}. ${b.en || b.ten}`), desc: L(b.nho || '', b.nho || '', b.nho || '') })) });
  k.bai.forEach(b => {
    const arr = v => v ? (Array.isArray(v) ? v : [v]) : [], id = `L${so}B${b.so}`;
    const B = BANKS[id] = { mc: arr(b.mc), tf: arr(b.tf), sa: arr(b.sa), mt: arr(b.mt), fl: arr(b.fl), ms: arr(b.ms), od: arr(b.od), cl: arr(b.cl), tl: arr(b.tl), yc: b.yc || '' };
    B.mc.forEach(q => { if (q.a === undefined) q.a = 0; });
    ['mc', 'tf', 'sa'].forEach(p => B[p].forEach(q => q.tay = 1)); // câu soạn trực tiếp theo sách giáo khoa
    B.sa.forEach(q => { if (q.type === 'set') q.lt = 1; });
    cauDanhGia(B, b, so);
    /* phương án, nhận định luôn có dấu kết câu */
    B.mc.forEach(q => q.o.forEach(dauKetCau)); B.tf.forEach(q => q.s.forEach(s => dauKetCau(s[0])));
    B.ms.forEach(q => q.o.forEach(dauKetCau)); ['mt', 'od', 'cl'].forEach(p => B[p].forEach(q => dauKetCau(q.q))); B.ms.forEach(q => { if (!/[.?!:]$/.test(q.q.vi)) { q.q.vi += ':'; if (q.q.en) q.q.en += ':'; } });
  });
}
const dauKetCau = o => { ['vi', 'en', 'fr'].forEach(l => { if (o && typeof o[l] === 'string' && !/^\.\w/.test(o[l]) && !/[.?!…][”"’)]?$/.test(o[l].trim())) o[l] = o[l].trim() + '.'; }); };
const BAI = b => b;
/* có bản tiếng Anh thật (không phải bản sao tiếng Việt) – dùng cho phần song ngữ */
const coTiengAnh = it => { const q = it.q || it.ctx; return !!(q && q.en && q.en !== q.vi); };

/* ---------- SƠ ĐỒ TƯ DUY (SVG) ---------- */
const MAU_NHANH = ['#d81b60', '#00897b', '#f57c00', '#5e35b1', '#1e88e5', '#7cb342', '#e53935'];
function chiaDong(t, max) { const w = String(t).split(/\s+/), out = []; let c = ''; w.forEach(x => { if ((c + ' ' + x).trim().length > max && c) { out.push(c); c = x; } else c = (c + ' ' + x).trim(); }); if (c) out.push(c); return out; }
function soDoTuDuy(goc, nhanh) {
  const W = 1040, n = nhanh.length, cols = [[], []];
  nhanh.forEach((b, i) => cols[i < Math.ceil(n / 2) ? 0 : 1].push({ b, i }));
  const hOf = b => 44 + (b.length - 1) * 0;
  const leafH = t => chiaDong(t, 28).length * 17 + 10;
  const blockH = b => Math.max(46, b.slice(1).reduce((s, t) => s + leafH(t) + 6, 0)) + 22;
  const colH = c => c.reduce((s, o) => s + blockH(o.b), 0);
  const H = Math.max(420, Math.max(colH(cols[0]), colH(cols[1])) + 40), cx = W / 2, cy = H / 2;
  let s = `<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" class="sdtd" role="img" style="width:100%;height:auto;font-family:Arial,sans-serif"><rect width="${W}" height="${H}" rx="18" fill="#fff8fb"/>`;
  let edges = '', nodes = '';
  cols.forEach((col, side) => {
    let y = (H - colH(col)) / 2;
    col.forEach(({ b, i }) => {
      const c = MAU_NHANH[i % MAU_NHANH.length], bh = blockH(b), by = y + bh / 2, dir = side ? 1 : -1;
      const bx = cx + dir * 185, bw = 140;
      edges += `<path d="M${cx} ${cy} C ${cx + dir * 110} ${cy}, ${bx - dir * 110} ${by}, ${bx - dir * bw / 2} ${by}" stroke="${c}" stroke-width="5" fill="none" stroke-linecap="round"/>`;
      const tl = chiaDong(b[0], 15);
      nodes += `<rect x="${bx - bw / 2}" y="${by - 12 - tl.length * 9}" width="${bw}" height="${24 + tl.length * 18}" rx="14" fill="${c}"/>` + tl.map((l, k) => `<text x="${bx}" y="${by + 5 - (tl.length - 1) * 9 + k * 18}" font-size="15" font-weight="700" fill="#fff" text-anchor="middle">${esc(l)}</text>`).join('');
      let ly = y + 11;
      const leaves = b.slice(1), tot = leaves.reduce((s2, t) => s2 + leafH(t) + 6, 0) - 6; ly = by - tot / 2;
      leaves.forEach(t => {
        const lh = leafH(t), lw = 222, lx = side ? bx + bw / 2 + 18 : bx - bw / 2 - 18 - lw, my = ly + lh / 2;
        edges += `<path d="M${bx + dir * bw / 2} ${by} C ${bx + dir * (bw / 2 + 18)} ${by}, ${(side ? lx : lx + lw) - dir * 14} ${my}, ${side ? lx : lx + lw} ${my}" stroke="${c}" stroke-width="2.2" fill="none" opacity=".8"/>`;
        const ls = chiaDong(t, 28);
        nodes += `<rect x="${lx}" y="${ly}" width="${lw}" height="${lh}" rx="9" fill="#fff" stroke="${c}" stroke-width="1.6"/>` + ls.map((l, k) => `<text x="${lx + 10}" y="${ly + 19 + k * 17}" font-size="13.5" fill="#1d2433">${esc(l)}</text>`).join('');
        ly += lh + 6;
      });
      y += bh;
    });
  });
  const gl = chiaDong(goc, 14);
  nodes += `<ellipse cx="${cx}" cy="${cy}" rx="98" ry="${34 + gl.length * 10}" fill="#ad1457" stroke="#f8bbd0" stroke-width="6"/>` + gl.map((l, k) => `<text x="${cx}" y="${cy + 6 - (gl.length - 1) * 10 + k * 20}" font-size="17" font-weight="800" fill="#fff" text-anchor="middle">${esc(l)}</text>`).join('');
  return s + edges + nodes + '</svg>';
}

/* =====================================================================
   HAI KHO CÂU HỎI TRONG MỖI BÀI
   - lt = 1: chỉ dùng khi Luyện tập;  kt = 1: chỉ dùng khi Kiểm tra (học sinh chưa gặp lúc luyện tập);
     không đánh dấu: dùng cho cả hai.
   - nhom: các câu dựng từ cùng một dữ liệu; mỗi đề chỉ lấy 1 câu trong một nhóm.
   Câu dành riêng cho kiểm tra: 1 câu đúng sai, 1 câu trả lời ngắn soạn theo yêu cầu cần đạt (b.kt) và các câu
   dựng từ bài ghép cột, phân loại, sắp xếp. Thứ tự trộn cố định: mọi máy tạo ra câu giống nhau.
   ===================================================================== */
IMGK.ai_sodo = ({ g = '', n = [] }) => soDoTuDuy(g, n);
const NGAN_HANG = 2; // tăng số này khi đổi thứ tự hoặc số lượng câu trong ngân hàng
function sinhRng(seed) { let s = seed | 0; return () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function cauDanhGia(B, b, so) {
  const R = sinhRng(so * 1000 + b.so * 37 + 11), tron = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(R() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  for (let z = 0; z < so * 3 + b.so * 5; z++) R();
  const vi = x => (x && typeof x === 'object' && 'vi' in x) ? x.vi : String(x), kt = b.kt || {}, nhay = s => /^“/.test(s) ? s : `“${s}”`;
  const them = (p, q, nhom) => { q.kt = 1; if (nhom) q.nhom = nhom; B[p].push(q); };
  if (kt.tf) them('tf', kt.tf); if (kt.sa) them('sa', kt.sa);
  const mt = B.mt[0], cl = B.cl[0], od = B.od[0];
  if (mt) { const ps = mt.pairs.map(p => [vi(p[0]), vi(p[1])]);
    ps.forEach((x, i) => { const sai = tron([...new Set(ps.map(p => p[1]))].filter(y => y !== x[1])).slice(0, 3); if (sai.length < 3) return;
      them('mc', MC('B', `Trong bài “${b.ten}”, nội dung nào sau đây đúng với ${nhay(x[0])}?`, [x[1]].concat(sai), `${nhay(x[0])} – ${x[1]}.`), 'ghep'); }); }
  if (cl && !kt.boCL) { const k = Math.floor(R() * cl.g.length), dem = g => cl.o.filter(o => o[1] === g).length, g = dem(k) <= 4 ? k : (k + 1) % cl.g.length;
    if (dem(g) >= 2 && dem(g) <= 4) { let ds, dap, z = 0;
      do { ds = tron(cl.o); dap = ds.map((o, i) => o[1] === g ? i + 1 : 0).filter(Boolean).join(''); } while (/^(123|456|1234|3456)$/.test(dap) && ++z < 20);
      them('sa', DS('H', `${vi(cl.q)} Chọn các mục thuộc nhóm “${vi(cl.g[g])}”.`, ds.map(o => vi(o[0]) + (/[.?!…]”?$/.test(vi(o[0])) ? '' : '.')), dap, `Nhóm “${vi(cl.g[g])}”: ${ds.filter(o => o[1] === g).map(o => vi(o[0])).join('; ')}.`)); } }
  if (od && !kt.boOD && od.o.length >= 3 && od.o.length <= 4) { const n = od.o.length; let p, z = 0; do { p = tron(od.o.map((_, i) => i)); } while (p.every((x, i) => x === i || x === n - 1 - i) && ++z < 20);
    them('sa', SA('H', 'set', od.o.map((_, i) => p.indexOf(i) + 1).join(''), `${vi(od.q)} Ghi dãy số theo đúng thứ tự các bước, viết liền.` + p.map((x, i) => `<br>(${i + 1}) ${vi(od.o[x])}.`).join(''), `Thứ tự đúng: ${od.o.map(vi).join(' → ')}.`)); }
}
/* Các câu dùng được cho một chế độ: 'test' (kiểm tra) hoặc 'practice' (luyện tập) */
const cauCua = (id, p, mode) => (BANKS[id][p] || []).map((q, i) => ({ t: id, p, i, q })).filter(x => !/^L\dB/.test(id) || (mode === 'practice' ? !x.q.kt : !x.q.lt)).map(({ t, p, i }) => ({ t, p, i }));
/* Bỏ bớt để mỗi bài chỉ còn 1 câu trong mỗi nhóm cùng dữ liệu (danh sách đưa vào đã được trộn) */
const motCauMoiNhom = ds => { const co = new Set(); return ds.filter(x => { const g = BANKS[x.t][x.p][x.i].nhom; if (!g) return true; const k = x.t + g; if (co.has(k)) return false; co.add(k); return true; }); };
