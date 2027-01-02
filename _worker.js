// Chỉ dùng trên Cloudflare Pages, để trang chạy y như khi ở GitHub Pages. _routes.json chỉ đưa vào đây vài loại tệp, mọi tệp khác Cloudflare phục vụ thẳng
// (miễn phí, không giới hạn lượt). Hết 100.000 lượt miễn phí trong ngày thì Cloudflare bỏ qua tệp này và trả tệp nguyên: các trò vẫn chạy, chỉ tải nặng hơn.
// 1) Cloudflare chuyển hướng /x/index.html sang /x/, mà sw.js của các trò cất thẳng trang đó vào máy: trang bị chuyển hướng thì trình duyệt không cho mở khi mất mạng.
// 2) Cloudflare không trả từng đoạn của tệp (Range, mã 206). Safari cần để phát tiếng, trò kiến cần để tải giọng đọc theo mảnh.
export default {
  async fetch(q, env) {
    const u = new URL(q.url); u.pathname = u.pathname.replace(/index\.html$/, '').replace(/\.html$/, '');
    const h = new Headers(q.headers), m = q.method === 'GET' && /^bytes=(\d*)-(\d*)$/.exec(h.get('Range') || ''); h.delete('Range'); h.delete('If-Range');
    if (m) for (const k of ['If-None-Match', 'If-Modified-Since']) h.delete(k);
    const r = await env.ASSETS.fetch(new Request(u, { method: q.method, headers: h })), ra = new Headers(r.headers);
    if (/\.mp3$/.test(u.pathname) && r.ok) ra.set('Accept-Ranges', 'bytes');
    if (!m || (!m[1] && !m[2]) || r.status !== 200) return new Response(r.body, { status: r.status, headers: ra });
    let n = +r.headers.get('Content-Length') || 0, ca = null; if (!n) { ca = await r.arrayBuffer(); n = ca.byteLength; }
    const a = m[1] ? +m[1] : Math.max(0, n - +m[2]), b = m[1] && m[2] ? Math.min(+m[2], n - 1) : n - 1; ra.delete('Content-Length');
    if (a >= n || a > b) { if (!ca) await r.body.cancel(); ra.set('Content-Range', `bytes */${n}`); return new Response(null, { status: 416, headers: ra }); }
    ra.set('Content-Range', `bytes ${a}-${b}/${n}`); ra.set('Content-Length', String(b - a + 1));
    if (ca) return new Response(ca.slice(a, b + 1), { status: 206, headers: ra });
    if (!a && b === n - 1) return new Response(r.body, { status: 206, headers: ra });
    const rd = r.body.getReader(); let at = 0;
    const cat = new ReadableStream({
      async pull(c) {
        for (;;) {
          const { done, value } = await rd.read(); if (done) return c.close();
          const x = Math.max(0, a - at), y = Math.min(value.length, b + 1 - at); at += value.length;
          if (y > x) c.enqueue(value.subarray(x, y)); if (at > b) { c.close(); rd.cancel().catch(() => {}); return; } if (y > x) return;
        }
      }, cancel: () => rd.cancel(),
    });
    return new Response(cat, { status: 206, headers: ra });
  },
};
