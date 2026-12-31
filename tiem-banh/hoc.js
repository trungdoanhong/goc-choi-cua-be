/* Góc học trong nhà của bé (góp ý 29/12/2026): tập viết số, cộng trừ tự viết kết quả, nhật kí làm bánh.
   Ba phần dùng chung một tờ vở (voBai): bên trái là trang vở ô li có các ô số, bên phải là chỗ viết. Hai cách viết, đổi bằng hai nút ở đáy màn:
   "Chọn số rồi tô": bé chạm phím số để chọn, đúng số thì nét mẫu của số ấy hiện ra cho bé tô theo;
   "Tự viết": bé viết thẳng vào ô, máy đọc gần đúng (hai lần đọc không ra thì hiện nét mẫu).
   Ô viết tay là oViet ở rounds.js, dùng chung với tờ hóa đơn. Bé sửa được: chạm vào ô đã viết để viết lại. Bé loay hoay mãi thì nút cây bút hiện ra, chạm là viết giúp.
   Học ở đây không tốn tiền và không đổi tiền trong hũ. Trường lưu: S.hoc và S.nk (store.js), bản lưu cũ đọc ra trống. */
// Cách viết bé chọn lần trước: chỉ nhớ trên máy này, không nằm trong bản lưu tiến độ
let GHM='chon',GHK=null,GHN=0;try{const m=localStorage.getItem('tiem-banh-gh');if(m=='chon'||m=='tu')GHM=m}catch(e){}
const GHMODE=[['chon','Chọn số rồi tô','Pick, then trace','<g fill="currentColor"><rect x="2" y="3" width="8" height="8" rx="2.4"/><rect x="2" y="13" width="8" height="8" rx="2.4"/></g><path d="M14 5h7l-4.4 5.6c4.2-.8 5.4 5.4.2 7.6" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-dasharray="1 4.3"/>'],
 ['tu','Tự viết','Write','<path d="M4 20l3-1L19 7l-2-2L5 17Z" fill="currentColor"/><path d="M4 21h16" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>']];
const GW=1; // bạn Gấu dẫn bé học, như ở trong nhà
const ghBack=()=>inNha&&W3.ok?nha:home;
const GH_KEYS='<svg viewBox="0 0 24 24" aria-hidden="true"><g fill="currentColor"><rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/></g></svg>';
const GH_GIUP='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 21l1.2-4.6L15.4 5.2l3.4 3.4L7.6 19.8Z" fill="currentColor"/><path d="M17.5 3.2l.9 2.1 2.1.9-2.1.9-.9 2.1-.9-2.1-2.1-.9 2.1-.9Z" fill="#f3a71d"/></svg>';
// Ô viết của góc học kẻ ô li: chữ số mẫu cao bốn ô (từ dòng 14 tới dòng 126), rộng ba ô
const GH_OLI='<path class="no" d="M8 42H92M8 70H92M8 98H92M8 14V126M36 14V126M64 14V126M92 14V126"/>';
const ghMui=d=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}" fill="none" stroke="currentColor" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

/* Màn góc học: sáu cuốn vở trên bàn (cuốn "Cách tính thú vị" là của cach.js, cuốn "Toán khó hơn" là của tkh.js). Năm cuốn đầu mở ngay từ đầu (học không tốn tiền); cuốn "Sách và lớp học" dẫn sang sổ tiền, mở cùng lúc với ngăn "Cho bé".
   Màn này không mang lớp .play: với phần dùng chung của trang web nó sâu một bậc như trong nhà, nên bấm quay lại ở một bài thì về đúng màn này. */
