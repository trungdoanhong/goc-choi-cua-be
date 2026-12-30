/* Cách tính thú vị (góp ý 30/12/2026): cộng trừ bằng ngón tay, đúng cách ba mẹ hay dạy bé ở nhà. Mục này là một cuốn vở ở góc học (gocHoc ở hoc.js).
   Ba cách:
   'cong' đếm tiếp: 12 + 5 thì để số 12 một bên, xoè 5 ngón, chạm từng ngón đọc 13, 14 ... ngón cuối là 17;
   'lui'  đếm lùi:  12 − 5 thì xoè 5 ngón, gập từng ngón đọc 11, 10 ... số cuối cùng là 7;
   'toi'  đếm tới:  12 − 9 (hai số gần nhau) thì để số 9 một bên, xoè từng ngón đọc 10, 11, 12; số ngón xoè ra là kết quả.
   Mỗi phép tính hai bước trên cùng một tờ vở (voBai ở hoc.js). Bước đếm: bàn tay vẽ to, ô viết tạm ẩn. Bước viết: bàn tay thu nhỏ, ô viết hiện ra như cuốn "Cộng và trừ".
   Bé chạm ngón nào cũng được, chạm lòng bàn tay thì máy lấy ngón kế; chạm thừa không làm hỏng gì; nút "Đếm lại" để đếm lại từ đầu; ở bước viết chạm bàn tay nhỏ để quay lại đếm.
   Học ở đây không tốn tiền, không khoá. Không có trường lưu riêng: mỗi phép đúng cộng vào S.hoc.d như cuốn "Cộng và trừ". */
const CTK={cong:{n:['Cộng bằng ngón tay','Adding on your fingers'],m:['Đếm tiếp','Count on'],vd:[12,5],c:'#ffc4d2',d:'#f55f8a'},
 lui:{n:['Trừ bằng ngón tay','Taking away on your fingers'],m:['Đếm lùi','Count back'],vd:[12,5],c:'#bfe3f9',d:'#57b4e9'},
 toi:{n:['Trừ hai số gần nhau','When two numbers are close'],m:['Đếm tới','Count up'],vd:[12,9],c:'#c9f0d8',d:'#27b27a'}};
// Bàn tay vẽ trong khung 220x250, ngón cái ở bên trái (lat: lật lại cho bàn tay thứ hai). Ngón: 0 cái, 1 trỏ, 2 giữa, 3 nhẫn, 4 út.
const CT_NG=[[66,116,28,38],[78,50,27,62],[111,32,27,74],[144,46,27,64],[175,76,24,42]]; // tâm x, đỉnh lúc xoè, bề ngang, quãng tụt xuống lúc gập
const CT_SO=[[24,108],[78,32],[111,14],[144,28],[175,58]];                               // chỗ đặt số của từng ngón
const CT_VG=[[0,58,92,205],[58,94.5,0,150],[94.5,127.5,0,150],[127.5,159.5,0,150],[159.5,220,0,150]]; // vùng chạm của từng ngón: x đầu, x cuối, y đầu, y cuối
const CT_CO='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3v18" stroke="currentColor" stroke-width="2.8" stroke-linecap="round"/><path d="M7.5 4.5h11l-3 4 3 4h-11Z" fill="currentColor"/></svg>';
let CT_ID=0;const CT_DA={};
// Số trên các ngón: số vừa đếm thì to và có màu, các số trước nhỏ hơn
const ctNhan=(lat,tt)=>[0,1,2,3,4].map(f=>{const s=tt(f);if(!s.so)return'';const[x,y]=CT_SO[f],to=s.nay,w=to?42:String(s.so).length>1?31:25,hh=to?31:23;
 return`<g transform="translate(${lat?220-x:x} ${y})"><g class="ctl${to?' nay':''}${s.dich?' dich':''}"><rect x="${-w/2}" y="${-hh/2}" width="${w}" height="${hh}" rx="${hh/2}"/><text y="${to?8.8:6.4}">${s.so}</text></g></g>`}).join('');
