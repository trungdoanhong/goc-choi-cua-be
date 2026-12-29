/* Một ngày ở tiệm: bé xem đồng hồ để mở cửa, canh giờ bánh chín, hẹn giờ cho bạn tới lấy bánh, rồi đóng cửa.
   Giờ là số phút tính từ nửa đêm. Bé không bị ép nhanh: giờ chỉ trôi khi bé bấm "Chờ 1 tiếng" (hai màn sau: "Chờ nửa tiếng").
   Làm sớm thì bạn Thỏ đọc đồng hồ rồi nhắc chờ thêm; để quá giờ thì nói vì sao rồi làm lại bước đó. Mọi việc chỉ cần chạm.
   Bốn màn: 1) giờ đúng, có chữ đọc giờ dưới đồng hồ, không cho đi quá giờ; 2) chờ mấy tiếng: đoán giờ bánh chín, còn mấy tiếng nữa đóng cửa;
   3) giờ rưỡi: mỗi bước nửa tiếng, hai nửa tiếng là một tiếng; 4) cả ngày: trộn giờ đúng với giờ rưỡi, đi qua mười hai giờ trưa, xếp ba việc theo thứ tự.
   Mỗi ngày tốn một mẻ bột như mọi lần làm bánh, bạn trả hai nghìn mỗi ổ bánh mì, tính là một lần bán (donTinh ở dat.js).
   Tiến độ: S.done['9-1'] tới S.done['9-4'] (khoá hợp lệ với Store.merge và mang.js; Đông khách bỏ qua vì không có trạm 9).
   Tên trong file này bắt đầu bằng dh, lớp CSS bằng .dh (ngay.css). Lời của bạn Thỏ phụ bếp, riêng lúc hẹn giờ là lời của bạn khách. */
const DH_S=9,DH_THO=0;
const DH_TEN=[['Giờ đúng: kim ngắn chỉ số mấy là mấy giờ','Chờ mấy tiếng: đoán giờ bánh chín','Giờ rưỡi: kim dài chỉ số sáu','Cả ngày: qua mười hai giờ trưa, xếp việc theo thứ tự'],['On the hour: the short hand tells the hour','How many hours: when will the bread be ready','Half past: the long hand points to six','A whole day: past twelve noon, and putting the day in order']];
const dhOpen=()=>S.all||!!S.done['3-2'];
const dhPip=()=>[1,2,3,4].filter(l=>S.done[DH_S+'-'+l]).length;
// Số giờ trên mặt đồng hồ (1 tới 12), lời đọc giờ, chữ ghi giờ, lời đọc và chữ ghi một quãng thời gian
const dhSo=t=>(Math.floor(t/60)+11)%12+1;
const dhGio=t=>L(`${ch(dhSo(t))} giờ${t%60?' rưỡi':''}`,t%60?`half past ${en(dhSo(t))}`:`${en(dhSo(t))} o’clock`);
const dhChu=t=>U(`${dhSo(t)} giờ${t%60?' rưỡi':''}`,t%60?`half past ${dhSo(t)}`:`${dhSo(t)} o’clock`);
const dhLau=d=>L(d==30?'nửa tiếng':`${ch(d/60|0)} tiếng${d%60?' rưỡi':''}`,d==30?'half an hour':d%60?`${en(d/60|0)} and a half hours`:E(d/60,'hour'));
const dhLauChu=d=>d==30?U('nửa tiếng','half an hour'):U(`${d/60|0} tiếng${d%60?' rưỡi':''}`,d%60?`${d/60|0} and a half hours`:`${d/60} hour${d==60?'':'s'}`);
const dhBuoi=t=>t<660?U('Buổi sáng','Morning'):t<780?U('Buổi trưa','Midday'):t<1080?U('Buổi chiều','Afternoon'):U('Buổi tối','Evening');
const DH_CHO={60:['Chờ một tiếng','Wait one hour'],30:['Chờ nửa tiếng','Wait half an hour']};
// Bánh của màn này là bánh mì: ủ cho bột nở rồi nướng thì mất một tới ba tiếng, như ngoài đời
const dhCk=j=>({t:'bread',f:0,c:[5,2,7,0][j%4],face:0,hat:'',tops:[]});
const DH_ICO='<svg class="dhic" viewBox="-12 -12 24 24" aria-hidden="true"><circle r="10" fill="#fffdf4" stroke="#4a3526" stroke-width="2.4"/><path d="M0-6V0L4 3" fill="none" stroke="#4a3526" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const DH_MOON='<svg class="dhmo" viewBox="0 0 100 100" aria-hidden="true"><path d="M68 12A42 42 0 1 0 88 62 34 34 0 0 1 68 12Z" fill="#ffe27a"/></svg>';