function gocHoc(quiet){
 cur=null;hush();const life=tabOn(TABS[1]),H=S.hoc,P=S.nk.p,nay=SoNK.nay(),td=P.find(r=>r.d==nay),vt=P.filter(r=>r.w).length;
 const so=NET[3][0],art={
  viet:`<svg viewBox="0 0 100 72" aria-hidden="true"><rect x="27" y="3" width="46" height="66" rx="9" fill="#fffdf6" stroke="#4a352633" stroke-width="2.5"/><g transform="translate(31 9) scale(.38)" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="${so}" stroke="#d9cdf6" stroke-width="17"/><path d="${so}" stroke="#6a3fc8" stroke-width="5" stroke-dasharray=".1 12"/><circle cx="24" cy="32" r="9" fill="#27b27a" stroke="#fff" stroke-width="3"/></g></svg>`,
  tinh:`<svg viewBox="0 0 100 72" aria-hidden="true"><g font-family="Baloo 2,sans-serif" font-weight="800" font-size="30" fill="#4a3526" text-anchor="middle"><text x="13" y="47">2</text><text x="33" y="46">+</text><text x="53" y="47">3</text><text x="71" y="46" font-size="26">=</text></g><rect x="80" y="18" width="17" height="36" rx="5" fill="#fffdf6" stroke="#f55f8a" stroke-width="2.5" stroke-dasharray="4 3"/></svg>`,
  nk:`<svg viewBox="0 0 100 72" aria-hidden="true"><rect x="22" y="5" width="58" height="62" rx="7" fill="#f55f8a"/><rect x="29" y="10" width="46" height="52" rx="4" fill="#fffdf6"/><path d="M34 22H70M34 31H70M34 40H58" stroke="#bfe3f4" stroke-width="2.5" stroke-linecap="round"/><g fill="#4a3526">${[14,26,38,50].map(y=>`<circle cx="22" cy="${y+3}" r="3.4"/>`).join('')}</g><path d="M52 57l6-19h14l6 19Z" fill="#ffd048" stroke="#4a3526" stroke-width="2"/><path d="M57 40c-3-9 5-12 8-8 3-4 11-1 8 8Z" fill="#ffacbd" stroke="#4a3526" stroke-width="2"/></svg>`};
 const card=(k,c,d,a,vi,an,sub,ex='')=>`<button class="gc${ex}" data-g="${k}" style="--c:${c};--d:${d}"><span class="ga">${a}</span><b>${U(vi,an)}</b><small>${sub}</small></button>`;
 // Dòng nhỏ dưới tên cuốn nhật kí không nói ra số bánh: số ấy để bé tự đếm
 const nk=td?(td.w?U('Hôm nay viết rồi','Written today'):U('Hôm nay có trang mới','A new page today')):vt?U(`${vt} trang đã viết`,`${vt} ${vt==1?'page':'pages'} written`):P.length?U('Có trang chưa viết','A page to write'):U('Làm bánh xong thì viết','Write after baking');
 screen(`<div class="goc scr"><div class="bar"><button class="rd" id="hm" aria-label="${U('Quay về','Go back')}">${ic('home')}</button><h1 class="gt">${U('Góc học của bé','My study corner')}</h1>${earBtn()}</div>
 <div class="talk"><div class="face"></div><button class="say" id="say" aria-live="polite"></button>${langBtn()}</div>
 <div class="gmw"><nav class="gm">${card('viet','#ffc4d2','#f55f8a',art.viet,'Tập viết số','Writing numbers',H.v?U(`${H.v} tờ đã viết xong`,`${H.v} ${H.v==1?'sheet':'sheets'} finished`):U('Mười số, từ 0 tới 9','Ten numbers, 0 to 9'))}
 ${card('tinh','#bfe3f9','#57b4e9',art.tinh,'Cộng và trừ','Adding and taking away',U(`Màn ${Math.min(6,H.c)} trên 6`,`Level ${Math.min(6,H.c)} of 6`))}
 ${card('ct','#c9f0d8','#27b27a',ctArt(),'Cách tính thú vị','Fun ways to do sums',U('Đếm bằng ngón tay','Count on your fingers'))}
 ${card('tkh','#ffe3ad','#eea02d',tkhArt()+(tkhMo()?'':ic('lock','lk')),'Toán khó hơn','Harder maths',tkhDem()?U(`${tkhDem()} màn đã xong`,`${tkhDem()} ${tkhDem()==1?'level':'levels'} done`):U('Nhân, chia, toán có lời, tính tiền','Times, divide, story problems, bills'),tkhMo()?'':' locked')}
 ${card('nk','#ffe08a','#e0a800',art.nk,'Nhật kí làm bánh','Baking diary',nk,td&&!td.w?' moi':'')}
 ${card('sach','#fffdf6','#e5d0a2',upPic('sach')+(life?'':ic('lock','lk')),'Sách và lớp học','Books and classes',U('Dùng tiền trong hũ','Uses money from the jar'),life?'':' locked')}</nav></div></div>`);
 tell(GW,L('Đây là góc học của bé. Bé muốn tập viết số, làm phép tính, hay viết nhật kí làm bánh?','This is your study corner. Would you like to write numbers, do sums, or write your baking diary?'),1,quiet===true);
 $('#say').onclick=()=>{if(Voice.on)say(Voice.last)};bindLang(()=>gocHoc());bindEar();$('#hm').onclick=()=>{hush();ghBack()()};
 const go={viet:hocViet,tinh:hocMuc,ct:cachTinh,tkh:()=>{if(!tkhMo()){shake($('[data-g=tkh]'));return snd.no()}toanKho()},nk:()=>hocNhatKi(),sach:()=>{const F=S.fin;if(!life){const b=$('[data-g=sach]'),n=TABS[1][2]-S.sold;shake(b);snd.no();return tell(GW,L(`Bé bán bánh thêm ${ch(n)} lần nữa thì góc này mở nhé!`,`Sell cakes ${E(n,'more time')} to open this corner!`))}
   shopTab='life';shopPick='u:'+(['sach','khoa'].find(x=>!F.up[x])||'sach');shop()}};
 $$('.gc').forEach(b=>b.onclick=()=>{if(b.dataset.g!='sach'||life){snd.pop(2);hush()}go[b.dataset.g]()});
}

/* Một bài trên tờ vở. o: {FS: [{v: số phải viết}], free: tờ tập viết (bé tự chọn viết ô nào), redo: xong rồi vẫn chạm ô để viết lại được, cls: lớp của trang vở,
   col: trên điện thoại cầm dọc thì trang vở nằm trên, ô viết nằm dưới và to hết chỗ còn lại (trang ngắn mới nên bật),
   ink: nét đã có sẵn của từng dòng (trang nhật kí đã viết), paper(c): HTML của trang vở, bind(c): gắn việc cho các nút riêng của trang sau mỗi lần vẽ,
   ask(prev,c): lời của bạn Gấu khi sang ô mới (prev: dòng vừa viết xong; -1 khi bé quay lại sửa; -2 khi bé vừa tự chọn ô; bỏ trống ở câu mở đầu),
   pre(): việc làm ngay trước khi trang vở được phóng cho vừa chỗ (trang nhật kí thu hình trước),
   clue(c): gợi ý khi bé chọn hay viết sai số, done(c,sẵn): cả bài xong, trả HTML đặt vào chỗ ô viết (sẵn: bài đã xong từ trước), undone(): bé chạm ô để viết lại sau khi xong}.
   c: {FS, fi, di: ô đang viết (fi = -1 khi chưa chọn ô nào), over, box(i,j), boxes(i)} */
