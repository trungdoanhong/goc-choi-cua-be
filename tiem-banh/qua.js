/* Gói hộp quà: bạn tới mua bánh làm quà, bé gói vào hộp rồi buộc ruy băng. Mọi thứ nằm trên bàn gói quà kẻ ô, một ô là một đơn vị đo.
   Bánh nằm sẵn trong khay giấy: khay một, hai, ba bánh nằm ngang, khay đứng hai bánh, khay vuông bốn bánh; mỗi cái bánh chiếm đúng một ô.
   Bốn màn: 1) hộp nào vừa bánh: ba cái hộp dài ngắn khác nhau, chọn hộp dài bằng khay bánh; ruy băng dài bằng hộp (hộp nằm thẳng hàng với cuộn ruy băng);
   2) xếp bánh kín hộp: hộp một hàng, gộp các khay cho đủ số ô; hộp nằm lệch với cuộn ruy băng nên phải đếm ô;
   3) hộp hai hàng: thêm khay vuông và khay đứng; hai sợi ruy băng bắt chéo, mỗi sợi dài bằng một cạnh;
   4) hộp to: chọn hộp có đúng số ô, xếp kín bằng năm khay khác nhau; một sợi ruy băng cho cả hai cạnh (cạnh dài cộng cạnh ngắn).
   Xếp bánh: ô trống đầu tiên luôn sáng lên; chạm một khay trên kệ thì khay nằm vào đó (nếu vừa), chạm khay trong hộp thì lấy ra. Không kéo thả.
   Ruy băng: ba nút Bớt, Kéo, Cắt. Mỗi lần Kéo là thêm một ô. Cắt chưa đúng thì Thỏ ướm thử lên hộp cho bé thấy ngắn hay dài, không mất gì.
   Mỗi hộp quà tốn một mẻ bột như mọi lần làm bánh, bạn trả hai nghìn mỗi cái bánh, tính là một lần bán (donTinh ở dat.js).
   Tiến độ: S.done['0-11'] tới S.done['0-14'] (trạm 0 của Đi giao bánh, số màn cộng 10: khoá vẫn hợp lệ với Store.merge và mang.js). Không thêm trường lưu.
   Tên trong file này bắt đầu bằng hq, lớp CSS bằng .hq (qua.css). Lời chỉ dẫn là của bạn Thỏ; lời đặt và lời cảm ơn là của bạn khách. */
const HQ_S=0,HQ_B=10,HQ_THO=0,HQ_C=8,HQ_MAX=7;   // trạm và số cộng vào số màn; bạn Thỏ; bàn rộng 8 ô; cuộn ruy băng dài 7 ô
const HQ_TEN=[['Hộp nào vừa bánh: dài bằng nhau','Xếp bánh kín hộp: gộp các khay cho đủ','Hộp hai hàng: khay vuông, khay đứng, hai sợi ruy băng','Hộp to: đếm ô để chọn hộp, một sợi ruy băng cho hai cạnh'],['Which box fits: the same length','Filling the box: trays that add up','A box with two rows: square and upright trays, two ribbons','The big box: counting squares to choose it, one ribbon for two sides']];
const hqOpen=()=>S.all||!!S.done['2-2'];
const hqKhoa=l=>HQ_S+'-'+(HQ_B+l);
const hqPip=()=>[1,2,3,4].filter(l=>S.done[hqKhoa(l)]).length;
const hqO2=()=>U('ô','squares');
// Các loại khay: [rộng, cao] tính bằng ô. HQ_THU: thứ tự thử khi tìm cách xếp (khay to trước). HQ_KM: màu kem của từng loại khay.
const HQ_K={1:[1,1],2:[2,1],3:[3,1],d:[1,2],4:[2,2]},HQ_THU=['4','3','d','2','1'],HQ_KM={1:0,2:1,3:2,d:3,4:4};
const HQ_TENK={1:['Khay một bánh','Tray of one'],2:['Khay hai bánh','Tray of two'],3:['Khay ba bánh','Tray of three'],d:['Khay đứng hai bánh','Upright tray of two'],4:['Khay vuông bốn bánh','Square tray of four']};
// Bài xếp hộp của từng màn: [số cột, số hàng, các khay trên kệ]. Sửa thì chạy hq-bai.js (đếm cách xếp, bề ngang kệ) rồi hq1.js.
const HQ_BAI={2:[[5,1,'33221'],[6,1,'33221'],[7,1,'33221']],3:[[3,2,'4d211'],[4,2,'4d2211']],4:[[4,2,'43d21'],[5,2,'43d21']]};
// Màn 4: ba cái hộp để chọn, theo số bánh của đơn: [cột, hàng]
const HQ_CHON={8:[[3,2],[4,2],[3,3]],10:[[4,2],[3,3],[5,2]]};
const HQ_MAU=[['#b79bf6','#8c68e0','#e6dbff'],['#6cc4f5','#2f97dd','#d2ecff'],['#ffc93c','#e0a000','#fff1c2']];   // hộp: mặt, cạnh tối, chấm sáng
const HQ_KEM=[['#ff9ec0','#ffe3ee'],['#ffd75e','#fff7d2'],['#84dcb6','#e6fff3'],['#c3a6ff','#f1e9ff'],['#b98058','#e9c9ad']];   // kem trên bánh: nền, vệt sáng

