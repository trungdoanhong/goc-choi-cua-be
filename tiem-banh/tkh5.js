/* Toán khó hơn, chặng 5 "Hoá đơn lớn": bé tính tiền cho khách (khu và bảng chọn màn ở tkh.js; hình thanh và các mảnh của thanh ở tkh4.js, tkh4.css).
   Màn 1, mấy cái, mấy nghìn (giá một cái nhân số cái); màn 2, hai món (nhân, rồi cộng thêm một món); màn 3, thối tiền (đếm tiếp từ số tiền của hoá đơn
   tới tờ tiền khách đưa: từng nghìn cho tới số tròn chục, rồi từng mười nghìn); màn 4, tính tiền cho khách (cả ba việc nối nhau).
   Mỗi phép tính hai việc như các chặng trước: chạm hình để đếm (.play.tkhlam), rồi viết kết quả. Ở chặng này bé không phải chọn phép tính.
   Số tiền tính bằng nghìn đồng, như tờ tiền của game. Tiến độ: S.done['0-71'] tới ['0-74']. Không có trường lưu mới. */
const TKH_M5=[['Mấy cái, mấy nghìn','How many, how much'],['Hai món','Two things'],['Thối tiền','Giving change'],['Tính tiền cho khách','At the till']];
// Giá một cái (nghìn đồng): bánh nhỏ thì rẻ, bánh to thì đắt hơn
const TKH_GIA={cookie:2,donut:3,cupcake:4,bread:5,tart:6,pizza:8,cake:10};
TKH.push({k:'hd',b:70,n:['Hoá đơn lớn','Big bills'],m:['Bé tính tiền nhiều món, rồi thối tiền cho khách','Add up the bill, then give the change'],c:'#ffd9e6',
 pic:()=>`<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M8 4h22v39l-3.7-2.7-3.6 2.7-3.7-2.7-3.7 2.7-3.6-2.7L8 43z" fill="#fff" stroke="#c98f4a" stroke-width="1.6" stroke-linejoin="round"/><path d="M12.5 11h13M12.5 17h13M12.5 23h8" fill="none" stroke="#e3c070" stroke-width="2.2" stroke-linecap="round"/><path d="M12.5 31h13" fill="none" stroke="#e2476b" stroke-width="2.6" stroke-linecap="round"/><g transform="rotate(-10 35 30)"><rect x="24.5" y="23" width="21" height="13" rx="2.6" fill="#ffb8d7" stroke="#d83c8d" stroke-width="1.5"/><circle cx="35" cy="29.5" r="3.3" fill="#fff" opacity=".9"/></g></svg>`,go:l=>tkhHoaDon(l),
 noi:()=>L('Hoá đơn lớn: bé tính tiền nhiều món, rồi thối tiền cho khách.','Big bills: add up the bill, then give the change.')});