function voBai(o){
 const who=GW,FS=o.FS,st=$('.stage'),ft=$('.foot');
 FS.forEach((f,i)=>{f.d=String(f.v).split('').map(Number);const k=o.ink?.[i];f.ink=Array.isArray(k)&&k.length==f.d.length?k.slice():f.d.map(()=>null)});
 let fi=-1,di=0,pk=false,miss=0,giup=false,over=false,PAD=null;
 st.classList.add('hds');st.innerHTML=`<div class="hdw ghw${o.col?' gcol':''}"><div class="vo ${o.cls||''}" id="vo"></div><div class="hpd" id="hpd"></div></div>`;
 const cur=()=>fi<0?-1:FS[fi].d[di];
 const empty=()=>{for(let i=0;i<FS.length;i++)for(let j=0;j<FS[i].d.length;j++)if(!FS[i].ink[j])return[i,j];return null};
 // Ô đã viết hiện đúng nét của bé (hoặc chữ số in, nếu bé nhờ viết giúp); chạm vào ô ấy để viết lại
 const box=(i,j)=>{const f=FS[i],k=f.ink[j],on=!over&&i==fi&&j==di,btn=!over||o.redo;
  return`<${btn?`button data-b="${i},${j}"`:'span role="img"'} class="hb${on?' hon':''}${k?' hfk':''}" aria-label="${U('Ô số','Number box')}${o.free?' '+f.v:''}${k?': '+f.d[j]:''}">${k?(k===1?`<b>${f.d[j]}</b>`:`<svg viewBox="0 0 100 140" aria-hidden="true"><path d="${netD(k)}"/></svg>`):on?'<i></i>':''}</${btn?'button':'span'}>`};
 const ctx=()=>({FS,fi,di,over,box,boxes:i=>`<span class="hbs">${FS[i].d.map((_,j)=>box(i,j)).join('')}</span>`});
 const paper=()=>{$('#vo').innerHTML=o.paper(ctx());
  $$('#vo .hb[data-b]').forEach(b=>b.onclick=()=>{const[i,j]=b.dataset.b.split(',').map(Number);
   // Tờ tập viết: chạm ô nào là chọn viết số ấy (nét cũ còn nguyên cho tới khi bé viết xong nét mới). Các tờ khác: chỉ ô đã viết mới chạm được, chạm là xoá để viết lại.
   if(!o.free){if(!FS[i].ink[j])return;FS[i].ink[j]=null}
   snd.pop(1);if(over){over=false;modes();o.undone?.()}
   go(i,j,o.free?-2:i!=fi?-1:undefined)});
  o.bind?.(ctx())};
 const how=()=>GHM=='chon'?(o.free?L('Bé chọn một số, rồi tô theo nét mờ nhé!','Pick a number, then trace the dotted line!'):L('Bé chọn số đúng, rồi tô theo nét mờ nhé!','Pick the right number, then trace the dotted line!')):L('Bé viết số thật to vào ô nhé!','Write the number nice and big in the box!');
 const go=(i,j,prev)=>{fi=i;di=j;pk=!!o.free;miss=0;giup=false;paper();pad();if(prev!==undefined)o.ask?.(prev,ctx())};
 const fill=k=>{PAD?.stop();const was=fi,d=cur();FS[fi].ink[di]=k;snd.pop(3);
  const full=FS[was].ink.every(Boolean),nx=empty();if(!nx)return done();
  // Tờ tập viết, cách "chọn số": viết xong một số thì bé tự chọn số kế tiếp
  if(o.free&&GHM=='chon'){fi=-1;pk=false;paper();pad();return o.ask?.(was,ctx())}
  if(nx[0]==was&&!full){say(num(d),true);return go(nx[0],nx[1])}
  go(nx[0],nx[1],full?was:-1)};
 const done=already=>{over=true;PAD?.stop();PAD=null;fi=-1;paper();$('#hpd').innerHTML=o.done(ctx(),already===true)||''};
 const modes=()=>{ft.innerHTML=`<div class="hmd" role="group" aria-label="${U('Cách viết số','How to write the number')}">${GHMODE.map(m=>`<button data-m="${m[0]}" class="${m[0]==GHM?'hon':''}" aria-pressed="${m[0]==GHM}"><svg viewBox="0 0 24 24" aria-hidden="true">${m[3]}</svg>${U(m[1],m[2])}</button>`).join('')}</div>`;
  $$('.hmd button',ft).forEach(b=>b.onclick=()=>{if(over||b.dataset.m==GHM)return;GHM=b.dataset.m;try{localStorage.setItem('tiem-banh-gh',GHM)}catch(e){}snd.pop(2);miss=0;giup=false;pk=!!o.free&&fi>=0;modes();
   // Tờ tập viết đổi sang "tự viết" lúc chưa chọn ô nào: sang luôn ô trống đầu tiên
   if(o.free&&GHM=='tu'&&fi<0){const nx=empty();if(nx)return go(nx[0],nx[1],-2)}
   pad();tell(who,how())})};
 // Phím số trên màn và phím số của bàn phím máy tính dùng chung một đường
 const tap=(k,b)=>{if(over)return;
  if(o.free){const i=FS.findIndex(f=>f.v==k);if(i<0)return;snd.pop(2);return go(i,0,-2)}
  if(fi<0)return;
  if(k==cur()){snd.pop(2);pk=true;pad();return GHN++<2?tell(who,L('Đúng rồi! ','That’s right! ')+L('Bé tô theo nét mờ, bắt đầu từ chấm xanh nhé!','Trace the dotted line, starting at the green dot!')):say(num(k),true)}
  miss++;snd.no();shake(b);tell(who,L('Chưa đúng. ','Not quite. ')+o.clue(ctx()));if(miss>1)$(`.hky [data-k="${cur()}"]`)?.classList.add('hht')};
 if(GHK)document.removeEventListener('keydown',GHK);
 GHK=ev=>{if(!$('#vo')||$('.shade')||over||!/^[0-9]$/.test(ev.key)||ev.ctrlKey||ev.metaKey||ev.altKey)return;const k=+ev.key;
  if($('.hky'))return tap(k,$(`.hky [data-k="${k}"]`));if(fi>=0&&k==cur())fill(1)};
 document.addEventListener('keydown',GHK);
 // Nút cây bút "viết giúp": chỉ hiện khi bé loay hoay mãi ở một ô
 const lo=()=>{giup=true;const g=$('#gvg');if(g){g.hidden=false;g.classList.add('hht')}};
 // Chỗ viết: bàn phím số để chọn, hoặc ô viết tay (có nét mẫu khi bé đã chọn đúng số)
 const pad=()=>{PAD?.stop();PAD=null;const P=$('#hpd');if(over)return;
  if(GHM=='chon'&&!pk){P.innerHTML=`<div class="hky">${[1,2,3,4,5,6,7,8,9,0].map(k=>`<button data-k="${k}"${o.free&&FS[k]?.ink[0]?' class="kx"':''} aria-label="${U('Số','Number')} ${k}">${k}</button>`).join('')}</div>`;
   return $$('.hky button',P).forEach(b=>b.onclick=()=>tap(+b.dataset.k,b))}
  if(fi<0){P.innerHTML='';return}
  PAD=oViet(P,{e:cur(),guide:GHM=='chon',who,bg:GH_OLI,clue:()=>o.clue(ctx()),fill,over:()=>over,missed:n=>{if(n>2)lo()},
   // Cạnh nút tẩy: nút quay lại bàn phím số (tờ tập viết), và nút "viết giúp"
   under:()=>`${o.free&&GHM=='chon'?`<button class="hx gkb" id="gk" aria-label="${U('Chọn số khác','Pick another number')}">${GH_KEYS}</button>`:''}<button class="hx gvg${giup?' hht':''}" id="gvg"${giup?'':' hidden'} aria-label="${U('Viết giúp','Write it for me')}">${GH_GIUP}</button>`,
   bind:()=>{const g=$('#gvg'),k=$('#gk');if(g)g.onclick=()=>fill(1);if(k)k.onclick=()=>{snd.back();hush();fi=-1;pk=false;if(!empty())return done(true);paper();pad()}},
   stuck:t=>{lo();tell(who,t+L('Khó quá thì chạm nút cây bút ở dưới, mình viết giúp.','If that is hard, tap the pencil button below and I will write it.'))}})};
 // Cho bài thử tự động: ô đang viết và chữ số phải viết
 voBai.xem=()=>({fi,di,e:cur(),over,pk,mode:GHM});
 // Mở bài: bài đã đủ số từ trước (trang nhật kí viết rồi) thì hiện luôn trang đã xong
 modes();const nx=empty();
 if(!nx)done(true);
 else if(o.free&&GHM=='chon'){paper();pad();o.ask?.(undefined,ctx())}
 else{fi=nx[0];di=nx[1];pk=!!o.free;paper();pad();o.ask?.(undefined,ctx())}
 o.pre?.();fit(innerWidth<600?1:1.2,'#vo');
}