// Khay w x h có vừa ô (x, y) của hộp W x H không (o: ô nào khác 0 là đã có bánh); ghi hoặc xoá một khay
const hqVua=(W,H,o,x,y,w,h)=>{if(x+w>W||y+h>H)return false;for(let j=0;j<h;j++)for(let i=0;i<w;i++)if(o[(y+j)*W+x+i])return false;return true};
const hqGhi=(o,W,x,y,w,h,v)=>{for(let j=0;j<h;j++)for(let i=0;i<w;i++)o[(y+j)*W+x+i]=v};
// Tìm một cách xếp kín từ tình trạng o với các khay còn lại (con: {loại: số cái}): trả về dãy loại khay đặt lần lượt vào ô trống đầu tiên, hoặc null
function hqGiai(W,H,o,con){
 const i=o.indexOf(0);if(i<0)return[];const x=i%W,y=(i-x)/W;
 for(const k of HQ_THU){if(!con[k])continue;const[w,h]=HQ_K[k];if(!hqVua(W,H,o,x,y,w,h))continue;
  hqGhi(o,W,x,y,w,h,9);con[k]--;const r=hqGiai(W,H,o,con);hqGhi(o,W,x,y,w,h,0);con[k]++;if(r)return[k,...r]}
 return null;
}
// Bày các khay lên kệ hai hàng: khay cao trước, rồi khay thấp vào chỗ trống đầu tiên tính từ trái. Trả về {rong, ds:[{k,x,y,w,h}]}, ds theo đúng thứ tự trong s, x tính từ mép trái của kệ
function hqKe(s){
 const o=[],dung=(a,b)=>a.x<b.x+b.w+.4&&b.x<a.x+a.w+.4&&a.y<b.y+b.h&&b.y<a.y+a.h;
 [...s].map((k,i)=>({k,i,w:HQ_K[k][0],h:HQ_K[k][1]})).sort((a,b)=>b.h-a.h||b.w-a.w||a.i-b.i).forEach(t=>{
  for(let x=0;x<=12;x+=.25){const y=[0,1].find(y=>y+t.h<=2&&!o.some(e=>dung({...t,x,y},e)));if(y!=null){o.push({...t,x,y});break}}});
 return{rong:Math.max(...o.map(e=>e.x+e.w)),ds:o.sort((a,b)=>a.i-b.i)};
}
// Bày ba cái hộp lên bàn (màn 4): thử mọi thứ tự, lấy một cách bày thấp nhất, mỗi hàng canh giữa theo ô. Trả về {R, ds:[{w,h,x,y}]}
function hqBay(hop){
 const hv=a=>a.length<2?[a]:a.flatMap((v,i)=>hv([...a.slice(0,i),...a.slice(i+1)]).map(r=>[v,...r])),tot=[];
 hv(hop.map(b=>({w:b[0],h:b[1]}))).forEach(p=>{const hang=[[]];p.forEach(b=>{const h=hang.at(-1);if(h.length&&h.reduce((s,e)=>s+e.w+1,0)+b.w>HQ_C)hang.push([b]);else h.push(b)});
  let y=0;const ds=[];hang.forEach(h=>{let x=Math.floor((HQ_C-h.reduce((s,e)=>s+e.w+1,-1))/2);h.forEach(b=>{ds.push({...b,x,y});x+=b.w+1});y+=Math.max(...h.map(b=>b.h))+.6});
  tot.push({R:+(y-.5).toFixed(2),ds})});
 const m=Math.min(...tot.map(t=>t.R));return mix(tot.filter(t=>t.R==m))[0];
}
// Một đơn gói quà. ep: ép sẵn vài thứ (bài thử): N, bai, mau, thu, bay, x0
function hqMoi(lv,ep){
 const r=(k,a)=>deal('hq'+lv+k,a),cd={lv,fr:mix([1,2,3,4,5,6,7,8]).slice(0,1),bad:0,mau:r('c',[0,1,2]),hop:null};
 if(lv==1){cd.N=ep?.N??r('n',[3,4,5]);cd.W=cd.N;cd.H=1}
 else[cd.W,cd.H,cd.ke]=HQ_BAI[lv][ep?.bai??r('b',HQ_BAI[lv].map((_,i)=>i))];
 cd.so=cd.W*cd.H;return Object.assign(cd,ep);
}

// Hình vẽ, nhìn từ trên xuống. Một ô là 10 đơn vị.
// Cái bánh trong giấy lót xếp nếp, có kem và quả dâu; k: màu kem
const hqBanh=(x,y,k)=>`<g transform="translate(${x*10+5} ${y*10+5})"><circle r="4.050" fill="#fffdf6" stroke="#e3b97c" stroke-width=".85" stroke-dasharray="1.150 .72"/><circle r="3.050" fill="${HQ_KEM[k][0]}"/><path d="M-1.900 .5a2 2 0 1 1 3.300 1.100" fill="none" stroke="${HQ_KEM[k][1]}" stroke-width=".85" stroke-linecap="round"/><circle cx=".25" cy="-.25" r="1" fill="#e8334f"/><circle cx="-.05" cy="-.55" r=".3" fill="#fff" opacity=".85"/></g>`;
const hqKhay=(w,h,k)=>{let b='';for(let y=0;y<h;y++)for(let x=0;x<w;x++)b+=hqBanh(x,y,k);
 return`<svg viewBox="0 0 ${w*10} ${h*10}" aria-hidden="true"><rect x=".7" y=".7" width="${w*10-1.4}" height="${h*10-1.4}" rx="3.200" fill="#fff3d0" stroke="#d9a860" stroke-width=".7"/>${b}</svg>`};
// Hộp mở: thành hộp màu, đáy chia ô
const hqHop=(w,h,m)=>{const c=HQ_MAU[m];let o='';for(let y=0;y<h;y++)for(let x=0;x<w;x++)o+=`<rect x="${x*10+.9}" y="${y*10+.9}" width="8.200" height="8.200" rx="1.700" fill="#fffdf4" stroke="#ecd9b0" stroke-width=".4"/>`;
 return`<svg viewBox="0 0 ${w*10} ${h*10}" aria-hidden="true"><rect x="-1.300" y="-.8" width="${w*10+2.6}" height="${h*10+2.7}" rx="3" fill="${c[1]}"/><rect x="-1.300" y="-1.300" width="${w*10+2.6}" height="${h*10+2.6}" rx="3" fill="${c[0]}"/><rect width="${w*10}" height="${h*10}" rx="1.600" fill="#f3e2ba"/>${o}</svg>`};
