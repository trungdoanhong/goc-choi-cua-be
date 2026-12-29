/* Trò đã dọn về https://project.imiu.info. Mở bằng link cũ thì chuyển sang đó, mang theo tiến độ chơi. App đã cài thì chạy tiếp ở đây. Mất mạng cũng ở lại đây. */
(() => { if (location.hostname !== 'trungdoanhong.github.io' || window.top !== window || !navigator.onLine || matchMedia('(display-mode: standalone), (display-mode: fullscreen)').matches || navigator.standalone === true) return;
  const app = location.pathname.split('/')[1], S = {}, G = { 'the-gioi-loai-kien': 'kien', 'the-gioi-loai-ong': 'ong', 'tu-do-lap-lanh': 'vay', 'be-doc-sach': 'sach' }; if (!G[app]) return;
  let n = ''; try { n = new URL(document.referrer).hostname; } catch { /* vào thẳng */ }
  try { sessionStorage.setItem('dem-luot-' + G[app], '1'); for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k.startsWith(app === 'be-doc-sach' ? 'bedocsach' : app)) S[k] = localStorage.getItem(k); } } catch { /* máy chặn lưu */ }
  const goi = () => encodeURIComponent(JSON.stringify({ s: S, h: location.hash, n })), vua = () => goi().length < 9e5;
  const di = () => { if (vua()) location.replace('https://project.imiu.info' + location.pathname + location.search + '#chuyen=' + goi()); };
  document.documentElement.style.visibility = 'hidden'; setTimeout(() => { document.documentElement.style.visibility = ''; }, 6000);
  if (vua()) return di();
  // Địa chỉ web không dài vô hạn: ảnh váy nhiều quá thì gửi bản nhỏ hơn, vẫn quá thì bớt ảnh cũ nhất. Bản đầy đủ vẫn nằm lại ở địa chỉ cũ.
  const nho = src => new Promise(ok => { const i = new Image(); i.onload = () => { const c = document.createElement('canvas'); c.width = 440; c.height = Math.round(440 * i.height / i.width); c.getContext('2d').drawImage(i, 0, 0, c.width, c.height); ok(c.toDataURL('image/jpeg', .62)); }; i.onerror = () => ok(src); i.src = src; });
  (async () => { for (const k in S) try { const o = JSON.parse(S[k]); if (!o.album?.length) continue; for (const a of o.album) a.src = await nho(a.src); S[k] = JSON.stringify(o); while (o.album.length && !vua()) { o.album.pop(); S[k] = JSON.stringify(o); } } catch { /* không phải dữ liệu của trò */ } di(); })();
})();