/* ===== Tập viết số: một tờ mười ô, từ 0 tới 9. Mỗi số có hình mười ô bánh để bé thấy số ấy là bấy nhiêu cái. ===== */
function hocViet(){
 hush();frame(1,0,gocHoc);$('.play').classList.add('ghp');
 const FS=Array.from({length:10},(_,k)=>({v:k}));let last=-1,tinh=false;
 const dem=k=>`<span class="gdem" role="img" aria-label="${U(`${k} cái bánh`,k==1?'1 cake':`${k} cakes`)}">${rep(10,i=>`<i>${i<k?ic('pip'):''}</i>`)}</span>`;
 const xin=k=>GHM=='chon'?L(`Đây là số ${ch(k)}. `,`This is the number ${en(k)}. `)+L('Bé tô theo nét mờ, bắt đầu từ chấm xanh nhé!','Trace the dotted line, starting at the green dot!'):L(`Bé viết số ${ch(k)} vào ô nhé!`,`Write the number ${en(k)} in the box!`);
 voBai({FS,free:true,redo:true,col:true,cls:'vso',
  paper:c=>{if(c.fi>=0)last=c.fi;const k=last;
   return`<h3>${U('Tập viết số','Writing numbers')}</h3><div class="gso">${k<0?`<p>${U('Bé chọn một số nhé!','Pick a number!')}</p>`:`<b class="gn">${k}</b><span class="gw">${dem(k)}<em>${U(ch(k),en(k))}</em></span>`}</div>
   <div class="gox">${FS.map((f,i)=>`<span class="gb1${c.fi==i?' on':''}"><small>${i}</small>${c.box(i,0)}</span>`).join('')}</div>`},
  ask:(prev,c)=>{
   if(prev===undefined)return tell(GW,L('Mình cùng tập viết số nhé! ','Let us practise writing numbers! ')+(c.fi<0?L('Bé chọn một số, rồi tô theo nét mờ nhé!','Pick a number, then trace the dotted line!'):xin(c.fi)));
   if(prev<0)return tell(GW,xin(c.fi));
   tell(GW,L(`Giỏi lắm! Bé viết được số ${ch(prev)} rồi. `,`Well done! You wrote the number ${en(prev)}. `)+(c.fi<0?L('Bé chọn số khác nhé!','Pick another number!'):xin(c.fi)),1)},
  clue:c=>L(`Ô này để viết số ${ch(c.fi)}. Bé nhìn số mẫu trên trang vở nhé!`,`This box is for the number ${en(c.fi)}. Look at the number on the page!`),
  done:(c,san)=>{if(!tinh){tinh=true;S.hoc.v=Math.min(999,S.hoc.v+1);Store.save()}
   if(!san){snd.win();confetti();tell(GW,L('Bé viết đủ mười số rồi, giỏi quá! Bé được một ngôi sao.','You wrote all ten numbers. Well done! You get a star.'),1)}
   $('.foot').innerHTML=`<button class="big wt" id="bk">${ic('home')}${U('Về góc học','Study corner')}</button><button class="big pk" id="nx">${U('Tờ mới','New sheet')}${ic('go')}</button>`;
   $('#bk').onclick=()=>{hush();gocHoc()};$('#nx').onclick=hocViet;
   return`<div class="hok gsao">${ic('star')}<b>${S.hoc.v}</b></div>`}});
}