// Hình một bàn tay. tt(f): trạng thái ngón f: {x: đang xoè, dm: đã đếm (có chấm màu), ma: bóng mờ của ngón đã gập, so: số hiện trên ngón, nay: số vừa đếm, dich: số đích}
// Ngón gập là ngón tụt xuống sau lòng bàn tay (lòng bàn tay vẽ đè lên, phần thò xuống dưới bị cắt), nên đầu ngón vẫn tròn.
function ctVe(h,lat,tt){
 const X=x=>lat?220-x:x,id='ctc'+(++CT_ID),xoay=`rotate(${lat?48:-48} ${X(66)} 180)`;
 const thoi=(f,lop)=>{const[cx,t,w]=CT_NG[f];return`<rect${lop} x="${X(cx)-w/2}" y="${t}" width="${w}" height="${(f?164:196)-t}" rx="${w/2}"/>`};
 const boc=(f,s)=>f?s:`<g transform="${xoay}">${s}</g>`;
 const ma=f=>boc(f,thoi(f,` class="ctm${tt(f).ma?' on':''}" data-u="${h*5+f}"`));
 const ngon=f=>{const s=tt(f),[cx,t,,d]=CT_NG[f];return boc(f,`<g class="ctf${s.x?' x':''}${s.dm?' dm':''}" data-u="${h*5+f}" style="--d:${d}px">${thoi(f,'')}<circle class="ctch" cx="${X(cx)}" cy="${t+15}" r="7.5"/></g>`)};
 return`<defs><clipPath id="${id}"><rect x="-30" y="-30" width="280" height="222"/></clipPath></defs>${[0,1,2,3,4].map(ma).join('')}<g clip-path="url(#${id})">${[1,2,3,4,0].map(ngon).join('')}</g>
 <rect class="ctb" x="${lat?28:60}" y="130" width="132" height="106" rx="38"/><path class="ctv" d="M${X(94)} 180q${lat?-24:24} 13 ${lat?-52:52} 0M${X(102)} 203q${lat?-17:17} 9 ${lat?-36:36} 0"/>
 <rect class="cto" x="${lat?42:74}" y="223" width="104" height="25" rx="9"/><g class="ctls" data-h="${h}">${ctNhan(lat,tt)}</g>`;
}
// Bàn tay kèm các vùng chạm (mỗi ngón một vùng cao suốt bàn tay, thêm lòng bàn tay). tinh: chỉ hình, không chạm được
function ctTay(h,lat,tt,tinh){
 const pt=v=>+v.toFixed(2),ten=f=>{const s=tt(f);return U('Ngón tay','Finger')+(s.so?': '+s.so:'')};
 const vung=tinh?'':[0,1,2,3,4].map(f=>{const[x1,x2,y1,y2]=CT_VG[f];return`<button class="ctg" data-u="${h*5+f}" style="left:${pt((lat?220-x2:x1)/2.2)}%;top:${pt(y1/2.5)}%;width:${pt((x2-x1)/2.2)}%;height:${pt((y2-y1)/2.5)}%" aria-label="${ten(f)}"></button>`}).join('')
  +`<button class="ctg" data-u="-1" style="left:${pt((lat?0:58)/2.2)}%;top:60%;width:${pt(162/2.2)}%;height:40%" aria-label="${U('Lòng bàn tay','Palm')}"></button>`;
 return`<span class="tay"><svg viewBox="0 0 220 250" aria-hidden="true">${ctVe(h,lat,tt)}</svg>${vung}</span>`;
}
// Hình nhỏ cho thẻ ở góc học và cho bảng chọn cách: k ngón đang xoè, dm ngón đầu đã đếm
const ctNho=(k,dm=0)=>ctTay(0,false,f=>{const j=k>4?f:f-1;return{x:j>=0&&j<k,dm:j>=0&&j<dm}},true);
const ctArt=()=>`<svg viewBox="0 0 100 72" aria-hidden="true"><g font-family="Baloo 2,sans-serif" font-weight="800" fill="#4a3526" text-anchor="middle"><text x="20" y="47" font-size="27">12</text><text x="43" y="46" font-size="25">+</text></g><svg x="50" y="5" width="55" height="62" viewBox="0 0 220 250">${ctVe(0,false,f=>({x:true,dm:f<3}))}</svg></svg>`;