// Dải ruy băng trên nắp hộp, và cái nơ
const hqDai=(x,y,w,h)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#ff4f7b"/>${w>h?`<rect x="${x}" y="${y+h*.22}" width="${w}" height="${h*.26}" fill="#ff8fab"/>`:`<rect x="${x+w*.22}" y="${y}" width="${w*.26}" height="${h}" fill="#ff8fab"/>`}`;
const HQ_NO='<g stroke="#c22b55" stroke-width=".45" stroke-linejoin="round"><path d="M-.5 1L-2.700 4.600L-1 4.300L-.3 5.600L.6 1.200ZM.5 1L2.700 4.600L1 4.300L.3 5.600L-.6 1.200Z" fill="#ff4f7b"/><path d="M0 0C-2.600-3.800-6-3.200-5.600 0C-6 3.200-2.600 3.800 0 0Z" fill="#ff6a90"/><path d="M0 0C2.600-3.800 6-3.200 5.600 0C6 3.200 2.600 3.800 0 0Z" fill="#ff6a90"/><circle r="1.400" fill="#ff9db6"/></g>';
// Hộp đã đậy nắp: nắp có chấm bi, kẻ ô mờ để đếm; rb: 1 có ruy băng dọc theo cạnh dài, 2 có ruy băng theo cạnh ngắn, 4 có nơ
const hqNap=(w,h,m,rb=0)=>{const c=HQ_MAU[m],W=w*10,H=h*10;let luoi='',cham='';
 for(let x=1;x<w;x++)luoi+=`M${x*10} 0V${H}`;for(let y=1;y<h;y++)luoi+=`M0 ${y*10}H${W}`;
 for(let y=0;y<h;y++)for(let x=0;x<w;x++)cham+=`<circle cx="${x*10+5}" cy="${y*10+5}" r="1.200"/>`;
 return`<svg viewBox="0 0 ${W} ${H}" aria-hidden="true"><rect x="-1.300" y="-.7" width="${W+2.6}" height="${H+2.7}" rx="3" fill="${c[1]}"/><rect x="-1.300" y="-1.300" width="${W+2.6}" height="${H+2.6}" rx="3" fill="${c[0]}"/><g fill="${c[2]}">${cham}</g><path d="${luoi}" fill="none" stroke="#fff" stroke-width=".55" stroke-dasharray="1.300 1" opacity=".8"/>${rb&1?hqDai(-1.3,H/2-1.6,W+2.6,3.2):''}${rb&2?hqDai(W/2-1.6,-1.3,3.2,H+2.6):''}${rb&4?`<g transform="translate(${W/2} ${H/2}) scale(${h>1?1.15:.8})">${HQ_NO}</g>`:''}</svg>`};
const HQ_B1=`<svg viewBox="0 0 10 10" aria-hidden="true">${hqBanh(0,0,0)}</svg>`;
const HQ_OT='<svg viewBox="0 0 10 10" aria-hidden="true"><rect x="1.200" y="1.200" width="7.600" height="7.600" rx="2" fill="#fffdf4" stroke="#d9a860" stroke-width="1" stroke-dasharray="1.500 1.100"/></svg>';
const HQ_RB='<svg viewBox="0 0 10 10" aria-hidden="true"><rect x=".5" y="3" width="9" height="4" rx=".8" fill="#ff4f7b"/><rect x=".5" y="3.900" width="9" height="1" fill="#ff8fab"/></svg>';
const HQ_CUON='<svg viewBox="0 0 10 10" aria-hidden="true"><rect x="4.600" y="1.200" width="5.400" height="3.600" fill="#ff4f7b"/><rect x="4.600" y="2" width="5.400" height=".9" fill="#ff8fab"/><circle cx="4.600" cy="4.700" r="3.500" fill="#ff4f7b" stroke="#c22b55" stroke-width=".5"/><circle cx="4.600" cy="4.700" r="2.300" fill="none" stroke="#ff8fab" stroke-width=".7"/><circle cx="4.600" cy="4.700" r="1.300" fill="#fff6dc" stroke="#d9a860" stroke-width=".45"/></svg>';
const HQ_NUT=['<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M26 16H7M14 8l-8 8 8 8" fill="none" stroke="#4a3526" stroke-width="4.200" stroke-linecap="round" stroke-linejoin="round"/></svg>',
 '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M6 16H25M18 8l8 8-8 8" fill="none" stroke="#4a3526" stroke-width="4.200" stroke-linecap="round" stroke-linejoin="round"/></svg>',
 '<svg viewBox="0 0 32 32" aria-hidden="true"><g fill="none" stroke="#4a3526" stroke-linecap="round"><circle cx="8" cy="9" r="4.300" stroke-width="3.200"/><circle cx="8" cy="23" r="4.300" stroke-width="3.200"/><path d="M11.600 11.600L28 23.500M11.600 20.400L28 8.500" stroke-width="3.600"/></g></svg>'];
const HQ_QUA='<svg viewBox="0 0 48 48" aria-hidden="true"><ellipse cx="24" cy="43.500" rx="17" ry="2.600" fill="#0000001f"/><rect x="8" y="20" width="32" height="22" rx="3" fill="#6cc4f5"/><path d="M8 22h32v5H8z" fill="#2f97dd" opacity=".35"/><g fill="#d2ecff"><circle cx="14" cy="32" r="1.600"/><circle cx="34" cy="31" r="1.600"/><circle cx="15" cy="38.500" r="1.200"/><circle cx="33" cy="38" r="1.200"/></g><rect x="5" y="13" width="38" height="9" rx="3" fill="#8fd4fa" stroke="#2f97dd" stroke-width="1.200"/><path d="M21 13h6v29h-6z" fill="#ff4f7b"/><path d="M23 13h1.500v29H23z" fill="#ff8fab"/><g stroke="#c22b55" stroke-width="1.200" stroke-linejoin="round"><path d="M24 13C19 3.500 9.500 5 12 10.200c1.700 3.400 8 2.800 12 2.800zM24 13c5-9.500 14.500-8 12-2.800-1.700 3.400-8 2.800-12 2.800z" fill="#ff6a90"/><circle cx="24" cy="13" r="2.700" fill="#ff9db6"/></g></svg>';

const hqVt=(x,y,w,h)=>`style="--x:${x};--y:${y};--w:${w};--h:${h}"`;
const hqDat=(e,x,y)=>{e.style.setProperty('--x',x);e.style.setProperty('--y',y)};
const hqKhung=(cd,n)=>{frame(n,0,bakery);$('.play').classList.add('hq','hqd');return cd.R={stage:$('.stage'),foot:$('.foot'),miss(){cd.bad++}}};
const hqBuoc=i=>$$('.play .steps i').forEach((e,k)=>e.className=k<i?'on':k==i?'now':'');
// Dựng bàn gói quà cao hang ô, rộng cot ô (cảnh nào cần ít cột thì bàn hẹp lại để ô to hơn), trong là các món đặt theo ô.
// Dải ghi chú: bạn khách với số bánh của đơn, và một ô đếm
function hqBan(cd,hang,trong,cot=HQ_C){
 cd.R.stage.innerHTML=`<div class="hqw hq${cd.lv}"><div class="hqi"><div class="card hqn"><i class="hqp">${pal(cd.fr[0],1)}</i><span class="hqs">${HQ_B1}<b>${cd.so}</b></span></div><div class="hqc an" id="hc"><i></i><b></b><small></small></div></div><div class="hqt" id="ht" style="--R:${hang};--C:${cot}">${trong}</div></div>`;
 fit(1.8);
}
const hqChip=(hinh,v,chu)=>{const c=$('#hc');if(!c)return;c.classList.remove('an');$('i',c).innerHTML=hinh;$('b',c).textContent=v;$('small',c).textContent=chu};
const hqChipSo=v=>{const b=$('#hc b');if(b)b.textContent=v};
// Cho các số đếm hiện ra lần lượt (không đọc thành tiếng: lời của Thỏ đang nói)
const hqHien=async es=>{for(const e of es){if(!e.isConnected)return;e.hidden=false;await wait(W3.calm()?0:130)}};
const hqLech=W=>mix([0,2,3].filter(x=>x+W+1<=HQ_C))[0];   // hộp nằm lệch với đầu cuộn ruy băng (cột 1), bên phải hộp luôn còn ít nhất một ô (chỗ cho vạch đo, và cho ruy băng dài quá thừa ra)

