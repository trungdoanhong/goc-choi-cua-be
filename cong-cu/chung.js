/* Phần dùng chung cho mọi trò trong Góc chơi của bé. cong-cu/gom.mjs chép vào cuối index.html của từng trò, đừng sửa ở đó.
   1. Vuốt hoặc bấm quay lại: lùi một màn trong trò; đang ở màn đầu thì về trang chung, không văng khỏi web.
   2. Nút tròn: mở bảng chọn trò khác.
   3. Sách và tiệm bánh: có bản mới thì tự mở lại trang để dùng luôn, không chờ lần mở sau.
   Cách làm: mỗi màn sâu thêm một bậc thì ghi thêm một mục vào lịch sử trình duyệt. Mỗi trò chỉ khai báo sau() = đang sâu mấy bậc, len() = lùi một bậc. */
(() => {
  if (window.top !== window) return;
  const $ = q => document.querySelector(q), seen = q => { const e = $(q); return !!e && !e.hidden; }, app = location.pathname.split('/').filter(Boolean).at(-1) || '', bam = q => { const e = $(q); e?.click(); return !!e; };

  /* ---------- từng trò ---------- */
  const vuon = { // loài kiến, loài ong
    sau: () => (document.body.dataset.mode !== 'feed') + !!$('#screen .reader') + seen('#follow') + !!$('#parents')?.open,
    len: () => { if ($('#parents')?.open) $('#parents').close(); else if (seen('#follow')) bam('#unfollow'); else if (!bam('#screen .reader button.round')) bam('#nav [data-m=feed]'); },
    css: '@media(max-width:600px){#start h1{margin-top:calc(58px - 5vh)}}#gc-nut{left:calc(12px + env(safe-area-inset-left,0px));top:calc(11px + env(safe-area-inset-top,0px))}#bar{padding-left:calc(66px + env(safe-area-inset-left,0px))}@media(max-width:430px){#bar{gap:4px;padding-left:54px;padding-right:6px}#gc-nut{left:6px;width:43px;height:43px}#lang button{padding-left:6px;padding-right:6px;font-size:13px}#stats{gap:4px}}@media(max-height:560px) and (orientation:landscape){body.in #gc-nut{left:calc(94px + env(safe-area-inset-left,0px))}#bar{padding-left:calc(149px + env(safe-area-inset-left,0px))}}',
  };
  // Tiệm bánh: bọc hàm frame(số bước, bước, màn quay về) của trò để biết khung đang mở nằm dưới màn nào. Màn quay về không có tên trong bảng thì coi như sâu hơn màn vừa rời một bậc.
  let khung = 2, khoa = '', tran = 99, boFrame = null;
  const trongNha = () => { try { return !!inNha && !!W3.ok; } catch { return false; } }; // inNha, W3 là biến của tiệm bánh
  const tang = () => !$('#app > :not(.boot)') || $('.world.vil') || $('.home.tiles') ? 0 : $('.goc') ? 1 + trongNha() : $('.play') ? khung : 1;
  const traTien = () => !!$('.play.mkt .sellc') && !!$('.play.mkt #bk'); // ở chợ, bước trả tiền: lùi về bước chọn món
  const boc = () => {
    const goc = window.frame; if (typeof goc !== 'function' || goc === boFrame) return;
    window.frame = boFrame = function (n, i, ve) {
      const ten = ve ? ve.name || String(ve) : 'bakery', cha = { home: 0, bakery: 1, nha: 1, farm: 1, trip: 1, gocHoc: 1 + trongNha(), nhat: 2, han: 2, cnNha: 2, ukNha: 2, phap: 2 }[ten];
      const moi = cha !== undefined ? cha + 1 : ten === khoa && $('.play') ? khung : tang() + 1;
      khung = Math.max(1, Math.min(moi, tran)); khoa = ten; return goc.apply(this, arguments);
    };
  };
  const TRO = {
    'the-gioi-loai-kien': vuon, 'the-gioi-loai-ong': vuon,
    'tu-do-lap-lanh': {
      sau: () => { const s = window.G?.E.screen, d = { stories: 1, songs: 1, games: 1, album: 1, parents: 1, days: 1, day: 2, start: 0, home: 0, photo: 2, story: 2, sing: 2, quiz: 2, pairs: 2 }[s] ?? +!!s; /* màn mới chưa khai thì coi như sâu một bậc, để lùi không văng ra trang chung */ return s === 'studio' ? ($('.tools [aria-label^="Bộ đồ"]') || !$('.tools') ? 1 : 2) : d + (s === 'album' && !!$('.shown')); },
      len: () => { if (window.G.E.screen === 'album' && bam('.shown [aria-label="Đóng"]')) return; if (!bam('.top [aria-label="Về"]')) window.G.go(window.G.home); },
      dau: () => ['start', 'home'].includes(window.G?.E.screen),
      css: '#gc-nut{right:calc(1rem + env(safe-area-inset-right,0px));top:calc(.95rem + env(safe-area-inset-top,0px))}body.gc-dau .top{padding-right:calc(1rem + 58px)}',
    },
    'be-doc-sach': {
      goc: () => +!!location.hash.slice(1), sau: () => +!!location.hash.slice(1),
      len: () => { history.replaceState({ d: 0 }, '', location.pathname + location.search); dispatchEvent(new HashChangeEvent('hashchange')); },
      css: '#gc-nut{position:absolute;right:calc(14px + env(safe-area-inset-right,0px));top:calc(14px + env(safe-area-inset-top,0px))}',
    },
    'tiem-banh': {
      // Khung .play dùng cho nhiều tầng: bài trong tiệm, nước đang thăm, quầy quà ở nước ấy... nên độ sâu tính theo màn mà nút quay về của khung dẫn tới
      sau: () => { boc(); return tang() + traTien() + !!$('.shade'); },
      len: () => { if ($('.shade')) { dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', cancelable: true })); return; } if (traTien()) { bam('#bk'); return; } tran = tang() - 1; try { if (!bam('#hm') && !bam('button#bk')) window.home?.(); } finally { setTimeout(() => { tran = 99; }, 0); } },
      css: '#gc-nut{right:calc(14px + env(safe-area-inset-right,0px));top:calc(70px + env(safe-area-inset-top,0px))}',
    },
  };
  const T = TRO[app]; if (!T) return;

  /* ---------- nút tròn và bảng chọn trò ---------- */
  const GAME = [['/the-gioi-loai-ong/', 'ong', 'Loài ong'], ['/the-gioi-loai-kien/', 'kien', 'Loài kiến'], ['/tu-do-lap-lanh/', 'vay', 'Tủ đồ lấp lánh'], ['/be-doc-sach/', 'sach', 'Bé đọc sách'], ['/tiem-banh/', 'tiem-banh', 'Tiệm bánh Toán học']];
  const KHOA = [['https://sinh-vat-tren-trai-dat.deltaxrobotics.workers.dev/', 'sinh-vat', 'Sinh vật trên Trái Đất'], ['https://co-the-cua-be.deltaxrobotics.workers.dev/', 'co-the-ngang', 'Thành phố bên trong bé'], ['https://vu-tru-cua-chung-ta.deltaxrobotics.workers.dev/', 'vu-tru', 'Vũ trụ của chúng ta']];
  /* Ba app khoa học nằm ở máy chủ khác, chưa có bộ đếm riêng: đếm lượt bấm vào từ đây, mỗi cửa sổ một lượt mỗi app */
  document.addEventListener('click', e => { try { const a = e.target.closest?.('a[href*=".deltaxrobotics.workers.dev"]'), m = a && /\/\/(sinh-vat|co-the|vu-tru)/.exec(a.href), k = m && 'bam-' + m[1].replace('-', ''); if (!k || location.hostname !== 'project.imiu.info' || navigator.webdriver || sessionStorage.getItem(k)) return; sessionStorage.setItem(k, '1'); fetch('https://abacus.jasoncameron.dev/hit/goc-choi-cua-be-7k2m/' + k, { credentials: 'omit', referrerPolicy: 'no-referrer', cache: 'no-store', keepalive: true }).catch(() => {}); } catch {} }, true);
  const css = document.createElement('style'); css.textContent = `
#gc-nut{position:fixed;z-index:15;width:46px;height:46px;margin:0;padding:0;border:0;border-radius:50%;display:grid;place-items:center;background:#1763d6;color:#fff;box-shadow:0 3px 0 #0d428f,0 5px 12px #0003;cursor:pointer;touch-action:manipulation}
#gc-nut[hidden]{display:none}#gc-nut svg{width:26px;height:26px;display:block}#gc-nut:active{transform:translateY(2px);box-shadow:0 1px 0 #0d428f}
#gc-nut:focus-visible,#gc-bang :focus-visible{outline:4px solid #ffc42e;outline-offset:2px}
#gc-bang{position:fixed;inset:0;margin:auto;width:min(760px,calc(100vw - 20px));max-width:none;height:fit-content;max-height:calc(100dvh - 20px);overflow:auto;overscroll-behavior:contain;touch-action:pan-y;box-sizing:border-box;padding:14px;border:0;border-radius:26px;background:#fff6dc;color:#4a2410;font-family:"Baloo 2",system-ui,sans-serif;text-align:left}
#gc-bang::backdrop{background:#1b0d04b3}
#gc-bang h2{margin:0;font:800 23px/1.2 "Baloo 2",system-ui,sans-serif;color:inherit}#gc-bang h3{margin:14px 0 6px;font:800 18px/1.2 "Baloo 2",system-ui,sans-serif;color:inherit}
#gc-bang .d{display:flex;align-items:center;justify-content:space-between;gap:10px}
#gc-bang .x{flex:none;width:46px;height:46px;padding:0;border:0;border-radius:50%;display:grid;place-items:center;background:#4a2410;color:#fff;cursor:pointer}#gc-bang .x svg{width:24px;height:24px}
#gc-bang .l{display:grid;grid-template-columns:repeat(auto-fill,minmax(136px,1fr));gap:10px}
#gc-bang a{display:block;overflow:hidden;border-radius:18px;background:#fff;color:#4a2410;text-decoration:none;font:700 16px/1.2 "Baloo 2",system-ui,sans-serif;box-shadow:0 3px 0 #e2c79a}
#gc-bang a img{position:static;display:block;width:100%;height:auto;aspect-ratio:3/2;object-fit:cover;background:#e9d3a8;border-radius:0}#gc-bang a b{display:block;padding:7px 10px 5px;font-weight:700}
#gc-bang a[aria-current]{outline:4px solid #1763d6;outline-offset:-4px}
#gc-bang .h{margin-top:14px;padding:12px;text-align:center;background:#1763d6;color:#fff;font-size:19px;box-shadow:0 3px 0 #0d428f}#gc-bang .t{background:#fff;color:#4a2410;box-shadow:0 3px 0 #e2c79a}` + T.css; document.head.append(css);
  const nut = document.createElement('button'); nut.type = 'button'; nut.id = 'gc-nut'; nut.setAttribute('aria-label', 'Chọn trò khác'); nut.innerHTML = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="3" y="3" width="8" height="8" rx="2.4"/><rect x="13" y="3" width="8" height="8" rx="2.4"/><rect x="3" y="13" width="8" height="8" rx="2.4"/><rect x="13" y="13" width="8" height="8" rx="2.4"/></svg>';
  let bang = null;
  const o = ([u, i, t]) => `<a href="${u}"${u === `/${app}/` ? ' aria-current="page"' : ''}><img src="/img/nho/${i}.webp" alt="" width="360" height="240"><b>${t}</b></a>`;
  nut.onclick = () => {
    if (!bang) {
      bang = document.createElement('dialog'); bang.id = 'gc-bang'; bang.setAttribute('aria-label', 'Chọn trò khác');
      bang.innerHTML = `<div class="d"><h2>Bé muốn chơi gì?</h2><button type="button" class="x" aria-label="Đóng"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button></div><h3>Game cho bé</h3><div class="l">${GAME.map(o).join('')}</div><h3>Li kì khoa học</h3><div class="l">${KHOA.map(o).join('')}</div><a class="h" href="/">Về trang Góc chơi của bé</a>${cai ? '' : '<a class="h t" href="/?cai=1">Tải app</a>'}`;
      bang.onclick = e => {
        if (e.target === bang || e.target.closest('.x')) return bang.close(); const a = e.target.closest('a'); if (!a || e.ctrlKey || e.metaKey) return;
        e.preventDefault(); if (a.hasAttribute('aria-current')) return bang.close(); location.replace(a.href); // thay luôn mục của bảng này, để bấm lùi thì về lại đúng trò đang chơi
      };
      document.body.append(bang);
    }
    bang.showModal(); xem();
  };
  document.body.append(nut);
  // Chạm lên nút hay lên bảng thì trò ở dưới không được nhận theo
  for (const t of ['pointerdown', 'pointerup', 'touchstart', 'touchend', 'mousedown', 'keydown']) nut.addEventListener(t, e => e.stopPropagation());

  /* ---------- quay lại ---------- */
  const sau = () => T.sau() + !!bang?.open, len = () => bang?.open ? bang.close() : T.len(), bac = s => s?.d ?? (T.goc ? T.goc() : 0);
  // Mở thẳng từ Facebook, Zalo hay link cũ thì dưới trò không có trang nào của mình: lót trang chung vào đó. App cài riêng thì để máy tự lo.
  let nha = false; try { nha = new URL(document.referrer).origin === location.origin && history.length > 1; } catch { /* không rõ từ đâu tới */ }
  try { nha ||= sessionStorage.getItem('gc-nha') === app && history.length > 1; } catch { /* máy chặn lưu */ } // vừa ghé trang cũ lấy tiến độ về, trước đó là từ trang chung
  const cai = matchMedia('(display-mode: standalone), (display-mode: fullscreen)').matches || navigator.standalone === true;
  let lot = !nha && !cai && !history.state, dich = null, luc = 0, cho = 0;
  if (history.state?.goc) location.replace('/');
  // Trình duyệt bỏ qua những mục lịch sử được thêm khi chưa có ai chạm vào trang, nên chờ lần chạm đầu tiên rồi mới lót.
  addEventListener('click', () => { if (lot) { lot = false; const d = bac(null); history.replaceState({ goc: 1 }, ''); history.pushState({ d }, ''); } setTimeout(xem, 0); }, true);
  addEventListener('popstate', e => { cho = 0; if (e.state?.goc) { location.replace('/'); return; } dich = bac(e.state); luc = 0; xem(); });
  function xem() {
    nut.hidden = T.dau ? !T.dau() : app === 'tiem-banh' || app === 'be-doc-sach' ? T.sau() > 0 : false; document.body.classList.toggle('gc-dau', !nut.hidden);
    const now = performance.now(), n = sau();
    if (dich !== null) { if (n <= dich) dich = null; else { if (now - luc > 900) { luc = now; len(); if (sau() <= dich) dich = null; } return; } } // có màn đổi chậm: chờ rồi mới lùi tiếp
    if (history.state?.goc || now < cho) return; const co = bac(history.state), m = sau();
    if (m > co) { if (navigator.userActivation && !navigator.userActivation.hasBeenActive) return; for (let i = co + 1; i <= m; i++) history.pushState({ d: i }, ''); }
    else if (m < co) { cho = now + 1000; history.go(m - co); } // bé về bằng nút trong trò: lịch sử lùi theo
  }
  setInterval(xem, 250); addEventListener('pageshow', e => { if (e.persisted) { bang?.close(); cho = 0; xem(); } }); xem();
  /* ---------- bản mới ---------- */
  // Phần chạy nền (sw.js) tải xong bản mới thì mở lại trang, kể cả trong app đã cài. Chỉ làm khi bé đang ở màn đầu và 15 giây rồi không chạm gì; đang chơi dở thì đợi bé về màn đầu, hoặc rời app hơn 5 phút rồi quay lại.
  // Loài kiến, loài ong có sẵn phần này trong js/pwa.js, tủ đồ lấp lánh có trong mã của trò.
  if (navigator.serviceWorker && ['be-doc-sach', 'tiem-banh'].includes(app)) {
    const sw = navigator.serviceWorker; let co = !!sw.controller, moi = false, cham = -1e9, roi = 0, hoi = 0;
    const molai = () => { try { const t = Date.now(); if (t - (+sessionStorage.getItem('gc-moi') || 0) < 6e4) return; sessionStorage.setItem('gc-moi', t); } catch { /* máy chặn lưu */ } moi = false; location.reload(); }; // mỗi phút nhiều nhất một lần
    const xemMoi = () => { if (moi && !document.hidden && performance.now() - cham > 15e3 && sau() === 0) molai(); };
    const hoiMoi = () => { if (!co || Date.now() - hoi < 6e4) return; hoi = Date.now(); sw.getRegistration().then(r => r?.update()).catch(() => 0); };
    for (const t of ['pointerdown', 'keydown']) addEventListener(t, () => { cham = performance.now(); }, true);
    sw.addEventListener('controllerchange', () => { if (co) { moi = true; xemMoi(); } co = true; }); // lần đầu vào trò thì chưa có bản cũ nên không cần mở lại
    document.addEventListener('visibilitychange', () => { if (document.hidden) { roi = Date.now(); return; } if (moi && Date.now() - roi > 3e5) molai(); else hoiMoi(); });
    setInterval(xemMoi, 1000); setInterval(() => { if (!document.hidden) hoiMoi(); }, 9e5); hoiMoi();
  }

  // Sách: nút về tủ sách lùi đúng một mục, thay vì chồng thêm mục mới
  if (app === 'be-doc-sach') {
    let tuKe = false; addEventListener('hashchange', e => { tuKe = !!location.hash.slice(1) && !new URL(e.oldURL || location.href).hash.slice(1); });
    document.addEventListener('click', e => { if (!e.target.closest?.('#back')) return; e.stopImmediatePropagation(); e.preventDefault(); if (tuKe) { tuKe = false; history.back(); } else T.len(); }, true);
  }
})();