// Tờ tiền nhỏ làm nhãn của hàng (màu như tờ tiền của game ở rounds.js)
const tkhTo=v=>{const[c,d]=NC[v];return`<svg viewBox="0 0 100 50" aria-hidden="true"><rect width="100" height="50" rx="8" fill="${d}"/><rect x="3.5" y="3.5" width="93" height="43" rx="5.5" fill="${c}"/><text x="50" y="35.5" text-anchor="middle" font-size="31" font-weight="800" fill="${INK}" font-family="Baloo 2">${v}<tspan font-size="15">.000</tspan></text></svg>`};
// Thối tiền từ hoá đơn s tới tờ N: o tờ một nghìn cho tới số tròn chục, rồi k tờ mười nghìn. ok: số lần chạm vừa phải (2 tới 8), không quá 6 tờ một nghìn
const tkhThoi=(s,N)=>{const o=(10-s%10)%10,k=(N-s-o)/10;return{o,k,can:o+k,ok:N>s&&k>=0&&o<=6&&o+k>=2&&o+k<=8}};
// Bề rộng các mảnh ở hình đếm thêm từng nghìn và hình thối tiền (không theo tỉ lệ số tiền, để ô một nghìn đủ to mà nhìn): một ô nghìn, một ô mười nghìn;
// mảnh tiền đã có nhận phần còn lại của thanh (c: tổng bề rộng các ô đếm), ô nhiều thì mảnh ấy hẹp lại nhưng không hẹp hơn 8
const TKH_W1=3.5,TKH_W10=7,tkhWS=c=>Math.max(8,30-c);
// k ô một nghìn để đếm thêm: dn ô đã đếm; so(dn): số ghi ở ô vừa đếm (ô vừa đếm nằm ngoài nhóm thì không ghi); cap: chữ nhỏ dưới nhóm ô; act: nhóm đang chờ bé đếm
const tkhO1=(k,dn,so,cap,act,cls='')=>`<span class="tkbg t${cls?' '+cls:''}${act?' act':''}" style="--w:${+(k*TKH_W1).toFixed(2)}"${cap?` data-c="${cap}"`:''}>${rep(k,j=>{const nay=j==dn-1;return`<i class="${j<dn?'dd':''}${nay?' dm nay':''}"${nay?` data-n="${so(dn)}"`:''}></i>`})}</span>`;
/* ---------- Dựng một bài: câu chuyện, câu hỏi, các bước tính, và hình theo từng lúc ----------
   B: các bước {x,op,y,r; loai: G đếm từng cái (giá nhân số cái), T đếm thêm từng nghìn, D đếm tiếp để thối tiền; can: số lần chạm để đếm xong;
   so(n): số bạn Gấu đọc sau n lần chạm; xd: lời khi đếm xong; vao: lời dẫn vào bước này (từ bước hai)}
   rows(t,n): các hàng của hình ở bước t, đã chạm n lần (hàng là mảng cho tkhBR, hay chuỗi HTML dựng sẵn); m(t): số ứng với thanh dài nhất; rong(t): cột nhãn rộng;
   ghi(t,n): [dòng chữ dưới hình, 1 nếu tô màu]. */
