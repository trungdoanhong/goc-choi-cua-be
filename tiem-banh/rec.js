// Giọng thu sẵn: phần dùng chung giữa game (sound.js) và các script dựng kho tiếng.
// Một câu được tách thành các câu con (ngắt ở . ! ? …); mỗi câu con được phủ bằng ít đoạn tiếng nhất:
// các mảnh chữ đã thu và các số (số trơn hay số tiền "... nghìn", đứng giữa câu hay cuối câu).
const VX={
 END:'.!?…',
 // Tách câu con: ngắt sau dấu kết câu khi liền sau là khoảng trắng hoặc hết chuỗi
 sents(t){t=String(t);const o=[];let a=0;for(let i=0;i<t.length;i++)if(VX.END.includes(t[i])){let j=i+1;while(j<t.length&&VX.END.includes(t[j]))j++;if(j>=t.length||/\s/.test(t[j])){o.push(t.slice(a,j));a=j}i=j-1}
  if(a<t.length)o.push(t.slice(a));return o.map(s=>s.trim()).filter(Boolean)},
 // Khoá của một mảnh chữ: chữ thường, gọn khoảng trắng, bỏ dấu ngắt ở đầu
 key:s=>String(s).toLowerCase().replace(/\s+/g,' ').replace(/^[\s,;:\u2013\u2014-]+/,'').trim(),
 punct:k=>/^[\s.,;:!?…\u2013\u2014"'\u2018\u2019\u201c\u201d()-]*$/.test(k),
 // Băm khoá thành mã ngắn (FNV-1a 32 bit, viết hệ 36)
 hash(k){let h=0x811c9dc5;for(let i=0;i<k.length;i++){h^=k.charCodeAt(i);h=Math.imul(h,0x01000193)}return(h>>>0).toString(36)},
 UNIT:{vi:' nghìn',en:' thousand'},
 words:{},
 // Bảng chữ số của một thứ tiếng: words[l] = Map(chữ -> số). f(n) là hàm đọc số của game.
 table(l,f){const m=new Map();for(let n=0;n<100;n++)m.set(f(n).toLowerCase(),n);VX.words[l]=m;return m},
 isL:c=>!!c&&/\p{L}|\p{N}/u.test(c),
 // Các số có thể bắt đầu tại vị trí i của câu (chữ thường): [[độ dài, số], ...], dài trước.
 // Gồm số viết bằng chữ (ba, twenty-one) và số viết bằng ba chữ số (100 tới 999).
 at(l,ls,i){if(VX.isL(ls[i-1]))return[];const out=[];
  for(const[w,n]of VX.words[l]){if(ls.startsWith(w,i)){const c=ls[i+w.length];if(!VX.isL(c)&&!(c=='-'&&VX.isL(ls[i+w.length+1])))out.push([w.length,n])}}
  const d=/^[1-9]\d\d/.exec(ls.slice(i,i+3));if(d&&!VX.isL(ls[i+3]))out.push([3,+d[0]]);
  return out.sort((a,b)=>b[0]-a[0])},
 // Tìm mảnh trong kho: đúng khoá trước; không có thì lấy mảnh cùng chữ nhưng khác dấu ở cuối (ưu tiên cùng kiểu lên giọng)
 find(k,has){if(has(k))return k;const m=/^(.*?)([.,;:!?…]*)$/.exec(k),e=m[2],fin=/[.!?…]/.test(e);
  for(const x of fin?['.','!','?','…',',','']:['',',',':',';','.','!','?'])if(x!=e&&has(m[1]+x))return m[1]+x;return null},
 // Phủ một câu con bằng ít bước nhất. has(khoá) cho biết mảnh có trong kho không.
 // Trả về mảng bước: {p:khoá} | {n:số, m:tiền?, f:cuối câu?}, hoặc null nếu không phủ được.
 cover(l,s,has){const ls=s.toLowerCase(),N=ls.length,U=VX.UNIT[l],memo=new Map(),st=[];
  for(let i=0;i<N;i++)if(VX.isL(ls[i])&&!VX.isL(ls[i-1]))st.push(i);st.push(N);
  const tail=i=>{const k=VX.key(s.slice(i));return!k||VX.punct(k)};
  const rec=i=>{if(memo.has(i))return memo.get(i);let best=null;
   if(tail(i))best={c:0,r:[]};
   else{const ai=st.findIndex(x=>x>=i),a=st[ai];
    const take=(c,head,t)=>{if(t&&(!best||t.c+c<best.c))best={c:t.c+c,r:[head,...t.r]}};
    for(let q=st.length-1;q>ai;q--){const k=VX.key(s.slice(a,st[q]));if(!k||VX.punct(k))continue;const fk=VX.find(k,has);if(fk)take(fk==k?1:1.2,{p:fk},rec(st[q]))}
    for(const[len,n]of VX.at(l,ls,a)){const e=a+len,um=ls.startsWith(U,e)&&!VX.isL(ls[e+U.length]);
     for(const m of um?[true,false]:[false]){const e2=m?e+U.length:e;take(1,{n,m,f:tail(e2)},rec(e2))}}}
   memo.set(i,best);return best};
  const r=rec(0);return r&&r.r},
 // Cả câu: mảng các câu con đã phủ, hoặc null nếu có câu con không phủ được
 plan(l,t,has){const out=[];for(const s of VX.sents(t)){const c=VX.cover(l,s,has);if(!c)return null;if(c.length)out.push(c)}return out.length?out:null}
};
// Giọng thu sẵn: Yuna đọc tiếng Việt, Emma đọc tiếng Anh (giọng máy của ElevenLabs, thu tháng 12/2026). Máy nào phát được nhạc là nghe được,
// không cần máy có sẵn giọng đọc. Mỗi thứ tiếng có khoảng 1.600 đoạn tiếng ngắn (clip): một mảnh câu, hoặc một số ở một trong bốn kiểu
//   #a<số> số đứng giữa câu ("Ba,")      #b<số> số đứng cuối câu ("Ba.")      #c<số> tiền giữa câu ("Ba nghìn,")      #d<số> tiền cuối câu ("Ba nghìn.")
// (0 tới 50 có đủ bốn kiểu; 51 tới 99 chỉ có b và d; 100, 200 … 900 chỉ có a và d) cùng tiếng nối #j ("linh" và "and") cho số từ 101.
// Mỗi clip là một đoạn MP3 riêng; các clip nằm nối nhau trong những gói khoảng 300 KB ở thư mục v/.
// Bảng vị trí v/<tiếng>-<mã>.json: packs[i] = {f: tên gói, k: [mã clip], n: [số byte của từng clip]}. Tên file mang mã băm nội dung, nên gói đã về thì giữ lại dùng mãi.
// Số trên tên gói theo thứ tự thu: các mảnh dùng nhiều nhất, số từ 0 tới 30, các mảnh theo thứ tự gặp trong game, số lớn, các câu ít gặp, rồi tới các lần thu thêm
// (Góc đố). Game tải dần theo số đó (xem Rec.warm) và cất vào IndexedDB; thứ tự gói trong bảng vị trí thì không còn ý nghĩa gì.
// Gói của phần đi các nước có thêm g (tên nhóm) trong bảng vị trí và mang nhóm trên tên file, ví dụ vi-cn2-<mã>.mp3: nhóm x là phần chung
// (câu "Bay tới … nào!", mảnh nhiều nước cùng dùng), còn lại mỗi nước một nhóm (jp, cn, kr, gb, fr), xếp theo thứ tự bé gặp khi chơi nước đó.
// Câu nào không phủ được bằng clip, hoặc gói tiếng không về kịp, thì say() đọc bằng đường cũ (giọng của máy, giọng của Claude).
const Rec={
 MAN:{vi:'vi-829bcccd.json',en:'en-a6a3de29.json'},DIR:'v/',
 // Gói có nhóm (phần đi các nước) chỉ tải dần khi nhóm đó được gọi; câu nào cần đọc ngay thì gói của câu đó vẫn được tải riêng.
 // go[nhóm]: 1 là nước bé đã từng tới (trip.js báo qua Rec.trav; tải sau các gói thường); từ 2 trở lên là bé vừa mở sân bay (nhóm x) hoặc vừa bay tới nước đó
 // (Rec.want; tải trước các gói thường, nhóm gọi sau cùng đi trước).
 go:{},seq:1,trav:null,
 want(gs){for(const g of gs)Rec.go[g]=++Rec.seq;Rec.warm(true)},
 // Khoảng lặng (giây): giữa hai mảnh trong một câu, giữa các phần của một số ghép, giữa hai câu, giữa hai thứ tiếng
 GAP:.08,NUM:.03,SENT:.3,LANG:.45,
 can:typeof AudioContext!='undefined'||typeof webkitAudioContext!='undefined',
 L:{},cache:new Map(),plans:new Map(),live:null,bad:0,wt:0,
 use:()=>Voice.opt.rec&&Rec.can&&Rec.bad<3,
 ok:l=>Rec.use()&&Rec.L[l]?.st=='ok',
 // 'off' (đang tắt hoặc máy không phát được), 'load' (bảng vị trí đang về), 'ok', 'bad' (không tải được)
 state:l=>Rec.use()?Rec.lang(l).st:'off',
 // Bảng vị trí của một thứ tiếng, tải một lần; hỏng thì nửa phút sau mới thử lại
 lang(l){let S=Rec.L[l];if(S&&(S.st!='bad'||Date.now()-S.at<3e4))return S;
  S=Rec.L[l]={st:'load',at:Date.now(),map:new Map(),packs:[],full:false,has:k=>S.map.has(k)};
  S.p=fetch(Rec.DIR+Rec.MAN[l]).then(r=>r.ok?r.json():Promise.reject(r.status)).then(m=>{
   m.packs.forEach((p,pi)=>{let off=0;p.k.forEach((k,i)=>{S.map.set(k,[pi,off,p.n[i]]);off+=p.n[i]});
    S.packs.push({f:p.f,size:off,buf:null,p:null,fail:0,n:+(/\d+/.exec(p.f)||[0])[0],g:p.g||''})});
   S.st='ok';Rec.plans.clear();Rec.idb.sweep(l,new Set(S.packs.map(P=>P.f)));Rec.warm();
   // câu đang hiện mà thứ tiếng này chưa đọc được thì đọc lại
   if(Voice.unsaid?.includes(l)&&Voice.on&&Voice.touched&&Voice.last)say(Voice.last)
  }).catch(()=>{S.st='bad';S.at=Date.now()});
  return S},
 // Bảng vị trí của thứ tiếng đang dùng vừa bắt đầu tải (chưa quá 1,5 giây): lời hứa xong khi bảng về hoặc hết 1,5 giây đó; không thì null.
 // Quá 1,5 giây mà bảng chưa về thì không chờ nữa, để mạng chậm không làm câu nào cũng trễ.
 pending(){if(!Rec.use())return null;const now=Date.now(),w=(LANG=='both'?['vi','en']:[LANG]).map(l=>Rec.lang(l)).filter(S=>S.st=='load'&&now-S.at<1500);
  return w.length?Promise.race([Promise.all(w.map(S=>S.p)),new Promise(r=>setTimeout(r,1500-(now-Math.min(...w.map(S=>S.at)))))]):null},
 // Một số thành các clip. st = {n: số, m: có chữ nghìn theo sau, f: đứng cuối câu}. Thiếu kiểu thì lấy kiểu anh em (a↔b, c↔d).
 // Từ 101: clip hàng trăm, tiếng nối (tiếng Việt chỉ nối khi phần lẻ dưới 10: "một trăm linh năm"; tiếng Anh luôn nối: "one hundred and five"), rồi phần lẻ.
 num(S,l,st){const sib={a:'b',b:'a',c:'d',d:'c'},one=(k,n)=>S.map.has('#'+k+n)?'#'+k+n:S.map.has('#'+sib[k]+n)?'#'+sib[k]+n:null;
  const k=st.m?(st.f?'d':'c'):(st.f?'b':'a'),n=st.n,r=n%100;
  if(n<100||!r){const id=one(k,n);return id&&[id]}
  const h=one('a',n-r),t=one(k,r),j=l=='en'||r<10;
  return h&&t&&(!j||S.map.has('#j'))?(j?[h,'#j',t]:[h,t]):null},
 // Một câu thành dãy [mã clip, khoảng lặng đứng trước]; null nếu chưa có bảng vị trí hoặc có chỗ không phủ được
 plan(l,s){if(!Rec.use())return null;const S=Rec.lang(l);if(S.st!='ok')return null;
  const ck=l+s;if(Rec.plans.has(ck))return Rec.plans.get(ck);
  VX.words[l]||VX.table(l,l=='vi'?ch:en);
  let out=null;try{out=Rec.steps(S,l,VX.plan(l,s,S.has))}catch{}
  if(Rec.plans.size>300)Rec.plans.clear();Rec.plans.set(ck,out);if(out&&!S.full)Rec.warm();return out},
 steps(S,l,p){if(!p)return null;const out=[];
  for(const[si,sent]of p.entries())for(const[k,st]of sent.entries()){const ids=st.p!=null?[st.p]:Rec.num(S,l,st);if(!ids)return null;
   ids.forEach((id,j)=>out.push([id,j?Rec.NUM:k?Rec.GAP:si?Rec.SENT:0]))}
  return out.length?out:null},
 // Kho giữ các gói đã tải trong máy (IndexedDB), để lần mở sau không tải lại. Không dùng được thì thôi, game vẫn tải từ mạng.
 idb:{o:null,ok:false,have:null,
  open(){return Rec.idb.o??=new Promise(res=>{let done=false;const fin=d=>{if(!done){done=true;res(d)}};setTimeout(()=>fin(null),800);
   try{const q=indexedDB.open('tiem-banh-giong',1);q.onupgradeneeded=()=>{try{q.result.createObjectStore('p')}catch{}};q.onsuccess=()=>{Rec.idb.ok=true;fin(q.result)};q.onerror=q.onblocked=()=>fin(null)}catch{fin(null)}})},
  get(k){return Rec.idb.open().then(d=>d?new Promise(res=>{setTimeout(()=>res(null),1000);
   try{const q=d.transaction('p').objectStore('p').get(k);q.onsuccess=()=>res(q.result instanceof ArrayBuffer?q.result:null);q.onerror=()=>res(null)}catch{res(null)}}):null)},
  put(k,b){Rec.idb.open().then(d=>{if(d)try{d.transaction('p','readwrite').objectStore('p').put(b,k)}catch{}})},
  // Bỏ các gói của bản thu cũ (cùng thứ tiếng mà không còn trong bảng vị trí), và ghi lại tên các gói kho đang giữ (have) để Rec.warm biết gói nào máy chưa có
  sweep(l,keep){Rec.idb.open().then(d=>{if(d)try{const s=d.transaction('p','readwrite').objectStore('p'),q=s.getAllKeys();q.onsuccess=()=>{Rec.idb.have=new Set(q.result.map(String));for(const k of q.result)if(String(k).startsWith(l)&&!keep.has(k))s.delete(k)}}catch{}})}},
 // Chỗ phần tiếng bắt đầu trong một gói. Bình thường là 0; có nơi giữ file gắn thêm nhãn ID3 vào đầu file MP3 (nhãn nguồn gốc C2PA) thì tiếng nằm ngay sau nhãn.
 // Trả về -1 nếu gói thiếu byte (tải dở) hoặc sau nhãn không phải là khung MP3.
 base(b,size){const u=new Uint8Array(b,0,Math.min(10,b.byteLength));let o=0;
  if(u.length==10&&u[0]==73&&u[1]==68&&u[2]==51)o=10+((u[6]&127)<<21|(u[7]&127)<<14|(u[8]&127)<<7|u[9]&127)+(u[5]&16?10:0);
  return b.byteLength-o>=size&&new Uint8Array(b,o,1)[0]==255?o:-1},
 // Một gói tiếng: lấy trong kho của máy, không có (hoặc không dùng được) thì tải về rồi cất vào kho
 pack(l,pi){const S=Rec.L[l],P=S.packs[pi];if(P.buf)return Promise.resolve(P.buf);
  return P.p??=Rec.idb.get(P.f).then(b=>b&&Rec.base(b,P.size)>=0?b:fetch(Rec.DIR+P.f).then(r=>r.ok?r.arrayBuffer():Promise.reject(r.status)).then(b=>{if(Rec.base(b,P.size)<0)throw new Error('size');Rec.idb.put(P.f,b);return b}))
   .then(b=>{P.base=Rec.base(b,P.size);P.buf=b;P.p=null;S.full=S.packs.every(Q=>Q.buf);return b},e=>{P.p=null;P.fail++;throw e})},
 // Tải dần các gói còn thiếu của thứ tiếng đang dùng, mỗi lần một gói. Gói máy chưa có đi trước gói đã nằm trong kho của máy (gói trong kho lấy ra rất nhanh);
 // trong đó theo số trên tên gói: mảnh dùng nhiều và số nhỏ, tiệm bánh và nông trại, rồi Góc đố. Gói có nhóm (phần đi các nước) chỉ tải khi nhóm được gọi (xem Rec.go):
 // nhóm bé vừa mở đi trước các gói thường (nhóm gọi sau cùng trước nhất, và tải liền nhau không nghỉ lâu), nhóm của nước bé đã từng tới đi sau các gói thường.
 // Máy đang bật tiết kiệm dữ liệu thì chỉ tải gói nào câu cần tới. soon: bắt đầu ngay (bé vừa mở sân bay hay vừa bay đi), không chờ 1,5 giây như lúc trang mới mở.
 warm(soon){if(Rec.wt||navigator.connection?.saveData)return;
  const step=()=>{let ls,best=null,bk=0;try{ls=LANG=='both'?['vi','en']:[LANG]}catch{ls=[]}
   try{if(Rec.trav)for(const g of Rec.trav())Rec.go[g]||=1}catch{}
   const have=Rec.idb.have;
   for(const l of ls){const S=Rec.L[l];if(!S||S.st!='ok')continue;
    S.packs.forEach((P,i)=>{const w=P.g?Rec.go[P.g]||0:-1;if(P.buf||P.p||P.fail>=3||!w)return;
     const k=(have&&have.has(P.f)?1e6:0)+(w>1?-w:w<0?1e3:2e3);
     if(!best||k<bk||k==bk&&P.n<best[2]){best=[l,i,P.n];bk=k}})}
   if(!best){Rec.wt=0;return}
   Rec.pack(best[0],best[1]).catch(()=>{}).then(()=>{Rec.wt=setTimeout(step,document.hidden?5000:bk<0?60:350)})};
  Rec.wt=setTimeout(step,soon===true?60:1500)},
 // Một clip đã giải mã: {buf, off, dur}. Bỏ phần lặng ở hai đầu, vì bộ giải mã MP3 chèn thêm một quãng lặng dài ngắn tuỳ trình duyệt;
 // ngưỡng rất thấp (âm 50 dB) nên không mất tiếng. Khoảng nghỉ giữa các clip do Rec.say tự đặt.
 clip(l,id){const ck=l+id;let c=Rec.cache.get(ck);if(c){Rec.cache.delete(ck);Rec.cache.set(ck,c);return c}
  const S=Rec.L[l],e=S.map.get(id),P=S.packs[e[0]];
  c=Rec.pack(l,e[0]).then(b=>new Promise((res,rej)=>{const no=x=>{Rec.bad++;rej(x)},a=P.base+e[1];try{const p=AC.decodeAudioData(b.slice(a,a+e[2]),res,no);p&&p.catch&&p.catch(()=>{})}catch(x){no(x)}})).then(buf=>{
   const x=buf.getChannelData(0),n=x.length,r=buf.sampleRate,T=.003;let a=0,z=n-1;while(a<n&&Math.abs(x[a])<T)a++;while(z>a&&Math.abs(x[z])<T)z--;
   a=Math.max(0,a-Math.round(.005*r));z=Math.min(n,z+Math.round(.01*r));return{buf,off:a/r,dur:Math.max(.01,(z-a)/r)}});
  c.catch(()=>Rec.cache.delete(ck));Rec.cache.set(ck,c);if(Rec.cache.size>48)Rec.cache.delete(Rec.cache.keys().next().value);return c},
 // Đọc các phần [tiếng, câu, 'rec', dãy clip] nối nhau. next chạy khi đọc xong. Gói tiếng về chậm hoặc hỏng: có fail thì gọi fail(mã),
 // không thì đọc bằng đường cũ (máy có giọng khác thì đổi sau 2,5 giây; không có thì chờ gói tới 9 giây).
 say(parts,count,gen,next,fail){
  const seq=[];parts.forEach(([l,,,p],pi)=>p.forEach(([id,gap],k)=>seq.push([l,id,k?gap:pi?Rec.LANG:0])));
  let over=false,t1,t2;
  const end=()=>{if(!over){over=true;gen==Voice.gen&&next&&next()}};
  const bail=c=>{if(over)return;over=true;clearTimeout(t1);clearTimeout(t2);if(gen!=Voice.gen)return;fail?fail(c):Voice.old(parts,count,gen,next)};
  try{AC??=new(window.AudioContext||webkitAudioContext)();if(AC.state!='running')AC.resume?.()}catch{return bail('audio')}
  const alt=!fail&&parts.every(([l])=>Voice.route(l,count));
  t1=setTimeout(()=>{alt&&bail('slow')},count?350:2500);t2=setTimeout(()=>bail('slow'),count?900:9000);
  const play=cs=>{if(over||gen!=Voice.gen)return;
   // Trình duyệt chưa cho phát tiếng (chưa ai chạm vào trang): để dành, lần chạm đầu sẽ đọc lại
   if(AC.state!='running'){if(!count)Voice.want=true;return fail?bail('blocked'):end()}
   const g=AC.createGain(),srcs=[];g.connect(AC.destination);let t=AC.currentTime+(count?.012:.04);
   cs.forEach((c,i)=>{t+=seq[i][2];const s=AC.createBufferSource();s.buffer=c.buf;s.connect(g);s.start(t,c.off,c.dur);t+=c.dur;srcs.push(s)});
   const v=Rec.live={g,srcs,seq,end:t};if(!count)Voice.want=false;
   const fin=()=>{if(Rec.live==v)Rec.live=null;try{g.disconnect()}catch{}end()};
   srcs.at(-1).onended=fin;setTimeout(fin,(t-AC.currentTime)*1000+600)};
  Promise.resolve().then(()=>Promise.all(seq.map(([l,id])=>Rec.clip(l,id)))).then(cs=>{clearTimeout(t1);clearTimeout(t2);if(AC.state=='running')return play(cs);
   // Vừa có người chạm thì trình duyệt cần một nhịp mới mở tiếng: chờ nó (nhiều nhất 0,6 giây) rồi mới đặt lịch phát
   let once=false;const go=()=>{if(!once){once=true;play(cs)}};try{Promise.resolve(AC.resume?.()).then(go,go)}catch{}setTimeout(go,600);
  },()=>bail('load'))},
 // Dừng câu đang đọc: hạ tiếng nhanh rồi mới ngắt, để không nghe tiếng "tách"
 quiet(){const v=Rec.live;if(!v)return;Rec.live=null;
  try{const t=AC.currentTime;v.g.gain.setValueAtTime(1,t);v.g.gain.linearRampToValueAtTime(0,t+.03);v.srcs.forEach(s=>{try{s.onended=null;s.stop(t+.04)}catch{}})}catch{}}
};
// Trang vừa dựng xong: lấy ngay bảng vị trí của thứ tiếng đang dùng, để câu đầu tiên đã có giọng thu sẵn
addEventListener('DOMContentLoaded',()=>{try{Rec.pending()}catch{}});
