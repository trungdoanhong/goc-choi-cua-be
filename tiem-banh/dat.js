/* Đặt bánh sinh nhật: một việc thật gom cả cộng, nhân, trừ.
   Bạn tới đặt bánh cho ngày mai -> bé tính cần bao nhiêu (mỗi bánh mấy, làm mấy bánh) -> mở tủ xem có sẵn mấy, còn thiếu mấy
   -> ra nông trại lấy thêm đúng số còn thiếu -> nướng qua đêm -> sáng hôm sau xếp bánh vào hộp cho từng bạn rồi nhận tiền.
   Bốn màn: 1) một bạn đặt, mỗi bánh hai quả trứng; 2) thêm sữa; 3) hai bạn cùng đặt, mỗi bánh ba muỗng bột, đếm tiền cách hai; 4) đơn lớn hai món.
   Số trứng, sữa, bột ở đây là số của bài (như các trạm), không lấy từ kho của tiệm. Mỗi đơn tốn một mẻ bột như mọi lần làm bánh,
   bạn trả hai nghìn mỗi cái bánh, và tính là một lần bán (S.sold, nhật kí làm bánh).
   Tiến độ: S.done['8-1'] tới S.done['8-4'] (khoá hợp lệ với Store.merge và mang.js; Đông khách bỏ qua vì không có trạm 8).
   Lời lúc tính toán là của bạn Thỏ phụ bếp (như trong tiệm); lời lúc đặt và lúc nhận bánh là của bạn khách. */
const DAT_S=8,DAT_GIA=2,DAT_THO=0;
// Mỗi màn: so = số bánh một bạn đặt, hoặc cap = các cặp số bánh hai bạn đặt; mon = [món, mỗi bánh cần mấy, các số còn thiếu có thể gặp (số âm: tủ còn thừa)]; hoi = có hỏi tiền
const DAT_LV=[
 {so:[2,3],mon:[['egg',2,[1,2]]]},
 {so:[3,4],mon:[['egg',2,[1,2,3]],['milk',1,[1,0,-1]]]},
 {cap:[[2,2],[1,3],[3,1],[2,3],[3,2]],mon:[['flour',3,[2,3,4,5]]],hoi:1},
 {cap:[[2,3],[3,2],[2,4],[4,2],[3,3]],mon:[['flour',3,[3,4,5,6]],['egg',2,[0,2,3,4]]],hoi:1}
];
const DAT_TEN=[['Một bạn đặt, mỗi bánh hai quả trứng','Thêm sữa: tính hai món','Hai bạn cùng đặt, mỗi bánh ba muỗng bột, đếm tiền cách hai','Đơn lớn: hai món, số tới mười tám'],['One friend orders; two eggs for each cake','Milk too: two things to work out','Two friends order; three scoops for each cake; counting money in twos','A big order: two things, numbers up to eighteen']];
const DAT_SRC={egg:'hen',milk:'cow',flour:'sack'};
const datOpen=()=>S.all||!!S.done['6-2'];
// Bánh sinh nhật nhỏ có cắm nến, mỗi cái một màu kem
const datCk=j=>({t:'cupcake',f:0,c:[0,5,2,3,4,6,7,1][j%8],face:0,hat:'candle',tops:[]});
const DAT_SUN=`<svg viewBox="-14 -14 28 28" aria-hidden="true"><g stroke="#ffb300" stroke-width="2.6" stroke-linecap="round">${rep(8,i=>`<path d="M0-9.500V-12.400" transform="rotate(${i*45})"/>`)}</g><circle r="6.5" fill="#ffd048" stroke="#ffb300" stroke-width="1.500"/></svg>`;
const DAT_MOON='<svg class="odmn" viewBox="0 0 100 100" aria-hidden="true"><path d="M68 12A42 42 0 1 0 88 62 34 34 0 0 1 68 12Z" fill="#ffe27a"/></svg>';
const DAT_BAY=`<svg class="odbl" viewBox="0 0 64 84" aria-hidden="true"><g fill="none" stroke="#b08a6a" stroke-width="1.200" stroke-linecap="round"><path d="M15 36Q20 56 31 80"/><path d="M33 28Q30 54 31 80"/><path d="M50 38Q42 58 31 80"/></g>${[[15,21,'#ff7fa8','#e85888'],[50,23,'#7cc4f0','#4da6dc'],[33,14,'#ffd048','#f0a800']].map(([x,y,c,d])=>`<ellipse cx="${x}" cy="${y}" rx="11.500" ry="13.500" fill="${c}"/><path d="M${x-2.500} ${y+13}h5l-2.500 3.500Z" fill="${d}"/><ellipse cx="${x-4}" cy="${y-5}" rx="2.500" ry="4" fill="#fff" opacity=".55" transform="rotate(-24 ${x-4} ${y-5})"/>`).join('')}</svg>`;
// Hình nặn 3D của muỗng bột, quả trứng, hộp sữa nhỏ so với ô: phóng lên cho bé dễ đếm (hình vẽ phẳng thì đã vừa ô)
const datIc=k=>ic(k,k=='flour'?'odfl':'odeg');
const datPip=()=>[1,2,3,4].filter(l=>S.done[DAT_S+'-'+l]).length;
const datDem=(m,n,f)=>Array.from({length:n},(_,i)=>f(m*(i+1))).join(', ');
// Câu khen kèm phép tính (phép tính chỉ hiện sau khi bé đã tự làm), rồi nút đi tiếp
const datOk=(who,t,eq,next,lab)=>{snd.good();tell(who,t,1);$('.foot').innerHTML=(eq?`<div class="eq">${eq}</div>`:'')+`<button class="big pk" id="nx">${lab||U('Tiếp','Next')}${ic('go')}</button>`;$('#nx').onclick=next};
const datKhung=(don,i,cls='')=>{frame(5,i,bakery);$('.play').classList.add('dat',...cls.split(' ').filter(Boolean));return{stage:$('.stage'),foot:$('.foot'),miss(){don.bad++}}};

