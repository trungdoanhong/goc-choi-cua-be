// Mang tiến độ sang máy khác: gói bản lưu thành một mã ngắn, chỉ gồm chữ, số, dấu - và _, để đặt sau dấu # của đường dẫn.
// Mang.gui(o): gói bản lưu o (Store.plain()) thành mã. Mang.mo(m): mở mã ra bản lưu; mã cụt hay sai thì ném Error('thieu'),
// mã do bản game mới hơn viết thì ném Error('moi'). Mang.tim(s): tìm mã trong một đoạn chữ (cả đường dẫn hay riêng mã).
// Mang.tom(o): vài số tóm tắt một bản lưu để ba mẹ so hai bản. Mang.ten(t,en): tên tiệm để hiện.
// Mã chỉ là cách viết gọn của bản lưu: không khoá, không giấu gì. Nơi nhận phải coi mã như chữ người lạ gõ vào (game lọc lại mọi trường khi đọc bản lưu).
// Trang nhan.html chép nguyên file này vào giữa hai dòng MANG (xem đầu trang đó): sửa file này thì chép lại sang đó.
const Mang=(()=>{
 const AB='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';
 // Bảng từ: tên trường và chữ hay gặp trong bản lưu. CHỈ ĐƯỢC NỐI THÊM VÀO CUỐI (tối đa 256 từ), không đổi chỗ, không xoá:
 // mã đã phát ra ghi số thứ tự trong bảng này. Từ chưa có trong bảng vẫn mang đi được, chỉ là mã dài hơn.
 const TU=('epoch done shelf all allAt sold sell name icon nameAt farm fin at money stock up begun vui khoe von nap ex egg milk straw blue sugar butter yeast tomato cheese buy flour trip jp yen del meet got cn yuan kr won gb pound fr eur '
  +'id t f c face hat tops k x y ruong ga bo dau viet cachua chanh mia kho lo2 ban lo3 may sach khoa gau xe robot fan lantern koi kokeshi crane '
  +'cookie cupcake donut cake bread pizza tart bow crown ears cherry candle star heart sprinkle choco flower mint moon butter2 sausage mushroom corn '
  +'knot rattle lion panda tangram kr_top kr_kite kr_drum kr_hanbok kr_bag brolly teapot bus2 guard pcrown beret macaron khinh eiffel buom').split(' ');
 const IX=new Map(TU.map((s,i)=>[s,i])),BA=new Map([...AB].map((c,i)=>[c,i]));
 const obj=v=>!!v&&typeof v=='object'&&!Array.isArray(v),int=v=>typeof v=='number'&&Number.isInteger(v)&&v>=0&&v<=Number.MAX_SAFE_INTEGER;
 const utf8=s=>{if(typeof TextEncoder!='undefined')return new TextEncoder().encode(s);const e=unescape(encodeURIComponent(s));return Uint8Array.from(e,c=>c.charCodeAt(0))};
 const chu=b=>{if(typeof TextDecoder!='undefined')return new TextDecoder('utf-8',{fatal:true}).decode(b);return decodeURIComponent(escape(String.fromCharCode(...b)))};
 // Viết và đọc từng bit, sáu bit thành một chữ. n: số nguyên không âm, mỗi nhóm bốn bit có một bit báo còn nhóm nữa.
 const wr=()=>{let s='',a=0,n=0;const u=(v,b)=>{for(let i=b-1;i>=0;i--){a=a*2+Math.floor(v/2**i)%2;if(++n==6){s+=AB[a];a=0;n=0}}};
  return{u,n(v){for(;;){const more=v>=16;u(more?1:0,1);u(v%16,4);if(!more)return;v=Math.floor(v/16)}},end(){if(n){s+=AB[a*2**(6-n)];a=0;n=0}return s}}};
 const rd=s=>{let i=0,a=0,n=0;const u=b=>{let v=0;for(let k=0;k<b;k++){if(!n){a=BA.get(s[i++]);if(a===undefined)throw new Error('thieu');n=6}n--;v=v*2+Math.floor(a/2**n)%2}return v};
  return{u,n(){let v=0,m=1;for(let g=0;g<14;g++){const more=u(1);v+=u(4)*m;if(!more)return v;m*=16}throw new Error('thieu')}}};
 // Kiểu của một giá trị (bốn bit): 0 sai, 1 đúng, 2 rỗng, 3 số nhỏ, 4 số lớn (mốc thời gian), 5 chữ trong bảng từ, 6 chữ thường,
 // 7 nhóm có tên, 8 dãy, 9 nhóm "trạm-màn", 10 dãy món trang trí {k,x,y}, 11 số viết bằng chữ (số âm, số lẻ),
 // 12 bảng (dãy các nhóm cùng tên trường: tên chỉ viết một lần), 13 nhóm mà trường nào cũng là đúng. 14, 15 để dành cho bản sau.
 // Tên các món trang trí của cả bản lưu được gom một lần ở đầu mã (pal); mỗi món chỉ ghi số thứ tự trong danh sách ấy.
 const LV=/^([1-9]|1[0-5])-([1-9]|[12]\d|3[01])$/,near=v=>Number.isInteger(v)&&v>=-32&&v<=223;
 const isLv=o=>{const k=Object.keys(o);return k.length>0&&k.every(q=>LV.test(q)&&int(o[q]))};
 const isTops=a=>a.length>0&&a.every(t=>obj(t)&&Object.keys(t).length==3&&typeof t.k=='string'&&near(t.x)&&near(t.y));
 const isTab=a=>{if(a.length<2||!a.every(obj))return false;const k=Object.keys(a[0]),j=k.join('\n');return k.length>0&&a.every(r=>Object.keys(r).join('\n')==j)};
 const isSet=(o,ks)=>ks.length>1&&ks.every(k=>o[k]===true);
 const gom=(v,pal,d)=>{if(d>9||!v||typeof v!='object')return;if(Array.isArray(v)){if(isTops(v)){for(const t of v)if(!pal.includes(t.k))pal.push(t.k)}else for(const x of v)gom(x,pal,d+1)}else for(const k of Object.keys(v))gom(v[k],pal,d+1)};
 const wide=n=>n>1?Math.ceil(Math.log2(n)):0;
 const str=(w,s)=>{const i=IX.get(s);if(i!==undefined){w.u(1,1);w.u(i,8)}else{const b=utf8(s);w.u(0,1);w.n(b.length);for(const x of b)w.u(x,8)}};
 const rbytes=(r,n)=>{if(n>4096)throw new Error('thieu');const b=new Uint8Array(n);for(let i=0;i<n;i++)b[i]=r.u(8);try{return chu(b)}catch(e){throw new Error('thieu')}};
 const rdict=r=>{const i=r.u(8);if(i>=TU.length)throw new Error('moi');return TU[i]};
 const rstr=r=>r.u(1)?rdict(r):rbytes(r,r.n());
 const key=(w,k)=>{const i=IX.get(k);if(i!==undefined){w.u(1,1);w.u(i,8);return}if(!/^[\x20-\x7e]{1,32}$/.test(k))throw new Error('kho');w.u(0,1);w.u(k.length-1,5);for(const c of k)w.u(c.charCodeAt(0),7)};
 const rkey=r=>{let k;if(r.u(1))k=rdict(r);else{const n=r.u(5)+1;k='';for(let i=0;i<n;i++)k+=String.fromCharCode(r.u(7))}
  if(k=='__proto__'||k=='constructor'||k=='prototype')throw new Error('thieu');return k};
 const val=(w,v,d,pal)=>{if(d>8)throw new Error('kho');
  if(v===false)return w.u(0,4);if(v===true)return w.u(1,4);if(v===null)return w.u(2,4);
  if(typeof v=='number'){if(int(v)&&v<2**28){w.u(3,4);return w.n(v)}if(int(v)&&v<2**42){w.u(4,4);return w.u(v,42)}if(!Number.isFinite(v))throw new Error('kho');const s=String(v);w.u(11,4);w.n(s.length);for(const c of s)w.u(c.charCodeAt(0),7);return}
  if(typeof v=='string'){if(IX.has(v)){w.u(5,4);return w.u(IX.get(v),8)}const b=utf8(v);w.u(6,4);w.n(b.length);for(const x of b)w.u(x,8);return}
  if(Array.isArray(v)){
   if(isTops(v)){const bits=wide(pal.length);w.u(10,4);w.n(v.length);for(const t of v){w.u(pal.indexOf(t.k),bits);w.u(t.x+32,8);w.u(t.y+32,8)}return}
   if(isTab(v)){const ks=Object.keys(v[0]);w.u(12,4);w.n(v.length);w.n(ks.length);ks.forEach(k=>key(w,k));for(const r of v)for(const k of ks)val(w,r[k],d+1,pal);return}
   w.u(8,4);w.n(v.length);for(const x of v)val(w,x,d+1,pal);return}
  if(obj(v)){const ks=Object.keys(v);
   if(isLv(v)){const one=ks.every(k=>v[k]===1);w.u(9,4);w.n(ks.length);w.u(one?1:0,1);for(const k of ks){const m=LV.exec(k);w.u(+m[1],4);w.u(+m[2],5);if(!one)w.n(v[k])}return}
   if(isSet(v,ks)){w.u(13,4);w.n(ks.length);ks.forEach(k=>key(w,k));return}
   w.u(7,4);w.n(ks.length);for(const k of ks){key(w,k);val(w,v[k],d+1,pal)}return}
  throw new Error('kho')};
 const rval=(r,d,pal)=>{if(d>8)throw new Error('thieu');const t=r.u(4);
  if(t<2)return t==1;if(t==2)return null;if(t==3)return r.n();if(t==4)return r.u(42);if(t==5)return rdict(r);if(t==6)return rbytes(r,r.n());
  if(t==7){const n=r.n(),o={};for(let i=0;i<n;i++){const k=rkey(r);o[k]=rval(r,d+1,pal)}return o}
  if(t==8){const n=r.n(),a=[];for(let i=0;i<n;i++)a.push(rval(r,d+1,pal));return a}
  if(t==9){const n=r.n(),one=r.u(1),o={};for(let i=0;i<n;i++){const s=r.u(4),l=r.u(5);o[s+'-'+l]=one?1:r.n()}return o}
  if(t==10){const n=r.n(),bits=wide(pal.length),a=[];if(!n||!pal.length)throw new Error('thieu');for(let i=0;i<n;i++){const k=pal[r.u(bits)];if(k===undefined)throw new Error('thieu');a.push({k,x:r.u(8)-32,y:r.u(8)-32})}return a}
  if(t==11){const n=r.n();if(n>40)throw new Error('thieu');let s='';for(let i=0;i<n;i++)s+=String.fromCharCode(r.u(7));const v=Number(s);if(!Number.isFinite(v)||!/^-?[\d.e+-]+$/i.test(s))throw new Error('thieu');return v}
  if(t==12){const n=r.n(),c=r.n(),ks=[],a=[];if(n<2||!c||c>64)throw new Error('thieu');for(let i=0;i<c;i++)ks.push(rkey(r));for(let i=0;i<n;i++){const o={};for(const k of ks)o[k]=rval(r,d+1,pal);a.push(o)}return a}
  if(t==13){const n=r.n(),o={};if(n<2)throw new Error('thieu');for(let i=0;i<n;i++)o[rkey(r)]=true;return o}
  throw new Error('moi')};
 // Hai bản lưu giống nhau từng trường (không kể thứ tự tên trường)
 const same=(a,b)=>{if(a===b)return true;if(typeof a!=typeof b||!a||!b||typeof a!='object'||Array.isArray(a)!=Array.isArray(b))return false;
  if(Array.isArray(a))return a.length==b.length&&a.every((x,i)=>same(x,b[i]));const ka=Object.keys(a);return ka.length==Object.keys(b).length&&ka.every(k=>Object.prototype.hasOwnProperty.call(b,k)&&same(a[k],b[k]))};
 // Năm chữ kiểm tra: mã bị cắt cụt hay gõ sai một chữ là biết ngay
 const sum=s=>{let h=0x811c9dc5;for(let i=0;i<s.length;i++)h=Math.imul(h^s.charCodeAt(i),0x01000193)>>>0;h=(h^h>>>15)>>>0;let o='';for(let i=0;i<5;i++){o+=AB[h%64];h=Math.floor(h/64)}return o};
 const mo1=p=>{if(p[0]=='1'){const r=rd(p.slice(1)),n=r.n(),pal=[];if(n>64)throw new Error('thieu');for(let i=0;i<n;i++)pal.push(rstr(r));const o=rval(r,0,pal);if(!obj(o))throw new Error('thieu');return o}
  if(p[0]=='0'){const r=rd(p.slice(1)),n=r.n();if(n>200000)throw new Error('thieu');const b=new Uint8Array(n);for(let i=0;i<n;i++)b[i]=r.u(8);let o;try{o=JSON.parse(chu(b))}catch(e){throw new Error('thieu')}if(!obj(o))throw new Error('thieu');return o}
  throw new Error('moi')};
 const SIGN={star:['Ngôi Sao','Star'],heart:['Trái Tim','Heart'],moon:['Mặt Trăng','Moon'],flower:['Bông Hoa','Flower'],straw:['Dâu Tây','Strawberry'],blue:['Việt Quất','Blueberry'],ears:['Thỏ Con','Bunny'],butter2:['Bươm Bướm','Butterfly']};
 return{TU,SIGN,same,sum,
  // Gói gọn; nếu mở lại không ra đúng bản lưu (có giá trị lạ không gói gọn được) thì viết nguyên văn, dài hơn nhưng không sai
  gui(o){let p='';try{const w=wr(),pal=[];gom(o,pal,0);if(pal.length>64)throw new Error('kho');w.n(pal.length);pal.forEach(s=>str(w,s));val(w,o,0,pal);p='1'+w.end();if(!same(mo1(p),o))p=''}catch(e){p=''}
   if(!p){const w=wr(),b=utf8(JSON.stringify(o));w.n(b.length);for(const x of b)w.u(x,8);p='0'+w.end()}
   return'TB'+p[0]+sum(p)+p.slice(1)},
  mo(m){m=String(m||'');if(!/^TB[A-Za-z0-9_-]{6,}$/.test(m))throw new Error('thieu');const p=m[2]+m.slice(8);if(sum(p)!=m.slice(3,8))throw new Error('thieu');return mo1(p)},
  tim(s){s=String(s||'').trim();const h=s.lastIndexOf('#'),m=(h>=0?s.slice(h+1):s).match(/TB[A-Za-z0-9_-]{6,}/);return m?m[0]:''},
  ten(t,en){const n=String(t.ten||''),g=SIGN[t.icon];return en?`${n||(g?g[1]:'Math')} Bakery`:`Tiệm bánh ${n||(g?g[0]:'Toán học')}`},
  // Tóm tắt một bản lưu. co: đã có gì đáng giữ chưa. luc: lần đổi gần nhất (mili giây), 0 nếu không rõ.
  tom(o){o=obj(o)?o:{};const n=v=>Math.max(0,Math.floor(+v)||0),f=obj(o.fin)?o.fin:{},d=obj(o.done)?o.done:{},sh=Array.isArray(o.shelf)?o.shelf:[],fa=obj(o.farm)?o.farm:{},tr=obj(o.trip)?o.trip:{};
   const man=Object.keys(d).filter(k=>/^\d-\d\d?$/.test(k)&&n(d[k])>0).length,ten=String(o.name??'').replace(/[\u0000-\u001f\u007f<>]/g,'').replace(/\s+/g,' ').trim().slice(0,16),icon=typeof o.icon=='string'&&/^[a-z0-9]{1,10}$/.test(o.icon)?o.icon:'';
   const nuoc=['jp','cn','kr','gb','fr'].filter(k=>obj(tr[k])&&(n(tr[k].del)>0||n(tr[k].meet)>0)).length,vuon=Object.keys(fa).filter(k=>n(fa[k])>0).length;
   const luc=Math.max(0,...[f.at,tr.at,o.nameAt,o.allAt,...sh.slice(0,12).map(c=>c&&c.id)].map(n).filter(t=>t>1e12&&t<Date.now()+864e5));
   return{ten,icon,man,tien:n(f.money),ban:n(o.sold),banh:Math.min(12,sh.length),nuoc,vuon,luc,co:man>0||n(o.sold)>0||sh.length>0||!!ten||!!icon||f.begun===true||vuon>0||nuoc>0}}};
})();
if(typeof module!='undefined')module.exports=Mang;