const tkhCanh5=d=>{
 const M=k=>({k,p:TKH_GIA[k],c:k=='bread'?'ổ':'cái',v:CAKES[k],e:CAKES_EN[k],es:k=='bread'?'bread loaves':CAKES_ENS[k]}),
  X=d.a?M(d.a):null,Y=d.b?M(d.b):null,q=d.q,m1=X?X.p*q:0,s=X?m1+(Y?Y.p:0):d.s,N=d.N,th=N?tkhThoi(s,N):null,den=n=>s+(n<=th.o?n:th.o+10*(n-th.o)),B=[];
 const hThoi=L('Bé thối lại mấy nghìn?','How much change do you give?'),dua=N&&L(`Khách đưa tờ ${ch(N)} nghìn.`,`The customer pays with a ${en(N)} thousand note.`);
 if(X)B.push({x:X.p,op:'x',y:q,r:m1,loai:'G',can:q,so:n=>X.p*n,xd:L(`${ch(X.p)} lấy ${ch(q)} lần là ${ch(m1)}.`,`${en(q)} lots of ${en(X.p)} make ${en(m1)}.`)});
 if(Y)B.push({x:m1,op:'+',y:Y.p,r:s,loai:'T',can:Y.p,so:n=>m1+n,xd:L(`${ch(m1)} thêm ${ch(Y.p)} là ${ch(s)}.`,`${en(m1)} and ${en(Y.p)} more makes ${en(s)}.`),
  vao:L('Giờ cộng thêm món thứ hai nhé!','Now add the second one!')});
 if(N)B.push({x:N,op:'-',y:s,r:N-s,loai:'D',can:th.can,so:den,xd:L(`Đủ ${ch(N)} nghìn rồi! Tiền thối là ${ch(N-s)} nghìn.`,`That makes ${en(N)} thousand! The change is ${en(N-s)} thousand.`),
  vao:X?dua+' '+hThoi:''});
 const mua=X&&L(`Khách mua ${ch(q)} ${X.c} ${X.v}, mỗi ${X.c} ${ch(X.p)} nghìn.`,`A customer buys ${en(q)} ${X.es}, ${en(X.p)} thousand each.`),
  them=Y&&L(`Khách mua thêm một ${Y.c} ${Y.v} giá ${ch(Y.p)} nghìn.`,`And one ${Y.e} for ${en(Y.p)} thousand.`),
  nhan=X&&cake(mini(X.k))+(Y?cake(mini(Y.k)):''),tHD=U('Hoá đơn','Bill'),tTT=U('Tiền thối','Change'),r=B[B.length-1].r;
 // Hàng hoá đơn. Bước nhân: mỗi cái của món thứ nhất một ô ghi giá, món thứ hai một ô ghi giá của nó (dài ngắn theo đúng số tiền).
 // Bước cộng: tiền món thứ nhất gom thành một mảnh, theo sau là các ô một nghìn của món thứ hai để đếm thêm
 const cT=Y?Y.p*TKH_W1:0,sT=tkhWS(cT),wT=+(sT+cT).toFixed(2),cD=th?th.o*TKH_W1+th.k*TKH_W10:0,sD=tkhWS(cD),wD=+(sD+cD).toFixed(2);
 const hangMua=(t,n)=>t?[nhan,tHD,tkhBS(sT,m1,'kh')+tkhO1(Y.p,n,j=>m1+j,U(`thêm ${Y.p}`,`${Y.p} more`),true),m1+n,wT,'doi']
  :[nhan,tHD,tkhBU(X.p,q,n,j=>X.p*j,'kh')+(Y?tkhBU(Y.p,1,0):''),n?X.p*n:'?',s,Y?'doi':''];
 // Hai hàng thối tiền: thanh đi từ số tiền của hoá đơn tới tờ tiền khách đưa (ô một nghìn, rồi ô mười nghìn); khay tiền thối nhận từng tờ
 const hangThoi=n=>{const{o,k}=th,nn=n-o,dang=den(n);
  return[[tkhTo(N),U(`Khách đưa ${N} nghìn, đã đếm tới`,`Customer’s ${N} thousand note, counted up to`),
    tkhBS(sD,s,'kh')+(o?tkhO1(o,n,()=>dang,'',n<o,'mu'):'')
    +rep(k,j=>{const nay=j==nn-1;return`<i class="tkbu mu${j<nn?' dd':''}${nay?' dm nay':''}" style="--w:${TKH_W10}"${nay?` data-n="${dang}"`:''}>10</i>`}),dang,wD,'ti'],
   `<div class="tkbr tkvr" role="img" aria-label="${tTT}: ${n?dang-s:'?'}"><span class="tkba chu"><small>${tTT}</small></span><span class="tkbk"><span class="tkvt">${rep(Math.min(n,o),()=>'<i class="tkn n1">1</i>')}${rep(Math.max(0,nn),()=>'<i class="tkn n10">10</i>')}</span><b class="tkbt${n?'':' hoi'}">${n?dang-s:'?'}</b></span></div>`]};
 return{B,r,X,Y,q,s,N,th,
  cau:X?Y?[mua,them]:[mua]:[L(`Hoá đơn hết ${ch(s)} nghìn.`,`The bill is ${en(s)} thousand.`),dua],
  hoi:!X?hThoi:Y?L('Khách phải trả tất cả mấy nghìn?','How much is it all together?'):L('Khách phải trả mấy nghìn?','How much does the customer pay?'),
  // lời nhắc thêm ở bài đầu của lượt
  dau:!X?L(' Bé chạm vào hình để đếm thêm nhé!',' Tap the picture to count on!'):Y?L(' Mình tính tiền món thứ nhất trước nhé!',' Let us work out the first one first!'):L(' Bé chạm vào hình để đếm nhé!',' Tap the picture to count!'),
  ket:B[B.length-1].loai=='D'?L(` Bé thối lại ${ch(r)} nghìn.`,` You give back ${en(r)} thousand.`):L(` Khách trả ${ch(r)} nghìn.`,` The customer pays ${en(r)} thousand.`),
  m:t=>B[t].loai=='D'?wD:B[t].loai=='T'?wT:s,rong:t=>B[t].loai=='D'||!!Y,
  rows:(t,n)=>B[t].loai=='D'?hangThoi(n):[hangMua(t,n)],
  ghi:(t,n)=>{const l=B[t].loai;
   return l=='G'?n<q?[U(`${q} ${X.c} ${X.v}, mỗi ${X.c} ${X.p} nghìn`,`${q} ${X.es}, ${X.p} thousand each`),0]:[U(`${q} ${X.c} ${X.v}: ${m1} nghìn`,`${q} ${X.es}: ${m1} thousand`),1]
    :l=='T'?n<Y.p?[U(`thêm một ${Y.c} ${Y.v}: ${Y.p} nghìn`,`plus one ${Y.e}: ${Y.p} thousand`),0]:[U(`tất cả: ${s} nghìn`,`all together: ${s} thousand`),1]
    :n<th.can?[U(`đếm tiếp từ ${s} tới ${N}`,`count on from ${s} to ${N}`),0]:[U(`tiền thối: ${N-s} nghìn`,`change: ${N-s} thousand`),1]}}};