/* ===== Cộng và trừ: phép tính có hình (chạm từng quả để đếm), bé tự viết kết quả. Sáu màn, mỗi lượt năm phép tính; làm xong một lượt thì màn kế mở. ===== */
const HTN=[['Cộng tới 5','Adding up to 5','2 + 1'],['Trừ trong 5','Taking away within 5','4 − 1'],['Cộng tới 10','Adding up to 10','5 + 3'],['Trừ trong 10','Taking away within 10','9 − 4'],['Cộng tới 20','Adding up to 20','8 + 6'],['Trừ trong 20','Taking away within 20','15 − 7']];
const htMo=l=>S.all||l<=S.hoc.c;
// Ra một phép tính của màn lv, khác phép vừa làm
const htDe=(lv,not)=>{for(let g=0;;g++){let a,b;
  if(lv==1){a=rnd(1,4);b=rnd(1,5-a)}else if(lv==2){a=rnd(2,5);b=rnd(1,a-1)}
  else if(lv==3){const s=rnd(6,10);a=rnd(1,s-1);b=s-a}else if(lv==4){a=rnd(6,10);b=rnd(1,a-1)}
  else if(lv==5){const s=rnd(11,18);a=rnd(s-9,9);b=s-a}else{a=rnd(11,18);b=rnd(2,9)}
  const op=lv%2?'+':'-',k=a+op+b;if(k!=not||g>30)return{a,b,op,c:op=='+'?a+b:a-b,k}}};