// Bảng chọn cách tính: cả ba cách mở sẵn
function cachTinh(){
 const hinh={cong:ctNho(5,3),lui:ctNho(3),toi:ctNho(2,2)},dau={cong:'+',lui:'−',toi:'−'};
 const[d,x]=shade(`<h2>${U('Cách tính thú vị','Fun ways to do sums')}</h2><p>${U('Bé chọn cách nào?','Which way?')}</p><div class="ctcs">${Object.keys(CTK).map(k=>{const K=CTK[k];
  return`<button class="ctc" data-k="${k}" style="--c:${K.c};--d:${K.d}">${hinh[k]}<span><b>${U(K.n[0],K.n[1])}</b><small>${U(K.m[0],K.m[1])}: ${K.vd[0]} ${dau[k]} ${K.vd[1]}</small></span></button>`}).join('')}</div><button class="big wt" id="cl">${U('Quay lại','Back')}</button>`);
 say(L('Cách tính thú vị. Bé chọn cách nào?','Fun ways to do sums. Which way would you like?'));$('#cl',d).onclick=x;
 $$('.ctc',d).forEach(b=>b.onclick=()=>{x();ctChoi(b.dataset.k)});$('.ctc',d).focus();
}
// Ra một phép tính cho cách k, khác phép vừa làm. Ba phép đầu dùng một bàn tay (số thứ hai từ 2 tới 5), hai phép cuối dùng hai bàn tay (6 tới 9).
// Cách đếm tới luôn dùng một bàn tay: hai số cách nhau không quá 5; hai phép cuối số lớn hơn, có khi vượt qua 20.
const ctDe=(k,i,truoc)=>{for(let lan=0;;lan++){let a,b;const hai=i>2;
  if(k=='cong'){b=hai?rnd(6,9):rnd(2,5);a=hai?rnd(b+1,16):i<2?rnd(6,14):rnd(11,19)}
  else if(k=='lui'){b=hai?rnd(6,9):rnd(2,5);a=hai?rnd(b+2,20):i<2?rnd(b+3,12):rnd(11,20)}
  else{const xa=hai?rnd(2,5):rnd(1,4);a=hai?rnd(13,24):rnd(8,16);b=a-xa}
  if(!truoc||a!=truoc.a||b!=truoc.b||lan>30)return{a,b}}};

