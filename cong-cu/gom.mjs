// Gom các trò về chung một web. Mỗi trò vẫn được sửa ở kho riêng; lệnh này chép bản mới nhất vào thư mục cùng tên ở đây,
// gắn phần dùng chung (chung.js: vuốt quay lại, nút tròn chọn trò; nhan.js: nhận tiến độ từ địa chỉ cũ) rồi ghi lại mã tệp trong sw.js.
//   node cong-cu/gom.mjs <thư mục chứa các kho>      GitHub tự chạy, xem .github/workflows/gom.yml
import { createHash } from 'node:crypto'; import { cpSync, existsSync, readFileSync, rmSync, writeFileSync, renameSync } from 'node:fs'; import { dirname, join } from 'node:path'; import { fileURLToPath } from 'node:url';
const cc = dirname(fileURLToPath(import.meta.url)), goc = dirname(cc), kho = process.argv[2], KHO = ['the-gioi-loai-kien', 'the-gioi-loai-ong', 'tu-do-lap-lanh', 'be-doc-sach'];
const ma = b => createHash('sha256').update(b).digest('hex'), doc = f => readFileSync(join(cc, f), 'utf8').trim();
const dau = `<!--GOC-NHAN--><script>${doc('nhan.js')}</script><!--/GOC-NHAN-->`, cuoi = `<!--GOC-CHUNG--><script>${doc('chung.js')}</script><!--/GOC-CHUNG-->`;
const phai = (ok, loi) => { if (!ok) throw new Error(loi); };
// Đếm lượt mở Tiệm bánh: lấy đúng đoạn đếm của trang chung, đổi tên trang. Gắn ở đây để bản đóng gói mới của tiệm không làm mất.
const dem = (() => {
  const m = readFileSync(join(goc, 'index.html'), 'utf8').match(/<script>\/\* Đếm lượt mở[\s\S]*?<\/script>/); phai(m, 'index.html: không thấy đoạn đếm lượt');
  const s = m[0].replace("const p='trang-chung'", "const p='banh'").replace("if(h===location.hostname)h='';", ''); phai(s.includes("const p='banh'") && !s.includes('if(h===location.hostname)'), 'index.html: đoạn đếm lượt đã đổi khác');
  return `<!--GOC-DEM-->${s}<!--/GOC-DEM-->`;
})();

// Tên, lời giới thiệu và ảnh hiện ra khi ai đó gửi link của trò qua Facebook, Zalo. Ảnh nằm ở img/chia-se/ của trang chung.
const LINK = {
  'the-gioi-loai-kien': ['Thế giới loài kiến', 'Cho kiến ăn, nhìn vào trong tổ, học chữ cùng kiến.', 'kien'], 'the-gioi-loai-ong': ['Thế giới loài ong', 'Trồng hoa, xem ong hút mật, học chữ cùng ong.', 'ong'],
  'tu-do-lap-lanh': ['Tủ đồ lấp lánh', 'Thiết kế váy cho công chúa.', 'vay'], 'be-doc-sach': ['Bé đọc sách', 'Truyện tranh có giọng đọc.', 'sach'], 'tiem-banh': ['Tiệm bánh Toán học', 'Làm bánh, bán bánh, tập tính tiền.', 'tiem-banh'],
};
const the = tro => { const [t, l, a] = LINK[tro], W = 'https://project.imiu.info/'; return `<!--GOC-LINK-->${Object.entries({ type: 'website', site_name: 'Góc chơi của bé', locale: 'vi_VN', url: `${W}${tro}/`, title: t, description: `${l} Miễn phí, mở link là chơi ngay, không cần tải hay đăng ký.`, image: `${W}img/chia-se/${a}.jpg`, 'image:width': 1200, 'image:height': 630 }).map(([k, v]) => `<meta property="og:${k}" content="${v}">`).join('')}<meta name="twitter:card" content="summary_large_image"><!--/GOC-LINK-->`; };