// Mặt đồng hồ. Hai kim là hai nhóm quay bằng CSS quanh tâm; góc cộng dồn theo phút (kim ngắn nửa độ một phút, kim dài sáu độ một phút)
// nên lúc giờ trôi kim luôn quay xuôi chiều, không bao giờ giật lùi.
const dhXY=(n,r)=>[+(r*Math.sin(n*Math.PI/6)).toFixed(1),+(-r*Math.cos(n*Math.PI/6)).toFixed(1)];
const dhMat=(t,cls='')=>`<svg class="dhk${cls?' '+cls:''}" viewBox="-60 -60 120 120" aria-hidden="true"><circle r="59" fill="#c9742a"/><circle r="56" fill="#f0a44b"/><circle r="49" fill="#fffdf4"/>${rep(60,i=>{if(i%5==0)return'';const[x,y]=dhXY(i/5,46.2);return`<circle cx="${x}" cy="${y}" r=".8" fill="#d8c6a6"/>`})}${rep(12,i=>{const[x,y]=dhXY(i+1,40);return`<text class="dhn" data-n="${i+1}" x="${x}" y="${+(y+4.6).toFixed(1)}">${i+1}</text>`})}<g class="dhm" style="transform:rotate(${t*6}deg)"><path d="M0 7V-30"/></g><g class="dhg" style="transform:rotate(${t*.5}deg)"><path d="M0 6V-20"/></g><circle r="5.5" fill="#4a3526"/><circle r="2" fill="#fffdf4"/></svg>`;
// Đồng hồ treo tường của màn (#dc). nhan: hiện chữ đọc giờ bên dưới (màn 1); tit: dòng chữ bên trên
const dhTuong=(t,nhan,tit)=>`<div class="dhc" id="dc">${tit?`<h3>${tit}</h3>`:''}<div class="dhcw">${dhMat(t)}</div>${nhan?`<p class="dhl" id="dl">${dhChu(t)}</p>`:''}</div>`;
// Ô cửa sổ nhìn ra trời: mặt trời mọc lúc năm giờ sáng, lặn lúc bảy giờ tối; nho: bản nhỏ trong tấm hình kể lại, không có chữ
const dhTroiK=t=>t<315||t>=1125?'nt':t<420?'dw':t<960?'dy':'ev';
const dhTroiP=t=>Math.max(0,Math.min(1,(t-300)/840));
const dhTroiH=(t,nho)=>{const p=dhTroiP(t);const o=`<div class="dhy"${nho?'':' id="dy"'} data-k="${dhTroiK(t)}" aria-hidden="true"><i class="dhsn" style="--p:${p.toFixed(3)};--a:${Math.sin(Math.PI*p).toFixed(3)};opacity:${t<300||t>1140?0:1}">${DAT_SUN}</i>${DH_MOON}<i class="dhhl"></i></div>`;return nho?o:`<div class="dhyw">${o}<b id="db">${dhBuoi(t)}</b></div>`};
function dhTroi(t){const y=$('#dy');if(!y)return;const p=dhTroiP(t),s=$('.dhsn',y),c=$('#db');y.dataset.k=dhTroiK(t);s.style.setProperty('--p',p.toFixed(3));s.style.setProperty('--a',Math.sin(Math.PI*p).toFixed(3));s.style.opacity=t<300||t>1140?0:1;if(c)c.textContent=dhBuoi(t)}
// Cho đồng hồ treo tường (và ô trời) chỉ giờ t. lau: số mili giây kim quay một mạch (lúc giờ trôi nhanh); không có thì quay một nhịp ngắn
function dhDat(t,lau){const c=$('#dc'),w=$('.dhw');if(!c||!w)return;c.classList.toggle('run',!!lau);w.classList.toggle('run',!!lau);if(lau){c.style.setProperty('--lau',lau+'ms');w.style.setProperty('--lau',lau+'ms')}
 $('.dhg',c).style.transform=`rotate(${t*.5}deg)`;$('.dhm',c).style.transform=`rotate(${t*6}deg)`;const l=$('#dl');if(l)l.textContent=dhChu(t);dhTroi(t)}
// Làm sáng một số trên mặt đồng hồ treo tường (0: tắt hết)
const dhSang=n=>$$('#dc .dhn').forEach(e=>e.classList.toggle('on',+e.dataset.n==n));
// Cửa tiệm có tấm biển lật, hai bạn chờ ngoài cửa
const dhBien=mo=>mo?U('Mở cửa','Open'):U('Đóng cửa','Closed');
const dhCua=(mo,fr)=>`<div class="dhd${mo?' mo':''}" id="dd"><i class="dhaw"></i><div class="dhtg"><i class="dhin"></i><div class="dhdr"><i class="dhwn"></i><i class="dhkn"></i></div></div><span class="dhb" id="dbn">${dhBien(mo)}</span>${fr?`<div class="dhfr" id="dfr">${fr.map(f=>pal(f,1)).join('')}</div>`:''}</div>`;
function dhCuaDat(mo){const d=$('#dd');if(!d)return;d.classList.toggle('mo',!!mo);$('#dbn').textContent=dhBien(mo)}
// Tờ ghi giờ phải làm. hinh: kèm một mặt đồng hồ nhỏ chỉ đúng giờ đó (màn 1, để bé so hai đồng hồ)
const dhGhi=(tit,t,hinh,them='')=>`<div class="card dhgh"><h3>${tit}</h3>${hinh?dhMat(t,'dhmn'):''}<b>${dhChu(t)}</b>${them}</div>`;
// Các ô thời gian: một ô tròn là một tiếng, nửa ô là nửa tiếng. da: số phút đã sáng
const dhO=(d,da=0)=>`<div class="dhch" id="dch" aria-hidden="true">${rep(Math.ceil(d/60),i=>`<i class="dhcp${d-i*60<60?' nua':''}" style="--v:${Math.max(0,Math.min(60,da-i*60))}"></i>`)}</div>`;
const dhODat=da=>$$('#dch .dhcp').forEach((e,i)=>e.style.setProperty('--v',Math.max(0,Math.min(60,da-i*60))));
const dhKhung=(ng,i,cls='')=>{frame(ng.lv==4?5:4,i,bakery);$('.play').classList.add('dh',...cls.split(' ').filter(Boolean));return{stage:$('.stage'),foot:$('.foot'),miss(){ng.bad++}}};

// Ba đáp án cách nhau một bước, đáp án đúng nằm ở chỗ bất kì; min: số nhỏ nhất được phép
const dhBa=(ans,b,min=-1e9)=>{const k=any([0,1,2].filter(i=>ans-i*b>=min));return[0,1,2].map(i=>ans+(i-k)*b)};
// Chữ trên nút đáp án: kieu 'g' là giờ trên đồng hồ, 'l' là bao lâu
const dhNhan=(v,kieu)=>kieu=='g'?(v%60?U(`${dhSo(v)}<small>giờ rưỡi</small>`,`<small>half past</small>${dhSo(v)}`):`${dhSo(v)}<small>${U('giờ','o’clock')}</small>`)
 :v==30?`<small>${U('nửa tiếng','half an hour')}</small>`:v%60?`${v/60|0}<small>${U('tiếng rưỡi','and a half hours')}</small>`:`${v/60}<small>${U('tiếng',v==60?'hour':'hours')}</small>`;