// Ra đề cho màn lv, bài thứ i (0 tới 4), khác đề vừa làm. Đề có thối tiền thì số lần chạm phải vừa phải (tkhThoi). tkhHoaDon.de: bài thử tự động chọn đề.
const tkhDe5=(lv,i,not)=>{for(let g=0;;g++){const R=rnd,F=tkhHoaDon.de&&tkhHoaDon.de(lv,i);let d;
  if(F)d=F;
  else if(lv==3)d=i==0?{kind:'d',s:R(15,18),N:20}:i==1?{kind:'d',s:any([10,20,30]),N:50}:i==2?{kind:'d',s:R(5,9),N:20}:i==3?{kind:'d',s:R(34,39),N:50}:{kind:'d',s:any([R(15,19),R(24,29)]),N:50};
  else{const a=any([['cookie'],['bread'],['cake'],['donut','cupcake'],['tart','pizza']][i]);
   d={kind:lv==1?'g':lv==2?'gt':'gtd',a,q:R(2,a=='cake'?lv==1?4:3:lv==1?5:a=='bread'?4:a=='tart'||a=='pizza'?3:5)};
   if(lv>1){d.b=any([['donut','cupcake'],['cookie','donut','cupcake'],['bread','tart'],['bread','tart'],['cupcake','tart','pizza']][i].filter(k=>k!=a));
    if(lv==4)d.N=TKH_GIA[a]*d.q+TKH_GIA[d.b]<20?20:50}}
  d.key=JSON.stringify(d);
  if(F||g>300||(d.key!=not?.key&&(!d.N||tkhThoi(d.kind=='d'?d.s:TKH_GIA[d.a]*d.q+TKH_GIA[d.b],d.N).ok)))return d}};
