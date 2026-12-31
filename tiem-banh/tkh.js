/* Toán khó hơn (góp ý 30/12/2026: "nên làm toán khó hơn dần"): khu toán khó dần, là một cuốn vở ở góc học (gocHoc ở hoc.js).
   Khu chia thành chặng, mỗi chặng bốn màn, mỗi màn năm bài. Bài nào cũng làm trên tờ vở của góc học (voBai ở hoc.js), theo hai bước như mục Cách tính thú vị:
   bước làm (.play.tkhlam): hình to, bé chạm để đếm, đóng hộp, thêm, bớt; bước viết: hình thu nhỏ, ô viết hiện ra, bé tự viết kết quả.
   Tiến độ ghi vào S.done với khoá '0-31' tới '0-34' (chặng 1), '0-41'.. (chặng 2), cứ thế; không thêm trường lưu nào.
   Chặng sau mở khi bé xong hai màn của chặng trước; màn sau mở khi xong màn trước; Góc ba mẹ bật "mở hết" thì mở hết. */

// CHỖ GẮN KHOÁ DUY NHẤT của cả khu: thẻ ở góc học và bảng chọn màn đều hỏi hàm này. Nay luôn mở.
// Sau này muốn khoá kiểu nào (ba mẹ mở, dùng tiền trong hũ, chơi tới đâu mở tới đó) thì chỉ sửa hàm này và lời báo ở thẻ (gocHoc).
const tkhMo=()=>true;

// Hộp mười vẽ bằng SVG (hình ở thẻ, ở bảng chọn màn, ở dòng viết số): hộp giấy cao, mười cái bánh xếp hai cột. Rộng 22, cao 48.
const tkhHopG=(x=0,y=0)=>`<g transform="translate(${x} ${y})"><rect x="1" y="1" width="20" height="46" rx="4" fill="#f8cd7a" stroke="#b8791f" stroke-width="1.6"/><rect x="3.4" y="3.4" width="15.2" height="41.2" rx="2.2" fill="#fff8e3"/>${rep(10,j=>`<g transform="translate(${7.2+j%2*7.6} ${8.6+(j>>1)*8}) scale(.15)">${ITEM.pip()}</g>`)}</g>`;
const tkhBanhG=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})">${ITEM.pip()}</g>`;
const TKH_HOP=`<svg viewBox="0 0 22 48" aria-hidden="true">${tkhHopG()}</svg>`;
const tkhArt=()=>`<svg viewBox="0 0 100 72" aria-hidden="true">${tkhHopG(13,12)}${tkhHopG(38,12)}${tkhBanhG(71,29,.36)}${tkhBanhG(88,29,.36)}${tkhBanhG(79.5,50,.36)}</svg>`;

const TKH=[
 {k:'hop',b:30,n:['Hộp mười cái','Boxes of ten'],m:['Bé đếm tới 100 bằng hộp mười và bánh lẻ','Count to 100 with boxes of ten and single cakes'],c:'#ffe9b8',pic:()=>`<svg viewBox="0 0 48 48" aria-hidden="true">${tkhHopG(1,0)}${tkhHopG(25,0)}</svg>`,go:l=>tkhHop(l),
  noi:()=>L('Hộp mười cái: bé đếm tới một trăm bằng hộp mười và bánh lẻ.','Boxes of ten: you count to one hundred with boxes of ten and single cakes.')}];
const tkhKhoa=(c,l)=>'0-'+(c.b+l),tkhXong=c=>[1,2,3,4].filter(l=>S.done[tkhKhoa(c,l)]).length;
const tkhChang=c=>{const j=TKH.indexOf(c);return S.all||!j||tkhXong(TKH[j-1])>=2},tkhMan=(c,l)=>S.all||l==1||!!S.done[tkhKhoa(c,l-1)];
// Số màn đã xong của cả khu (dòng nhỏ ở thẻ góc học)
const tkhDem=()=>TKH.reduce((t,c)=>t+tkhXong(c),0);
let tkhCuoi='';

