// Giữ game tiệm bánh trong máy: lần sau mở không tải lại, mất mạng vẫn chơi được.
// Tệp này do dong-goi.mjs tạo ra, đừng sửa tay. FILES: tên tệp -> mã nội dung.
// Mỗi bản game một kho riêng (tiem-banh-tep-<bản>). Kho của bản liền trước được giữ lại cho trang đang mở dở.
// Các gói giọng đọc v/*.mp3 không cất ở đây, vì rec.js đã cất chúng vào IndexedDB.
const V = 'b09499b994ea', PRE = 'tiem-banh-tep-', FILES = {"index.html":"ff4bedb37768","art.js":"8ad0f63cb851","bake.js":"8144fea5d61d","bang.css":"65b8d9e08228","bang.js":"7250e5299c38","boot.js":"bf8bc944c1c3","cach.css":"0f4af14a1385","cach.js":"54d570473a11","dat.css":"c3f019e53e05","dat.js":"c5e3135416ab","farm.js":"2f7bafe632b7","fonts.css":"d14ca00adf3f","game.js":"4913fe2531ba","giao.css":"8a810605c171","giao.js":"bfad226535b8","hoc.css":"995e98d80110","hoc.js":"a32fce01e55c","mang.js":"5d0243f548d5","models.js":"273575712b85","ngay.css":"ff2bf5be1b57","ngay.js":"77c99524a213","puzzle.js":"1132797aad9a","qua.css":"0441ef037bc3","qua.js":"2ce1d4d41629","rec.js":"0b1fa9a4b082","rounds.js":"112078238199","shop.js":"6db886783814","sound.js":"31f30ab462ea","store.js":"119fe7aac343","style.css":"44b61b02d00e","tkh.css":"95543111b5b6","tkh.js":"d6857e4eaee0","tkh2.css":"5da16618ed63","tkh2.js":"7f3affa50b1e","tkh3.css":"0b1d2ce27c1e","tkh3.js":"3b7a1419c546","tkh4.css":"6afa8fe8b600","tkh4.js":"85c466484bf8","tkh5.css":"45a87c03a62b","tkh5.js":"e0c9e5b4fd93","trip-cn.css":"aa64c7a7b17a","trip-cn.js":"9f87c174519a","trip-fr.css":"5c2c152785a3","trip-fr.js":"2a08e8951584","trip-kr.css":"28574a9abd26","trip-kr.js":"45294b5a42a3","trip-uk.css":"80073e3307bf","trip-uk.js":"ca8141d532b9","trip.js":"50f38ef81b87","w3.js":"59fe0cd6d83c","world.js":"fcdcca0342f1","lib/three.min.js":"9274bbcec8d9","fonts/baloo-2-latin-ext.woff2":"dfd52ee2e67f","fonts/baloo-2-latin.woff2":"26fb4610d4bc","fonts/baloo-2-vietnamese.woff2":"fb54af34d6ce","fonts/fraunces-latin-ext.woff2":"301d131b697c","fonts/fraunces-latin.woff2":"e9e5c3cda836","fonts/fraunces-vietnamese.woff2":"2484e82bbee3","v/vi-ec68615b.json":"ec68615bbedb","v/en-6c351359.json":"6c35135985fe"};
const ROOT = self.registration.scope, key = f => ROOT + f + '?h=' + FILES[f];
const kho = async () => (await caches.keys()).filter(k => k.startsWith(PRE));
const find = async (u, o) => { for (const k of [PRE + V, ...await kho()]) { const r = await (await caches.open(k)).match(u, o); if (r) return r; } };
const sum = async b => [...new Uint8Array(await crypto.subtle.digest('SHA-256', b))].map(x => x.toString(16).padStart(2, '0')).join('').slice(0, 12);
async function take(c, f) {
  const u = key(f); if (await c.match(u)) return;
  const old = await find(u); if (old) return c.put(u, old);
  for (let i = 0; i < 3; i++) {
    const r = await fetch(u + (i ? '&l=' + Date.now() : ''), { cache: i ? 'reload' : 'default' });
    if (r.ok && await sum(await r.clone().arrayBuffer()) === FILES[f]) return c.put(u, r);
  }
  throw new Error('chưa lấy được ' + f); // máy chủ còn trả tệp cũ: bỏ lần này, lần mở sau thử lại
}
self.addEventListener('install', e => e.waitUntil((async () => {
  const c = await caches.open(PRE + V), q = Object.keys(FILES);
  await Promise.all([0, 1, 2, 3].map(async () => { while (q.length) await take(c, q.shift()); }));
  await self.skipWaiting();
})()));
self.addEventListener('activate', e => e.waitUntil((async () => {
  const old = (await kho()).filter(k => k !== PRE + V); // caches.keys() xếp theo thứ tự tạo, kho cuối là bản liền trước
  for (const k of old.slice(0, -1)) await caches.delete(k);
  await self.clients.claim();
})()));
self.addEventListener('fetch', e => {
  const q = e.request, u = new URL(q.url); if (q.method !== 'GET' || !q.url.startsWith(ROOT)) return;
  const f = decodeURIComponent((u.origin + u.pathname).slice(ROOT.length));
  if (q.mode === 'navigate') { if (f === '' || f === 'index.html') e.respondWith(find(key('index.html')).then(r => r || fetch(q))); return; }
  if (f.endsWith('.mp3')) return;
  // Trang gọi tệp kèm mã nào thì trả đúng mã đó; tệp gọi không kèm mã (chữ trong css, bảng giọng) thì lấy bản đang dùng
  // Tệp không có trong bản này (trang mở từ bản trước hỏi bảng giọng cũ) thì tìm trong kho bản trước rồi mới ra mạng
  const h = u.searchParams.get('h'), old = !h && !FILES[f];
  e.respondWith(find(old ? ROOT + f : h ? ROOT + f + '?h=' + h : key(f), { ignoreSearch: old }).then(r => r || fetch(q)));
});
