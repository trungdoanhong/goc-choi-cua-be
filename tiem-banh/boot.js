// Thư viện 3D (three.js) tải song song với game. T3 báo true khi thư viện sẵn sàng,
// false khi tải lỗi hoặc quá 7 giây: lúc đó game vẫn chạy với hình vẽ phẳng.
const T3=new Promise(done=>{
 const hit=e=>{if(e.target&&e.target.id=='t3')done(!!window.THREE)};
 document.addEventListener('load',hit,true);document.addEventListener('error',hit,true);
 setTimeout(()=>done(!!window.THREE),7000);
});