/* Bảng chọn chặng và màn: dùng lại khung của bảng Việc ở tiệm (.vtl .vtv .vth .lvls trong ngay.css; màn hẹp thì mỗi lúc chỉ một chặng mở ra) */
function toanKho(){
 if(!tkhMo())return;hush();
 const dao=[...TKH].reverse(),mo0=TKH.find(c=>c.k==tkhCuoi&&tkhChang(c))||dao.find(c=>tkhChang(c)&&tkhXong(c)<4)||dao.find(c=>tkhChang(c)),truoc=c=>TKH[TKH.indexOf(c)-1],
  khoa=c=>U(`Chơi xong hai màn ${truoc(c).n[0]} thì mở`,`Opens after two levels of ${truoc(c).n[1]}`);
 const[d,x]=shade(`<h2>${U('Toán khó hơn','Harder maths')}</h2><p class="vtp">${U('Bé chọn màn nào?','Which level?')}</p><div class="vtl tkhl">${TKH.map(c=>{const o=tkhChang(c);
  return`<div class="vtv${o?'':' locked'}${c==mo0?' mo':''}" data-v="${c.k}" style="--c:${c.c}"><button class="vth"${o?` aria-expanded="${c==mo0}"`:''}><i>${c.pic()}</i><span>${U(...c.n)}<small class="vtm">${U(...c.m)}</small>${o?'':`<small class="vtn">${khoa(c)}</small>`}</span><b class="vts" aria-hidden="true">${o?[1,2,3,4].map(l=>`<i${S.done[tkhKhoa(c,l)]?' class="on"':''}></i>`).join(''):ic('lock')}</b></button>${o?`<div class="lvls">${[1,2,3,4].map(l=>`<button class="lv" data-l="${l}" ${tkhMan(c,l)?'':'disabled'} aria-label="${U(...c.n)}: ${U('màn','level')} ${l}">${ic(!tkhMan(c,l)?'lock':S.done[tkhKhoa(c,l)]?'pip':'pip0')}${l}</button>`).join('')}</div>`:`<p class="vtk">${ic('lock')}${khoa(c)}</p>`}</div>`}).join('')}</div><button class="big wt" id="cl">${U('Quay lại','Back')}</button>`);
 say(L('Toán khó hơn. Bé chọn màn nào?','Harder maths. Which level?'));$('#cl',d).onclick=x;
 TKH.forEach(c=>{const w=$(`.vtv[data-v="${c.k}"]`,d);
  $('.vth',w).onclick=()=>{snd.pop(1);if(!tkhChang(c)){shake(w);return say(L(`Bé chơi xong hai màn ${truoc(c).n[0]} thì phần này mở nhé!`,`Finish two levels of ${truoc(c).n[1]} to open this part!`))}
   $$('.vtv:not(.locked)',d).forEach(e=>{e.classList.toggle('mo',e==w);$('.vth',e).setAttribute('aria-expanded',e==w)});say(c.noi())};
  $$('.lv',w).forEach(e=>e.onclick=()=>{tkhCuoi=c.k;x();c.go(+e.dataset.l)})});
 ($$('.vtv.mo .lv:not([disabled])',d).at(-1)||$('#cl',d)).focus();
}

/* ===== Chặng 1, Hộp mười cái: số tới 100 qua hộp mười (chục) và bánh lẻ (đơn vị) =====
   Màn 1, đếm: chạm từng hộp (mười, hai mươi...) rồi từng cái bánh lẻ, viết số có hai chữ số.
   Màn 2, đóng hộp: bánh nằm trong các khay mười ô; chạm khay đã đầy để đóng thành hộp; viết số hộp và số bánh lẻ.
   Màn 3, thêm bớt cả hộp: số thứ hai tròn chục, nằm trên đĩa thành từng hộp; chạm để đếm tiếp (hay đếm lùi) từng chục.
   Màn 4, thêm bớt bánh lẻ: đếm tiếp từng cái, khay đầy mười thì chạm để đóng hộp (cộng có nhớ); đếm lùi từng cái, hết bánh lẻ thì chạm một hộp để mở ra (trừ có nhớ).
   Số thứ nhất "để một bên", đếm tiếp hay đếm lùi từ đó, đúng như cách đếm bằng ngón tay ở mục Cách tính thú vị. */