// Nút "Đặt bánh" trong tiệm: chưa tới lúc thì nói rõ cần chơi gì trước; tới rồi thì chọn màn
function datBanh(){
 const bt=$('[data-x=dat]');
 if(!datOpen()){shake(bt);snd.no();return tell($('.home.tiles')?1:DAT_THO,L(`Bé chơi xong hai màn ${ST[5].n} thì các bạn mới tới đặt bánh nhé!`,`Finish two levels of ${ST[5].e.n}, and friends will come to order cakes!`))}
 hush();const mo=l=>lvOpen(DAT_S,l);
 const[d,x]=shade(`<h2>${U('Đặt bánh sinh nhật','Birthday order')}</h2><p>${U('Bé chọn màn nào?','Which level?')}</p><div class="lvls" style="--c:#ffc2d4">${[1,2,3,4].map(l=>`<button class="lv" data-l="${l}" ${mo(l)?'':'disabled'} aria-label="${U('Màn','Level')} ${l}">${ic(!mo(l)?'lock':S.done[DAT_S+'-'+l]?'pip':'pip0')}${l}</button>`).join('')}</div><button class="big wt" id="cl">${U('Quay lại','Back')}</button>`);
 say(L('Đặt bánh sinh nhật. Bé chọn màn nào?','Birthday order. Which level?'));$('#cl').onclick=x;$$('.lv',d).forEach(b=>b.onclick=()=>{x();datStart(+b.dataset.l)});$$('.lv:not([disabled])',d).at(-1).focus();
}
function datStart(lv){
 if(!S.fin.begun)return opening(()=>datStart(lv));
 if(!Shop.ready())return hetBot(()=>datStart(lv));
 hush();cur=null;const C=DAT_LV[lv-1],ord=C.cap?deal('datc'+lv,C.cap):[deal('dats'+lv,C.so),0],N=ord[0]+ord[1];
 datNhan({lv,C,N,ord,bad:0,fr:mix([1,2,3,4,5,6,7,8]).slice(0,C.cap?2:1),
  mon:C.mon.map(([k,m,ds])=>{const T=N*m,d=deal('datd'+lv+k,ds);return{k,m,T,H:T-d,D:Math.max(0,d)}})});
}
// 1. Nhận đơn: tờ giấy đặt bánh của từng bạn. Một bạn thì bé đếm số bánh; hai bạn thì gộp hai tờ lại.
function datNhan(don){
 const R=datKhung(don,0),[a,b]=don.ord,N=don.N,two=b>0,A=don.fr[0];
 const to=(f,n,j)=>`<div class="odn"><i class="odf">${pal(f,1)}</i><div class="odk">${rep(n,i=>`<span class="tok">${cake(datCk(j+i))}</span>`)}</div><p class="odm">${DAT_SUN}<span>${U('Mai lấy','For tomorrow')}</span></p></div>`;
 R.stage.innerHTML=`<div class="odw">${to(A,a,0)}${two?to(don.fr[1],b,a):''}</div>`;
 tell(A,two?L(`Chào bé! Mình là ${PALS[A][0]}. Mai chúng mình mở tiệc sinh nhật. Mình đặt ${ch(a)} cái bánh, bạn mình đặt ${ch(b)} cái. Bé phải làm tất cả mấy cái bánh?`,`Hello! I am ${PALS_EN[A]}. We are having a birthday party tomorrow. I would like ${E(a,'cake')}, and my friend would like ${en(b)}. How many cakes do you need to make in all?`)
  :L(`Chào bé! Mình là ${PALS[A][0]}. Mai là sinh nhật của mình. Mình đặt bánh như trong tờ giấy này nhé! Bé đếm xem mình đặt mấy cái bánh?`,`Hello! I am ${PALS_EN[A]}. Tomorrow is my birthday. My order is on this note! Can you count how many cakes I ordered?`));fit(1.4);
 choose(R,N,{near:2,min:1,onNo:()=>{snd.no();tell(A,two?L('Mình đếm hết bánh trên hai tờ giấy nhé!','Let us count all the cakes on both notes!'):L('Mình đếm từng cái bánh trên tờ giấy nhé!','Let us count the cakes on the note one by one!'));setTimeout(()=>countUp($$('.odk .tok')),1300)},
  onYes:()=>datOk(A,two?L(`Đúng rồi! ${ch(a)} cái và ${ch(b)} cái là ${ch(N)} cái bánh. Mai chúng mình qua lấy nhé!`,`That’s right! ${en(a)} and ${en(b)} make ${E(N,'cake')}. We will come for them tomorrow!`):L(`Đúng rồi! ${ch(N)} cái bánh sinh nhật. Mai mình qua lấy nhé!`,`That’s right! ${E(N,'birthday cake')}. I will come for them tomorrow!`),two?`${a} + ${b} = ${N}`:'',()=>datCan(don,0))});
}
// 2a. Cần bao nhiêu: mỗi bánh cần m, làm N bánh. Hai màn đầu bé tự tay đặt đủ cho từng cái bánh rồi mới đếm tất cả; hai màn sau nhìn các hàng rồi tính.
function datCan(don,i){
 const R=datKhung(don,1),mo=don.mon[i],{k,m,T}=mo,N=don.N,who=DAT_THO,dvi=NAME[k][0],ten=NAME[k][1];
 const book=`<div class="card book odr"><h3>${U('1 bánh cần','1 cake needs')}</h3><div class="ln"><span class="tok">${cake(datCk(0))}</span><span class="ods">${rep(m,()=>`<span class="tok">${datIc(k)}</span>`)}</span></div></div>`;
 const win=t=>datOk(who,t,N<=4?`${Array(N).fill(m).join(' + ')} = ${T}`:`${m} × ${N} = ${T}`,()=>datThieu(don,i));
 if(don.lv>2){
  R.stage.innerHTML=`<div class="col odc">${book}<div class="odrw">${rep(N,j=>`<div class="ln odl"><span class="tok">${cake(datCk(j))}</span><span class="ods">${rep(m,()=>`<span class="tok">${datIc(k)}</span>`)}</span></div>`)}</div></div>`;
  tell(who,L(`Một cái bánh cần ${nm(m,k)}. Làm ${ch(N)} cái thì cần mấy ${dvi} ${ten}?`,`One cake needs ${nmE(m,k)}. How many ${NAME_EN[k][1]} do ${E(N,'cake')} need?`));fit(1.4);
  return choose(R,T,{near:3,min:1,onNo:()=>{snd.no();tell(who,L(`Mỗi hàng là một cái bánh, có ${nm(m,k)}. Có ${ch(N)} hàng, bé đếm hết nhé!`,`Each row is one cake, with ${nmE(m,k)}. There are ${E(N,'row')}. Count them all!`))},
   onYes:()=>win(L(`Đúng rồi! Mỗi bánh ${ch(m)}, làm ${ch(N)} bánh thì cần ${nm(T,k)}.`,`That’s right! ${en(m)} for each cake, so ${E(N,'cake')} need ${nmE(T,k)}.`))})}
 const v=Array(N).fill(0);let lock=false;
 R.stage.innerHTML=`<div class="col odc">${book}<div class="odg">${rep(N,j=>`<button class="odb" data-i="${j}" aria-label="${U('Bánh','Cake')} ${j+1}"><span class="tok">${cake(datCk(j))}</span><span class="ods"></span></button>`)}</div></div>`;
 const B=$$('.odb'),draw=(j,last=-1)=>{$('.ods',B[j]).innerHTML=rep(m,q=>q<v[j]?`<span class="tok${q==last?' pop':''}">${datIc(k)}</span>`:'<span class="tok e"></span>');B[j].classList.toggle('full',v[j]>=m)};
 B.forEach((e,j)=>draw(j));
 const ask=()=>{if(!R.stage.isConnected)return;tell(who,L(`${ch(N)} cái bánh, mỗi cái ${nm(m,k)}. Tất cả cần mấy ${dvi} ${ten}?`,`${E(N,'cake')}, with ${nmE(m,k)} each. How many ${NAME_EN[k][1]} do we need in all?`));
  choose(R,T,{near:2,min:1,onNo:()=>{snd.no();tell(who,L('Mình đếm hết một lượt nhé!','Let us count them all!'));setTimeout(()=>countUp($$('.odb .ods .tok')),1300)},
   onYes:()=>win(m>1?L(`Đúng rồi! ${datDem(m,N,ch)}. Cần ${nm(T,k)}.`,`That’s right! ${datDem(m,N,en)}. We need ${nmE(T,k)}.`):L(`Đúng rồi! Mỗi bánh một ${dvi}, ${ch(N)} cái bánh cần ${nm(T,k)}.`,`That’s right! One for each cake, so ${E(N,'cake')} need ${nmE(T,k)}.`))})};
 B.forEach((e,j)=>e.onclick=()=>{if(lock)return;
  if(v[j]>=m){shake(e);snd.no();return tell(who,L(`Bánh này đủ ${nm(m,k)} rồi. Bé chạm vào bánh khác nhé!`,`This cake already has ${nmE(m,k)}. Tap another cake!`))}
  v[j]++;snd.pop(v[j]);draw(j,v[j]-1);say(num(v[j]),true);if(v.every(x=>x>=m)){lock=true;setTimeout(ask,750)}});
 tell(who,L(`Một cái bánh cần ${nm(m,k)}. Bé chạm vào từng cái bánh để đặt ${nm(m,k)} cho mỗi cái nhé!`,`One cake needs ${nmE(m,k)}. Tap the cakes to give each cake ${nmE(m,k)}!`));fit(1.4);
}
// 2b. Còn thiếu mấy: xếp đồ có sẵn trong tủ vào khay đủ T ô. Ô còn trống là số còn thiếu; không còn ô trống thì là đủ.
function datThieu(don,i){
 const R=datKhung(don,1),mo=don.mon[i],{k,T,H}=mo,who=DAT_THO,tay=don.lv<3,dvi=NAME[k][0],ten=NAME[k][1],next=()=>i+1<don.mon.length?datCan(don,i+1):datLay(don);
 let f=0,h=H,lock=false,het=false;
 R.stage.innerHTML=`<div class="work odt"><div class="card odkh"><h3><span>${U('Cần','We need')} <b>${T}</b></span><span class="odco" id="co" hidden>${U('Có','We have')} <b></b></span></h3><div class="odto" id="kh" style="--n:5"></div></div>
<button class="card odu${tay?' hint':''}" id="tu" aria-label="${U(`Tủ bếp. Chạm để xếp một ${dvi} ${ten} vào khay`,`The cupboard. Tap to move one onto the tray`)}"><h3>${U('Trong tủ có','In the cupboard:')} <b id="tn">${H}</b></h3><div class="odto" id="tk" style="--n:${Math.min(5,Math.max(3,H))}"></div></button></div>`;
 const draw=(last=-1)=>{$('#kh').innerHTML=rep(T,q=>q<f?`<span class="tok${q==last?' pop':''}">${datIc(k)}</span>`:`<span class="tok e${het?' qt':''}">${het?'?':''}</span>`);
  $('#tk').innerHTML=rep(H,q=>q<h?`<span class="tok">${datIc(k)}</span>`:'<span class="tok v"></span>');$('#tn').textContent=h};
 const end=()=>{if(!R.stage.isConnected)return;lock=true;$('#tu').classList.remove('hint');const d=T-f,co=$('#co');co.hidden=false;$('b',co).textContent=f;
  if(d<1)return datOk(who,h?L(`Đủ ${nm(T,k)} rồi! Trong tủ còn thừa ${nm(h,k)} nữa.`,`We have all ${nmE(T,k)}! There ${h==1?'is':'are'} even ${nmE(h,k)} left over.`):L(`Vừa đủ ${nm(T,k)} rồi, không thiếu ${dvi} nào!`,`Exactly ${nmE(T,k)}. Nothing is missing!`),'',next);
  het=true;draw();tell(who,L(`Tủ hết ${ten} rồi mà khay còn ô trống. Còn thiếu mấy ${dvi} ${ten}?`,`The cupboard is empty, but the tray still has gaps. How many ${NAME_EN[k][1]} are missing?`));
  choose(R,d,{near:2,min:1,onNo:()=>{snd.no();tell(who,L('Mình đếm các ô còn trống nhé!','Let us count the empty spaces!'));setTimeout(()=>countUp($$('#kh .tok.e')),1300)},
   onYes:()=>datOk(who,L(`Đúng rồi! Cần ${ch(T)}, có ${ch(H)}, còn thiếu ${nm(d,k)}.`,`That’s right! We need ${en(T)} and have ${en(H)}, so we are missing ${nmE(d,k)}.`),`${T} − ${H} = ${d}`,next)})};
 const move=quiet=>{if(lock||!h||f>=T)return false;h--;f++;snd.pop(f);draw(f-1);if(!quiet)say(num(f),true);return true};
 draw();R.foot.innerHTML='';
 if(tay){$('#tu').onclick=()=>{if(move()&&(!h||f>=T)){lock=true;setTimeout(end,700)}};
  tell(who,L(`Cần ${nm(T,k)}. Mình mở tủ xem có sẵn mấy ${dvi} nhé! Bé chạm vào tủ để xếp ${ten} vào khay.`,`We need ${nmE(T,k)}. Let us look in the cupboard! Tap the cupboard to move the ${NAME_EN[k][2]} onto the tray.`))}
 else{const run=()=>{if(!R.stage.isConnected)return;if(move(true))setTimeout(run,W3.calm()?0:95);else{lock=true;setTimeout(end,W3.calm()?0:450)}};setTimeout(run,W3.calm()?250:1500);
  tell(who,L(`Cần ${nm(T,k)}. Trong tủ có ${nm(H,k)}. Mình xếp vào khay xem còn thiếu mấy nhé!`,`We need ${nmE(T,k)}. The cupboard has ${nmE(H,k)}. Let us put them on the tray and see how many are missing!`))}
 fit(1.4);
}
// 3. Đi lấy thêm: tờ giấy ghi số còn thiếu của từng món, bé lấy đúng bấy nhiêu vào giỏ. Lấy dư thì chạm vào món trong giỏ để trả lại.
function datLay(don){
 const R=datKhung(don,2,'dnt'),who=DAT_THO,ds=don.mon.filter(x=>x.D>0),got=Object.fromEntries(ds.map(x=>[x.k,0]));let lock=false;
 R.stage.innerHTML=`<div class="work odly"><div class="col"><div class="card book odj"><h3>${U('Lấy thêm','Still to get')}</h3><div class="odjr">${ds.map(x=>`<div class="odi" data-k="${x.k}"><span class="tok">${datIc(x.k)}</span><b>${x.D}</b></div>`).join('')}</div></div>
<div class="card odq" id="gio"><h3>${U('Giỏ của bé','Your basket')}</h3>${ds.map(x=>`<div class="odto" data-k="${x.k}" style="--n:6"></div>`).join('')}</div></div>
<div class="srcs">${ds.map(x=>`<button class="src osr" data-k="${x.k}">${ic(DAT_SRC[x.k]||x.k)}${U(NAME[x.k][1],NAME_EN[x.k][2])}</button>`).join('')}</div></div>`;
 const draw=(k,last=-1)=>{const e=$(`#gio [data-k="${k}"]`);e.innerHTML=rep(got[k],q=>`<button class="tok${q==last?' pop':''}" aria-label="${U(`Bỏ một ${NAME[k][0]} ${NAME[k][1]} ra khỏi giỏ`,`Put one back`)}">${datIc(k)}</button>`);
  $$('button',e).forEach(t=>t.onclick=()=>{if(lock)return;got[k]--;snd.back();draw(k);say(num(got[k]),true)})};
 ds.forEach(x=>draw(x.k));
 $$('.osr').forEach(b=>src(b,()=>{if(lock)return;const k=b.dataset.k;if(got[k]>=12)return shake($('#gio'));got[k]++;snd.pop(got[k]);draw(k,got[k]-1);say(num(got[k]),true)}));
 tell(who,ds.length>1?L(`Mình ra nông trại lấy thêm cho đủ nhé! Tờ giấy ghi ${andV(ds.map(x=>nm(x.D,x.k)))}. Bé lấy cho đúng từng món nhé!`,`Let us go to the farm for the rest! The note says ${andE(ds.map(x=>nmE(x.D,x.k)))}. Take just the right number of each!`)
  :L(`Mình ra nông trại lấy thêm cho đủ nhé! Tờ giấy ghi ${nm(ds[0].D,ds[0].k)}. Bé chạm vào ${NAME[ds[0].k][1]} để lấy.`,`Let us go to the farm for the rest! The note says ${nmE(ds[0].D,ds[0].k)}. Tap the ${NAME_EN[ds[0].k][2]} to take some.`));fit(1.4);
 doneBtn(R,()=>{if(lock)return;const sai=ds.find(x=>got[x.k]!=x.D);
  $$('.odi').forEach(e=>e.classList.toggle('ok',got[e.dataset.k]==ds.find(x=>x.k==e.dataset.k).D));
  if(!sai){lock=true;const x=ds[0];return datOk(who,L(`Đúng rồi! Có ${ch(x.H)}, lấy thêm ${ch(x.D)} là đủ ${nm(x.T,x.k)}.`,`That’s right! We had ${en(x.H)}, and ${en(x.D)} more makes ${nmE(x.T,x.k)}.`),`${x.H} + ${x.D} = ${x.T}`,()=>datNuong(don))}
  don.bad++;snd.no();shake($('#gio'));const g=got[sai.k],k=sai.k;
  tell(who,g<sai.D?L(`Tờ giấy ghi ${nm(sai.D,k)}, trong giỏ ${g?`mới có ${ch(g)}`:`chưa có ${NAME[k][0]} nào`}. Bé lấy thêm nhé!`,`The note says ${nmE(sai.D,k)}, and the basket has ${g?`only ${en(g)}`:'none yet'}. Please take more!`)
   :L(`Tờ giấy ghi ${nm(sai.D,k)}, trong giỏ có tới ${ch(g)}. Bé chạm vào ${NAME[k][1]} trong giỏ để bỏ bớt ra nhé!`,`The note says ${nmE(sai.D,k)}, but the basket has ${en(g)}. Tap one in the basket to put it back!`))});
}
// 4a. Nướng qua đêm: tối cho bánh vào lò, sáng ra bánh chín. Không có gì để bấm ngoài nút đi tiếp lúc trời sáng.
function datNuong(don){
 const R=datKhung(don,3),who=DAT_THO,N=don.N;
 R.stage.innerHTML=`<div class="odz" id="odz"><div class="odsk" aria-hidden="true">${DAT_MOON}<span class="odsn">${DAT_SUN}</span>${[[14,16,13],[34,9,9],[52,24,11],[20,40,8],[70,10,8]].map(([x,y,s],j)=>`<i style="left:${x}%;top:${y}px;width:${s}px;height:${s}px;animation-delay:${j*.23}s"></i>`).join('')}</div><div class="odov">${ovenIn(datCk(0),1)}</div><div class="odct">${rep(N,j=>`<span class="tok">${cake(datCk(j))}</span>`)}</div></div>`;
 R.foot.innerHTML='';tell(who,L('Đủ đồ làm bánh rồi! Tối nay mình nướng, sáng mai là kịp giao cho bạn.','We have everything we need! Let us bake tonight, so the cakes are ready in the morning.'),1);fit(1.3);
 tone(659,0,.5,'sine',.07);tone(523,.45,.5,'sine',.07);tone(392,.9,1,'sine',.07);
 setTimeout(()=>{const z=$('#odz');if(!z||!R.stage.isConnected)return;z.classList.add('sang');
  datOk(who,L(`Sáng rồi! ${ch(N)} cái bánh sinh nhật chín thơm rồi.`,`Good morning! The ${E(N,'birthday cake')} are ready.`),'',()=>datGiao(don))},W3.calm()?1400:3600);
}
// 4b. Giao bánh: mỗi bạn một hộp, trên hộp ghi số bánh bạn ấy đặt. Chạm vào hộp để xếp một cái bánh vào, chạm vào bánh trong hộp để lấy ra.
function datGiao(don){
 const R=datKhung(don,3),want=don.ord.filter(Boolean),fr=don.fr,N=don.N,two=want.length>1,A=fr[0],box=want.map(()=>[]);let lock=false;
 R.stage.innerHTML=`<div class="work odv"><div class="card odtr"><h3>${U('Khay bánh','Cake tray')}</h3><div class="odto" id="tr" style="--n:${N>4?3:Math.max(2,N)}"></div></div>
<div class="odbx">${want.map((w,f)=>`<div class="odh" data-f="${f}"><div class="odhh"><i>${pal(fr[f],1)}</i><b>${w}</b></div><div class="odhb" role="button" tabindex="0" aria-label="${U(`Hộp bánh ${f+1}: chạm để xếp một cái bánh vào`,`Box ${f+1}: tap to put a cake in`)}"></div></div>`).join('')}</div></div>`;
 const inBox=j=>box.some(b=>b.includes(j));
 const draw=(f=-1)=>{$('#tr').innerHTML=rep(N,j=>inBox(j)?'<span class="tok v"></span>':`<button class="tok" data-j="${j}" aria-label="${U('Bánh trên khay','Cake on the tray')}">${cake(datCk(j))}</button>`);
  $$('.odhb').forEach((e,q)=>e.innerHTML=box[q].map((j,z)=>`<button class="tok${q==f&&z==box[q].length-1?' pop':''}" data-j="${j}" aria-label="${U('Lấy bánh ra khỏi hộp','Take the cake out of the box')}">${cake(datCk(j))}</button>`).join(''));
  $$('#tr button').forEach(t=>t.onclick=()=>{if(lock)return;if(two){snd.pop(1);return tell(A,L('Bé chạm vào hộp của bạn nào thì bánh vào hộp của bạn ấy.','Tap a friend’s box, and a cake goes into that box.'))}put(0)});
  $$('.odhb button').forEach(t=>t.onclick=ev=>{ev.stopPropagation();if(lock)return;const j=+t.dataset.j,q=box.findIndex(b=>b.includes(j));box[q].splice(box[q].indexOf(j),1);snd.back();draw();say(num(box[q].length),true)})};
 const put=f=>{if(lock)return;const j=Array.from({length:N},(_,z)=>z).find(z=>!inBox(z));if(j===undefined)return shake($('.odtr'));box[f].push(j);snd.pop(box[f].length);draw(f);say(num(box[f].length),true)};
 $$('.odhb').forEach((e,f)=>{e.onclick=()=>put(f);e.onkeydown=ev=>{if(ev.key=='Enter'||ev.key==' '){ev.preventDefault();put(f)}}});draw();
 tell(A,two?L(`Chào bé! Chúng mình tới lấy bánh nè. Mình đặt ${ch(want[0])} cái, bạn mình đặt ${ch(want[1])} cái. Bé chạm vào hộp của từng bạn để xếp bánh cho đúng nhé!`,`Hello! We are here for our cakes. I ordered ${en(want[0])}, and my friend ordered ${en(want[1])}. Tap each friend’s box to pack the right number!`)
  :L(`Chào bé! Mình tới lấy bánh sinh nhật nè. Bé xếp ${ch(N)} cái bánh vào hộp giúp mình nhé!`,`Hello! I am here for my birthday cakes. Please put ${E(N,'cake')} in the box for me!`));fit(1.4);
 R.foot.innerHTML=`<button class="big pk" id="ok">${U('Giao bánh','Hand over')}${ic('go')}</button>`;
 $('#ok').onclick=()=>{if(lock)return;const f=want.findIndex((w,q)=>box[q].length!=w);
  if(f<0){lock=true;snd.good();hush();return datTien(don)}
  don.bad++;snd.no();shake($$('.odh')[f]);const g=box[f].length,w=want[f];
  tell(fr[f],g<w?L(`Hộp này ${g?`mới có ${ch(g)} cái`:'còn trống'}, mà mình đặt ${ch(w)} cái. Bé xếp thêm nhé!`,`This box ${g?`has only ${en(g)}`:'is empty'}, and I ordered ${en(w)}. Please add more!`)
   :L(`Hộp này có ${ch(g)} cái, nhiều hơn mình đặt rồi. Mình đặt ${ch(w)} cái thôi. Bé chạm vào bánh trong hộp để lấy bớt ra nhé!`,`This box has ${en(g)}, and that is more than I ordered. I ordered ${en(w)}. Tap a cake in the box to take it out!`))};
}
// 5. Trả tiền: mỗi bánh hai nghìn. Hai màn đầu bạn nói luôn số tiền; hai màn sau bé chạm từng tờ để đếm cách hai rồi chọn tất cả bao nhiêu.
function datTien(don){
 const R=datKhung(don,4),N=don.N,P=DAT_GIA*N,who=don.fr[0],hoi=!!don.C.hoi;let lock=false,c=0;
 const lay=()=>{R.foot.innerHTML=`<button class="big" id="rc">${ic('ok')}${U('Nhận tiền','Take the money')}</button>`;$('#rc').onclick=()=>datXong(don)};
 R.stage.innerHTML=`<div class="col odpy"><div class="odpf">${don.fr.map(f=>`<i>${pal(f,1)}</i>`).join('')}</div><div class="odpg" style="--n:${N>4?3:N};--w:${N}">${rep(N,j=>`<${hoi?'button':'span'} class="odpc" data-i="${j}"${hoi?` aria-label="${U('Tờ hai nghìn','Two thousand note')} ${j+1}"`:''}><span class="tok">${cake(datCk(j))}</span>${note(DAT_GIA,62)}</${hoi?'button':'span'}>`)}</div></div>`;
 if(!hoi){tell(who,L(`Cảm ơn bé! Mỗi cái bánh hai nghìn. Mình gửi bé ${kv(P)} nè!`,`Thank you! Each cake is two thousand. Here is ${ke(P)}!`),1);fit(1.4);return lay()}
 const C=$$('.odpc'),dem=async()=>{if(lock)return;C.forEach(x=>x.classList.remove('on'));c=0;for(const x of C){if(!x.isConnected||lock)return;x.classList.add('on');c++;snd.pop(c);say(num(DAT_GIA*c),true);await wait(720)}};
 C.forEach(b=>b.onclick=()=>{if(lock)return;if(b.classList.contains('on')){if(c<N)return;C.forEach(x=>x.classList.remove('on'));c=0}b.classList.add('on');c++;snd.pop(c);say(num(DAT_GIA*c),true)});
 tell(who,L(`Cảm ơn bé! Mỗi cái bánh hai nghìn. ${ch(N)} cái bánh là mấy nghìn nhỉ? Bé chạm vào từng tờ tiền để đếm nhé!`,`Thank you! Each cake is two thousand. How many thousand is that for ${E(N,'cake')}? Tap each note to count!`),1);fit(1.4);
 R.foot.innerHTML=`<div class="opts">${[P-DAT_GIA,P,P+DAT_GIA].map(v=>`<button class="opt yo" data-v="${v}">${v}<small>${U('nghìn','thousand')}</small></button>`).join('')}</div>`;
 $$('.opt',R.foot).forEach(b=>b.onclick=()=>{if(lock)return;
  if(+b.dataset.v!=P){b.classList.add('out');don.bad++;snd.no();tell(who,L('Mình đếm từng tờ hai nghìn nhé!','Let us count the two-thousand notes!'));return void setTimeout(dem,1300)}
  lock=true;b.classList.add('yes');C.forEach(x=>x.classList.add('on'));
  datOk(who,L(`Đúng rồi! ${datDem(DAT_GIA,N,ch)}. ${ch(N)} cái bánh là ${kv(P)}.`,`That’s right! ${datDem(DAT_GIA,N,en)}. ${E(N,'cake')} cost ${ke(P)}.`),`${DAT_GIA} × ${N} = ${P}`,()=>datXong(don),U('Nhận tiền','Take the money'))});
}
// Giao xong mới tính tiền và trừ bột (bé rời màn giữa chừng thì không mất gì): một mẻ bột như mọi lần làm bánh, bột mua trước thì dùng trước;
// người cùng làm được chia như lúc bán bánh; tính là một lần bán và ghi vào nhật kí làm bánh.
function datXong(don){
 if(don.xong)return;don.xong=true;hush();
 const N=don.N,F=S.fin,B=F.buy||(F.buy=buy0()),nb=Shop.batch(),thu=DAT_GIA*N,cost=Math.min(nb,B.flour||0),share=Math.max(0,Math.min(F.von,thu-cost-1)),loi=thu-cost-share,who=don.fr[0];
 F.stock=Math.max(0,F.stock-nb);B.flour=Math.max(0,(B.flour||0)-cost);F.money+=thu-share;S.sold++;S.sold%2?Shop.feel(-1,0):F.up.may||Shop.feel(0,-1);F.nap=false;F.at=Date.now();
 SoNK.them({n:N,thu,kind:'cupcake'});S.done[DAT_S+'-'+don.lv]=1;Store.save();
 frame(1,1,bakery);$('.play').classList.add('dat');snd.win();confetti();
 tell(who,L(`Bánh đẹp quá! Cảm ơn bé nhiều nhé! Khách trả ${kv(thu)}. ${cost?`Mua đồ làm bánh hết ${kv(cost)}.`:'Đồ làm bánh đều là của nông trại, không tốn tiền mua.'}${share?` Chia cho người cùng làm ${kv(share)}.`:''} Vậy bé lời ${kv(loi)}!`,
  `What lovely cakes! Thank you so much! The customer paid ${ke(thu)}. ${cost?`The things you bought for baking cost ${ke(cost)}.`:'Everything in it came from our farm for free.'}${share?` ${ke(share)} goes to the people who work with you.`:''} So your profit is ${ke(loi)}!`),1);
 $('.stage').innerHTML=`<div class="end e2 ode"><div class="c pop odec">${DAT_BAY}${cake(datCk(0))}</div><div class="w hop odew${don.fr.length>1?' two':''}">${don.fr.map(f=>pal(f,1)).join('')}</div><div class="card jarc"><div class="jl"><h3>${U('Hũ tiền của tiệm','The bakery jar')}</h3>${has3()?`<div class="jar">${SPR.jar(F.money,'',280)}</div>`:''}<div class="num">${F.money}</div><h3>${U('nghìn đồng','thousand dong')}</h3></div>${loiRows({thu,cost,share,loi})}</div></div>`;
 fit(1.3);
 $('.foot').innerHTML=`<button class="big wt" id="bk">${ic('home')}${U('Về tiệm','To the bakery')}</button><button class="big pk" id="nx">${U('Đơn mới','New order')}${ic('go')}</button>`;
 $('#bk').onclick=()=>{hush();bakery()};
 $('#nx').onclick=()=>{const nx=()=>datStart(Math.min(DAT_LV.length,don.lv+1)),t=TABS.find(t=>t[2]&&t[2]==S.sold);if(!Shop.ready())return hetBot(nx);if(t){shopTab=t[0];return shop(nx)}nx()};
}
// Mục trong Góc ba mẹ
const datPc=()=>`<div class="pc"><h3><span>${U('Đặt bánh sinh nhật','Birthday order')}</span><span>${datPip()} / ${DAT_LV.length}</span></h3><p>${U(`Nút Đặt bánh nằm trong tiệm bánh, mở khi bé chơi xong hai màn ${ST[5].n}. Một bạn tới đặt bánh sinh nhật cho ngày mai, và bé làm trọn một việc thật có cả cộng, nhân, trừ. Bé đếm số bánh bạn đặt (hai bạn cùng đặt thì gộp lại). Bé tính cần bao nhiêu: mỗi bánh hai quả trứng, ba cái bánh là 2 + 2 + 2. Bé xếp đồ có sẵn trong tủ vào khay, ô còn trống là số còn thiếu. Bé ra nông trại lấy thêm đúng số còn thiếu ghi trên tờ giấy. Bánh nướng qua đêm, sáng hôm sau bé xếp bánh vào hộp cho từng bạn rồi nhận tiền, mỗi cái bánh hai nghìn. Phép tính luôn hiện sau khi bé đã tự tay làm. Số trứng, sữa, bột trong màn này là số của bài, không lấy từ kho của tiệm. Mỗi đơn tốn một mẻ bột như mọi lần làm bánh và tính là một lần bán.`,`The Cake order button is in the bakery. It opens after two levels of ${ST[5].e.n}. A friend orders birthday cakes for tomorrow, and your child does one whole real job with adding, multiplying and taking away. They count the cakes ordered (and add two orders together). They work out what is needed: two eggs for each cake, so three cakes is 2 + 2 + 2. They move what the cupboard has onto a tray, and the empty spaces show what is missing. They fetch exactly the missing amount written on the note from the farm. The cakes bake overnight; in the morning your child packs the box for each friend and is paid two thousand for each cake. A number sentence always appears after your child has done it by hand. The eggs, milk and flour in this level are numbers for the task, not the bakery’s real pantry. Each order uses one batch of flour like any bake, and counts as one sale.`)}</p><p>${U(`${cap(CHU[DAT_LV.length])} màn`,`${cap(ENW[DAT_LV.length])} levels`)}: ${DAT_TEN[LANG=='en'?1:0].join('; ')}.</p><p>${U('Ở nhà','At home')}: ${U('Trước khi nấu, cùng bé xem một người ăn mấy cái rồi tính cho cả nhà. Mở tủ lạnh xem còn thiếu gì, rồi để bé đọc tờ giấy đi chợ.','Before cooking, look at how many one person eats and work it out for the whole family. Check the fridge for what is missing, then let your child read out the shopping list.')}</p></div>`;