function dhChon(R,ng,vals,ans,kieu,onNo,onYes){
 R.foot.innerHTML=`<div class="opts">${vals.map(v=>`<button class="opt dho" data-v="${v}">${dhNhan(v,kieu)}</button>`).join('')}</div>`;
 $$('.opt',R.foot).forEach(x=>x.onclick=()=>{if(+x.dataset.v==ans){$$('.opt',R.foot).forEach(y=>y.onclick=null);x.classList.add('yes');ng.dem=(ng.dem||0)+1;onYes()}else{x.classList.add('out');ng.bad++;onNo(+x.dataset.v)}});
}
// Đếm thêm từng bước cho bé nghe sau khi chọn sai: mỗi bước một ô thời gian sáng lên, số mà kim ngắn sẽ chỉ cũng sáng lên.
// doc 'g': đọc giờ ("chín giờ, mười giờ"); 'l': đọc quãng ("một tiếng, hai tiếng"). moi(u): việc thêm ở mỗi bước
async function dhDem(R,ng,t,d,doc,moi){const k=ng.dem=(ng.dem||0)+1,b=ng.b;await wait(1300);
 for(let i=1;i*b<=d;i++){if(!R.stage.isConnected||ng.dem!=k)return;const u=t+i*b;dhODat(i*b);dhSang(u%60?0:dhSo(u));moi?.(u);snd.pop(i);say(doc=='g'?dhGio(u):dhLau(i*b),true);await wait(950)}}
// Bé bấm cho giờ trôi từng bước, tới đúng giờ thì bấm việc cần làm.
// o: t (giờ đang chỉ), dich (giờ phải làm), viec (chữ trên nút), moi(t) (vẽ lại sau mỗi bước), buoc(t) (đọc sau mỗi bước),
//    toi(t) (màn 1: tới giờ rồi mà bé còn bấm chờ), som(t), tre(t) (lời nhắc), lai() (làm lại bước này), xong(),
//    loi() (lời dặn của bước này: sau một câu nhắc sớm mà bé bấm chờ thì khung lời trở lại lời dặn, kẻo còn ghi giờ cũ)
function dhCho(R,ng,o){
 let t=o.t,lock=false,lech=false;const b=ng.b,who=DH_THO,ms=W3.calm()?160:820;
 R.foot.innerHTML=`<button class="big wt" id="dw">${DH_ICO}${b==60?U('Chờ 1 tiếng','Wait 1 hour'):U('Chờ nửa tiếng','Wait half an hour')}</button><button class="big pk" id="da">${o.viec}</button>`;
 $('#dw').onclick=()=>{if(lock)return;
  if(ng.lv==1&&t>=o.dich){snd.no();shake($('#da'));return tell(who,o.toi(t))}
  if(lech&&o.loi){lech=false;hush();tell(who,o.loi(),0,true)}
  lock=true;t+=b;snd.pop((t-o.t)/b);dhDat(t);o.moi?.(t);
  setTimeout(()=>{if(!R.stage.isConnected)return;
   if(t>o.dich){ng.bad++;snd.no();tell(who,o.tre(t));R.foot.innerHTML=`<button class="big" id="tl">${U('Thử lại','Try again')}</button>`;$('#tl').onclick=()=>{hush();o.lai()};return}
   lock=false;o.buoc?.(t)},ms)};
 $('#da').onclick=()=>{if(lock)return;
  if(t<o.dich){ng.bad++;snd.no();shake($('#da'));lech=true;return tell(who,o.som(t))}
  lock=true;o.xong(t)};
}

