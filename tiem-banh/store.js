// Tiến độ: lưu ngay trong máy, và đồng bộ theo tài khoản nếu trang có db.
const KEY='tiem-banh-v1';
const EXK=['egg','milk','straw','blue','sugar','butter','yeast','tomato','cheese'],ex0=()=>Object.fromEntries(EXK.map(k=>[k,0]));
// Đồ mua ở chợ: fin.buy đếm trong kho còn mấy phần là đồ đã bỏ tiền ra mua (mỗi phần một nghìn). Phần còn lại là của nông trại hoặc được cho, không tốn tiền.
const BUYK=['flour','sugar','butter','yeast','tomato','cheese'],buy0=()=>Object.fromEntries(BUYK.map(k=>[k,0]));
// Đi các nước: tiền yên bé kiếm được khi giao bánh ở Nhật, số chuyến đã giao, các bước làm quen đã xong, quà đã có. Bản lưu cũ không có trường này thì đọc ra số 0.
// Các nước khác (Trung Quốc, Hàn Quốc, Anh, Pháp): mỗi nước một file riêng nạp sau store.js, tự đăng ký bằng nuoc(khoá,{go,fresh,clean,pc}).
// fresh() trả bản lưu trống của nước đó, clean(j) lọc dữ liệu thô thành bản sạch. File của nước chưa nạp thì dữ liệu của nước đó được lọc sơ (rawLand) rồi giữ lại, không mất tiến độ.
const NUOC={},NK=['cn','kr','gb','fr'];
const rawLand=j=>{const ok=k=>/^[a-z0-9_]{1,12}$/.test(k),lf=v=>typeof v=='number'||typeof v=='boolean',leaf=v=>typeof v=='boolean'?v:Math.max(0,Math.min(1e6,Math.floor(+v)||0)),o={};
 for(const k of Object.keys(j).filter(ok).slice(0,24)){const v=j[k];if(lf(v))o[k]=leaf(v);else if(v&&typeof v=='object'&&!Array.isArray(v))o[k]=Object.fromEntries(Object.keys(v).filter(q=>ok(q)&&lf(v[q])).slice(0,40).map(q=>[q,leaf(v[q])]))}return o};