const TKH_M1=[['Đếm hộp mười','Counting boxes of ten'],['Đóng hộp mười','Packing boxes of ten'],['Thêm bớt cả hộp','Adding and taking boxes'],['Đầy mười thì đóng hộp','Ten makes a box']];
// Ra đề cho màn lv, bài thứ i (0 tới 4), khác đề vừa làm. Bài sau khó hơn bài trước một chút.
const tkhDe=(lv,i,not)=>{for(let g=0;;g++){let a,b=0,op='';const r=rnd;
  if(lv==1)a=!i?10*r(2,5):i==1?r(11,19):10*r(i==2?2:i==3?5:8,i==2?4:i==3?7:9)+r(1,9);
  else if(lv==2)a=!i?r(11,19):i==1?r(21,29):i==2?10*r(2,4):i==3?r(31,39):r(41,49);
  else if(lv==3){const them=i<2||(i==4&&r(0,1)==1);op=them?'+':'-';b=10*r(i==4?2:1,i==4?4:3);
   a=them?(!i?10*r(1,4):10*r(1,5)+r(1,9)):(i==2?10*r(4,9):10*r(4,9)+r(1,9))}
  else{const kk=i<4?i:r(0,1)?1:3;op=kk<2?'+':'-';let u;
   // 0: thêm không đầy khay; 1: thêm thì đầy khay, phải đóng hộp; 2: bớt đủ bánh lẻ; 3: bớt thì thiếu bánh lẻ, phải mở hộp
   if(kk==0){u=r(1,5);a=10*r(1,7)+u;b=r(2,9-u)}
   else if(kk==1){u=r(5,9);a=10*r(1,7)+u;b=r(11-u,Math.min(9,15-u))}
   else if(kk==2){u=r(4,9);a=10*r(2,9)+u;b=r(2,u-1)}
   else{u=r(0,5);a=10*r(2,9)+u;b=r(Math.max(2,u+1),Math.min(9,u+5))}}
  const k=a+op+b;if(k!=not?.k||g>30)return{a,b,op,c:op=='+'?a+b:op?a-b:a,k}}};