function hqStart(lv,ep){
 if(!S.fin.begun)return opening(()=>hqStart(lv,ep));
 if(!Shop.ready())return hetBot(()=>hqStart(lv,ep));
 hush();cur=null;hqDon(hqMoi(lv,ep));
}
// Bạn tới mua quà: cảnh đầu tiên đã bày sẵn nhưng chưa bấm được, bạn nói xong thì bé bấm Gói quà
function hqDon(cd){
 const R=hqKhung(cd,cd.lv==4?4:3),{fr,so,lv}=cd,A=fr[0],bd=[hqMot,hqHai,hqBa,hqBon][lv-1](cd);
 tell(A,lv==1?L('Chào bé! Mình mua khay bánh này để làm quà. Bé gói vào hộp giúp mình nhé!','Hello! I am buying this tray of cakes as a present. Could you put it in a gift box for me?')
  :L(`Chào bé! Mình muốn một hộp quà có ${ch(so)} cái bánh. Bé gói giúp mình nhé!`,`Hello! I would like a gift box with ${E(so,'cake')} in it. Could you make one for me?`),1);
 R.foot.innerHTML=`<button class="big pk" id="nx">${U('Gói quà','Wrap it')}${ic('go')}</button>`;
 $('#nx').onclick=()=>{snd.pop(2);R.foot.innerHTML='';hqBuoc(1);fit(1.8);bd()};
}
const hqTra=cd=>datOk(cd.fr[0],L(`Hộp quà đẹp quá! Mình gửi bé ${kv(DAT_GIA*cd.so)} cho ${ch(cd.so)} cái bánh. Cảm ơn bé!`,`What a lovely gift box! Here is ${ke(DAT_GIA*cd.so)} for the ${E(cd.so,'cake')}. Thank you!`),'',()=>hqXong(cd),U('Đếm tiền','Count the money'));