function gan(d, tro) {
  const sua = (f, fn) => { // sửa một tệp rồi thay mã cũ của nó trong các bảng kê bằng mã mới
    const cu = readFileSync(join(d, f)), moi = Buffer.from(fn(cu.toString('utf8'))); if (cu.equals(moi)) return; writeFileSync(join(d, f), moi); const a = ma(cu), b = ma(moi); let thay = 0;
    for (const t of ['sw.js', 'files.json']) { if (!existsSync(join(d, t))) continue; const s = readFileSync(join(d, t), 'utf8'), s2 = s.replaceAll(new RegExp(`(["']${f.replaceAll('.', '\\.')}["']\\s*:\\s*\\[?\\s*["'])(${a.slice(0, 10)}[0-9a-f]*)(["'])(,\\s*${cu.length}(?=\\]))?`, 'g'), (_, x, h, y, n) => { phai(a.startsWith(h), `${tro}/${f}: mã lạ`); thay++; return x + b.slice(0, h.length) + y + (n ? n.replace(cu.length, moi.length) : ''); }); if (s2 !== s) writeFileSync(join(d, t), s2); }
    if (tro === 'tu-do-lap-lanh') { const s = readFileSync(join(d, 'sw.js'), 'utf8'), s2 = s.replace(/const V='khung-[^']+'/, `const V='khung-${b.slice(0, 12)}'`); phai(s2 !== s, 'tu-do-lap-lanh: không thấy V'); writeFileSync(join(d, 'sw.js'), s2); thay++; }
    if (tro === 'tiem-banh') { const s = readFileSync(join(d, 'sw.js'), 'utf8'), s2 = s.replace(/const V = '[^']+'/, `const V = '${ma(s).slice(0, 12)}'`); phai(s2 !== s, 'tiem-banh: không thấy V'); writeFileSync(join(d, 'sw.js'), s2); }
    phai(thay, `${tro}/${f}: không thấy trong bảng kê của sw.js`);
  };
  if (tro.startsWith('the-gioi')) sua('js/pwa.js', s => { const m = s.replace('/\\.github\\.io$/', '/(\\.github\\.io|^project\\.imiu\\.info)$/'); phai(m !== s, `${tro}/js/pwa.js: đã đổi khác`); return m; });
  // Cùng một địa chỉ web thì mỗi trò phải có mã cài riêng, không thì máy tưởng là cùng một app
  if (tro !== 'tiem-banh') sua('manifest.webmanifest', s => { const o = JSON.parse(s); if (!o.id && tro === 'tu-do-lap-lanh') return s; o.id = `/${tro}/`; return JSON.stringify(o, null, 1); });
  sua('index.html', s => {
    s = s.replace(/<!--GOC-LINK-->[\s\S]*?<!--\/GOC-LINK-->/, '').replace(/<!--GOC-NHAN-->[\s\S]*?<!--\/GOC-NHAN-->/, '').replace(/<!--GOC-DEM-->[\s\S]*?<!--\/GOC-DEM-->\n?/, '').replace(/<!--GOC-CHUNG-->[\s\S]*?<!--\/GOC-CHUNG-->\n?/, '');
    if (tro !== 'tiem-banh') { // đếm lượt mở: địa chỉ mới, và nhớ nơi khách đến từ trước khi được chuyển sang
      const s2 = s.replace("location.hostname!=='trungdoanhong.github.io'", "location.hostname!=='project.imiu.info'").replace("if(h===location.hostname)h='';", "if(h==='trungdoanhong.github.io')h=S.getItem('nguon-cu')||'';"); phai(s2.includes("!=='project.imiu.info'") && s2.includes('nguon-cu'), `${tro}: phần đếm lượt đã đổi khác`); s = s2;
      s = s.replace(/<meta charset="?utf-8"?>/i, m => m + dau); phai(s.includes(dau), `${tro}: thiếu meta charset`);
    }
    s = s.replace(/<meta charset="?utf-8"?>/i, m => m + the(tro)); phai(s.includes('<!--GOC-LINK-->'), `${tro}: thiếu meta charset`);
    const i = s.lastIndexOf('</body>'), v = i < 0 ? s.length : i; return s.slice(0, v) + (tro === 'tiem-banh' ? dem + '\n' : '') + cuoi + '\n' + s.slice(v);
  });
}
for (const t of kho ? KHO : []) {
  const tu = join(kho, t), tam = join(goc, '.tam-' + t); phai(existsSync(join(tu, 'index.html')), `${t}: không có index.html`); rmSync(tam, { recursive: true, force: true });
  cpSync(tu, tam, { recursive: true, filter: p => !/^(\.git|\.github|\.nojekyll|CNAME|README\.md|_headers|tools-.*|chuyen\.html)$/.test(p.slice(tu.length + 1).split('/')[0]) });
  gan(tam, t); rmSync(join(goc, t), { recursive: true, force: true }); renameSync(tam, join(goc, t)); console.log('xong', t);
}
gan(join(goc, 'tiem-banh'), 'tiem-banh'); console.log('xong tiem-banh');
