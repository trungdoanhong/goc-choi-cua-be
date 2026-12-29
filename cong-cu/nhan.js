/* Lấy tiến độ chơi từ địa chỉ cũ (trungdoanhong.github.io) về đây, mỗi trò hỏi một lần. Mở bằng link cũ thì trang cũ tự gửi kèm; mở từ trang chung thì trang này ghé qua trang cũ (chuyen.html) rồi quay lại ngay.
   App cài trên màn hình chính thì không ghé: máy sẽ bật trình duyệt lên giữa chừng. */
(() => { if (location.hostname !== 'project.imiu.info' || window.top !== window) return;
  const app = location.pathname.split('/')[1], co = 'gc-da-hoi-' + app, cu = 'https://trungdoanhong.github.io/', m = /^#chuyen=([^&]*)/.exec(location.hash);
  if (m) { let d = {};
    try { if (document.referrer.startsWith(cu)) { d = JSON.parse(decodeURIComponent(m[1])); const lanDau = localStorage.getItem(co) !== '2';
      for (const [k, v] of Object.entries(d.s || {})) { if (!/^(the-gioi-loai-(kien|ong)|tu-do-lap-lanh|bedocsach)/.test(k) || typeof v !== 'string') continue; const o = localStorage.getItem(k);
        if (o === null || (lanDau && v.length > o.length)) { if (o !== null && o.length < 2e5) localStorage.setItem('gc-truoc.' + k, o); localStorage.setItem(k, v); } } // lần đầu: bản nào chơi được nhiều hơn thì giữ, bản kia cất riêng
      localStorage.setItem(co, '2'); if (d.n) sessionStorage.setItem('nguon-cu', d.n); } } catch { /* máy chặn lưu */ }
    history.replaceState(null, '', location.pathname + location.search + (typeof d.h === 'string' && /^#[\w-]+$/.test(d.h) ? d.h : '')); return; }
  try { if (localStorage.getItem(co) || !navigator.onLine || matchMedia('(display-mode: standalone), (display-mode: fullscreen)').matches || navigator.standalone === true) return;
    const url = cu + 'the-gioi-loai-kien/chuyen.html', a = new AbortController(); let cham = false; addEventListener('pointerdown', () => { cham = true; }, { once: true, capture: true }); setTimeout(() => a.abort(), 4000);
    fetch(url, { mode: 'no-cors', signal: a.signal }).then(() => { if (cham) return; // bé đã chạm vào chơi rồi thì thôi, lần mở sau hỏi lại
      localStorage.setItem(co, '1'); let n = ''; try { n = new URL(document.referrer).hostname; } catch { /* vào thẳng */ } if (n === location.hostname) sessionStorage.setItem('gc-nha', app);
      location.replace(url + location.search + '#' + encodeURIComponent(JSON.stringify({ app, h: location.hash, n }))); }).catch(() => 0);
  } catch { /* máy chặn lưu */ } })();