function tkhHoaDon(lv){
 hush();const C=TKH.find(c=>c.k=='hd'),N=5,ten=TKH_M5[lv-1];let i=0,de=null;
 const bai=()=>{
  de=tkhDe5(lv,i,de);const cv=tkhCanh5(de),B=cv.B,kiTu=!i,DAU={'+':'+','-':'−',x:'×'};
  // t: đang ở phép tính thứ mấy; dem[t]: số lần đã chạm hình để đếm; viet[t]: bé đã sang bước viết của phép tính ấy
  let t=0,pha='lam',xong=false,daNoi=false;const dem=B.map(()=>0),viet=B.map(()=>false);
  // Lúc trang vở vừa đổi cảnh (viết xong một bước thì hình to của bước sau hiện ra ngay chỗ bé đang viết), nét viết dở của bé có thể rơi trúng hình.
  // khoa: trước giờ này chưa nhận chạm; nhan: lúc ngón tay ấn xuống lần gần nhất trong trang vở (cú chạm bắt đầu trước giờ khoa cũng bỏ qua)
  let khoa=0,nhan=0;const nghi=ms=>{khoa=performance.now()+ms;nhan=0},ban=()=>{const b=performance.now()<khoa||(nhan>0&&nhan<khoa);nhan=0;return b};
  const du=()=>dem[t]>=B[t].can,bt=(x,op,y)=>`${x} ${DAU[op]} ${y}`;
  frame(N,i,gocHoc);const pl=$('.play');pl.classList.add('ghp','tkhp');
  // Hình theo đúng tình hình lúc này
  const hinh=()=>{const m=cv.m(t),g=cv.ghi(t,dem[t]);tkhBm=m;
   return`<div class="tkb${cv.rong(t)?' chu':''}" style="--m:${m}">${cv.rows(t,dem[t]).map(r=>typeof r=='string'?r:tkhBR(r)).join('')}</div><small class="tkxl${g[1]?' co':''}">${g[0]}</small>`};
  const an=q=>!xong&&q>t;
  const dong=(x,q)=>{const b=B[q];return`<div class="gpe tkhe tkbe${q<t?' cu':''}" id="tkbe${q}"${an(q)?' hidden':''} role="group" aria-label="${bt(b.x,b.op,b.y)} ="><b>${b.x}</b><i>${DAU[b.op]}</i><b>${b.y}</b><i>=</i>${x.boxes(q)}<span class="tkvu">${U('nghìn','.000')}</span></div>`};
  // Lời bạn Gấu
  const mo=()=>cv.cau.join(' ')+' '+cv.hoi+(kiTu?cv.dau:'');
  const dung=s=>{const{x,y,r,op}=s;return op=='+'?L(`Đúng rồi! ${ch(x)} cộng ${ch(y)} bằng ${ch(r)}.`,`That’s right! ${en(x)} plus ${en(y)} makes ${en(r)}.`)
   :op=='-'?L(`Đúng rồi! ${ch(x)} trừ ${ch(y)} bằng ${ch(r)}.`,`That’s right! ${en(x)} take away ${en(y)} leaves ${en(r)}.`)
   :L(`Đúng rồi! ${ch(x)} nhân ${ch(y)} bằng ${ch(r)}.`,`That’s right! ${en(x)} times ${en(y)} makes ${en(r)}.`)};
  const cachViet=()=>GHM=='chon'?L('Bé chọn kết quả, rồi tô theo nét mờ nhé!','Pick the answer, then trace the dotted line!'):L('Bé viết kết quả vào ô nhé!','Write the answer in the box!');
  const goiY=()=>du()?L('Bé nhìn số trong hình nhé!','Look at the number in the picture!'):B[t].loai=='G'?L('Bé chạm vào hình để đếm nhé!','Tap the picture to count!'):L('Bé chạm vào hình để đếm thêm nhé!','Tap the picture to count on!');
  // Đặt lại lớp, nút theo đúng tình hình lúc này (trang vở được vẽ lại mỗi lần bé viết xong một chữ số)
  const dat=()=>{if(!$('#vo'))return;pl.classList.toggle('tkhlam',pha=='lam'&&!xong);
   const z=$('#tkhz'),w=$('#tkhw');if(z)z.hidden=xong||!dem[t];
   if(w){w.hidden=xong;w.classList.toggle('hht',!xong&&du()&&pha=='lam')}};
  // Vẽ lại hình tại chỗ
  const ve=()=>{const K=$('#tkhk');if(!K)return;K.innerHTML=hinh();dat()};
  const vua=()=>fit(innerWidth<600?1:1.2,'#vo');
  const sang=tt=>{if(xong||pha==tt)return;pha=tt;if(tt=='viet')viet[t]=true;snd.pop(2);dat();vua();
   if(tt=='viet'&&!daNoi){daNoi=true;tell(GW,cachViet())}};
  const xongRoi=()=>{snd.no();shake($('#tkhw'));tell(GW,L('Xong rồi! Bé chạm nút Viết kết quả nhé.','All done! Tap the Write the answer button.'))};
  // Chạm vào hình: mỗi lần chạm đếm thêm một (một cái bánh, một nghìn, một tờ tiền thối). Đang ở bước viết thì quay lại hình to.
  const cham=()=>{if(xong)return;if(pha!='lam')return sang('lam');
   if(du())return xongRoi();
   dem[t]++;snd.pop(dem[t]);ve();
   if(du())return tell(GW,B[t].xd,1);
   say(num(B[t].so(dem[t])),true)};
  voBai({FS:B.map(s=>({v:s.r})),col:true,cls:'vti vtkh vtkl vtkv',
   // Trang vở vẽ lại mỗi khi ô viết đổi: sang ô của phép tính sau thì về hình to của phép tính ấy; bé chạm ô cũ để viết lại thì về phép tính ấy, ở bước viết
   paper:x=>{if(x.over)xong=true;else if(x.fi>=0&&x.fi!=t){const lui=x.fi<t;t=x.fi;pha=lui||viet[t]?'viet':'lam'}
    // Các phép tính đã viết xong đứng chung một hàng nhỏ ngay dưới hình; phép tính đang làm đứng sau hàng nút
    return`<h3>${U(ten[0],ten[1])}</h3><div class="tkhk kl kv l${lv}" id="tkhk">${hinh()}</div>${t?`<div class="tkvc">${B.map((_,q)=>q<t?dong(x,q):'').join('')}</div>`:''}
    <div class="tkhr"><button class="tkhz" id="tkhz" hidden>${ic('undo')}${U('Đếm lại','Count again')}</button><button class="tkhw" id="tkhw">${GH_GIUP}${U('Viết kết quả','Write the answer')}</button></div>${B.map((_,q)=>q<t?'':dong(x,q)).join('')}`},
   bind:()=>{dat();$('#tkhk').onclick=cham;
    $('#tkhz').onclick=()=>{if(xong)return;dem[t]=0;snd.back();ve();tell(GW,L('Mình đếm lại từ đầu nhé!','Let us count again!'))};
    $('#tkhw').onclick=()=>sang('viet');
    // Chạm ô kết quả lúc đang đếm trên hình: sang bước viết luôn (bé đã biết kết quả thì không bắt đếm)
    $$('#vo .tkhe .hb').forEach(e=>e.addEventListener('click',()=>{if(pha=='lam')sang('viet')}))},
   ask:(prev,x)=>{if(prev===undefined)return tell(GW,mo());if(prev>=0&&x.fi>prev&&B[prev]){nghi(800);vua();tell(GW,dung(B[prev])+' '+(B[x.fi].vao||''),1)}},
   clue:goiY,
   done:()=>{xong=true;pha='viet';dat();vua();snd.good();tell(GW,dung(B[B.length-1])+cv.ket,1);
    $('.foot').innerHTML=`<button class="big pk" id="nx">${U('Tiếp','Next')}${ic('go')}</button>`;$('#nx').onclick=()=>{hush();++i<N?bai():ket()};
    return`<div class="hok gsao">${ic('star')}</div>`}});
  // Trang vở (#vo) còn nguyên suốt một bài, chỉ ruột của nó được vẽ lại: gắn một lần ở đây, chặn từ ngoài vào để cả ô viết của góc học cũng không nhận cú chạm lỡ
  const vo=$('#vo');vo.addEventListener('pointerdown',()=>{nhan=performance.now()},true);
  vo.addEventListener('click',ev=>{if(ban()){ev.stopPropagation();ev.preventDefault()}},true);
  // Cho bài thử tự động
  tkhHoaDon.xem=()=>({lv,i,d:de,t,pha,xong,ban:performance.now()<khoa,dem:[...dem],du:du(),s:cv.s,N:cv.N||0,o:cv.th?cv.th.o:0,k:cv.th?cv.th.k:0,B:B.map(s=>({x:s.x,op:s.op,y:s.y,r:s.r,loai:s.loai,can:s.can}))});
 };
 // Hết một lượt năm bài: màn này tính là xong, màn kế mở ra; bé chọn làm tiếp hay về góc học
 const ket=()=>{const moi=!S.done[tkhKhoa(C,lv)];S.done[tkhKhoa(C,lv)]=1;Store.save();const sau=lv<4?lv+1:lv;
  frame(1,1,gocHoc);$('.play').classList.add('ghp');snd.win();confetti();tkhHoaDon.xem=null;
  tell(GW,L('Bé làm xong năm bài rồi, giỏi quá!','You finished all five. Well done!')+(moi&&lv<4?L(` Màn ${ch(lv+1)} mở rồi đó.`,` Level ${en(lv+1)} is open now.`):''),1);
  $('.stage').innerHTML=`<div class="end ghe"><div class="w hop">${pal(GW,1)}</div><div class="card"><h3>${U(ten[0],ten[1])}</h3><div class="gst" role="img" aria-label="${U('Năm ngôi sao','Five stars')}">${rep(N,()=>`<i>${ic('star')}</i>`)}</div><p>${U(`${C.n[0]}: xong ${tkhXong(C)} trên 4 màn`,`${C.n[1]}: ${tkhXong(C)} of 4 levels done`)}</p></div></div>`;fit(1.3);
  $('.foot').innerHTML=`<button class="big wt" id="bk">${ic('home')}${U('Về góc học','Study corner')}</button><button class="big pk" id="nx">${sau>lv?U(`Lên màn ${sau}`,`Level ${sau}`):U('Làm tiếp','Play again')}${ic('go')}</button>`;
  $('#bk').onclick=()=>{hush();gocHoc()};$('#nx').onclick=()=>tkhHoaDon(sau)};
 bai();
}