function ctChoi(k){
 hush();const K=CTK[k],N=5,cong=k=='cong',toi=k=='toi';let i=0,de=null;
 const bai=()=>{
  // Phép đầu của lần chơi đầu là đúng ví dụ ba mẹ hay dạy; phép đầu của lượt nào cũng có lời dẫn kĩ
  const kiTu=!i,vd=kiTu&&!CT_DA[k];CT_DA[k]=1;de=vd?{a:K.vd[0],b:K.vd[1]}:ctDe(k,i,de);
  const{a,b}=de,c=cong?a+b:a-b,n=toi?c:b,H=n>5?2:1;
  // Các ngón dùng tới, theo thứ tự máy tự lấy khi bé chạm lòng bàn tay: từ trái sang phải (bàn tay thứ hai lật lại nên ngón của nó đếm ngược số). Đếm tới: ngón trỏ trước, ngón cái sau cùng, như cách giơ ngón tay báo số
  const TT=toi?[1,2,3,4,0]:n>=10?[0,1,2,3,4,9,8,7,6,5]:H>1?[0,1,2,3,4,...[6,7,8,9].slice(0,n-5).reverse()]:n==5?[0,1,2,3,4]:[1,2,3,4].slice(0,n);
  let ds=[],pha='dem',xong=false,daNoi=false;
  const so=j=>cong?a+j+1:toi?b+j+1:a-j-1;
  const tt=u=>{const j=ds.indexOf(u),co=TT.includes(u);return{x:toi?j>=0:co&&(cong||j<0),dm:k!='lui'&&j>=0,ma:k=='lui'&&j>=0,so:j<0?0:so(j),nay:j>=0&&j==ds.length-1,dich:j>=0&&toi&&so(j)==a}};
  const du=()=>ds.length>=n;
  frame(N,i,gocHoc);const pl=$('.play');pl.classList.add('ghp','ctp');
  const hoi=()=>cong?L(`${ch(a)} cộng ${ch(b)} bằng mấy?`,`What is ${en(a)} plus ${en(b)}?`):L(`${ch(a)} trừ ${ch(b)} bằng mấy?`,`What is ${en(a)} take away ${en(b)}?`);
  // Lời dẫn: phép đầu của lượt nói kĩ từng việc, các phép sau nói gọn
  const dan=()=>cong?(kiTu?L(` Bé để số ${ch(a)} một bên, rồi xoè ${ch(b)} ngón tay. Chạm từng ngón để đếm tiếp nhé!`,` Keep ${en(a)} to one side, then hold up ${E(b,'finger')}. Tap each finger to count on!`):L(' Bé đếm tiếp bằng ngón tay nhé!',' Count on with your fingers!'))
   :toi?(kiTu?L(` Hai số này gần nhau, mình đếm tới cho nhanh. Bé để số ${ch(b)} một bên, rồi chạm bàn tay để xoè từng ngón, đếm tới ${ch(a)} nhé!`,` These two numbers are close, so counting up is quicker. Keep ${en(b)} to one side, then tap the hand to put up one finger at a time, and count up to ${en(a)}!`):L(` Bé đếm từ ${ch(b)} tới ${ch(a)}, mỗi số xoè một ngón tay nhé!`,` Count up from ${en(b)} to ${en(a)}, one finger for each number!`))
   :(kiTu?L(` Bé để số ${ch(a)} một bên, rồi xoè ${ch(b)} ngón tay. Chạm từng ngón để gập lại và đếm lùi nhé!`,` Keep ${en(a)} to one side, then hold up ${E(b,'finger')}. Tap each finger to fold it down and count back!`):L(' Bé gập từng ngón tay và đếm lùi nhé!',' Fold your fingers down and count back!'));
  // Ngón đầu tiên của phép đầu: nói rõ vì sao ra số ấy (bé hay đọc nhầm chính số đang để một bên)
  const ngonDau=()=>cong?L(`${ch(a)} thêm một là ${ch(a+1)}.`,`${en(a)} and one more makes ${en(a+1)}.`):toi?L(`Sau ${ch(b)} là ${ch(b+1)}.`,`After ${en(b)} comes ${en(b+1)}.`):L(`${ch(a)} bớt một còn ${ch(a-1)}.`,`${en(a)} take away one leaves ${en(a-1)}.`);
  const hetNgon=()=>toi?L(`${ch(a)}! Tới ${ch(a)} rồi, mình dừng lại. Bé đếm xem xoè mấy ngón tay nhé! Số ngón tay là kết quả.`,`${en(a)}! We reached ${en(a)}, so we stop. Count how many fingers are up! That number is the answer.`)
   :cong?(kiTu?L(`${ch(c)}! Ngón cuối cùng là ${ch(c)}. Vậy ${ch(a)} cộng ${ch(b)} bằng ${ch(c)}.`,`${en(c)}! The last finger is ${en(c)}. So ${en(a)} plus ${en(b)} makes ${en(c)}.`):L(`${ch(c)}! Hết ngón tay rồi. Số ở ngón cuối cùng là kết quả.`,`${en(c)}! No more fingers. The number on the last finger is the answer.`))
   :(kiTu?L(`${ch(c)}! Gập hết ngón tay rồi, số cuối cùng là ${ch(c)}. Vậy ${ch(a)} trừ ${ch(b)} bằng ${ch(c)}.`,`${en(c)}! All the fingers are down, and the last number is ${en(c)}. So ${en(a)} take away ${en(b)} leaves ${en(c)}.`):L(`${ch(c)}! Gập hết ngón tay rồi. Số cuối cùng là kết quả.`,`${en(c)}! All the fingers are down. The last number is the answer.`));
  const cachViet=()=>c>9?L('Số này có hai chữ số, bé viết từng chữ số một nhé!','This number has two digits. Write one digit at a time!'):GHM=='chon'?L('Bé chọn kết quả, rồi tô theo nét mờ nhé!','Pick the answer, then trace the dotted line!'):L('Bé viết kết quả vào ô nhé!','Write the answer in the box!');
  // Hàng nút dưới bàn tay và thẻ số cạnh bàn tay theo đúng tình hình lúc này
  const nutr=()=>{const z=$('#ctz'),w=$('#ctw'),t=$('#ctk'),R=$('#cth');if(z)z.hidden=!ds.length||xong;if(w){w.hidden=!du()||xong;w.classList.toggle('hht',du()&&pha=='dem')}
   if(R)R.classList.toggle('du',du());$('#vo .cte b.dich')?.classList.toggle('dat',du());
   // Thẻ số cạnh bàn tay nhỏ: số cuối cùng vừa đếm (cách đếm tới thì kết quả là số ngón tay, nên không có thẻ)
   if(t){const co=du()&&!toi;t.className='ctk'+(co?' hien':'');t.textContent=co?c:'';t.setAttribute('aria-label',co?U(`Số cuối cùng: ${c}`,`The last number: ${c}`):'')}};
  const dong=()=>{pl.classList.toggle('ctdem',pha=='dem'&&!xong)};
  // Vẽ lại bàn tay tại chỗ (không dựng lại, để ngón tay chuyển động được)
  const ve=()=>{const R=$('#cth');if(!R)return;
   $$('.ctf',R).forEach(e=>{const s=tt(+e.dataset.u);e.classList.toggle('x',s.x);e.classList.toggle('dm',s.dm)});
   $$('.ctm',R).forEach(e=>e.classList.toggle('on',tt(+e.dataset.u).ma));
   $$('.ctls',R).forEach(e=>{const h=+e.dataset.h;e.innerHTML=ctNhan(h==1,f=>tt(h*5+f))});
   $$('.ctg',R).forEach(e=>{const u=+e.dataset.u;if(u>=0){const s=tt(u);e.setAttribute('aria-label',U('Ngón tay','Finger')+(s.so?': '+s.so:''))}});nutr()};
  const sang=p=>{if(xong||pha==p)return;pha=p;snd.pop(2);$('#cth')?.classList.remove('goi');dong();nutr();fit(innerWidth<600?1:1.2,'#vo');
   if(p=='viet'&&!daNoi){daNoi=true;tell(GW,cachViet())}};
  // Bé chạm một ngón (u từ 0 tới 9) hoặc lòng bàn tay (u = -1): đếm ngón ấy nếu còn đếm được, không thì lấy ngón kế theo thứ tự
  const dem=u=>{const con=du()?[]:TT.filter(t=>!ds.includes(t));
   if(!con.length){shake($('#cth'));snd.no();return tell(GW,L('Đếm xong rồi! Bé chạm nút Viết kết quả nhé.','The counting is done! Tap the Write the answer button.'))}
   ds.push(!toi&&con.includes(u)?u:con[0]);const j=ds.length;snd.pop(k=='lui'?n-j+1:j);ve();
   if(du())return tell(GW,hetNgon(),1);
   if(j==1&&kiTu)return tell(GW,ngonDau());
   say(num(so(j-1)),true)};
  voBai({FS:[{v:c}],col:true,cls:'vti vct vh'+H,
   paper:x=>{const ben=` class="ben" data-t="${U('để một bên','set aside')}"`;
    return`<h3>${U(K.n[0],K.n[1])}</h3><div class="cth h${H}${toi?' toi':''}" id="cth">${rep(H,h=>ctTay(h,h==1,f=>tt(h*5+f)))}<em class="ctk" id="ctk" role="img"></em></div>
    <div class="ctr"><button class="ctz" id="ctz" hidden>${ic('undo')}${U('Đếm lại','Count again')}</button><button class="ctw" id="ctw" hidden>${GH_GIUP}${U('Viết kết quả','Write the answer')}</button></div>
    <div class="gpe cte${cong?'':' tru'}" role="group" aria-label="${a} ${cong?'+':'−'} ${b} ="><b${toi?` class="dich${du()?' dat':''}"`:ben}>${a}${toi?CT_CO:''}</b><i>${cong?'+':'−'}</i><b${toi?ben:''}>${b}</b><i>=</i>${x.boxes(0)}</div>`},
   bind:()=>{dong();nutr();
    $$('#cth .ctg').forEach(t=>t.onclick=()=>{if(xong)return;if(pha!='dem')return sang('dem');dem(+t.dataset.u)});
    $('#ctz').onclick=()=>{if(xong||!ds.length)return;ds=[];snd.back();ve();tell(GW,L('Mình đếm lại từ đầu nhé!','Let us count again from the start!'))};
    $('#ctw').onclick=()=>sang('viet');
    // Chạm ô kết quả lúc đang đếm: sang bước viết luôn (bé đã biết kết quả thì không bắt đếm)
    $$('#vo .cte .hb').forEach(t=>t.addEventListener('click',()=>{if(pha=='dem')sang('viet')}))},
   ask:prev=>{if(prev===undefined)tell(GW,hoi()+dan())},
   clue:()=>{if(!du()){$('#cth')?.classList.add('goi');return cong?L('Bé chạm bàn tay để đếm tiếp đã nhé!','Tap the hand to count on first!'):toi?L(`Bé chạm bàn tay để đếm tới ${ch(a)} đã nhé!`,`Tap the hand to count up to ${en(a)} first!`):L('Bé chạm bàn tay để đếm lùi đã nhé!','Tap the hand to count back first!')}
    return toi?L('Bé đếm số ngón tay đang xoè nhé!','Count the fingers that are up!'):L('Bé nhìn số cuối cùng vừa đếm nhé!','Look at the last number you counted!')},
   done:()=>{const chuyen=pha!='viet';xong=true;pha='viet';dong();nutr();if(chuyen)fit(innerWidth<600?1:1.2,'#vo');S.hoc.d=Math.min(9999,S.hoc.d+1);Store.save();snd.good();
    tell(GW,cong?L(`Đúng rồi! ${ch(a)} cộng ${ch(b)} bằng ${ch(c)}.`,`That’s right! ${en(a)} plus ${en(b)} makes ${en(c)}.`):L(`Đúng rồi! ${ch(a)} trừ ${ch(b)} bằng ${ch(c)}.`,`That’s right! ${en(a)} take away ${en(b)} leaves ${en(c)}.`),1);
    $('.foot').innerHTML=`<button class="big pk" id="nx">${U('Tiếp','Next')}${ic('go')}</button>`;$('#nx').onclick=()=>{hush();++i<N?bai():ket()};
    return`<div class="hok gsao">${ic('star')}</div>`}});
  // Cho bài thử tự động
  ctChoi.xem=()=>({k,a,b,c,n,H,pha,xong,ds:ds.slice(),TT:TT.slice()});
 };
 // Hết một lượt năm phép: bé chọn làm tiếp cách này, hay về góc học
 const ket=()=>{frame(1,1,gocHoc);$('.play').classList.add('ghp');snd.win();confetti();ctChoi.xem=null;
  tell(GW,L('Bé làm xong năm phép tính rồi, giỏi quá!','You finished five sums. Well done!'),1);
  $('.stage').innerHTML=`<div class="end ghe"><div class="w hop">${pal(GW,1)}</div><div class="card"><h3>${U(K.n[0],K.n[1])}</h3><div class="gst" role="img" aria-label="${U('Năm ngôi sao','Five stars')}">${rep(N,()=>`<i>${ic('star')}</i>`)}</div><p>${U(`Bé đã làm đúng ${S.hoc.d} phép tính`,`${S.hoc.d} ${S.hoc.d==1?'sum':'sums'} done so far`)}</p></div></div>`;fit(1.3);
  $('.foot').innerHTML=`<button class="big wt" id="bk">${ic('home')}${U('Về góc học','Study corner')}</button><button class="big pk" id="nx">${U('Làm tiếp','More sums')}${ic('go')}</button>`;
  $('#bk').onclick=()=>{hush();gocHoc()};$('#nx').onclick=()=>ctChoi(k)};
 bai();
}