function tkhHop(lv){
 hush();const C=TKH[0],N=5,ten=TKH_M1[lv-1],daDan={};let i=0,de=null;
 const banh=ic('pip'),bma=ic('pip0'),O10=rep(10,()=>`<i>${banh}</i>`);
 const cuoi=(arr,f)=>{for(let j=arr.length-1;j>=0;j--)if(f(arr[j]))return j;return-1};
 const hop=n=>E(n,'box','boxes')+' of ten',lec=n=>E(n,'single cake');
 const bai=()=>{
  de=tkhDe(lv,i,de);const{a,b,op,c}=de,dem=lv==1,goi=lv==2,tinh=lv>2,cong=op=='+',le=lv==4,B=tinh?(le?b:b/10):0,don=le?1:10,T0=Math.floor(a/10),U0=a%10;
  // Bài đầu của màn (ở hai màn tính: bài cộng đầu và bài trừ đầu) có lời dẫn kĩ
  const kiTu=tinh?!daDan[op]:!i;daDan[op]=1;
  // it: bài này nhiều nhất năm hộp mười trên bàn, nên vẽ hộp to hơn (cỡ hộp không đổi giữa bài)
  const it=(goi?T0:T0+(tinh&&cong?(le?1:B):0))<=5;
  // hs: các hộp mười trên bàn; vs: các ô bánh lẻ, cứ mười ô là một khay (s: 1 có bánh, 2 bánh đã lấy đi); ds: các chỗ trên đĩa; dm: thứ tự đã đếm (màn 1)
  // n: số ghi trên món (số bé vừa đếm tới); nay: món vừa đếm; tong: số đang đếm tới; nx: đã thêm hay bớt mấy món
  let hs,vs,ds,dm,tong,nx,nay,daLam,pha='lam',xong=false,daNoi=false;
  const dat=()=>{hs=Array.from({length:goi?0:T0},()=>({n:0}));vs=Array.from({length:goi?a:U0},()=>({s:1,n:0}));ds=Array.from({length:B},()=>({s:cong?1:0,n:0}));dm=[];tong=tinh?a:0;nx=0;nay=null;daLam=0};
  dat();
  const dayVi=()=>{for(let f=0;f*10<vs.length;f++){const o=vs.slice(f*10,f*10+10);if(o.length==10&&o.every(s=>s.s==1))return f}return-1};
  const du=()=>dem?dm.length==hs.length+vs.length:goi?dayVi()<0:nx>=B;
  // choDong: khay vừa đầy mười, chờ bé đóng hộp (màn 4, cộng); canMo: hết bánh lẻ mà chưa bớt đủ, bé phải mở một hộp (màn 4, trừ)
  const choDong=()=>le&&cong&&dayVi()>=0,canMo=()=>le&&!cong&&!du()&&!vs.some(s=>s.s==1);
  frame(N,i,gocHoc);const pl=$('.play');pl.classList.add('ghp','tkhp');
  const nhanSo=o=>o.n?` data-n="${o.n}"`:'',lop1=o=>`${o.moi?' moi':''}${o.n?' dm':''}${o==nay?' nay':''}`;
  // at: thuộc tính data của món bấm được; bỏ trống thì món chỉ để nhìn
  const veHop=(h,at)=>h.ma?'<i class="tkhh o"></i>':`<${at?'button':'span role="img"'} class="tkhh${lop1(h)}"${at}${nhanSo(h)} aria-label="${U('Hộp mười','Box of ten')}${h.n?': '+h.n:''}">${O10}</${at?'button':'span'}>`;
  const veBanh=(s,at)=>!s||!s.s?'<i class="tkhc o"></i>':s.s==2?`<i class="tkhc ma">${bma}</i>`:at?`<button class="tkhc${lop1(s)}"${at}${nhanSo(s)} aria-label="${U('Cái bánh','Cake')}${s.n?': '+s.n:''}">${banh}</button>`:`<i class="tkhc${lop1(s)}"${nhanSo(s)}>${banh}</i>`;
  // Khay đã đầy mà đóng hộp được (màn 2; màn 4 lúc cộng) thì cả khay là một nút; các khay khác thì từng cái bánh là một nút
  const veVi=()=>rep(Math.max(goi||le&&cong?1:0,Math.ceil(vs.length/10)),f=>{const o=vs.slice(f*10,f*10+10),day=o.length==10&&o.every(s=>s.s==1),nut=day&&(goi||le&&cong);
   return`<${nut?'button':'div'} class="tkhv${day?' day':''}" data-v="${f}"${nut?` aria-label="${U('Khay đã đầy mười cái: chạm để đóng hộp','A tray with ten cakes: tap to close it into a box')}"`:''}>${rep(10,j=>veBanh(o[j],nut||goi?'':` data-c="${f*10+j}"`))}</${nut?'button':'div'}>`});
  const veDia=()=>!tinh?'':`<div class="tkhd ${cong?'them':'bot'}${le?'':' ch'}${cong&&!ds.some(s=>s.s)?' het':''}" id="tkhd"><small>${cong?'+':'−'} ${U(cong?'Thêm':'Bớt',cong?'Add':'Take away')}</small><span class="tkhds" style="--n:${Math.min(5,B)}">${ds.map((s,j)=>le?veBanh(s.s?s:null,cong?` data-d="${j}"`:''):s.s?veHop(s,cong?` data-d="${j}"`:''):'<i class="tkhh o"></i>').join('')}</span></div>`;
  const khay=()=>`<div class="tkhb"><div class="tkhhs">${hs.map((h,j)=>veHop(h,` data-h="${j}"`)).join('')}</div><div class="tkhvs">${veVi()}</div></div>${veDia()}`;
  // Dòng viết kết quả dưới hình
  const dongViet=x=>dem?`<div class="gpe tkhe"><span>${U('Có tất cả','In all')}</span>${x.boxes(0)}<span>${U('cái bánh','cakes')}</span></div>`
   :goi?`<div class="gpe tkhe" role="group" aria-label="${a} = ${U('mấy hộp mười, mấy cái lẻ','how many boxes of ten, how many single cakes')}"><b>${a}</b><i>=</i><span class="tkhp"><span class="tkhi" role="img" aria-label="${U('Hộp mười','Boxes of ten')}">${TKH_HOP}</span>${x.boxes(0)}</span><span class="tkhp"><span class="tkhi" role="img" aria-label="${U('Bánh lẻ','Single cakes')}">${banh}</span>${x.boxes(1)}</span></div>`
   :`<div class="gpe tkhe co${cong?'':' tru'}" role="group" aria-label="${a} ${cong?'+':'−'} ${b} ="><b class="ben" data-t="${U('để một bên','set aside')}">${a}</b><i>${cong?'+':'−'}</i><b>${b}</b><i>=</i>${x.boxes(0)}</div>`;
  // Lời bạn Gấu
  const dan=()=>!le?(cong?(kiTu?L(` ${ch(b)} là ${ch(B)} hộp mười. Bé để số ${ch(a)} một bên, rồi chạm từng hộp ở đĩa để đếm tiếp nhé!`,` ${en(b)} is ${hop(B)}. Keep ${en(a)} to one side, then tap each box on the plate to count on!`):L(' Bé chạm từng hộp ở đĩa để đếm tiếp nhé!',' Tap each box on the plate to count on!'))
     :(kiTu?L(` ${ch(b)} là ${ch(B)} hộp mười. Bé để số ${ch(a)} một bên, rồi chạm từng hộp mười để lấy ra và đếm lùi nhé!`,` ${en(b)} is ${hop(B)}. Keep ${en(a)} to one side, then tap a box of ten to take it away, and count back!`):L(' Bé lấy từng hộp mười ra để đếm lùi nhé!',' Take the boxes of ten away one by one to count back!')))
   :cong?(kiTu?L(` Bé để số ${ch(a)} một bên, rồi chạm từng cái bánh ở đĩa để đếm tiếp nhé!`,` Keep ${en(a)} to one side, then tap each cake on the plate to count on!`):L(' Bé chạm từng cái bánh ở đĩa để đếm tiếp nhé!',' Tap each cake on the plate to count on!'))
   :!U0?L(' Chưa có cái bánh lẻ nào. Bé chạm một hộp mười để mở ra, rồi lấy từng cái nhé!',' There are no single cakes yet. Tap a box of ten to open it, then take the cakes one at a time!')
   :(kiTu?L(` Bé để số ${ch(a)} một bên, rồi chạm từng cái bánh lẻ để lấy ra và đếm lùi nhé!`,` Keep ${en(a)} to one side, then tap the single cakes to take them away, and count back!`):L(' Bé lấy từng cái bánh lẻ ra để đếm lùi nhé!',' Take the single cakes away one by one to count back!'));
  const hoi=()=>dem?(!i?L('Mỗi hộp có mười cái bánh. Bé chạm từng hộp để đếm nhé: mười, hai mươi... Có tất cả bao nhiêu cái bánh?','Each box holds ten cakes. Tap each box to count in tens: ten, twenty... How many cakes are there in all?')
     :L('Có tất cả bao nhiêu cái bánh?','How many cakes are there in all?')+(i==1?L(' Bé đếm hộp mười trước, rồi đếm tiếp từng cái lẻ nhé!',' Count the box of ten first, then count on with the single cakes!'):''))
   :goi?(!i?L(`Có ${ch(a)} cái bánh. Cứ đủ mười cái thì đóng được một hộp. Bé chạm vào khay đã đầy mười cái để đóng hộp nhé!`,`Here are ${en(a)} cakes. Every ten cakes fill one box. Tap a tray that has ten cakes to close it into a box!`)
     :L(`Có ${ch(a)} cái bánh. Đóng được mấy hộp mười, còn mấy cái lẻ?`,`Here are ${en(a)} cakes. How many boxes of ten can you fill, and how many single cakes are left?`))
   :(cong?L(`${ch(a)} cộng ${ch(b)} bằng mấy?`,`What is ${en(a)} plus ${en(b)}?`):L(`${ch(a)} trừ ${ch(b)} bằng mấy?`,`What is ${en(a)} take away ${en(b)}?`))+dan();
  // Món đầu tiên của bài có lời dẫn kĩ: nói rõ vì sao ra số ấy
  const loiDau=()=>!le?(cong?L(`${ch(a)} thêm mười là ${ch(a+10)}.`,`${en(a)} and ten more makes ${en(a+10)}.`):L(`${ch(a)} bớt mười còn ${ch(a-10)}.`,`${en(a)} take away ten leaves ${en(a-10)}.`))
   :cong?L(`${ch(a)} thêm một là ${ch(a+1)}.`,`${en(a)} and one more makes ${en(a+1)}.`):L(`${ch(a)} bớt một còn ${ch(a-1)}.`,`${en(a)} take away one leaves ${en(a-1)}.`);
  const het=()=>dem?(U0?L(`${ch(a)}! ${ch(T0)} hộp mười và ${ch(U0)} cái lẻ là ${ch(a)}.`,`${en(a)}! ${hop(T0)} and ${lec(U0)} make ${en(a)}.`):L(`${ch(a)}! ${ch(T0)} hộp mười là ${ch(a)}.`,`${en(a)}! ${hop(T0)} make ${en(a)}.`))
   :cong?L(`${ch(c)}! Đĩa hết rồi. Số cuối cùng là kết quả.`,`${en(c)}! The plate is empty. The last number is the answer.`):L(`${ch(c)}! Lấy đủ rồi. Số cuối cùng là kết quả.`,`${en(c)}! That is all of them. The last number is the answer.`);
  const dung=()=>dem?L(`Đúng rồi! Có ${ch(a)} cái bánh.`,`That’s right! There are ${en(a)} cakes.`)
   :goi?(U0?L(`Đúng rồi! ${ch(a)} là ${ch(T0)} hộp mười và ${ch(U0)} cái lẻ.`,`That’s right! ${en(a)} is ${hop(T0)} and ${lec(U0)}.`):L(`Đúng rồi! ${ch(a)} là ${ch(T0)} hộp mười, không có cái lẻ nào.`,`That’s right! ${en(a)} is ${hop(T0)}, with no single cakes.`))
   :cong?L(`Đúng rồi! ${ch(a)} cộng ${ch(b)} bằng ${ch(c)}.`,`That’s right! ${en(a)} plus ${en(b)} makes ${en(c)}.`):L(`Đúng rồi! ${ch(a)} trừ ${ch(b)} bằng ${ch(c)}.`,`That’s right! ${en(a)} take away ${en(b)} leaves ${en(c)}.`);
  const cachViet=()=>dem?L('Bé viết số hộp mười trước, rồi viết số bánh lẻ nhé!','Write the number of boxes of ten first, then the number of single cakes!')
   :goi?L('Được mấy hộp mười?','How many boxes of ten?')
   :c>9?L('Số này có hai chữ số, bé viết từng chữ số một nhé!','This number has two digits. Write one digit at a time!'):GHM=='chon'?L('Bé chọn kết quả, rồi tô theo nét mờ nhé!','Pick the answer, then trace the dotted line!'):L('Bé viết kết quả vào ô nhé!','Write the answer in the box!');
  const goiY=x=>dem?(!du()?L('Bé chạm từng hộp, từng cái bánh để đếm đã nhé!','Tap each box and each cake to count first!')
     :!x.di?L('Số đầu tiên là số hộp mười. Bé đếm xem có mấy hộp nhé!','The first digit is the number of boxes of ten. Count the boxes!')
     :U0?L('Số thứ hai là số bánh lẻ. Bé đếm xem có mấy cái lẻ nhé!','The second digit is the number of single cakes. Count the single cakes!'):L('Không có cái bánh lẻ nào thì bé viết số không nhé!','There are no single cakes, so write zero!'))
   :goi?(!du()?L('Bé đóng hộp trước đã nhé! Chạm vào khay đã đầy mười cái.','Pack the boxes first! Tap a tray that has ten cakes.')
     :!x.fi?L('Bé đếm xem có mấy hộp mười nhé!','Count the boxes of ten!'):U0?L('Bé đếm số bánh còn ở khay nhé!','Count the cakes left on the tray!'):L('Khay không còn cái bánh nào thì bé viết số không nhé!','The tray is empty, so write zero!'))
   :!du()?(cong?L('Bé chạm đĩa để đếm tiếp đã nhé!','Tap the plate to count on first!'):L('Bé lấy bánh ra để đếm lùi đã nhé!','Take the cakes away to count back first!'))
   :L('Bé nhìn số cuối cùng vừa đếm nhé!','Look at the last number you counted!');
  // Hàng nút dưới hình theo đúng tình hình lúc này
  const nutr=()=>{const z=$('#tkhz'),w=$('#tkhw');if(z)z.hidden=xong||!(dem?dm.length:daLam);
   if(w){const co=du()&&!choDong()&&!xong;w.hidden=!co;w.classList.toggle('hht',co&&pha=='lam')}};
  const lop=()=>pl.classList.toggle('tkhlam',pha=='lam'&&!xong);
  // Vẽ lại hình tại chỗ
  const ve=()=>{const K=$('#tkhk');if(!K)return;K.innerHTML=khay();K.classList.toggle('canmo',canMo());nutr()};
  const sang=p=>{if(xong||pha==p)return;pha=p;snd.pop(2);lop();nutr();fit(innerWidth<600?1:1.2,'#vo');
   if(p=='viet'&&!daNoi){daNoi=true;tell(GW,cachViet())}};
  const xongRoi=()=>{snd.no();shake($('#tkhw'));tell(GW,L('Xong rồi! Bé chạm nút Viết kết quả nhé.','All done! Tap the Write the answer button.'))};
  // Màn 1: đếm một món (o: hộp hay cái bánh bé chạm; bỏ trống, hoặc món ấy đếm rồi, thì máy lấy món kế: bé hay chạm hai lần liền, nên chạm lại không bỏ đếm)
  const demMot=o=>{
   if(!o||o.n){o=hs.find(h=>!h.n)||vs.find(s=>!s.n);if(!o)return xongRoi()}
   const laHop=hs.includes(o);
   if(!laHop&&hs.some(h=>!h.n)){snd.no();shake($('#tkhk .tkhhs'));return tell(GW,L('Bé đếm hộp mười trước nhé!','Count the boxes of ten first!'))}
   tong+=laHop?10:1;o.n=tong;nay=o;dm.push(o);snd.pop(dm.length);ve();
   if(du())return tell(GW,het(),1);
   say(num(tong),true)};
  // Đóng khay thứ f thành một hộp mười
  const dongHop=f=>{daLam=1;vs.splice(f*10,10);const h={n:0,moi:goi?0:1};hs.push(h);nay=h;snd.pop(hs.length);ve();
   if(goi)return du()?tell(GW,L('Đóng xong rồi! Bé đếm xem được mấy hộp mười, còn mấy cái lẻ nhé.','All packed! Now count the boxes of ten, and the single cakes that are left.'),1):say(num(hs.length),true);
   du()?tell(GW,het(),1):tell(GW,L('Đóng được một hộp mười nữa rồi! Bé đếm tiếp nhé.','One more box of ten! Keep counting on.'))};
  // Màn 3, 4, cộng: đưa một món từ đĩa lên bàn (j: món bé chạm; không có thì lấy món đầu còn trên đĩa)
  const them=j=>{if(du())return xongRoi();
   if(!ds[j]?.s)j=ds.findIndex(s=>s.s);
   ds[j].s=0;daLam=1;tong+=don;nx++;const o=le?{s:1,n:tong,moi:1}:{n:tong,moi:1};(le?vs:hs).push(o);nay=o;snd.pop(nx);ve();
   if(choDong())return tell(GW,L(`${ch(tong)}! Đầy mười cái rồi. Bé chạm vào khay để đóng hộp nhé!`,`${en(tong)}! That makes ten. Tap the tray to close it into a box!`));
   if(du())return tell(GW,het(),1);
   if(nx==1&&kiTu)return tell(GW,loiDau());
   say(num(tong),true)};
  // Màn 3, 4, trừ: lấy một món trên bàn ra đĩa (loai: 'h' bé chạm một hộp, 'c' bé chạm một cái bánh, '' chạm chỗ khác thì máy lấy món cuối)
  const botMot=(loai,j,e)=>{if(du())return xongRoi();
   if(!le){if(loai!='h'||hs[j].ma)j=cuoi(hs,h=>!h.ma);hs[j].ma=1}
   else{
    if(loai=='h'){
     // Chạm một hộp: chỉ mở khi đã hết bánh lẻ. Mở ra thì hộp thành một khay mười cái (khay cũ chỉ còn chỗ trống thì bỏ đi).
     if(!canMo()){snd.no();shake(e);return tell(GW,L('Còn bánh lẻ mà. Bé lấy bánh lẻ trước nhé!','There are still single cakes. Take those first!'))}
     hs.splice(j,1);vs=Array.from({length:10},()=>({s:1,n:0}));daLam=1;snd.pop(3);ve();
     return tell(GW,L('Một hộp mười mở ra thành mười cái lẻ. Bé lấy tiếp nhé!','One box of ten opens into ten single cakes. Keep taking them away!'))}
    if(canMo()){snd.no();shake($('#tkhk .tkhhs'));return tell(GW,L('Hết bánh lẻ rồi. Bé chạm một hộp mười để mở ra nhé!','No single cakes left. Tap a box of ten to open it!'))}
    if(loai!='c'||vs[j]?.s!=1)j=cuoi(vs,s=>s.s==1);vs[j].s=2}
   daLam=1;tong-=don;nay=ds[nx]={s:1,n:tong};nx++;snd.pop(B-nx+1);ve();
   if(du())return tell(GW,het(),1);
   if(canMo())return tell(GW,L(`${ch(tong)}! Hết bánh lẻ rồi. Bé chạm một hộp mười để mở ra nhé!`,`${en(tong)}! No single cakes left. Tap a box of ten to open it!`));
   if(nx==1&&kiTu)return tell(GW,loiDau());
   say(num(tong),true)};
  // Bé chạm vào hình. Chạm đúng một món thì làm với món ấy; chạm chỗ khác trong hình thì máy lấy món kế, để ngón tay nhỏ không phải chạm thật trúng.
  const cham=ev=>{if(xong)return;if(pha!='lam')return sang('lam');
   const e=ev.target.closest('[data-h],[data-c],[data-d]'),v=ev.target.closest('.tkhv'),ds0=e?.dataset||{},j=e?+(ds0.h??ds0.c??ds0.d):-1;
   if(dem)return demMot(ds0.h!=null?hs[j]:ds0.c!=null?vs[j]:null);
   if(goi){if(v&&!v.classList.contains('day')&&dayVi()>=0){snd.no();shake(v);return tell(GW,L('Khay này chưa đủ mười cái, chưa đóng hộp được.','This tray does not have ten cakes yet, so it cannot be closed.'))}
    const f=v?.classList.contains('day')?+v.dataset.v:dayVi();return f<0?xongRoi():dongHop(f)}
   if(cong){if(!choDong())return them(ds0.d!=null?j:-1);
    if(v?.classList.contains('day'))return dongHop(+v.dataset.v);
    snd.no();shake($('#tkhk .tkhv.day'));return tell(GW,L('Đầy mười cái rồi. Bé chạm vào khay để đóng hộp đã nhé!','That is ten already. Tap the tray to close it into a box first!'))}
   botMot(ds0.h!=null?'h':ds0.c!=null?'c':'',j,e)};
  voBai({FS:goi?[{v:T0},{v:U0}]:[{v:c}],col:true,cls:'vti vtkh',
   paper:x=>`<h3>${U(ten[0],ten[1])}</h3><div class="tkhk m${lv}${it?' it':''}${canMo()?' canmo':''}" id="tkhk">${khay()}</div>
    <div class="tkhr"><button class="tkhz" id="tkhz" hidden>${ic('undo')}${U('Làm lại','Start again')}</button><button class="tkhw" id="tkhw" hidden>${GH_GIUP}${U('Viết kết quả','Write the answer')}</button></div>${dongViet(x)}`,
   bind:()=>{lop();nutr();$('#tkhk').onclick=cham;
    $('#tkhz').onclick=()=>{if(xong)return;dat();snd.back();ve();tell(GW,L('Mình làm lại từ đầu nhé!','Let us start again!'))};
    $('#tkhw').onclick=()=>sang('viet');
    // Chạm ô kết quả lúc đang làm trên hình: sang bước viết luôn (bé đã biết kết quả thì không bắt làm trên hình)
    $$('#vo .tkhe .hb').forEach(t=>t.addEventListener('click',()=>{if(pha=='lam')sang('viet')}))},
   ask:(prev,x)=>{if(prev===undefined)return tell(GW,hoi());if(goi)tell(GW,x.fi?L('Còn mấy cái lẻ?','How many single cakes are left?'):L('Được mấy hộp mười?','How many boxes of ten?'))},
   clue:goiY,
   done:()=>{const chuyen=pha!='viet';xong=true;pha='viet';lop();nutr();if(chuyen)fit(innerWidth<600?1:1.2,'#vo');snd.good();tell(GW,dung(),1);
    $('.foot').innerHTML=`<button class="big pk" id="nx">${U('Tiếp','Next')}${ic('go')}</button>`;$('#nx').onclick=()=>{hush();++i<N?bai():ket()};
    return`<div class="hok gsao">${ic('star')}</div>`}});
  // Cho bài thử tự động
  tkhHop.xem=()=>({lv,i,a,b,op,c,B,pha,xong,tong,nx,T:hs.filter(h=>!h.ma).length,U:vs.filter(s=>s.s==1).length,dm:dm.length,du:du(),cho:choDong(),canMo:canMo()});
 };
 // Hết một lượt năm bài: màn này tính là xong, màn kế mở ra; bé chọn làm tiếp hay về góc học
 const ket=()=>{const moi=!S.done[tkhKhoa(C,lv)];S.done[tkhKhoa(C,lv)]=1;Store.save();const sau=lv<4?lv+1:lv;
  frame(1,1,gocHoc);$('.play').classList.add('ghp');snd.win();confetti();tkhHop.xem=null;
  tell(GW,L('Bé làm xong năm bài rồi, giỏi quá!','You finished all five. Well done!')+(moi&&lv<4?L(` Màn ${ch(lv+1)} mở rồi đó.`,` Level ${en(lv+1)} is open now.`):''),1);
  $('.stage').innerHTML=`<div class="end ghe"><div class="w hop">${pal(GW,1)}</div><div class="card"><h3>${U(ten[0],ten[1])}</h3><div class="gst" role="img" aria-label="${U('Năm ngôi sao','Five stars')}">${rep(N,()=>`<i>${ic('star')}</i>`)}</div><p>${U(`${C.n[0]}: xong ${tkhXong(C)} trên 4 màn`,`${C.n[1]}: ${tkhXong(C)} of 4 levels done`)}</p></div></div>`;fit(1.3);
  $('.foot').innerHTML=`<button class="big wt" id="bk">${ic('home')}${U('Về góc học','Study corner')}</button><button class="big pk" id="nx">${sau>lv?U(`Lên màn ${sau}`,`Level ${sau}`):U('Làm tiếp','Play again')}${ic('go')}</button>`;
  $('#bk').onclick=()=>{hush();gocHoc()};$('#nx').onclick=()=>tkhHop(sau)};
 bai();
}