// Màn 1: khay bánh dài N ô nằm trên bàn, ba cái hộp dài ngắn khác nhau nằm ngay bên dưới, mép trái thẳng hàng với khay.
// Chạm một hộp thì khay trượt vào hộp đó: hộp ngắn thì bánh thò ra, hộp dài thì bánh xô qua xô lại, rồi khay trở về chỗ cũ.
function hqMot(cd){
 const{R,N}=cd,who=HQ_THO,ds=cd.thu||(cd.thu=mix([N-1,N,N+1])),Y=[1.7,3,4.3];let lock=false;
 hqBan(cd,5.4,`<div class="hqa hqkh" id="hk" ${hqVt(0,0,N,1)}>${hqKhay(N,1,cd.mau)}<span class="hqdm" style="--w:${N}">${rep(N,j=>`<em hidden>${j+1}</em>`)}</span></div>`
  +ds.map((k,i)=>`<button class="hqa hqh" data-k="${k}" data-i="${i}" ${hqVt(0,Y[i],k,1)} disabled aria-label="${U('Hộp dài','Box,')} ${k} ${hqO2()}">${hqHop(k,1,i)}</button>`).join(''),N+1);
 const khay=$('#hk');
 const chon=b=>{if(lock)return;const k=+b.dataset.k;lock=true;hqDat(khay,0,Y[+b.dataset.i]);khay.classList.add('trong');
  if(k==N){$$('.hqh').forEach(x=>{x.disabled=true});b.classList.add('yes');cd.hop=+b.dataset.i;snd.pop(2);
   return datOk(who,L(`Đúng rồi! Hộp dài ${ch(N)} ô, khay bánh cũng dài ${ch(N)} ô, vừa khít luôn!`,`That’s right! The box is ${E(N,'square')} long and so is the tray, so it fits just right!`),`${N} = ${N}`,()=>{hqBuoc(2);
    hqRuy(cd,{x0:1,can:[N],xong:()=>hqTra(cd),loi:L('Giờ mình buộc ruy băng nhé! Ruy băng phải dài bằng cái hộp. Bé bấm Kéo để kéo ruy băng ra từng ô, đủ dài rồi thì bấm Cắt.','Now for the ribbon! It must be as long as the box. Press Pull to pull the ribbon out one square at a time, and press Cut when it is long enough.')})})}
  cd.bad++;snd.no();khay.style.setProperty('--d',k-N);khay.classList.add(k<N?'tho':'lac');if(k<N)shake(khay);
  tell(who,k<N?L(`Hộp này dài ${ch(k)} ô, ngắn hơn khay bánh. Bánh thò ra ngoài rồi!`,`This box is ${E(k,'square')} long, shorter than the tray. The cakes stick out!`)
   :L(`Hộp này dài ${ch(k)} ô, dài hơn khay bánh. Còn thừa chỗ, bánh sẽ xô qua xô lại.`,`This box is ${E(k,'square')} long, longer than the tray. There is room left over, so the cakes would slide about.`));
  setTimeout(()=>{if(!khay.isConnected)return;hqDat(khay,0,0);khay.classList.remove('trong','tho','lac','bad');b.classList.add('out');b.disabled=true;lock=false},W3.calm()?900:2400)};
 return()=>{tell(who,L(`Khay bánh dài ${ch(N)} ô. Hộp nào vừa khay bánh? Bé chạm vào hộp đó nhé!`,`The tray of cakes is ${E(N,'square')} long. Which box fits it? Tap that box!`));
  hqHien($$('em',khay));$$('.hqh').forEach(b=>{b.disabled=false;b.onclick=()=>chon(b)})};
}
// Màn 2: xếp các khay một, hai, ba bánh cho kín hộp một hàng; rồi đếm ô để kéo ruy băng dài bằng hộp
function hqHai(cd){
 return hqXep(cd,L(`Hộp này có ${ch(cd.so)} ô, mỗi ô để một cái bánh. Bé chạm vào khay bánh để xếp vào hộp, sao cho kín hộp nhé! Muốn lấy ra thì chạm vào khay trong hộp.`,`This box has ${E(cd.so,'square')}, one for each cake. Tap a tray of cakes to put it in the box, and fill the box up! To take a tray out, tap it in the box.`),()=>{hqBuoc(2);
  hqRuy(cd,{x0:cd.x0??hqLech(cd.W),can:[cd.W],xong:()=>hqTra(cd),loi:L('Giờ tới ruy băng. Lần này hộp không nằm thẳng hàng với cuộn ruy băng. Bé đếm xem hộp dài mấy ô, rồi kéo ruy băng ra đúng bằng ấy ô nhé!','Now the ribbon. This time the box is not lined up with the ribbon roll. Count how many squares long the box is, then pull out just that many squares of ribbon!')})});
}
// Màn 3: hộp hai hàng, có khay vuông và khay đứng; hai sợi ruy băng bắt chéo, sợi đầu dài bằng cạnh dài, sợi sau dài bằng cạnh ngắn
function hqBa(cd){
 return hqXep(cd,L(`Hộp này có hai hàng, tất cả ${ch(cd.so)} ô. Có cả khay vuông bốn bánh và khay đứng hai bánh nữa. Bé xếp cho kín hộp nhé!`,`This box has two rows, ${E(cd.so,'square')} in all. There are square trays of four and upright trays of two as well. Fill the box up!`),()=>{hqBuoc(2);
  hqRuy(cd,{x0:cd.x0??hqLech(cd.W),can:[cd.W,cd.H],xong:()=>hqTra(cd),
   loi:L('Hộp to thì buộc hai sợi ruy băng bắt chéo nhau. Sợi thứ nhất dài bằng cạnh dài của hộp, là cạnh có vạch màu cam. Bé đếm rồi kéo ruy băng nhé!','A big box gets two ribbons that cross. The first is as long as the long side of the box, the side with the orange marks. Count it, then pull the ribbon!'),
   loi2:L('Sợi thứ nhất vừa đẹp! Sợi thứ hai dài bằng cạnh ngắn của hộp, là cạnh có vạch màu xanh. Bé đếm rồi kéo ruy băng nhé!','The first ribbon is just right! The second is as long as the short side of the box, the side with the blue marks. Count it, then pull the ribbon!')})});
}
// Màn 4: chọn cái hộp có đúng số ô bằng số bánh, xếp kín bằng năm khay khác nhau, rồi kéo một sợi ruy băng đủ cho cả cạnh dài lẫn cạnh ngắn
function hqBon(cd){
 return hqChonO(cd,()=>{hqBuoc(2);
  hqXep(cd,L('Giờ bé xếp bánh cho kín hộp nhé! Mỗi loại khay chỉ có một cái thôi.','Now fill the box with cakes! There is only one tray of each kind.'),()=>{hqBuoc(3);
   hqRuy(cd,{x0:cd.x0??hqLech(cd.W),can:[cd.W+cd.H],gop:1,xong:()=>hqTra(cd),loi:L('Lần này mình buộc chéo bằng một sợi ruy băng thôi. Sợi này phải đủ cho cả cạnh dài lẫn cạnh ngắn của hộp. Bé đếm hai cạnh rồi kéo ruy băng cho đủ nhé!','This time one ribbon goes both ways across the box. It must be long enough for the long side and the short side together. Count both sides, then pull out enough ribbon!')})})()});
}
// Chọn hộp theo số ô (màn 4). Chạm hộp nào thì các ô của hộp đó hiện số đếm.
function hqChonO(cd,xong){
 const{so}=cd,who=HQ_THO,bay=cd.bay||(cd.bay=hqBay(HQ_CHON[so]));let lock=false;
 hqBan(cd,bay.R,bay.ds.map((b,i)=>`<button class="hqa hqh" data-i="${i}" data-k="${b.w*b.h}" ${hqVt(b.x,b.y,b.w,b.h)} disabled aria-label="${U('Hộp','Box')} ${i+1}">${hqHop(b.w,b.h,i)}<span class="hqdm" style="--w:${b.w}">${rep(b.w*b.h,j=>`<em hidden>${j+1}</em>`)}</span></button>`).join(''));
 const chon=e=>{if(lock)return;const b=bay.ds[+e.dataset.i],k=b.w*b.h;hqHien($$('em',e));
  if(k==so){lock=true;$$('.hqh').forEach(x=>{x.disabled=true});e.classList.add('yes');cd.hop=+e.dataset.i;snd.pop(2);
   return datOk(who,L(`Đúng rồi! Hộp này có đúng ${ch(so)} ô, vừa đủ cho ${ch(so)} cái bánh.`,`That’s right! This box has exactly ${E(so,'square')}, just enough for ${E(so,'cake')}.`),Array(b.h).fill(b.w).join(' + ')+' = '+so,xong)}
  cd.bad++;snd.no();e.classList.add('out');e.disabled=true;
  tell(who,k<so?L(`Hộp này chỉ có ${ch(k)} ô, không đủ chỗ cho ${ch(so)} cái bánh.`,`This box has only ${E(k,'square')}, not enough room for ${E(so,'cake')}.`)
   :L(`Hộp này có ${ch(k)} ô, xếp ${ch(so)} cái bánh thì còn thừa ô trống.`,`This box has ${E(k,'square')}, so with ${E(so,'cake')} some squares would stay empty.`))};
 return()=>{tell(who,L(`Mỗi ô trong hộp để một cái bánh. Hộp nào có đúng ${ch(so)} ô? Bé đếm các ô rồi chạm vào hộp đó nhé!`,`Each square in a box holds one cake. Which box has exactly ${E(so,'square')}? Count the squares, then tap that box!`));
  $$('.hqh').forEach(b=>{b.disabled=false;b.onclick=()=>chon(b)})};
}
// Xếp khay vào hộp cho kín. loi: lời dặn lúc bắt đầu. Trả về hàm bắt đầu (trước đó các khay chưa bấm được).
// Ô trống đầu tiên (từ trái sang, từ trên xuống) luôn sáng: khay bé chạm sẽ nằm vào đó, góc trên bên trái của khay trùng ô sáng.
// Vướng lần đầu thì Thỏ nói vì sao; từ lần thứ hai thì có gợi ý: còn xếp kín được thì khay nên đặt sáng lên, không thì khay cần lấy ra sáng lên.
function hqXep(cd,loi,xong){
 const{R,W,H}=cd,who=HQ_THO,ke0=hqKe(cd.ke),cot=Math.max(W,Math.ceil(ke0.rong)),x0=Math.floor((cot-W)/2),o=Array(W*H).fill(0),ks=ke0.ds.map(e=>({...e,x:e.x+(cot-ke0.rong)/2})),yk=H+.75;let kho=0,luc=0,lock=true,nhac=false;
 if(cd.hop==null)cd.hop=cd.mau;
 hqBan(cd,H+3.1,`<div class="hqa hqhp" ${hqVt(x0,0,W,H)}>${hqHop(W,H,cd.hop)}</div><div class="hqke" style="--y:${H+.5}"></div><div class="hqa hqg" id="hg" hidden ${hqVt(x0,0,1,1)}></div>`
  +ks.map((t,j)=>`<button class="hqa hqk" data-j="${j}" data-k="${t.k}" ${hqVt(t.x,yk+t.y,t.w,t.h)} disabled aria-label="${U(...HQ_TENK[t.k])}">${hqKhay(t.w,t.h,HQ_KM[t.k])}</button>`).join(''),cot);
 const el=j=>$(`.hqk[data-j="${j}"]`),con=()=>{const c={};ks.forEach(t=>{if(!t.in)c[t.k]=(c[t.k]||0)+1});return c};
 const dich=()=>{const i=o.indexOf(0);return i<0?null:[i%W,(i-i%W)/W]};
 const ve=()=>{const d=dich(),den=$('#hg');den.hidden=!d;if(d)hqDat(den,x0+d[0],d[1]);hqChipSo(o.filter(v=>!v).length)};
 const boGoi=()=>$$('.hqk.goi').forEach(e=>e.classList.remove('goi'));
 const goiY=()=>{boGoi();const s=hqGiai(W,H,o,con());
  if(s){el(ks.findIndex(t=>!t.in&&t.k==s[0])).classList.add('goi');return tell(who,L('Bé thử khay đang sáng nhé!','Try the glowing tray!'))}
  // không còn xếp kín được: tìm một khay trong hộp mà lấy ra thì lại xếp kín được (ưu tiên khay đặt sau cùng)
  const trong=ks.map((t,j)=>({t,j})).filter(e=>e.t.in).sort((a,b)=>b.t.luc-a.t.luc);
  const tot=trong.find(({t})=>{hqGhi(o,W,...t.in,t.w,t.h,0);const c=con();c[t.k]=(c[t.k]||0)+1;const r=hqGiai(W,H,o,c);hqGhi(o,W,...t.in,t.w,t.h,1);return r})||trong[0];
  el(tot.j).classList.add('goi');tell(who,L('Xếp thế này thì không kín hộp được. Bé chạm vào khay đang sáng để lấy ra nhé!','The box cannot be filled this way. Tap the glowing tray to take it out!'))};
 const vuong=t=>{kho++;cd.bad++;snd.no();nhac=true;if(kho>1)goiY();else tell(who,t)};
 // bé làm tiếp được rồi thì khung lời trở về lời dặn (lặng lẽ, không đọc lại)
 const traLoi=()=>{if(!nhac)return;nhac=false;hush();tell(who,loi,0,true)};
 const bam=j=>{if(lock)return;const t=ks[j],e=el(j);
  if(t.in){boGoi();hqGhi(o,W,...t.in,t.w,t.h,0);t.in=null;e.classList.remove('in');hqDat(e,t.x,yk+t.y);traLoi();snd.pop(1);return ve()}
  const[x,y]=dich();
  if(!hqVua(W,H,o,x,y,t.w,t.h)){shake(e);return vuong(x+t.w>W||y+t.h>H?L('Khay này to quá, thò ra ngoài hộp mất. Bé chọn khay khác nhé!','This tray is too big here, so it would stick out of the box. Pick another tray!')
   :L('Chỗ đó có bánh rồi, khay này không nằm vừa. Bé chọn khay khác nhé!','There are cakes in the way, so this tray does not fit there. Pick another tray!'))}
  boGoi();hqGhi(o,W,x,y,t.w,t.h,1);t.in=[x,y];t.luc=++luc;e.classList.add('in');hqDat(e,x0+x,y);const n=o.filter(v=>v).length,d=dich(),ket=d&&!ks.some(t=>!t.in&&hqVua(W,H,o,d[0],d[1],t.w,t.h));
  if(d&&!ket)traLoi();snd.pop(n);say(num(n),true);ve();
  if(!d){lock=true;$$('.hqk').forEach(b=>{b.disabled=true});
   const eq=ks.filter(t=>t.in).sort((a,b)=>a.in[1]*W+a.in[0]-b.in[1]*W-b.in[0]).map(t=>t.w*t.h).join(' + ')+' = '+W*H;
   return setTimeout(()=>{if(R.stage.isConnected)datOk(who,L(`Kín hộp rồi! ${ch(W*H)} cái bánh nằm vừa khít ${ch(W*H)} ô.`,`The box is full! ${E(W*H,'cake')} fit the ${E(W*H,'square')} just right.`),eq,xong)},W3.calm()?200:650)}
  if(ket)vuong(L('Không còn khay nào vừa chỗ trống. Bé chạm vào một khay trong hộp để lấy ra, rồi xếp lại nhé!','No tray fits the empty space now. Tap a tray in the box to take it out, then try again!'))};
 return()=>{lock=false;R.foot.innerHTML='';fit(1.8);tell(who,loi);hqChip(HQ_OT,W*H,U('ô trống','empty'));ve();$$('.hqk').forEach(b=>{b.disabled=false;b.onclick=()=>bam(+b.dataset.j)})};
}
// Đo và cắt ruy băng. o: x0 (hộp nằm ở cột nào; ruy băng luôn bắt đầu từ cột 1), can (các độ dài phải cắt lần lượt), gop (màn 4: một sợi cho cả hai cạnh),
//   loi (lời dặn), loi2 (lời dặn cho sợi thứ hai), xong.
// Vạch đo: dải cam nằm dưới hộp chia theo từng ô của cạnh dài, dải xanh nằm bên phải hộp chia theo từng ô của cạnh ngắn (màn 1, 2 chỉ hiện khi gợi ý).
function hqRuy(cd,o){
 const{R,W,H}=cd,who=HQ_THO,x0=o.x0,yr=H+1,hai=o.can.length>1||o.gop;let r=0,i=0,sai=0,lock=false,rb=0,hen=0,tam=false;
 R.foot.innerHTML=`<div class="hqb"><button class="big wt hqm" id="rb">${HQ_NUT[0]}<span>${U('Bớt','Less')}</span></button><button class="big hqm keo" id="rk">${HQ_NUT[1]}<span>${U('Kéo','Pull')}</span></button><button class="big pk hqm" id="rc">${HQ_NUT[2]}<span>${U('Cắt','Cut')}</span></button></div>`;
 hqBan(cd,H+2.1,`<div class="hqa hqnp" id="hn" ${hqVt(x0,0,W,H)}>${hqNap(W,H,cd.hop,0)}</div>
<div class="hqa hqdo" id="d0" ${hai?'':'hidden'} ${hqVt(x0,H+.14,W,.4)}>${rep(W,j=>`<i><b hidden>${j+1}</b></i>`)}</div><div class="hqa hqdo dc" id="d1" ${o.gop?'':'hidden'} ${hqVt(x0+W+.14,0,.4,H)}>${rep(H,j=>`<i><b hidden>${(o.gop?W:0)+j+1}</b></i>`)}</div>
${rep(HQ_MAX,j=>`<div class="hqa hqo" data-j="${j}" ${hqVt(1+j,yr,1,1)}></div>`)}<div class="hqa hqcu" ${hqVt(0,yr,1,1)}>${HQ_CUON}</div><div class="hqa hqr" id="hr" ${hqVt(1,yr,0,1)}></div><div class="hqa hqu" id="hu" hidden></div><div class="hqa hqu" id="hu2" hidden></div>`);
 hqChip(HQ_RB,0,hqO2());
 const ve=()=>{$('#hr').style.setProperty('--w',r);$$('.hqo').forEach((e,j)=>{e.textContent=j<r?j+1:'';e.classList.toggle('co',j<r)});hqChipSo(r);$('#rb').disabled=!r;$('#rk').disabled=r>=HQ_MAX};
 // Thỏ ướm thử đoạn ruy băng lên nắp hộp: dọc theo cạnh đang đo, cho bé thấy ngắn hay dài
 const uom=()=>{const a=$('#hu'),b=$('#hu2'),dat=(e,x,y,w,h)=>{e.hidden=!(w&&h);e.style.cssText=`--x:${x};--y:${y};--w:${w};--h:${h}`},ng=n=>dat(a,x0,H/2-.18,Math.min(n,HQ_C-x0),.36),dc=n=>dat(b,x0+W/2-.18,0,.36,Math.min(n,H+.9));
  if(o.gop){ng(Math.min(r,W));dc(Math.max(0,r-W))}else if(i){ng(0);dc(r)}else{ng(r);dc(0)}
  clearTimeout(hen);hen=setTimeout(()=>{a.hidden=b.hidden=true},W3.calm()?1200:2200)};
 const goiY=()=>{const n=o.can[i];tam=false;
  if(o.gop){hqHien([...$$('#d0 b'),...$$('#d1 b')]);return tell(who,L(`Cạnh dài ${ch(W)} ô, cạnh ngắn ${ch(H)} ô. Bé kéo ${ch(W)} ô rồi kéo tiếp ${ch(H)} ô nữa nhé!`,`The long side is ${E(W,'square')} and the short side is ${E(H,'square')}. Pull ${en(W)}, then ${en(H)} more!`))}
  const d=$(i?'#d1':'#d0');d.hidden=false;hqHien($$('b',d));
  tell(who,L(`Mình đếm giúp bé nhé. Dài ${ch(n)} ô đó, bé kéo ruy băng ra cho đủ nhé!`,`Let me count for you. It is ${E(n,'square')} long, so pull out that much ribbon!`))};
 const catRb=()=>{if(lock)return;const n=o.can[i];
  if(!r){snd.no();shake(document.getElementById('rk'));tam=true;return tell(who,L('Bé bấm Kéo để kéo ruy băng ra đã nhé!','Press Pull to pull some ribbon out first!'))}   // chưa kéo mà bấm Cắt: nhắc thôi, không tính là sai
  if(r!=n){sai++;cd.bad++;snd.no();uom();if(sai>1)return goiY();
   tam=true;return tell(who,o.gop&&r==W?L('Mới đủ cho cạnh dài thôi. Còn cạnh ngắn nữa, bé kéo thêm nhé!','That is only enough for the long side. Pull some more for the short side!')
    :r<n?L('Ruy băng còn ngắn, chưa đủ. Bé kéo thêm nhé!','The ribbon is still too short. Pull some more!')
    :L('Ruy băng dài quá rồi, thừa ra một đoạn. Bé bấm Bớt để cuộn lại nhé!','The ribbon is too long now, with a bit left over. Press Less to roll some back!'))}
  clearTimeout(hen);$('#hu').hidden=$('#hu2').hidden=true;rb|=o.gop?3:i?2:1;i++;r=0;sai=0;ve();
  const het=i==o.can.length,nap=$('#hn');nap.innerHTML=hqNap(W,H,cd.hop,rb|(het?4:0));nap.classList.remove('pop');void nap.getBoundingClientRect();nap.classList.add('pop');
  if(!het){snd.good();$('#d0').classList.add('mo');$('#d1').hidden=false;return tell(who,o.loi2)}
  lock=true;$$('.hqdo').forEach(e=>e.classList.add('mo'));
  datOk(who,o.gop?L(`Vừa đẹp! ${ch(W)} ô rồi thêm ${ch(H)} ô nữa là ${ch(n)} ô.`,`Just right! ${E(W,'square')} and ${en(H)} more makes ${E(n,'square')}.`)
   :o.can.length>1?L('Vừa đẹp! Hai sợi ruy băng bắt chéo nhau, thêm cái nơ nữa là xong.','Just right! The two ribbons cross, and a bow on top finishes it.')
   :L(`Vừa đẹp! Ruy băng dài ${ch(n)} ô, bằng cái hộp.`,`Just right! The ribbon is ${E(n,'square')} long, the same as the box.`),o.gop?`${W} + ${H} = ${n}`:o.can.length>1?'':`${n} = ${n}`,o.xong)};
 // độ dài đổi rồi thì lời nhận xét lúc cắt không còn đúng: bỏ đoạn ướm thử, khung lời trở về lời dặn
 const doiDai=()=>{clearTimeout(hen);$('#hu').hidden=$('#hu2').hidden=true;if(!tam)return;tam=false;hush();tell(who,i?o.loi2:o.loi,0,true)};
 $('#rk').onclick=()=>{if(lock||r>=HQ_MAX)return;r++;doiDai();ve();snd.pop(r);say(num(r),true)};
 $('#rb').onclick=()=>{if(lock||!r)return;r--;doiDai();ve();snd.pop(1);if(r)say(num(r),true)};
 $('#rc').onclick=catRb;ve();tell(who,o.loi);
}
// Gói xong mới đếm tiền và trừ bột (bé rời màn giữa chừng thì không mất gì)
function hqXong(cd){
 if(cd.xong)return;cd.xong=true;hush();
 const who=cd.fr[0],e=donTinh(cd.so,'cupcake'),F=S.fin;S.done[hqKhoa(cd.lv)]=1;Store.save();
 frame(1,1,bakery);$('.play').classList.add('hq');snd.win();confetti();
 tell(who,L(`Gói quà xong rồi! Bé khéo tay quá! ${donLoi(e)}`,`The gift is wrapped! You did it so neatly! ${donLoi(e)}`),1);
 $('.stage').innerHTML=`<div class="end e2 ode hqe"><div class="c pop hqec">${HQ_QUA}</div><div class="w hop odew">${pal(who,1)}</div><div class="card jarc"><div class="jl"><h3>${U('Hũ tiền của tiệm','The bakery jar')}</h3>${has3()?`<div class="jar">${SPR.jar(F.money,'',280)}</div>`:''}<div class="num">${F.money}</div><h3>${U('nghìn đồng','thousand dong')}</h3></div>${loiRows(e)}</div></div>`;
 fit(1.3);
 $('.foot').innerHTML=`<button class="big wt" id="bk">${ic('home')}${U('Về tiệm','To the bakery')}</button><button class="big pk" id="nx">${U('Hộp nữa','Another box')}${ic('go')}</button>`;
 $('#bk').onclick=()=>{hush();bakery()};
 $('#nx').onclick=()=>donTiep(()=>hqStart(Math.min(HQ_TEN[0].length,cd.lv+1)));
}
// Mục trong Góc ba mẹ
const hqPc=()=>`<div class="pc"><h3><span>${U('Gói hộp quà','Gift boxes')}</span><span>${hqPip()} / ${HQ_TEN[0].length}</span></h3><p>${U(`Việc này nằm ở nút Việc ở tiệm trong tiệm bánh, mở khi bé chơi xong hai màn ${ST[1].n}. Bạn tới mua bánh làm quà, bé gói vào hộp rồi buộc ruy băng trên một cái bàn kẻ ô: một ô là một đơn vị đo, và mỗi cái bánh chiếm đúng một ô. Màn một có ba cái hộp dài ngắn khác nhau, bé chọn hộp dài bằng khay bánh (hộp ngắn thì bánh thò ra, hộp dài thì bánh xô lệch), rồi kéo ruy băng dài bằng hộp. Màn hai, bé xếp các khay một, hai, ba bánh cho kín một cái hộp, tức là gộp các số cho đủ; hộp không còn nằm thẳng hàng với cuộn ruy băng, nên bé phải đếm ô chứ không so bằng mắt được. Màn ba là hộp hai hàng, có thêm khay vuông bốn bánh và khay đứng; hai sợi ruy băng bắt chéo, mỗi sợi dài bằng một cạnh của hộp. Màn bốn, bé chọn cái hộp có đúng số ô bằng số bánh, xếp kín bằng năm khay khác nhau, rồi kéo một sợi ruy băng đủ cho cả cạnh dài lẫn cạnh ngắn. Bé không phải kéo thả: chạm một khay thì khay nằm vào ô đang sáng, chạm khay trong hộp thì lấy ra. Ruy băng kéo ra từng ô bằng nút Kéo; cắt chưa đúng thì bạn Thỏ ướm thử lên hộp cho bé thấy ngắn hay dài, rồi bé sửa. Bé vướng tới lần thứ hai thì có gợi ý sáng lên. Mỗi hộp quà tốn một mẻ bột như mọi lần làm bánh, bạn trả hai nghìn mỗi cái bánh, và tính là một lần bán.`,`This job is under the Bakery jobs button in the bakery. It opens after two levels of ${ST[1].e.n}. A friend buys cakes as a present, and your child boxes them and ties a ribbon on a squared wrapping table: one square is the unit of measure, and each cake takes exactly one square. Level one has three boxes of different lengths: your child picks the one as long as the tray of cakes (in a shorter box the cakes stick out, in a longer one they slide about), then pulls out a ribbon as long as the box. In level two your child fills a box with trays of one, two and three cakes, which means making numbers add up; the box is no longer lined up with the ribbon roll, so the squares have to be counted, not judged by eye. Level three is a box with two rows, with square trays of four and upright trays; two ribbons cross, each as long as one side of the box. In level four your child chooses the box with exactly as many squares as there are cakes, fills it with five different trays, and pulls out one ribbon long enough for the long side and the short side together. There is no dragging: a tapped tray goes to the glowing square, and tapping a tray in the box takes it out. The ribbon comes out one square per press of Pull; after a wrong cut Bunny holds the ribbon against the box to show whether it is too short or too long, and your child fixes it. From the second slip on, a hint lights up. Each gift box uses one batch of flour like any bake, the friend pays two thousand for each cake, and it counts as one sale.`)}</p><p>${U(`${cap(CHU[HQ_TEN[0].length])} màn`,`${cap(ENW[HQ_TEN[0].length])} levels`)}: ${HQ_TEN[LANG=='en'?1:0].join('; ')}.</p><p>${U('Ở nhà','At home')}: ${U('Khi gói quà hay xếp đồ vào hộp, nhờ bé chọn cái hộp vừa món đồ, rồi hỏi vì sao hộp kia không vừa. Cho bé đo bằng một vật nhỏ, như cái kẹp giấy hay que kem: cái bàn dài mấy que, sợi dây phải dài mấy que mới buộc được hộp. Lúc xếp bánh kẹo vào khay, cùng bé xếp sao cho không hở chỗ nào.','When you wrap a present or pack a box, let your child choose the box that fits and say why the other one does not. Let them measure with a small object such as a paper clip or a lolly stick: how many sticks long is the table, and how many sticks of string will go round the box? When you put sweets or biscuits on a tray, arrange them together so that no gaps are left.')}</p></div>`;