function hocMuc(){
 const[d,x]=shade(`<h2>${U('Cộng và trừ','Adding and taking away')}</h2><p>${U('Bé chọn màn nào?','Which level?')}</p><div class="lvls ghl" style="--c:#bfe3f9">${HTN.map((t,i)=>{const l=i+1,m=htMo(l);return`<button class="lv" data-l="${l}" ${m?'':'disabled'} aria-label="${U('Màn','Level')} ${l}: ${U(t[0],t[1])}">${m?'':ic('lock')}<b>${l}</b><small>${t[2]}</small></button>`}).join('')}</div><button class="big wt" id="cl">${U('Quay lại','Back')}</button>`);
 say(L('Cộng và trừ. Bé chọn màn nào?','Adding and taking away. Which level?'));$('#cl',d).onclick=x;$$('.lv',d).forEach(b=>b.onclick=()=>{x();hocTinh(+b.dataset.l)});$$('.lv:not([disabled])',d).at(-1).focus();
}
function hocTinh(lv){
 hush();const N=5;let i=0,q=null;
 const bai=()=>{q=htDe(lv,q?.k);const{a,b,op,c}=q,cong=op=='+',dm=[],tong=cong?a+b:a;
  frame(N,i,gocHoc);$('.play').classList.add('ghp');
  // Hình của phép tính: cộng là hai nhóm quả hai màu; trừ là một nhóm, những quả bị lấy đi thì mờ và gạch chéo. Bé chạm từng quả để đếm, quả đã đếm mang số thứ tự.
  const qua=()=>rep(tong,n=>{const k=cong&&n>=a?'blue':'straw',bo=!cong&&n>=a-b,j=dm.indexOf(n);
   return bo?`<span class="gq bo">${ic(k)}</span>`:`<button class="gq${j<0?'':' dm'}" data-q="${n}"${j<0?'':` data-n="${j+1}"`} aria-label="${U(k=='blue'?'Quả việt quất':'Quả dâu',k=='blue'?'Blueberry':'Strawberry')}${j<0?'':' '+(j+1)}">${ic(k)}</button>`});
  const hoi=()=>cong?L(`${ch(a)} cộng ${ch(b)} bằng mấy?`,`What is ${en(a)} plus ${en(b)}?`):L(`${ch(a)} trừ ${ch(b)} bằng mấy?`,`What is ${en(a)} take away ${en(b)}?`);
  voBai({FS:[{v:c}],col:true,cls:'vti',
   paper:x=>`<h3>${U(HTN[lv-1][0],HTN[lv-1][1])}</h3><div class="gpt${tong>10?' g20':''}" style="--n:${Math.min(5,tong)}">${qua()}</div>
    <div class="gpe${cong?'':' tru'}" role="group" aria-label="${a} ${cong?'+':'−'} ${b} ="><b>${a}</b><i>${cong?'+':'−'}</i><b>${b}</b><i>=</i>${x.boxes(0)}</div>`,
   bind:()=>$$('#vo .gq[data-q]').forEach(t=>t.onclick=()=>{const n=+t.dataset.q,j=dm.indexOf(n);
    if(j<0){dm.push(n);t.classList.add('dm');t.dataset.n=dm.length;snd.pop(dm.length);return say(num(dm.length),true)}
    if(j==dm.length-1){dm.pop();t.classList.remove('dm');delete t.dataset.n;return snd.back()}shake(t)}),
   ask:prev=>{if(prev===undefined)tell(GW,hoi()+(c>9?L(' Số này có hai chữ số, bé viết từng chữ số một nhé!',' This number has two digits. Write one digit at a time!'):i?'':GHM=='chon'?L(' Bé chọn kết quả, rồi tô theo nét mờ nhé!',' Pick the answer, then trace the dotted line!'):L(' Bé viết kết quả vào ô nhé!',' Write the answer in the box!')))},
   clue:()=>cong?L('Bé đếm tất cả các quả nhé! Chạm vào từng quả để đếm.','Count all the fruit! Tap each one to count.'):L('Bé đếm những quả còn lại nhé! Chạm vào từng quả để đếm.','Count the fruit that is left! Tap each one to count.'),
   done:()=>{S.hoc.d=Math.min(9999,S.hoc.d+1);Store.save();snd.good();
    tell(GW,cong?L(`Đúng rồi! ${ch(a)} cộng ${ch(b)} bằng ${ch(c)}.`,`That’s right! ${en(a)} plus ${en(b)} makes ${en(c)}.`):L(`Đúng rồi! ${ch(a)} trừ ${ch(b)} bằng ${ch(c)}.`,`That’s right! ${en(a)} take away ${en(b)} leaves ${en(c)}.`),1);
    $('.foot').innerHTML=`<button class="big pk" id="nx">${U('Tiếp','Next')}${ic('go')}</button>`;$('#nx').onclick=()=>{hush();++i<N?bai():ket()};
    return`<div class="hok gsao">${ic('star')}</div>`}})};
 // Hết một lượt: màn kế mở ra (nếu còn), bé chọn làm tiếp hay về góc học
 const ket=()=>{const moi=lv<6&&S.hoc.c<=lv;if(moi){S.hoc.c=lv+1;Store.save()}const sau=lv<6&&htMo(lv+1)?lv+1:lv;
  frame(1,1,gocHoc);$('.play').classList.add('ghp');snd.win();confetti();
  tell(GW,L('Bé làm xong năm phép tính rồi, giỏi quá!','You finished five sums. Well done!')+(moi?L(` Màn ${ch(lv+1)} mở rồi đó.`,` Level ${en(lv+1)} is open now.`):''),1);
  $('.stage').innerHTML=`<div class="end ghe"><div class="w hop">${pal(GW,1)}</div><div class="card"><h3>${U(HTN[lv-1][0],HTN[lv-1][1])}</h3><div class="gst" role="img" aria-label="${U('Năm ngôi sao','Five stars')}">${rep(N,()=>`<i>${ic('star')}</i>`)}</div><p>${U(`Bé đã làm đúng ${S.hoc.d} phép tính`,`${S.hoc.d} ${S.hoc.d==1?'sum':'sums'} done so far`)}</p></div></div>`;fit(1.3);
  $('.foot').innerHTML=`<button class="big wt" id="bk">${ic('home')}${U('Về góc học','Study corner')}</button><button class="big pk" id="nx">${sau>lv?U(`Lên màn ${sau}`,`Level ${sau}`):U('Làm tiếp','More sums')}${ic('go')}</button>`;
  $('#bk').onclick=()=>{hush();gocHoc()};$('#nx').onclick=()=>hocTinh(sau)};
 bai();
}

/* ===== Nhật kí làm bánh: mỗi ngày có bán bánh là một trang. Bé đếm bánh trên trang rồi viết số bánh, nhìn dải ô rồi viết số tiền khách trả. =====
   Số liệu thật lấy từ S.nk (SoNK ở store.js ghi mỗi lần bán). Nét bé viết chỉ giữ trên máy này (NKM), không nằm trong bản lưu tiến độ: sang máy khác thì trang đã viết hiện chữ số in. */