const TRK=['fan','lantern','koi','kokeshi','crane'],trip0=()=>{const t={at:0,jp:{yen:0,del:0,meet:0,got:{}}};for(const k of NK)if(NUOC[k])t[k]=NUOC[k].fresh();return t};
const S={epoch:0,done:{},shelf:[],all:false,allAt:0,sold:0,sell:1,name:'',icon:'',nameAt:0,farm:{},fin:{at:0,money:0,stock:0,up:{},begun:false,vui:3,khoe:3,von:0,nap:false,ex:ex0(),buy:buy0()},trip:trip0()};
// Một nước đăng ký: nhớ lại nước đó, rồi lọc sạch phần đã đọc từ bản lưu (bản lưu được đọc trước khi file của nước nạp xong)
const nuoc=(k,def)=>{if(!NK.includes(k)||NUOC[k])return;NUOC[k]=def;const j=S.trip[k];S.trip[k]=j&&typeof j=='object'?def.clean(j):def.fresh()};
const Store={doc:null,busy:false,again:false,
 merge(o){if(!o||typeof o!='object')return;const e=+o.epoch||0;if(e<S.epoch)return;if(e>S.epoch){S.epoch=e;S.done={};S.shelf=[];S.all=false;S.sold=0;S.sell=1;S.farm={};S.fin={at:0,money:0,stock:0,up:{},begun:false,vui:3,khoe:3,von:0,nap:false,ex:ex0(),buy:buy0()};S.trip=trip0()}
  for(const k of ['sold','sell'])S[k]=Math.max(S[k],Math.floor(+o[k])||0);S.sell=Math.min(4,S.sell);
  // Tiền có lúc tăng lúc giảm nên lấy bản mới nhất, không lấy số lớn nhất
  for(const k of ['ruong','ga','bo','dau','viet','cachua','chanh','mia'])S.farm[k]=Math.max(S.farm[k]||0,Math.floor(+o.farm?.[k])||0);
  const f=o.fin;if(f&&(+f.at||0)>S.fin.at){const n=v=>Math.max(0,Math.floor(+v)||0);S.fin={at:+f.at,money:n(f.money),stock:Math.min(12,n(f.stock)),up:{},begun:f.begun!==false,vui:Math.min(5,n(f.vui??3)),khoe:Math.min(5,n(f.khoe??3)),von:Math.min(3,n(f.von)),nap:f.nap===true,ex:Object.fromEntries(EXK.map(k=>[k,Math.min(12,n(f.ex?.[k]))]))};
   // Bản lưu cũ chưa có buy: coi mọi món đang có trong kho là đồ đã mua
   {const hv=k=>k=='flour'?S.fin.stock:S.fin.ex[k],b=f.buy&&typeof f.buy=='object'?f.buy:null;S.fin.buy=Object.fromEntries(BUYK.map(k=>[k,b?Math.min(hv(k),n(b[k])):hv(k)]))}for(const k of ['kho','lo2','ban','lo3','may','sach','khoa','gau','xe','robot'])if(f.up?.[k]===true)S.fin.up[k]=true}
  // Đi các nước: tiền yên có lúc tăng lúc giảm nên cũng lấy bản mới nhất. Bản tới mà thiếu hẳn một nước (máy khác còn mở bản game cũ, chưa biết nước đó) thì giữ phần của nước đó đang có trong máy này.
  {const t=o.trip;if(t&&typeof t=='object'&&(+t.at||0)>S.trip.at){const n=v=>Math.max(0,Math.floor(+v)||0),j=t.jp&&typeof t.jp=='object'?t.jp:{},old=S.trip;S.trip={at:+t.at,jp:{yen:Math.min(990,n(j.yen)-n(j.yen)%10),del:Math.min(999,n(j.del)),meet:Math.min(3,n(j.meet)),got:Object.fromEntries(TRK.filter(k=>j.got?.[k]===true).map(k=>[k,true]))}};for(const k of NK){const q=t[k]&&typeof t[k]=='object'&&!Array.isArray(t[k])?t[k]:null;if(q)S.trip[k]=NUOC[k]?NUOC[k].clean(q):rawLand(q);else if(old[k])S.trip[k]=old[k];else if(NUOC[k])S.trip[k]=NUOC[k].fresh()}}}
  // Tên tiệm bé đặt: lấy bản đặt sau cùng
  if((+o.nameAt||0)>S.nameAt){S.name=Store.nm(o.name);S.icon=typeof o.icon=='string'&&/^[a-z0-9]{1,10}$/.test(o.icon)?o.icon:'';S.nameAt=+o.nameAt}
  for(const k in o.done||{})if(/^\d-\d\d?$/.test(k))S.done[k]=Math.max(S.done[k]||0,+o.done[k]||0);
  const m=new Map(S.shelf.map(c=>[c.id,c]));(o.shelf||[]).forEach(c=>{const v=Store.clean(c);if(v)m.set(v.id,v)});S.shelf=[...m.values()].sort((a,b)=>b.id-a.id).slice(0,12);if((+o.allAt||0)>=(S.allAt||0)){S.all=o.all===true;S.allAt=+o.allAt||0}},
 // Tên do người chơi gõ: bỏ ký tự điều khiển và dấu thẻ, tối đa 16 ký tự. Khi đưa vào trang luôn dùng textContent hoặc esc().
 nm:s=>String(s??'').replace(/[\u0000-\u001f\u007f<>]/g,'').replace(/\s+/g,' ').trim().slice(0,16),
 clean(c){if(!c||!CAKES[c.t])return null;const n=(v,m)=>Math.min(m-1,Math.max(0,v|0));return{id:+c.id||0,t:c.t,f:n(c.f,BASE.length),c:n(c.c,CREAM.length),face:n(c.face,6),hat:Object.hasOwn(ITEM,c.hat)?c.hat:'',tops:(c.tops||[]).filter(t=>Object.hasOwn(ITEM,t.k||t[0])).slice(0,30).map(t=>t.k?[t.k,+t.x||0,+t.y||0]:[t[0],+t[1]||0,+t[2]||0])}},
 // db không nhận mảng lồng mảng, nên topping lưu thành {k,x,y}
 plain(){return JSON.parse(JSON.stringify({...S,shelf:S.shelf.map(c=>({...c,tops:c.tops.map(([k,x,y])=>({k,x,y}))}))}))},
 // Bản web: trang nhan.html có thể thay bản lưu trong lúc game còn mở ở thẻ này, và ghi dấu vào DOI. Thấy dấu đổi thì không ghi đè lên bản lưu mới nữa, nạp lại trang để đọc nó.
 moved(){try{return localStorage.getItem(DOI)!==DOI0}catch{return false}},
 reload(){if(Store.gone)return;Store.gone=true;try{location.reload()}catch{}},
 save(){if(Store.gone||Store.moved())return Store.reload();try{localStorage.setItem(KEY,JSON.stringify(Store.plain()))}catch{}Store.push()},
 async push(){if(!Store.doc)return;if(Store.busy){Store.again=true;return}Store.busy=true;try{await Store.doc.set(Store.plain())}catch{}Store.busy=false;if(Store.again){Store.again=false;Store.push()}},
 async sync(redraw){try{const[db,user]=await Promise.all([window.claude?.use?.('db'),window.claude?.use?.('user')]);if(!db||!user)return;const id=await user.id();if(!id)return;const doc=db.doc('data/users/'+id+'/progress');const s=await doc.get();if(s.exists)Store.merge(s.data());else if(s.metadata?.fromCache)return;Store.doc=doc;Store.save();redraw()}catch{}}
};
// Dấu đổi tiến độ phải đọc trước bản lưu: nếu trang nhận thay bản lưu đúng lúc này thì dấu sẽ đổi sau đó và trang nạp lại
const DOI='tiem-banh-doi';let DOI0=null;try{DOI0=localStorage.getItem(DOI)}catch{}
try{Store.merge(JSON.parse(localStorage.getItem(KEY)||'null'))}catch{}
try{addEventListener('storage',e=>{if(e.key===DOI&&Store.moved())Store.reload()})}catch{}