// Lên lịch một ngày. Các quãng được chọn sao cho: màn 1 và 2 chỉ có giờ đúng, màn 2 không đi qua mười hai giờ;
// màn 3 mở cửa, hẹn và đóng cửa đều vào giờ rưỡi; màn 4 bạn hẹn quay lại sau mười hai giờ trưa. ep: ép sẵn vài số (bài thử)
function dhNgay(lv,ep){
 const r=(k,a)=>deal('dh'+lv+k,a),b=lv>2?30:60;let mo,dau,nuong,ghe,sau=0,hen,dong,con;
 if(lv==1){mo=r('o',[7,8,9])*60;dau=mo-120;nuong=r('n',[60,120]);ghe=mo+nuong;hen=r('h',[14,15])*60;con=r('c',[120,180]);dong=hen+con}
 else if(lv==2){mo=r('o',[7,8])*60;dau=mo-r('d',[60,120]);nuong=r('n',[120,180]);ghe=mo+nuong;sau=ghe>=660?60:r('s',[60,120]);hen=ghe+sau;dong=r('g',[16,17])*60;con=r('c',[120,180])}
 else if(lv==3){mo=r('o',[390,450,510]);dau=mo-r('d',[60,90]);nuong=r('n',[60,90]);ghe=mo+nuong;hen=r('h',[810,870]);dong=r('g',[990,1050]);con=r('c',[60,90])}
 else{mo=r('o',[420,450,480]);dau=mo-r('d',[60,90]);nuong=r('n',[90,120,150]);ghe=r('e',[660,690]);sau=r('s',[90,120]);hen=ghe+sau;dong=r('g',[1020,1050]);con=r('c',[90,120])}
 const ng={lv,b,mo,dau,nuong,ghe,sau,hen,dong,con,so:r('b',[2,3,4]),fr:mix([1,2,3,4,5,6,7,8]).slice(0,2),bad:0,...ep};ng.chieu=ng.dong-ng.con;return ng;
}
function dhStart(lv,ep){
 if(!S.fin.begun)return opening(()=>dhStart(lv,ep));
 if(!Shop.ready())return hetBot(()=>dhStart(lv,ep));
 hush();cur=null;dhMo(dhNgay(lv,ep));
}
// 1. Mở cửa: đọc đồng hồ lúc sáng sớm, rồi cho giờ trôi tới giờ mở cửa. lai: làm lại sau khi để quá giờ (không hỏi đọc giờ nữa)
function dhMo(ng,lai){
 const R=dhKhung(ng,0),who=DH_THO,{dau,mo,b,lv}=ng,nua=dau%60>0,h=dhSo(dau);
 R.stage.innerHTML=`<div class="dhw">${dhTuong(dau,lv==1)}<div class="dhs">${dhTroiH(dau)}<div class="dhv">${dhCua(0,ng.fr)}${dhGhi(U('Mở cửa lúc','We open at'),mo,lv==1)}</div></div></div>`;
 fit(1.4);
 const loi=()=>L(`Tiệm mình mở cửa lúc ${dhGio(mo)}. Bé bấm nút ${DH_CHO[b][0]}, tới ${dhGio(mo)} thì bấm Mở cửa nhé!`,`Our bakery opens at ${dhGio(mo)}. Press ${DH_CHO[b][1]}, and when it is ${dhGio(mo)}, press Open!`);
 const cho=()=>{tell(who,loi());
  dhCho(R,ng,{t:dau,dich:mo,viec:U('Mở cửa','Open'),loi,
   moi:t=>{if(t>=mo)$('#dfr')?.classList.add('co')},
   buoc:t=>{if(lv==1)say(dhGio(t),true)},
   toi:t=>L(`${dhGio(t)} rồi! Tới giờ mở cửa rồi. Bé bấm nút Mở cửa nhé!`,`It is ${dhGio(t)}! Time to open. Press Open!`),
   som:t=>L(`Chưa tới giờ đâu. Bây giờ mới là ${dhGio(t)}. Tiệm mở cửa lúc ${dhGio(mo)} cơ. Bé chờ thêm nhé!`,`Not yet. It is only ${dhGio(t)}. We open at ${dhGio(mo)}. Please wait a little longer!`),
   tre:t=>L(`Ôi, ${dhGio(t)} rồi! Các bạn chờ ngoài cửa lâu quá. Tiệm mở cửa lúc ${dhGio(mo)} cơ. Mình thử lại nhé!`,`Oh no, it is ${dhGio(t)} already! Our friends have waited too long. We open at ${dhGio(mo)}. Let us try again!`),
   lai:()=>dhMo(ng,1),
   xong:()=>{dhCuaDat(1);$('#dfr')?.classList.add('co');datOk(who,L(`Đúng ${dhGio(mo)} rồi! Tiệm mở cửa đón các bạn.`,`It is ${dhGio(mo)} exactly! The bakery is open for our friends.`),'',()=>dhNuong(ng))}})};
 if(lai)return cho();
 const nhan=$('#dl');if(nhan)nhan.style.visibility='hidden';
 tell(who,lv==1?L('Chào buổi sáng! Hôm nay bé trông tiệm cả ngày nhé. Kim ngắn màu đỏ chỉ số mấy thì là mấy giờ. Bây giờ là mấy giờ?','Good morning! You are looking after the bakery all day today. The short red hand points to the hour. What time is it now?')
  :nua?L('Chào buổi sáng! Kim dài chỉ số sáu là rưỡi. Bé nhìn đồng hồ xem bây giờ là mấy giờ?','Good morning! When the long hand points to six, it is half past. Look at the clock. What time is it now?')
  :L('Chào buổi sáng! Bé nhìn đồng hồ xem bây giờ là mấy giờ?','Good morning! Look at the clock. What time is it now?'));
 dhChon(R,ng,dhBa(dau,b),dau,'g',()=>{snd.no();const c=$('#dc');c.classList.remove('chi');void c.offsetWidth;c.classList.add('chi');if(!nua)dhSang(h);
   tell(who,nua?L('Kim dài chỉ số sáu là rưỡi. Kim ngắn vừa đi qua số nào thì là giờ đó.','When the long hand points to six, it is half past. The hour is the number the short hand has just passed.'):L('Bé nhìn kim ngắn màu đỏ nhé. Kim ngắn chỉ số nào thì là giờ đó.','Look at the short red hand. The number it points to is the hour.'))},
  ()=>{dhSang(nua?0:h);if(nhan)nhan.style.visibility='';datOk(who,nua?L(`Đúng rồi! Kim ngắn vừa qua số ${ch(h)}, kim dài chỉ số sáu: ${dhGio(dau)}.`,`That’s right! The short hand has just passed ${en(h)}, and the long hand points to six: ${dhGio(dau)}.`):L(`Đúng rồi! Kim ngắn chỉ số ${ch(h)}, kim dài chỉ số mười hai: ${dhGio(dau)}.`,`That’s right! The short hand points to ${en(h)}, and the long hand points to twelve: ${dhGio(dau)}.`),'',()=>{dhSang(0);cho()})});
}
// 2. Nướng bánh: cho bánh vào lò, (màn 2 và 4) đoán trước mấy giờ bánh chín, rồi cho giờ trôi đủ quãng nướng mới lấy bánh ra
function dhNuong(ng,lai){
 const R=dhKhung(ng,1),who=DH_THO,{mo,nuong,b,lv,so}=ng,xong=mo+nuong,doan=lv==2||lv==4;
 R.stage.innerHTML=`<div class="dhw">${dhTuong(mo,lv==1)}<div class="dhs">${dhTroiH(mo)}<div class="dhv"><div class="dhcl"><div class="dhov" id="dov">${ovenPic(0)}</div><div class="dhct" id="dct">${rep(so,j=>`<span class="tok">${cake(dhCk(j))}</span>`)}</div></div><div class="card dhgh"><h3>${U('Ủ và nướng','Rise and bake')}</h3><b>${dhLauChu(nuong)}</b>${dhO(nuong)}</div></div></div></div>`;
 fit(1.4);
 const batLo=()=>{$('#dov').innerHTML=ovenIn(dhCk(0),1);$('#dct').innerHTML=''};
 const loi=()=>doan?L(`Bé bấm nút ${DH_CHO[b][0]}, tới ${dhGio(xong)} thì bấm Lấy bánh ra nhé!`,`Press ${DH_CHO[b][1]}, and when it is ${dhGio(xong)}, press Take it out!`)
   :L(`Bánh mì phải ủ cho bột nở rồi mới nướng, hết ${dhLau(nuong)}. Mỗi lần bé bấm nút ${DH_CHO[b][0]} là ${b==60?'một ô':'nửa ô'} sáng lên. Sáng hết thì bấm Lấy bánh ra nhé!`,`Bread has to rise first and then bake. That takes ${dhLau(nuong)}. Each time you press ${DH_CHO[b][1]}, ${b==60?'one circle':'half a circle'} lights up. When they are all lit, press Take it out!`);
 const cho=()=>{tell(who,loi());
  dhCho(R,ng,{t:mo,dich:xong,viec:U('Lấy bánh ra','Take it out'),loi,
   moi:t=>dhODat(t-mo),
   buoc:t=>say(dhLau(t-mo),true),
   toi:()=>L(`Đủ ${dhLau(nuong)} rồi, bánh mì chín rồi đó! Bé bấm nút Lấy bánh ra nhé!`,`That is ${dhLau(nuong)}, and the bread is ready! Press Take it out!`),
   som:t=>t>mo?L(`Bánh mì chưa chín đâu. Mới được ${dhLau(t-mo)} thôi, phải đủ ${dhLau(nuong)} cơ. Bé chờ thêm nhé!`,`The bread is not ready yet. It has had only ${dhLau(t-mo)}, and it needs ${dhLau(nuong)}. Please wait a little longer!`)
    :L(`Bánh mì vừa mới vào lò thôi, chưa chín đâu. Phải đủ ${dhLau(nuong)} cơ. Bé chờ thêm nhé!`,`The bread has only just gone in, so it is not ready yet. It needs ${dhLau(nuong)}. Please wait a little longer!`),
   tre:t=>L(`Ôi, bánh mì ở trong lò tới ${dhLau(t-mo)} rồi! Để lâu quá thì bánh cháy mất. Bánh chỉ cần ${dhLau(nuong)} thôi. Mình thử lại nhé!`,`Oh no, the bread has been in for ${dhLau(t-mo)}! Bread burns if it stays in too long. It only needs ${dhLau(nuong)}. Let us try again!`),
   lai:()=>dhNuong(ng,1),
   xong:()=>{$('#dov').innerHTML=ovenPic(0);$('#dct').innerHTML=rep(so,j=>`<span class="tok pop">${cake(dhCk(j))}</span>`);
    datOk(who,L(`Bánh mì chín thơm rồi! Ủ và nướng hết ${dhLau(nuong)}, từ ${dhGio(mo)} tới ${dhGio(xong)}.`,`The bread is ready and smells lovely! It took ${dhLau(nuong)}, from ${dhGio(mo)} to ${dhGio(xong)}.`),b==60&&!doan?`${dhSo(mo)} + ${nuong/60} = ${dhSo(xong)}`:'',()=>dhHen(ng))}})};
 if(lai){batLo();return cho()}
 const hoi=()=>{tell(who,L(`Bây giờ là ${dhGio(mo)}. Bánh mì ủ rồi nướng hết ${dhLau(nuong)}. Mấy giờ thì bánh chín?`,`It is ${dhGio(mo)} now. The bread takes ${dhLau(nuong)} to rise and bake. What time will it be ready?`));
  dhChon(R,ng,dhBa(xong,b),xong,'g',()=>{snd.no();tell(who,L(`Mình đếm thêm từ ${dhGio(mo)} nhé!`,`Let us count on from ${dhGio(mo)}!`));dhDem(R,ng,mo,nuong,'g')},
   ()=>{dhODat(0);dhSang(0);datOk(who,L(`Đúng rồi! Từ ${dhGio(mo)}, thêm ${dhLau(nuong)} là ${dhGio(xong)}.`,`That’s right! ${dhLau(nuong)} after ${dhGio(mo)} is ${dhGio(xong)}.`),b==60?`${dhSo(mo)} + ${nuong/60} = ${dhSo(xong)}`:'',cho)})};
 tell(who,L(`Mình làm ${ch(so)} ổ bánh mì cho các bạn nhé! Bé bấm Cho bánh vào lò.`,`Let us make ${E(so,'loaf','loaves')} of bread for our friends! Press Put the bread in the oven.`));
 R.foot.innerHTML=`<button class="big pk" id="vl">${U('Cho bánh vào lò','Put the bread in the oven')}</button>`;
 $('#vl').onclick=()=>{snd.pop(3);batLo();doan?hoi():cho()};
}
// 3. Hẹn giờ: bạn nói giờ quay lại lấy bánh (màn 2 và 4: nói còn bao lâu nữa), bé chỉnh đồng hồ hẹn bằng giấy.
// Chạm vào số là kim ngắn chỉ số đó; hai màn sau có thêm hai nút "giờ đúng" và "rưỡi" cho kim dài. Chỉnh đúng thì giờ trôi tới lúc hẹn.
function dhHen(ng){
 const R=dhKhung(ng,2),{ghe,sau,hen,b,so}=ng,A=ng.fr[0],tinh=sau>0,nua=b==30,hh=dhSo(hen);let gio=0,ruoi=0,lock=false,goc=0,sai=0;
 R.stage.innerHTML=`<div class="dhw set"><div class="dhbn">${dhTuong(ghe,0,U('Bây giờ','Now'))}${tinh?dhO(sau):''}<div class="dhct">${rep(so,j=>`<span class="tok">${cake(dhCk(j))}</span>`)}</div></div>
<div class="dhp chua" id="dp"><h3>${U('Đồng hồ hẹn','Pick-up clock')}</h3><div class="dhpw">${dhMat(0,'giay')}${rep(12,i=>{const n=i+1,a=n*Math.PI/6;return`<button class="dhsb" data-n="${n}" style="left:${(50+31.3*Math.sin(a)).toFixed(1)}%;top:${(50-31.3*Math.cos(a)).toFixed(1)}%" aria-label="${U('Số','Number')} ${n}"></button>`})}</div>${nua?`<div class="dhr"><button class="dht on" data-r="0">${dhMat(0)}${U('giờ đúng','o’clock')}</button><button class="dht" data-r="1">${dhMat(30)}${U('rưỡi','half past')}</button></div>`:''}</div></div>`;
 const giay=$('#dp'),ve=()=>{const a=(gio%12)*30+(ruoi?15:0);goc+=((a-goc)%360+540)%360-180;$('.dhpw .dhg',giay).style.transform=`rotate(${goc}deg)`;$('.dhpw .dhm',giay).style.transform=`rotate(${ruoi?180:0}deg)`;
  giay.classList.toggle('chua',!gio);$$('.dhsb',giay).forEach(e=>e.classList.toggle('on',+e.dataset.n==gio));$$('.dht',giay).forEach(e=>e.classList.toggle('on',+e.dataset.r==ruoi))};
 $$('.dhsb',giay).forEach(e=>e.onclick=()=>{if(lock)return;gio=+e.dataset.n;snd.pop(gio);ve();say(num(gio),true)});
 $$('.dht',giay).forEach(e=>e.onclick=()=>{if(lock)return;ruoi=+e.dataset.r;snd.pop(2);ve();say(ruoi?L('rưỡi','half past'):L('giờ đúng','o’clock'),true)});
 tell(A,tinh?L(`Chào bé! Bây giờ là ${dhGio(ghe)}. ${dhLau(sau)} nữa mình quay lại lấy bánh. Lúc đó là mấy giờ? Bé chỉnh đồng hồ hẹn rồi bấm Xong nhé!`,`Hello! It is ${dhGio(ghe)} now. I will come back for the bread in ${dhLau(sau)}. What time will that be? Set the pick-up clock, then press Done!`)
  :nua?L(`Chào bé! Bé giữ bánh giúp mình, ${dhGio(hen)} mình quay lại lấy nhé. Bé chạm vào số của giờ, chọn giờ đúng hay rưỡi, rồi bấm Xong nhé!`,`Hello! Please keep my bread for me. I will come back at ${dhGio(hen)}. Tap the hour, choose o’clock or half past, then press Done!`)
  :L(`Chào bé! Bé giữ bánh giúp mình, ${dhGio(hen)} mình quay lại lấy nhé. Bé chạm vào số mà kim ngắn phải chỉ, rồi bấm Xong nhé!`,`Hello! Please keep my bread for me. I will come back at ${dhGio(hen)}. Tap the number the short hand should point to, then press Done!`),1);
 fit(1.4);
 const cach=`${ch(hh)}${hen%60?', rồi chọn rưỡi':nua?', rồi chọn giờ đúng':''}`,cachE=`${en(hh)}${hen%60?', then choose half past':nua?', then choose o’clock':''}`;
 doneBtn(R,()=>{if(lock)return;
  if(!gio){snd.no();shake($('.dhpw'));return tell(A,L('Bé chạm vào một số trên đồng hồ hẹn trước nhé!','Tap a number on the pick-up clock first!'))}
  const dat=(gio%12)*60+(ruoi?30:0);
  if(dat!=hen%720){ng.bad++;sai++;snd.no();shake($('.dhpw'));
   if(!tinh)return tell(A,L(`Đồng hồ hẹn đang chỉ ${dhGio(dat)}. Mình hẹn ${dhGio(hen)} cơ. Bé chạm số ${cach} nhé!`,`The pick-up clock shows ${dhGio(dat)}. I said ${dhGio(hen)}. Tap ${cachE}!`));
   if(sai>1)return tell(A,L(`${dhLau(sau)} sau ${dhGio(ghe)} là ${dhGio(hen)}. Bé chạm số ${cach} nhé!`,`${dhLau(sau)} after ${dhGio(ghe)} is ${dhGio(hen)}. Tap ${cachE}!`));
   tell(A,L(`Đồng hồ hẹn đang chỉ ${dhGio(dat)}, chưa đúng rồi. Bây giờ là ${dhGio(ghe)}. Mình đếm thêm ${dhLau(sau)} nhé!`,`The pick-up clock shows ${dhGio(dat)}. That is not it yet. It is ${dhGio(ghe)} now. Let us count on ${dhLau(sau)}!`));return void dhDem(R,ng,ghe,sau,'g')}
  lock=true;ng.dem=(ng.dem||0)+1;snd.good();hush();R.foot.innerHTML='';dhSang(0);if(tinh)dhODat(sau);
  const lau=W3.calm()?0:Math.max(900,Math.min(2600,(hen-ghe)*7));dhDat(hen,lau);
  setTimeout(()=>{if(!R.stage.isConnected)return;
   datOk(A,L(`Đúng ${dhGio(hen)} rồi, mình tới lấy bánh đây! Hai đồng hồ chỉ giống nhau rồi kìa. Mình gửi bé ${kv(DAT_GIA*so)} cho ${ch(so)} ổ bánh mì. Cảm ơn bé!`,`It is ${dhGio(hen)} exactly, and here I am for my bread! Look, the two clocks show the same time. Here is ${ke(DAT_GIA*so)} for the ${E(so,'loaf','loaves')}. Thank you!`),tinh&&b==60?`${dhSo(ghe)} + ${sau/60} = ${hh}`:'',()=>dhDong(ng))},lau+(W3.calm()?350:500))});
}
// 4. Đóng cửa: (màn 2 và 4) nhìn đồng hồ xem còn bao lâu nữa, rồi cho giờ trôi tới giờ đóng cửa
function dhDong(ng,lai){
 const R=dhKhung(ng,3),who=DH_THO,{chieu,dong,con,b,lv}=ng,hoi=lv==2||lv==4;
 R.stage.innerHTML=`<div class="dhw">${dhTuong(chieu,lv==1)}<div class="dhs">${dhTroiH(chieu)}<div class="dhv">${dhCua(1)}${dhGhi(U('Đóng cửa lúc','We close at'),dong,lv==1,hoi?dhO(con):'')}</div></div></div>`;
 fit(1.4);
 if(hoi&&!lai)$('#dch')?.classList.add('kin');   // chưa đáp thì chưa cho thấy mấy ô, kẻo lộ đáp án
 const lo=()=>$('#dch')?.classList.remove('kin');
 const cho=()=>{if(hoi){lo();dhODat(con)}dhSang(0);
  const loi=()=>L(`${hoi?'':'Buổi chiều rồi. '}Tiệm mình đóng cửa lúc ${dhGio(dong)}. Bé bấm nút ${DH_CHO[b][0]}, tới ${dhGio(dong)} thì bấm Đóng cửa nhé!`,`${hoi?'':'It is the afternoon. '}Our bakery closes at ${dhGio(dong)}. Press ${DH_CHO[b][1]}, and when it is ${dhGio(dong)}, press Close!`);
  tell(who,loi());
  dhCho(R,ng,{t:chieu,dich:dong,viec:U('Đóng cửa','Close'),loi,
   moi:t=>{if(hoi)dhODat(dong-t)},
   buoc:t=>{if(lv==1)say(dhGio(t),true)},
   toi:t=>L(`${dhGio(t)} rồi! Tới giờ đóng cửa rồi. Bé bấm nút Đóng cửa nhé!`,`It is ${dhGio(t)}! Time to close. Press Close!`),
   som:t=>L(`Chưa tới giờ đâu. Bây giờ mới là ${dhGio(t)}. Tiệm đóng cửa lúc ${dhGio(dong)} cơ. Bé chờ thêm nhé!`,`Not yet. It is only ${dhGio(t)}. We close at ${dhGio(dong)}. Please wait a little longer!`),
   tre:t=>L(`Ôi, ${dhGio(t)} rồi! Quá giờ đóng cửa mất rồi. Tiệm đóng cửa lúc ${dhGio(dong)} cơ. Mình thử lại nhé!`,`Oh no, it is ${dhGio(t)} already! That is past closing time. We close at ${dhGio(dong)}. Let us try again!`),
   lai:()=>dhDong(ng,1),
   xong:()=>{dhCuaDat(0);snd.good();hush();R.foot.innerHTML='';setTimeout(()=>{if(R.stage.isConnected)dhKe(ng)},W3.calm()?350:1000)}})};
 if(lai||!hoi)return cho();
 tell(who,L(`Buổi chiều rồi. Tiệm mình đóng cửa lúc ${dhGio(dong)}. Bé nhìn đồng hồ xem còn bao lâu nữa thì tới giờ đóng cửa?`,`It is the afternoon. Our bakery closes at ${dhGio(dong)}. Look at the clock. How long is it until closing time?`));
 dhChon(R,ng,dhBa(con,b,b),con,'l',()=>{snd.no();tell(who,L(`Bây giờ là ${dhGio(chieu)}. Mình đếm tới ${dhGio(dong)} nhé!`,`It is ${dhGio(chieu)} now. Let us count on to ${dhGio(dong)}!`));dhDem(R,ng,chieu,con,'l',u=>$$('#dch .dhcp')[Math.ceil((u-chieu)/60)-1]?.classList.add('ro'))},
  ()=>{lo();dhODat(con);dhSang(0);datOk(who,L(`Đúng rồi! Từ ${dhGio(chieu)} tới ${dhGio(dong)} là ${dhLau(con)}.`,`That’s right! From ${dhGio(chieu)} to ${dhGio(dong)} is ${dhLau(con)}.`),b==60?`${dhSo(dong)} − ${dhSo(chieu)} = ${con/60}`:'',cho)});
}
// 5. Kể lại một ngày: ba tấm hình, mỗi tấm một đồng hồ. Màn 4: ba tấm bị xáo, bé chạm theo thứ tự từ sáng tới chiều.
function dhKe(ng){
 const xep=ng.lv==4,R=dhKhung(ng,xep?4:3),who=DH_THO,chin=ng.mo+ng.nuong;
 const viec=[[ng.mo,U('Mở cửa','We open')],[chin,U('Bánh chín','Bread ready')],[ng.dong,U('Đóng cửa','We close')]];
 const tam=(i,tag)=>`<${tag} class="card dhkc" data-i="${i}">${dhMat(viec[i][0])}${dhTroiH(viec[i][0],1)}<h3>${viec[i][1]}</h3><b>${dhChu(viec[i][0])}</b></${tag}>`;
 const keLai=L(`Tiệm mở cửa lúc ${dhGio(ng.mo)}, bánh chín lúc ${dhGio(chin)}, đóng cửa lúc ${dhGio(ng.dong)}.`,`We opened at ${dhGio(ng.mo)}, the bread was ready at ${dhGio(chin)}, and we closed at ${dhGio(ng.dong)}.`);
 const het=t=>datOk(who,t,'',()=>dhXong(ng),U('Đếm tiền','Count the money'));
 if(!xep){R.stage.innerHTML=`<div class="dhke">${[0,1,2].map(i=>tam(i,'div')).join('')}</div>`;fit(1.4);
  return het(L(`Đóng cửa đúng giờ rồi! ${keLai} Bé xem đồng hồ giỏi quá!`,`We closed right on time! ${keLai} You read the clock so well!`))}
 let xao=mix([0,1,2]);if(xao.join('')=='012')xao=[1,0,2];let k=0;
 R.stage.innerHTML=`<div class="dhke">${xao.map(i=>tam(i,'button')).join('')}</div>`;fit(1.4);R.foot.innerHTML='';
 tell(who,L('Đóng cửa đúng giờ rồi! Hôm nay tiệm làm ba việc. Việc nào trước, việc nào sau? Bé chạm vào ba tấm hình theo thứ tự từ sáng tới chiều nhé!','We closed right on time! We did three things today. Which came first, and which came next? Tap the three pictures in order, from morning to afternoon!'));
 $$('.dhkc').forEach(e=>e.onclick=()=>{const i=+e.dataset.i;if(e.classList.contains('ok'))return;
  if(i!=k){ng.bad++;snd.no();shake(e);return tell(who,k?L('Mở cửa xong thì mình làm gì? Bánh phải chín rồi mới tới giờ đóng cửa.','What did we do after opening? The bread was ready before closing time.'):L('Buổi sáng mình làm gì đầu tiên? Bé tìm tấm có mặt trời vừa mọc nhé!','What did we do first in the morning? Find the picture where the sun is just coming up!'))}
  k++;e.classList.add('ok');e.insertAdjacentHTML('beforeend',`<em>${k}</em>`);snd.pop(k);say(num(k),true);
  if(k==3){const w=$('.dhke');[0,1,2].forEach(j=>w.append($(`.dhkc[data-i="${j}"]`,w)));setTimeout(()=>{if(R.stage.isConnected)het(L(`Đúng rồi! ${keLai}`,`That’s right! ${keLai}`))},W3.calm()?300:800)}});
}
// Đóng cửa xong mới đếm tiền và trừ bột (bé rời màn giữa chừng thì không mất gì)
function dhXong(ng){
 if(ng.xong)return;ng.xong=true;hush();
 const who=ng.fr[0],e=donTinh(ng.so,'bread'),F=S.fin;S.done[DH_S+'-'+ng.lv]=1;Store.save();
 frame(1,1,bakery);$('.play').classList.add('dh');snd.win();confetti();
 tell(who,L(`Một ngày ở tiệm xong rồi! Bé xem đồng hồ giỏi quá! ${donLoi(e)}`,`A whole day at the bakery is done! You read the clock so well! ${donLoi(e)}`),1);
 $('.stage').innerHTML=`<div class="end e2 ode dhe"><div class="c pop dhec">${DH_MOON.replace('dhmo','dhmo2')}${dhCua(0)}</div><div class="w hop odew">${pal(who,1)}</div><div class="card jarc"><div class="jl"><h3>${U('Hũ tiền của tiệm','The bakery jar')}</h3>${has3()?`<div class="jar">${SPR.jar(F.money,'',280)}</div>`:''}<div class="num">${F.money}</div><h3>${U('nghìn đồng','thousand dong')}</h3></div>${loiRows(e)}</div></div>`;
 fit(1.3);
 $('.foot').innerHTML=`<button class="big wt" id="bk">${ic('home')}${U('Về tiệm','To the bakery')}</button><button class="big pk" id="nx">${U('Ngày mới','A new day')}${ic('go')}</button>`;
 $('#bk').onclick=()=>{hush();bakery()};
 $('#nx').onclick=()=>donTiep(()=>dhStart(Math.min(DH_TEN[0].length,ng.lv+1)));
}
// Mục trong Góc ba mẹ
const dhPc=()=>`<div class="pc"><h3><span>${U('Một ngày ở tiệm','A day at the bakery')}</span><span>${dhPip()} / ${DH_TEN[0].length}</span></h3><p>${U(`Việc này nằm ở nút Việc ở tiệm trong tiệm bánh, mở khi bé chơi xong hai màn ${ST[2].n}. Bé trông tiệm trọn một ngày và học xem đồng hồ: kim ngắn màu đỏ chỉ giờ, kim dài màu xanh chỉ số mười hai là giờ đúng, chỉ số sáu là rưỡi. Bé đọc đồng hồ lúc sáng sớm, rồi bấm nút Chờ một tiếng cho kim quay, tới đúng giờ thì mở cửa. Bé cho bánh mì vào lò, canh đủ quãng ủ và nướng mới lấy ra (mỗi tiếng một ô tròn sáng lên, nửa tiếng là nửa ô; bánh mì phải ủ cho bột nở rồi mới nướng nên mất một tới ba tiếng). Một bạn nhờ bé giữ bánh rồi hẹn giờ quay lại lấy, bé chỉnh đồng hồ hẹn bằng cách chạm vào số. Buổi chiều bé canh tới giờ thì đóng cửa. Bé không bị ép nhanh: giờ chỉ trôi khi bé bấm nút. Bấm sớm thì bạn Thỏ đọc đồng hồ rồi nhắc chờ thêm; để quá giờ thì làm lại bước đó. Ô cửa sổ có mặt trời đi từ sáng tới chiều để bé gắn giờ với các buổi trong ngày. Mỗi ngày tốn một mẻ bột như mọi lần làm bánh, bạn trả hai nghìn mỗi ổ bánh mì, và tính là một lần bán.`,`This job is under the Bakery jobs button in the bakery. It opens after two levels of ${ST[2].e.n}. Your child looks after the bakery for a whole day and learns to read a clock: the short red hand tells the hour; the long blue hand on twelve means o’clock, and on six means half past. They read the clock early in the morning, then press Wait one hour to turn the hands, and open the door at the right time. They put the bread in the oven and wait the full time before taking it out (one circle lights up for each hour, half a circle for half an hour; bread has to rise and then bake, so it takes one to three hours). A friend asks your child to keep their bread and says when they will come back for it, and your child sets the pick-up clock by tapping a number. In the afternoon they watch for closing time. There is no time pressure: time only moves when your child presses the button. If they act too early, Rabbit reads the clock and asks them to wait; if they go past the time, they try that step again. A window shows the sun moving from morning to afternoon, to link the hours to the parts of the day. Each day uses one batch of flour like any bake, the friend pays two thousand for each loaf, and it counts as one sale.`)}</p><p>${U(`${cap(CHU[DH_TEN[0].length])} màn`,`${cap(ENW[DH_TEN[0].length])} levels`)}: ${DH_TEN[LANG=='en'?1:0].join('; ')}.</p><p>${U('Ở nhà','At home')}: ${U('Treo một chiếc đồng hồ có kim ở chỗ bé hay nhìn. Trước mỗi việc quen thuộc, cùng bé đọc giờ: bảy giờ ăn sáng, tám giờ rưỡi đi ngủ. Lúc nướng hay hấp món gì, hỏi bé kim ngắn chỉ số mấy thì món ấy chín.','Hang a clock with hands where your child often looks. Before each familiar thing, read the time together: breakfast at seven o’clock, bed at half past eight. When you bake or steam something, ask which number the short hand will point to when it is ready.')}</p></div>`;