const NKM={K:'tiem-banh-nk-muc',
 doc(){try{const j=JSON.parse(localStorage.getItem(NKM.K)||'{}');return j&&typeof j=='object'&&!Array.isArray(j)?j:{}}catch(e){return{}}},
 // Mỗi nét rút còn tối đa 18 điểm, toạ độ làm tròn
 ghi(pg,FS){try{const j=NKM.doc();j[pg.d]={n:pg.n,t:pg.t,i:FS.map(f=>f.ink.map(k=>k===1||!Array.isArray(k)?1:k.slice(0,4).map(s=>netRai([s],Math.min(18,Math.max(2,s.length))).map(q=>[Math.round(q[0]),Math.round(q[1])]))))};
   for(const k of Object.keys(j).sort().slice(0,-SoNK.MAX))delete j[k];localStorage.setItem(NKM.K,JSON.stringify(j))}catch(e){}},
 // Đọc lại như đọc chữ người lạ: sai dạng ở đâu thì ô đó hiện chữ số in
 lay(pg){const r=NKM.doc()[pg.d],ds=[String(pg.n).length,String(pg.t).length];if(!r||typeof r!='object'||r.n!==pg.n||r.t!==pg.t||!Array.isArray(r.i))return ds.map(n=>Array(n).fill(1));
  const pt=q=>Array.isArray(q)&&q.length==2&&q.every(v=>typeof v=='number'&&v>=0&&v<=140),net=s=>Array.isArray(s)&&s.length>0&&s.length<=40&&s.every(pt);
  return ds.map((n,i)=>Array.from({length:n},(_,j)=>{const k=r.i[i]?.[j];return Array.isArray(k)&&k.length>0&&k.length<=4&&k.every(net)?k:1}))}
};
let NKRO=null;
const NK_TH=['January','February','March','April','May','June','July','August','September','October','November','December'];
function hocNhatKi(ngay0){
 hush();const K=S.nk,P=K.p,nay=SoNK.nay();
 if(!P.length){frame(1,0,gocHoc);$('.play').classList.add('ghp');
  $('.stage').innerHTML=`<div class="card gtrg"><div class="gtv">${cake(SAMPLE[0])}</div><h3>${U('Nhật kí còn trống','The diary is still empty')}</h3><p>${U('Mỗi ngày bé bán bánh là có một trang mới.','Each day you sell cakes, you get a new page.')}</p></div>`;fit(1.3);
  tell(GW,L('Nhật kí còn trống. Bé vào tiệm làm bánh, bán bánh xong rồi về viết nhật kí nhé!','The diary is still empty. Bake and sell some cakes, then come back and write your diary!'));
  $('.foot').innerHTML=`<button class="big pk" id="nx">${U('Vào tiệm làm bánh','Go and bake')}${ic('go')}</button>`;$('#nx').onclick=()=>{hush();inNha=false;bakery()};return}
 let pi=P.findIndex(r=>r.d==ngay0);if(pi<0)pi=P.length-1;let mo=true;
 const trang=()=>{const pg=P[pi],hn=pg.d==nay,dd=pg.d%100,mm=(pg.d/100|0)%100,bs=K.bd==pg.d&&K.b.reduce((s,r)=>s+r.n,0)==pg.n?K.b:null;
  // Bánh của trang: đúng những cái bé làm hôm đó nếu còn trên kệ (cùng loại, trang trí trong ngày); không thì vẽ bánh mẫu của loại ấy. Hơn mười cái thì xếp vào khay mười cái. Từ một trăm cái thì mỗi trăm là một chồng mười khay.
  const t0=new Date(pg.d/1e4|0,mm-1,dd).getTime(),tren=S.shelf.filter(c=>c.id>=t0&&c.id<t0+864e5).sort((x,y)=>x.id-y.id),dung=new Set(),KS=Object.keys(CAKES);
  const cua=(k,j)=>{const c=tren.find(x=>x.t==k&&!dung.has(x.id));if(c){dung.add(c.id);return c}return mini(k,j)};
  const ds=bs?bs.flatMap((r,j)=>{const c=cua(r.k,j);return Array(r.n).fill(c)}):Array.from({length:pg.n},(_,j)=>mini(KS[j%3],j));
  const banh=()=>{const n=pg.n,tr=Math.floor(n/100),kh=n>10?Math.floor(n%100/10):0,le=n>10?n%10:n;
   return rep(tr,()=>`<span class="nkk nk100">${rep(10,()=>'<u></u>')}<b>100</b></span>`)+rep(kh,()=>`<span class="nkk">${rep(10,()=>`<i>${ic('pip')}</i>`)}<b>10</b></span>`)+ds.slice(n-le).map(c=>`<span class="nk1">${cake(c)}</span>`).join('')};
  // Dải ô đếm tiền: tới 30 nghìn thì mỗi nghìn một ô, mỗi mẻ bánh một màu; nhiều hơn thì gom từng chục (từng trăm, từng nghìn) thành một ô dài ghi số đếm tới đó
  const dai=()=>{const t=pg.t;if(t<=30){const mau=[];if(bs&&bs.reduce((s,r)=>s+r.t,0)==t)bs.forEach((r,j)=>{for(let k=0;k<r.t;k++)mau.push('pgb'[j%3])});return strip(t,i=>mau[i]||'p')}
   const ng=Math.floor(t/1000),tr=Math.floor(t%1000/100),chuc=Math.floor(t%100/10),le=t%10;return`<div class="nkt">${rep(ng,i=>`<i class="c1000">${(i+1)*1000}</i>`)}${rep(tr,i=>`<i class="c100">${ng*1000+(i+1)*100}</i>`)}${rep(chuc,i=>`<i class="c10">${t-t%100+(i+1)*10}</i>`)}${rep(le,i=>`<i>${t-le+i+1}</i>`)}</div>`};
  const nar=LANG=='en'&&innerWidth<=430,hoiN=()=>(hn?L('Hôm nay bé làm được mấy cái bánh?','How many cakes did you make today?'):L('Hôm đó bé làm được mấy cái bánh?','How many cakes did you make that day?'))+L(' Bé đếm bánh trên trang nhật kí nhé!',' Count the cakes on the diary page!')+(pg.n>10?L(' Mỗi khay có mười cái bánh.',' Each tray holds ten cakes.'):''),
   nhieu=v=>v>999?'':v>99?L(' Số này có ba chữ số, bé viết từng chữ số một nhé!',' This number has three digits. Write one digit at a time!'):v>9?L(' Số này có hai chữ số, bé viết từng chữ số một nhé!',' This number has two digits. Write one digit at a time!'):'',
   hoiT=()=>L('Khách trả tất cả mấy nghìn? Bé nhìn dải ô ở dưới nhé!','How much did the customers pay altogether? Look at the boxes below!')+nhieu(pg.t);
  const dau=mo&&P[P.length-1].d!=nay?L('Hôm nay bé chưa làm bánh. Đây là trang nhật kí lần trước. ','You have not baked today. Here is the last diary page. '):'';mo=false;
  frame(1,0,gocHoc);$('.play').classList.add('ghp');
  // Màn nhỏ mà số lớn: hình bánh, rồi tới dải ô đếm tiền, tự thu nhỏ cho trang vừa chỗ; ô số và nút bấm giữ nguyên cỡ. fit() chỉ thu cả trang khi vẫn chưa vừa.
  // Phải lập trước fit() của voBai: khi lời của bạn Gấu dài ra làm chỗ hẹp lại thì hình thu trước, trang thu sau.
  const co=()=>{const v=$('#vo'),st=$('.stage');if(!v||!st||!v.classList.contains('vnk'))return NKRO?.disconnect();const zp=+v.style.zoom||1,hs=[$('.nkc',v),$('.nkt',v)].filter(Boolean),vua=()=>v.getBoundingClientRect().height/zp<=st.clientHeight-16;
   hs.forEach(e=>e.style.zoom='');for(const e of hs)for(let z=.9;z>.39&&!vua();z-=.1)e.style.zoom=z.toFixed(1)};
  NKRO?.disconnect();NKRO=new ResizeObserver(co);NKRO.observe($('.stage'));
  voBai({FS:[{v:pg.n},{v:pg.t}],redo:true,cls:'vnk',pre:co,ink:pg.w?NKM.lay(pg):null,
   paper:c=>{const act=c.over?-1:c.fi;return`<h3${act==1?' class="an"':''}>${U('Nhật kí làm bánh','Baking diary')}</h3>
    <div class="nkh"><button class="nkv" id="nkp" ${pi>0?'':'disabled'} aria-label="${U('Trang trước','Earlier page')}">${ghMui('M15 4l-8 8 8 8')}</button><p class="nkd">${hn?`<small>${U('Hôm nay','Today')}</small>`:''}<b>${U(`${dd} tháng ${mm}`,`${dd} ${NK_TH[mm-1]}`)}</b></p><button class="nkv" id="nkn" ${pi<P.length-1?'':'disabled'} aria-label="${U('Trang sau','Later page')}">${ghMui('M9 4l8 8-8 8')}</button></div>
    <div class="nkc${act==0?' hon':''}" role="img" aria-label="${U('Bánh bé làm','The cakes you made')}">${banh()}</div>
    <div class="nkr${act==0?' hon':''}"><span>${U('Bé làm được','I made')}</span><p>${c.boxes(0)}<em>${U('cái bánh',pg.n==1?'cake':'cakes')}</em></p></div>
    <div class="nkr${act==1?' hon':''}"><span>${U('Khách trả tất cả','The customers paid')}</span><p>${c.boxes(1)}<em>${nar?'.000':U('nghìn','thousand')}</em></p></div>${act==1?dai():''}${c.over?`<span class="nks" aria-hidden="true">${ic('star')}</span>`:''}`},
   bind:()=>{co();const a=$('#nkp'),b=$('#nkn');if(a)a.onclick=()=>{if(pi>0){pi--;snd.pop(1);hush();trang()}};if(b)b.onclick=()=>{if(pi<P.length-1){pi++;snd.pop(1);hush();trang()}}},
   ask:(prev,c)=>tell(GW,prev===undefined?dau+hoiN():prev===0?L(`Đúng rồi, ${ch(pg.n)} cái bánh! `,`Yes, ${E(pg.n,'cake')}! `)+hoiT():c.fi==0?hoiN():hoiT()),
   clue:c=>c.fi==0?L('Bé đếm lại số bánh trên trang nhé!','Count the cakes on the page again!'):L('Bé nhìn dải ô màu ở dưới: ô cuối cùng là số mấy?','Look at the coloured boxes below: what number is on the last one?'),
   undone:()=>{if(pg.w){pg.w=0;Store.save()}},
   done:(c,san)=>{$('.foot').innerHTML=`<button class="big pk" id="nx">${ic('ok')}${U('Xong','Done')}</button>`;$('#nx').onclick=()=>{hush();gocHoc()};
    if(san)tell(GW,dau+L('Trang này bé viết xong rồi. Muốn viết lại thì chạm vào ô số nhé!','This page is already written. Tap a number box to write it again!'));
    else{pg.w=1;NKM.ghi(pg,c.FS);Store.save();snd.win();confetti();tell(GW,L(`Bé viết xong nhật kí rồi! ${ch(pg.n)} cái bánh, khách trả tất cả ${kv(pg.t)}.`,`Your diary page is done! ${E(pg.n,'cake')}, and the customers paid ${ke(pg.t)} altogether.`),1)}
    return`<div class="hok gsao">${ic('star')}</div>`}})};
 trang();
}
