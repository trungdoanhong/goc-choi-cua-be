// Nông trại: làm xong một việc thì kho của tiệm có thêm nguyên liệu. Mỗi khu có ba mức, làm đúng hai lần thì lên mức.
// Tám khu: lúa (bột), gà (trứng), bò (sữa), dâu, việt quất, cà chua, cây chanh (sữa bò thêm chanh thành phô mai), mía (đường).
Object.assign(ITEM,{
 tomatoG:()=>`<circle cy="3" r="17" fill="#8fd14f"/><path d="M5.300-13.200A17 17 0 01-5.800 19C9 15 12 0 5.300-13.200Z" fill="#62b32c"/><ellipse cx="-8" cy="0" rx="3" ry="4.500" fill="#d3f2ae"/><path d="M0-9L-11-16-5-8-13-4-3-6 0 1 3-6 13-4 5-8 11-16Z" fill="#2f8510"/><rect x="-1.500" y="-21" width="3" height="10" rx="1.500" fill="#2f8510"/>`,
 lime:()=>`<ellipse cx="0" cy="3" rx="18" ry="16" fill="#b5dd2b"/><path d="M4-12.500C16-9 20 3 16 11 12 17 4 19 0 19 10 13 12-1 4-12.500Z" fill="#8fbd18"/><path d="M-17 5Q-22 4-22 2-20 0-17 1Z" fill="#8fbd18"/><ellipse cx="-7" cy="-3" rx="4" ry="5.500" fill="#e1f48d"/><path d="M9-12C9-19 15-23 21-22 21-16 16-11 9-12Z" fill="#3a9c15"/><path d="M10-13L18-20" stroke="#2f8510" stroke-width="1.500" stroke-linecap="round"/>`,
 wheat:()=>`<path d="M0 22V-6" stroke="#d89200" stroke-width="4" stroke-linecap="round"/>${[[-7,-4,-30],[7,-4,30],[-7,5,-30],[7,5,30],[-6,-12,-20],[6,-12,20],[0,-17,0]].map(([x,y,r])=>`<ellipse cx="${x}" cy="${y}" rx="4.500" ry="8" fill="${x>0?'#e0a800':'#ffd048'}" transform="rotate(${r} ${x} ${y})"/>`).join('')}`,
 sprout:()=>`<ellipse cy="16" rx="17" ry="6" fill="#815531"/><path d="M0 16V2" stroke="#53b022" stroke-width="4" stroke-linecap="round"/><path d="M0 4C-14 4-16-8-13-12-4-12 0-4 0 4Z" fill="#6bbf2e"/><path d="M0 4C14 4 16-8 13-12 4-12 0-4 0 4Z" fill="#3a9c15"/>`,
 hen:()=>`<path d="M-20 6C-20-8-8-6-4-10-4-22 14-22 14-8 18 4 14 18-2 18-14 18-20 14-20 6Z" fill="#fff"/><path d="M8-19C14-17 14-12 14-8 18 4 14 18-2 18 10 8 10-8 8-19Z" fill="#f0e5d0"/><path d="M0-17C-2-24 4-25 5-21 8-25 13-22 10-17Z" fill="#ff7291"/><path d="M14-10L22-7 14-4Z" fill="#ffa634"/><circle cx="8" cy="-10" r="2" fill="${INK}"/><path d="M-10 4Q-2 12 4 3" fill="none" stroke="#e3cdb7" stroke-width="3" stroke-linecap="round"/>`,
 cow:()=>`<ellipse cx="-17" cy="-8" rx="7" ry="4.500" fill="#fff"/><ellipse cx="17" cy="-8" rx="7" ry="4.500" fill="#fff"/><path d="M-10-14Q-14-22-8-21M10-14Q14-22 8-21" stroke="#f6aa57" stroke-width="4" fill="none" stroke-linecap="round"/><rect x="-14" y="-17" width="28" height="33" rx="13" fill="#fff"/><path d="M2-17C14-17 14-8 14-3 6-2 0-8 2-17Z" fill="#72422d"/><rect x="-15" y="3" width="30" height="17" rx="8.500" fill="#ffbfcc"/><circle cx="-5" cy="11" r="2" fill="${INK}"/><circle cx="5" cy="11" r="2" fill="${INK}"/><circle cx="-6" cy="-5" r="2.200" fill="${INK}"/><circle cx="7" cy="-5" r="2.200" fill="#fff"/>`
});
Object.assign(NAME,{wheat:['bông','lúa'],sprout:['cây','lúa'],lime:['quả','chanh']});
Object.assign(NAME_EN,{wheat:['ear of wheat','ears of wheat','wheat','ear','ears'],sprout:['wheat plant','wheat plants','wheat','plant','plants'],lime:['lime','limes','limes','lime','limes']});
const FARM=[
 {k:'ruong',n:'Ruộng lúa',i:'wheat',c:'#ffd648',d:'#f3a71d',f:ruong,learn:'Trồng theo hàng: hàng nào cũng bằng nhau, nên đếm theo hàng là ra tất cả.',e:{n:'Wheat field',learn:'Planting in rows: every row is the same, so counting row by row gives the total.'}},
 {k:'ga',n:'Chuồng gà',i:'hen',c:'#ffba88',d:'#ef9441',f:trung,learn:'Xếp trứng vào vỉ: được mấy vỉ đầy, còn dư mấy quả (phép chia có dư).',e:{n:'Hen house',learn:'Packing eggs into trays: how many full trays, and how many eggs left over (division with a remainder).'}},
 {k:'bo',n:'Bò sữa',i:'cow',c:'#a3d8f6',d:'#57b4e9',f:sua,learn:'Đong sữa bằng ca lớn và ca nhỏ: nhiều cách ghép khác nhau mà vẫn ra cùng một lượng.',e:{n:'Dairy cow',learn:'Measuring milk with a big cup and a small cup: different combinations give the same amount.'}},
 {k:'dau',n:'Vườn dâu',i:'straw',c:'#ffacbd',d:'#fe5a8a',f:dau,learn:'So sánh hai luống: nối từng đôi, phần không có đôi chính là phần nhiều hơn.',e:{n:'Strawberry patch',learn:'Comparing two rows: match them in pairs, and the ones without a partner show how many more.'}},
 {k:'viet',n:'Bụi việt quất',i:'blue',c:'#bfcbff',d:'#7f95ff',f:viet,learn:'Ghép cho đủ: nhìn ô trống trong hộp là biết còn thiếu mấy quả (tách và gộp trong phạm vi 5, rồi 10).',e:{n:'Blueberry bush',learn:'Filling the box: the empty spaces show how many are missing (number bonds within 5, then 10).'}},
 {k:'cachua',n:'Vườn cà chua',i:'tomato',c:'#ffb9a8',d:'#ff4a2e',f:cachua,learn:'Hái quả chín, để lại quả xanh: bớt đi một phần thì còn lại bao nhiêu (phép trừ), rồi tìm phần còn nấp khi biết cả giàn và phần đã hái.',e:{n:'Tomato garden',learn:'Picking the ripe ones and leaving the green ones: taking a part away and seeing what is left (subtraction), then finding the hidden part when the whole and the picked part are known.'}},
 {k:'chanh',n:'Cây chanh',i:'lime',w:'milk',c:'#e1f48d',d:'#8fbd18',f:chanh,learn:'Sữa bò thêm chanh thành phô mai. Mỗi nồi sữa một quả chanh (tương ứng một với một), rồi mỗi nồi hai quả; mức cao: số nồi và số chanh không bằng nhau, bên ít hơn quyết định làm được mấy nồi.',e:{n:'Lime tree',learn:'Milk with lime turns into cheese. One lime for each pot (one-to-one matching), then two for each; at the top level the pots and limes are unequal, and the smaller amount decides how many pots can be made.'}},
 {k:'mia',n:'Ruộng mía',i:'cane',c:'#dcc6ff',d:'#9a63e6',f:mia,learn:'Chặt mía thành các khúc bằng nhau: chia đều, cộng lặp lại, và nhận ra số khúc luôn nhiều hơn số nhát chặt một.',e:{n:'Sugarcane field',learn:'Cutting cane into equal pieces: equal sharing, repeated addition, and noticing there is always one more piece than cuts.'}}
];
const zN=z=>U(z.n,z.e.n);
// Bảng trên: mỗi khu ra đúng món của nó
[['flour','bột','Lúa chín đem xay thành bột. Tiệm có thêm # túi bột!','flour',n=>`The ripe wheat is ground into flour. The bakery gets ${E(n,'more bag')} of flour!`],['egg','trứng','Gà cho trứng nè! Tiệm có thêm # quả trứng.','eggs',n=>`The hens laid eggs! The bakery gets ${E(n,'more egg')}.`],['milk','sữa','Bò cho sữa nè! Tiệm có thêm # hộp sữa.','milk',n=>`The cow gave milk! The bakery gets ${E(n,'more carton')} of milk.`],['straw','dâu','Hái dâu xong rồi! Tiệm có thêm # quả dâu.','strawberries',n=>`The strawberries are picked! The bakery gets ${E(n,'more strawberry','more strawberries')}.`],['blue','việt quất','Hái việt quất xong rồi! Tiệm có thêm # quả việt quất.','blueberries',n=>`The blueberries are picked! The bakery gets ${E(n,'more blueberry','more blueberries')}.`],['tomato','cà chua','Hái cà chua xong rồi! Tiệm có thêm # quả cà chua.','tomatoes',n=>`The tomatoes are picked! The bakery gets ${E(n,'more tomato','more tomatoes')}.`],['cheese','phô mai','Sữa bò thêm chanh đã đông lại thành phô mai. Tiệm có thêm # miếng phô mai!','cheese',n=>`The milk and lime have turned into cheese. The bakery gets ${E(n,'more piece')} of cheese!`],['sugar','đường','Mía ép ra nước ngọt, nấu lên thành đường. Tiệm có thêm # viên đường!','sugar',n=>`The cane is pressed for its sweet juice, then cooked into sugar. The bakery gets ${E(n,'more sugar cube')}!`]].forEach(([p,u,got,ue,gotE],i)=>Object.assign(FARM[i],{p,u,got,ue,gotE}));
// Lời chào ở nông trại, và hàng kho của tiệm (dùng chung cho bản 3D và bản phẳng)
const farmLine=()=>L('Bé muốn ra khu nào của nông trại?','Which part of the farm shall we visit?');
const khoRow=()=>`<b>${U('Kho của tiệm','Bakery pantry')}</b><span class="exc" aria-label="${U('Bột','Flour')} ${S.fin.stock}">${ic('sack')}<b>${S.fin.stock}</b></span>`;
const FEX=['egg','milk','straw','blue','tomato','cheese','sugar'];
// Hết bột thì nút Ruộng lúa sáng viền (lớp hint), để bé biết gặt lúa ở đâu
const farmOn=()=>true, fLv=k=>Math.min(3,1+Math.floor((S.farm[k]||0)/2));
function farm(quiet){
 if(!S.fin.begun)return opening(farm,U('Ra nông trại','To the farm'));
 cur=null;hush();if(W3.ok)return farm3(quiet);
 screen(`<div class="home field scr"><header class="land"><div class="bar"><button class="rd" id="hm" aria-label="${U('Về tiệm','Back to the bakery')}">${ic('home')}</button><h1>${U('Nông trại','Farm')}</h1>${earBtn()}</div>
 <svg viewBox="0 0 1000 230" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><circle cx="860" cy="60" r="38" fill="#ffd048"/><g fill="#fff"><ellipse cx="180" cy="62" rx="60" ry="20"/><ellipse cx="215" cy="46" rx="36" ry="22"/><ellipse cx="620" cy="44" rx="52" ry="16"/><ellipse cx="596" cy="33" rx="28" ry="17"/></g><path d="M0 170C160 90 330 120 470 160S800 90 1000 150V230H0Z" fill="#aae178"/><path d="M0 200C200 150 420 180 560 196S860 160 1000 190V230H0Z" fill="#90d25d"/><path d="M380 108L440 66 500 108V190H380Z" fill="#ff7291"/><path d="M468 86L500 108V190H456Z" fill="#ed3b71"/><path d="M372 112L440 62 508 112" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/><path d="M418 190V140H462V190Z" fill="#fff"/><path d="M418 140L462 190M462 140L418 190" stroke="#ed3b71" stroke-width="5"/>${g('cow',610,172,1.6)}${g('hen',330,186,1.1)}${g('hen',286,198,.9)}${[0,1,2,3,4].map(i=>g('wheat',730+i*44,172-i%2*5,1.3)).join('')}${[0,1,2].map(i=>g('mint',70+i*54,192,1)+g('straw',70+i*54,204,.7)).join('')}${[0,1].map(i=>`<circle cx="${930+i*40}" cy="196" r="19" fill="#3da768"/>`+g('blue',922+i*40,192,.36)+g('blue',938+i*40,203,.36)).join('')}</svg></header><div class="talk fl"><div class="face"></div><button class="say" id="say" aria-live="polite"></button>${langBtn()}</div>
 <div class="menu five eight"><div class="ledger">${khoRow()}${exRow(FEX)}</div>${FARM.map((z,i)=>`<button class="st${i==0&&!Shop.ready()?' hint':''}" data-z="${i}" style="--c:${z.c};--d:${z.d}">${ic(z.i,'pic')}<b>${zN(z)}</b><span class="pips">${[1,2,3].map(l=>ic(fLv(z.k)>=l?'star':'pip0')).join('')}</span></button>`).join('')}</div></div>`);
 bindEar();$('#hm').onclick=()=>{hush();home()};tell(3,farmLine(),1,quiet===true);$('#say').onclick=()=>{if(Voice.on)say(Voice.last)};bindLang(()=>farm());$$('[data-z]').forEach(b=>b.onclick=()=>zone(+b.dataset.z));
}
// Nông trại 3D: vẫn là ngôi làng, máy quay lia tới khu nông trại (tám khu). Tên các khu là hàng nút ở đáy màn (không đè lên hình); chạm thẳng vào khu trong hình cũng được.
function farm3(quiet){
 const V=village(),stack=V.lay=='tall'||innerWidth<660;
 screen(`<div class="world farm scr ${stack?'tl':''}"><div class="w3" id="w3"></div>
 <header class="top"><button class="rd" id="hm" aria-label="${U('Ra làng','Back to the village')}">${ic('home')}</button><h1>${U('Nông trại','Farm')}</h1>${earBtn()}</header>${capBar()}
 <nav class="dock fd"><div class="kho">${khoRow()}${FEX.map(k=>`<span class="exc" aria-label="${U(EX[k],EX_EN[k])} ${S.fin.ex[k]}">${ic(k)}<b>${S.fin.ex[k]}</b></span>`).join('')}</div>
 <div class="fz">${FARM.map((z,i)=>`<button class="zt${i==0&&!Shop.ready()?' hint':''}" data-z="${i}"><i>${ic(z.i)}</i><span><b>${zN(z)}</b><span class="pips">${[1,2,3].map(l=>ic('star',fLv(z.k)>=l?'':'off')).join('')}</span></span></button>`).join('')}</div></nav></div>`);
 const hb=capShow(3,farmLine(),()=>farm(),quiet===true);
 Object.assign(V.view,V.zone.f);V.inset={t:62,r:0,b:hb||150,l:0};V.tags=[];V.hits=V.fhits;V.onPick=id=>zone(+String(id).slice(1));
 V.resize=()=>{if(layNow()!=V.lay||stack!=(V.lay=='tall'||innerWidth<660))setTimeout(()=>{if($('.world.farm'))farm(true)})};
 W3.show($('#w3'),V);bindEar();$('#hm').onclick=()=>{hush();home()};$$('[data-z]').forEach(b=>b.onclick=()=>zone(+b.dataset.z));
}
// back: nút quay về (mặc định là nông trại; tới từ màn hết bột thì quay lại màn ấy)
function zone(i,back=farm){
 const z=FARM[i];frame(1,0,back);$('.play').classList.add('field');
 z.f(R_(9,fLv(z.k),rnd(0,2),'cookie',3,R=>{
  if(R.bad<2)S.farm[z.k]=(S.farm[z.k]||0)+1;
  const F=S.fin,p=z.p,cap=Shop.cap(),had=p=='flour'?F.stock:F.ex[p],add=Math.max(0,Math.min(2,cap-had)),now=had+add,art=p=='flour'?'sack':p;
  if(p=='flour')F.stock=now;else F.ex[p]=now;if(!add)F.money++;Shop.touch();
  // Bé đang làm bánh dở mà hết bột nên ra gặt lúa: đủ bột thì mời bé về làm bánh tiếp, chưa đủ thì gặt thêm
  const go=p=='flour'&&dangDo,ok=go&&Shop.ready(),nb=Shop.batch();
  frame(1,1,back);$('.play').classList.add('field');snd.win();confetti();
  tell(3,(add?L(z.got.replace('#',ch(add)),z.gotE(add)):L(`Kho ${z.u} đầy rồi! Mình mang ra chợ bán, được một nghìn.`,`The pantry is full of ${z.ue}! We sell the extra at the market and get one thousand.`))+(!go?'':ok?L(' Đủ bột rồi, mình về làm bánh thôi!',' That is enough flour. Let us go back and bake!'):L(` Làm bánh cần ${ch(nb)} túi, bé gặt thêm nhé!`,` Baking needs ${E(nb,'bag')}, so let us harvest some more!`)),1);
  $('.stage').innerHTML=`<div class="end${z.w?' e3':''}" style="align-items:center">${z.w?`<div class="hop duo2">${ic(z.w)}<b>+</b>${ic(z.i)}</div><div style="width:44px">${ic('go')}</div><div style="width:min(120px,26vw)" class="pop">${ic(art)}</div>`:`<div style="width:min(150px,30vw)" class="hop">${ic(z.i)}</div>${z.i==art?'':`<div style="width:54px">${ic('go')}</div><div style="width:min(150px,30vw)" class="pop">${ic(art)}</div>`}`}<div class="card"><h3>${U('Kho của tiệm','Bakery pantry')}</h3><div class="toks sm" style="--n:6">${rep(cap,j=>`<span class="tok ${j<now?(j>=had?'pop glow':''):'e'}">${j<now?ic(art):''}</span>`)}</div></div></div>`;
  $('.foot').innerHTML=ok?`<button class="big wt" id="nx">${U('Gặt tiếp','Harvest again')}</button><button class="big pk" id="bb">${U('Làm bánh','Bake')}${ic('go')}</button>`:`<button class="big wt" id="bk">${ic('home')}${U('Nông trại','Farm')}</button><button class="big pk" id="nx">${go?U('Gặt tiếp','Harvest again'):U('Làm tiếp','Again')}${ic('go')}</button>`;
  if(ok)$('#bb').onclick=()=>{hush();dangDo=null;go()};else $('#bk').onclick=farm;$('#nx').onclick=()=>zone(i,back);
 }));
}
// Hái cà chua chín: quả đỏ hái vào giỏ, quả xanh để lại trên giàn (bớt đi phần chưa chín thì còn lại bao nhiêu).
// Mức 1: tự tay hái rồi đếm. Mức 2: nghĩ trước, rồi quả chín mới vào giỏ. Mức 3: biết cả giàn có mấy quả và đã hái mấy quả, tìm số quả xanh còn nấp dưới lá.
const LEAFB=`<svg viewBox="0 0 200 112" aria-hidden="true"><ellipse cx="58" cy="62" rx="46" ry="27" fill="#3a9c15" transform="rotate(-18 58 62)"/><ellipse cx="142" cy="62" rx="46" ry="27" fill="#3a9c15" transform="rotate(18 142 62)"/><ellipse cx="100" cy="46" rx="52" ry="31" fill="#53b022"/><ellipse cx="66" cy="78" rx="42" ry="23" fill="#6bbf2e" transform="rotate(12 66 78)"/><ellipse cx="136" cy="80" rx="42" ry="23" fill="#6bbf2e" transform="rotate(-12 136 80)"/><path d="M58 40Q100 22 142 40M34 80Q66 66 96 84M106 86Q136 68 168 82" stroke="#2f8510" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="100" cy="60" r="21" fill="#fffcf3"/><text x="100" y="71" text-anchor="middle" font-size="32" font-weight="800" fill="${INK}" font-family="Baloo 2">?</text></svg>`;
function cachua(R){
 const Lv=R.lv,N=[0,rnd(4,6),rnd(6,9),rnd(7,10)][Lv],G=Lv==1?rnd(1,2):Lv==2?rnd(2,4):rnd(2,Math.min(5,N-3)),Rd=N-G,v=mix([...Array(G).fill(1),...Array(Rd).fill(0)]).map(g=>({g,in:Lv==3&&!g})),bk=[];
 v.forEach((o,i)=>{if(o.in)bk.push(i)});let lock=false,dim=false,open=Lv<3;
 R.stage.innerHTML=`<div class="work"><div class="card vine"><h3>${U('Giàn cà chua','Tomato vine')}</h3>${Lv==3?`<div class="vsum" role="img" aria-label="${U(`Cả giàn có ${N} quả`,`${N} tomatoes in all`)}"><b>${N}</b>${ic('tomato')}</div>`:''}<div id="vn"></div></div><div class="card vine"><h3>${U('Giỏ của bé','Your basket')}</h3><div id="bk"></div></div></div>`;
 const draw=last=>{
  $('#vn').innerHTML=!open?`<div class="lfb">${LEAFB}</div>`:`<div class="toks" style="--n:5">${v.map((o,i)=>o.in?(Lv==3?'':'<span class="tok e"></span>'):Lv==1?`<button class="tok" data-i="${i}" aria-label="${o.g?U('Quả xanh, chưa chín','Green tomato, not ripe yet'):U('Quả chín đỏ: chạm để hái','Ripe red tomato: tap to pick')}">${ic(o.g?'tomatoG':'tomato')}</button>`:`<span class="tok ${o.g&&dim?'gone':''}">${ic(o.g?'tomatoG':'tomato')}</span>`).join('')}</div>`;
  $('#bk').innerHTML=bk.length?`<div class="toks" style="--n:5">${bk.map((i,j)=>Lv==1?`<button class="tok ${j==last?'pop':''}" data-j="${j}" aria-label="${U('Trả lại giàn','Put it back on the vine')}">${ic('tomato')}</button>`:`<span class="tok">${ic('tomato')}</span>`).join('')}</div>`:`<span class="hintt">${U('Giỏ đang trống','The basket is empty')}</span>`;
  if(Lv>1)return;
  $$('#vn .tok[data-i]').forEach(b=>b.onclick=()=>{if(lock)return;const i=+b.dataset.i;
   if(v[i].g){shake(b);return R.no(L('Quả này còn xanh, chưa chín đâu. Mình để nó lại trên giàn nhé!','This one is still green. It is not ripe yet, so we leave it on the vine!'))}
   v[i].in=true;bk.push(i);snd.pop(bk.length);draw(bk.length-1);say(num(bk.length),true)});
  $$('#bk .tok[data-j]').forEach(b=>b.onclick=()=>{if(lock)return;const[i]=bk.splice(+b.dataset.j,1);v[i].in=false;snd.back();draw();say(num(bk.length),true)})};
 draw();
 if(Lv==3){
  R.task(L(`Giàn này có tất cả ${ch(N)} quả cà chua. Bé đã hái ${ch(Rd)} quả chín vào giỏ. Dưới đám lá còn mấy quả xanh?`,`This vine has ${E(N,'tomato','tomatoes')} in all. You have picked ${en(Rd)} ripe ones. How many green ones are still hiding under the leaves?`));
  return choose(R,G,{min:1,onNo:()=>{open=true;draw();R.no(L('Mình vén lá ra xem nhé. Bé đếm những quả xanh!','Let us lift the leaves and look. Count the green ones!'))},
   onYes:()=>{open=true;draw();R.ok(L(`Đúng rồi! Cả giàn ${ch(N)} quả, đã hái ${ch(Rd)} quả, còn ${ch(G)} quả xanh. Chờ chúng chín đỏ rồi mình hái tiếp nhé.`,`That’s right! ${en(N)} in all and ${en(Rd)} picked, so ${en(G)} green ones are left. We will pick them when they turn red.`),`${N} − ${Rd} = ${G}`)}})}
 const eq=`${N} − ${G} = ${Rd}`;
 if(Lv==2){
  R.task(L(`Giàn có ${ch(N)} quả cà chua, trong đó ${ch(G)} quả còn xanh, chưa hái được. Hái hết quả chín thì bé được mấy quả?`,`The vine has ${E(N,'tomato','tomatoes')}. ${en(G)} of them are still green and cannot be picked. If you pick all the ripe ones, how many will you get?`));
  return choose(R,Rd,{min:1,onNo:()=>{dim=true;draw();R.no(L('Quả xanh thì mình để lại. Bé đếm những quả đỏ thôi nhé!','We leave the green ones. Count only the red ones!'))},
   onYes:()=>{dim=false;v.forEach((o,i)=>{if(!o.g){o.in=true;bk.push(i)}});draw();R.ok(L(`Đúng rồi! ${ch(N)} quả, bớt ${ch(G)} quả xanh, còn ${ch(Rd)} quả chín vào giỏ.`,`That’s right! ${en(N)} take away ${en(G)} green ones leaves ${en(Rd)} ripe ones for the basket.`),eq)}})}
 R.task(L('Cà chua chín thì màu đỏ, quả xanh là chưa chín. Bé chạm vào những quả chín đỏ để hái vào giỏ nhé!','Ripe tomatoes are red. The green ones are not ripe yet. Tap the ripe red tomatoes to put them in the basket!'));
 doneBtn(R,()=>{if(lock)return;const left=v.filter(o=>!o.g&&!o.in).length;
  if(left){R.miss();shake($('#vn'));return R.no(L(`Trên giàn còn ${ch(left)} quả chín đỏ. Bé hái nốt nhé!`,left==1?'There is still one ripe red tomato on the vine. Pick it too!':`There are still ${en(left)} ripe red tomatoes on the vine. Pick them too!`))}
  lock=true;snd.good();R.task(L('Hái xong rồi! Bé hái được mấy quả cà chua chín?','All picked! How many ripe tomatoes did you pick?'));
  choose(R,Rd,{min:1,dot:true,onNo:()=>R.no(L('Bé đếm những quả đỏ trong giỏ nhé!','Count the red tomatoes in the basket!')),
   onYes:()=>R.ok(L(`Đúng rồi! Giàn có ${ch(N)} quả, để lại ${ch(G)} quả xanh, bé hái được ${ch(Rd)} quả chín.`,`That’s right! The vine had ${E(N,'tomato','tomatoes')}. You left ${en(G)} green and picked ${en(Rd)} ripe.`),eq)})},U('Hái xong','Done picking'));
}
// Làm phô mai: sữa bò thêm nước chanh thì đông lại thành phô mai. Bé hái chanh cho từng nồi sữa.
// Mức 1: mỗi nồi một quả (có bao nhiêu nồi thì cần bấy nhiêu quả). Mức 2: mỗi nồi hai quả. Mức 3: nghĩ trước, số nồi sữa và số quả chanh
// không bằng nhau: ghép đôi thì thấy bên nào ít hơn, làm được bấy nhiêu nồi.
const POT=y=>`<svg viewBox="0 0 80 58" aria-hidden="true"><ellipse cx="40" cy="52" rx="30" ry="5" fill="#4a352618"/><path d="M10 16H70V40a10 10 0 01-10 10H20a10 10 0 01-10-10Z" fill="#b9c5d3"/><path d="M56 16H70V40a10 10 0 01-10 10H50Q58 40 56 16Z" fill="#9fb0c0"/><rect x="2" y="21" width="10" height="7" rx="3.500" fill="#8190a0"/><rect x="68" y="21" width="10" height="7" rx="3.500" fill="#8190a0"/><ellipse cx="40" cy="16" rx="30" ry="9" fill="#dfe7ea"/><ellipse cx="40" cy="17" rx="26" ry="6.500" fill="${y?'#ffe07a':'#fff'}"/>${y?'<ellipse cx="32" cy="16" rx="8" ry="2.500" fill="#fff3b0"/>':'<ellipse cx="32" cy="15.500" rx="8" ry="2" fill="#eaf4fb"/>'}</svg>`;
function chanh(R){
 const Lv=R.lv;
 if(Lv==3){ // có M nồi sữa và T quả chanh, mỗi nồi cần một quả: làm được mấy nồi phô mai?
  const[M,T]=any([[3,2],[4,2],[4,3],[5,3],[5,4],[6,4],[2,4],[3,5],[3,4],[4,6],[2,3],[4,5]]),mn=Math.min(M,T),d=Math.abs(M-T),W=Math.max(M,T);let pair=false,made=false;
  const pot=i=>`<span class="tok ${pair&&i>=mn?'glow':''}">${made&&i<mn?ic('cheese'):POT(0)}</span>`,lim=i=>`<span class="tok ${pair&&i>=mn?'glow':''}">${made&&i<mn?'':ic('lime')}</span>`;
  const draw=()=>R.stage.innerHTML=pair?`<div class="card"><div class="toks" style="--n:${W}">${rep(W,i=>i<M?pot(i):'<span class="tok"></span>')}${rep(W,i=>i<T?lim(i):'<span class="tok"></span>')}</div></div>`
   :`<div class="work"><div class="card"><h3>${U('Nồi sữa bò','Pots of milk')}</h3><div class="toks" style="--n:${Math.min(M,3)}">${rep(M,pot)}</div></div><div class="card"><h3>${U('Chanh','Limes')}</h3><div class="toks" style="--n:${Math.min(T,3)}">${rep(T,lim)}</div></div></div>`;
  draw();
  R.task(L(`Có ${ch(M)} nồi sữa bò và ${ch(T)} quả chanh. Mỗi nồi sữa cần một quả chanh thì mới đông lại thành phô mai. Bé làm được mấy nồi phô mai?`,`There are ${E(M,'pot')} of milk and ${E(T,'lime')}. Each pot of milk needs one lime to turn into cheese. How many pots of cheese can you make?`));
  return choose(R,mn,{min:1,onNo:()=>{pair=true;draw();fit();R.no(L('Mình ghép mỗi nồi sữa với một quả chanh nhé. Ghép được mấy đôi?','Let us match each pot of milk with one lime. How many pairs can we make?'))},
   onYes:()=>{pair=made=true;draw();fit();R.ok(L(`Đúng rồi! ${M>T?`Có ${ch(M)} nồi sữa mà chỉ có ${ch(T)} quả chanh`:`Có ${ch(T)} quả chanh mà chỉ có ${ch(M)} nồi sữa`}, nên làm được ${ch(mn)} nồi phô mai. Còn dư ${ch(d)} ${M>T?'nồi sữa':'quả chanh'}.`,`That’s right! ${M>T?`There are ${E(M,'pot')} of milk but only ${E(T,'lime')}`:`There are ${E(T,'lime')} but only ${E(M,'pot')} of milk`}, so you can make ${E(mn,'pot')} of cheese. ${M>T?`${E(d,'pot')} of milk`:E(d,'lime')} ${d==1?'is':'are'} left over.`),`${W} − ${d} = ${mn}`)}})}
 const P=rnd(2,4),k=Lv,need=P*k,spare=rnd(1,2),pt=Array(P).fill(0);let lock=false,made=false;
 R.stage.innerHTML=`<div class="col"><div class="card bushc limec"><h3>${U('Cây chanh','Lime tree')}</h3><div class="ln" id="tr"></div></div><div class="pots" id="pt"></div></div>`;
 const used=()=>pt.reduce((a,b)=>a+b,0);
 const draw=()=>{$('#tr').innerHTML=rep(need+spare-used(),()=>`<button class="tok" aria-label="${U('Quả chanh: chạm để hái','Lime: tap to pick')}">${ic('lime')}</button>`);
  $('#pt').innerHTML=pt.map((n,i)=>`<button class="pot" data-i="${i}" aria-label="${U(`Nồi sữa ${i+1}`,`Pot of milk ${i+1}`)}">${made?`<span class="pop pch">${ic('cheese')}</span>`:POT(n>=k)}<span class="ln">${rep(k,j=>`<span class="tok ${j<n?'':'e'}">${j<n?ic('lime'):''}</span>`)}</span></button>`).join('');
  $$('#tr .tok').forEach(b=>b.onclick=()=>{if(lock)return;const i=pt.findIndex(n=>n<k);if(i<0){shake($('#pt'));return R.no(L('Nồi nào cũng đủ chanh rồi, không cần hái thêm nữa.','Every pot has enough limes now. No need to pick more.'))}pt[i]++;snd.pop(used());draw();say(num(used()),true)});
  $$('.pot').forEach(b=>b.onclick=()=>{const i=+b.dataset.i;if(lock||!pt[i])return;pt[i]--;snd.back();draw();say(num(used()),true)})};
 draw();
 R.task(L(`Sữa bò thêm nước chanh thì đông lại thành phô mai. Mỗi nồi sữa cần ${k==1?'một':ch(k)} quả chanh. Bé chạm vào chanh trên cây để hái cho từng nồi nhé!`,`Milk with lime juice turns into cheese. Each pot of milk needs ${E(k,'lime')}. Tap the limes on the tree to pick them for each pot!`));
 doneBtn(R,()=>{if(lock)return;const j=pt.findIndex(n=>n<k);
  if(j>=0){R.miss();shake($$('.pot')[j]);return R.no(pt[j]?L(`Nồi này mới có ${ch(pt[j])} quả chanh. Mỗi nồi cần ${ch(k)} quả, bé hái thêm nhé!`,`This pot only has ${E(pt[j],'lime')}. Each pot needs ${en(k)}. Pick some more!`):L(`Nồi này chưa có chanh. Mỗi nồi sữa cần ${k==1?'một':ch(k)} quả chanh nhé!`,`This pot has no lime yet. Each pot of milk needs ${E(k,'lime')}!`))}
  lock=true;snd.good();R.task(L('Nồi nào cũng đủ chanh rồi! Bé đã hái tất cả mấy quả chanh?','Every pot has its limes! How many limes did you pick in all?'));
  choose(R,need,{min:1,dot:Lv==1,near:Lv==1?2:3,onNo:()=>R.no(L('Bé đếm chanh trong các nồi nhé!','Count the limes in the pots!')),
   onYes:()=>{made=true;draw();R.ok(L(`Đúng rồi! ${ch(P)} nồi sữa, mỗi nồi ${k==1?'một':ch(k)} quả chanh, tất cả ${ch(need)} quả. Sữa gặp chanh đông lại thành phô mai rồi!`,`That’s right! ${E(P,'pot')} of milk with ${E(k,'lime')} in each makes ${en(need)} in all. The milk has turned into cheese!`),`${Array(P).fill(k).join(' + ')} = ${need}`)}})},U('Hái xong','Done picking'));
}
// Chặt mía thành khúc. Cây mía có N đốt; bé chạm vào chỗ nối giữa hai đốt để chặt, chạm lại chỗ đã chặt (hoặc nút trừ) để nối lại.
// Mức 1: mỗi khúc hai đốt, rồi đếm số khúc. Mức 2: chặt theo khúc mẫu. Mức 3: chia thành K khúc dài bằng nhau, rồi đếm số nhát chặt
// (số khúc luôn nhiều hơn số nhát chặt một).
const CANE_TUF=`<svg class="tuf" viewBox="0 0 30 60" aria-hidden="true"><path d="M2 30C10 10 22 4 28 2 22 12 16 22 8 32Z" fill="#6bbf2e"/><path d="M2 30C12 23 24 23 29 26 22 29 14 33 6 34Z" fill="#53b022"/><path d="M2 30C10 50 22 56 28 58 22 48 16 38 8 28Z" fill="#3a9c15"/></svg>`;
function mia(R){
 const Lv=R.lv,big=innerWidth>=640;let N,m,K;
 if(Lv==1){m=2;K=rnd(2,4);N=m*K}
 else if(Lv==2){[m,K]=any(big?[[2,3],[2,4],[3,2],[3,3],[3,4],[4,2],[4,3],[2,5]]:[[2,3],[2,4],[3,2],[4,2]]);N=m*K}
 else{[N,K]=any(big?[[6,2],[6,3],[8,2],[8,4],[9,3],[10,2],[10,5],[12,3],[12,4]]:[[6,2],[6,3],[8,2],[8,4]]);m=N/K}
 // bề rộng một đốt, tính theo khung để cả cây mía (và khúc mẫu cùng cỡ) nằm gọn trong màn
 const sw=Math.max(20,Math.min(46,Math.floor((Math.min(R.stage.clientWidth||360,760)-60-(N-1)*10)/N)));
 const cut=Array(N-1).fill(false),order=[];let lock=false;
 const pcs=()=>{const a=[];let n=1;cut.forEach(c=>{if(c){a.push(n);n=1}else n++});a.push(n);return a};
 // cây mía: các đốt nối nhau; chỗ nối là chỗ chạm. live: cây bé đang chặt (chỗ nối là nút bấm)
 const cane=(n,cuts,live)=>{let p=0;return`<div class="cane" style="--w:${sw}px">${rep(n,i=>{const s=`<span class="cs${i==0||cuts[i-1]?' l':''}${i==n-1||cuts[i]?' r':''}" data-p="${p}"></span>`;if(i==n-1)return s;const c=cuts[i];if(c)p++;
  return s+(live?`<button class="jt${c?' cut':''}" data-i="${i}" aria-label="${c?U('Chỗ đã chặt: chạm để nối lại','Cut: tap to join it again'):U('Chỗ nối: chạm để chặt','Joint: tap to cut here')}"></button>`:`<i class="jt"></i>`)})}${live?CANE_TUF:''}</div>`};
 R.stage.innerHTML=`<div class="col cnw" style="gap:10px">${Lv==2?`<div class="card smpc"><h3>${U('Khúc mẫu','Sample piece')}</h3>${cane(m,[],false)}</div>`:''}<div id="cn"></div>${minus()}</div>`;
 const draw=()=>{$('#cn').innerHTML=cane(N,cut,true);
  $$('#cn .jt').forEach(b=>b.onclick=()=>{if(lock)return;const i=+b.dataset.i;cut[i]=!cut[i];if(cut[i]){order.push(i);snd.pop(order.length)}else{order.splice(order.indexOf(i),1);snd.back()}draw();say(num(pcs().length),true)})};
 draw();
 $('.mn').setAttribute('aria-label',U('Nối lại nhát vừa chặt','Join the last cut again'));
 onMinus(()=>{if(lock||!order.length)return;cut[order.pop()]=false;snd.back();draw();say(num(pcs().length),true)});
 const piece=j=>$$(`#cn .cs[data-p="${j}"]`);
 const count=()=>setTimeout(async()=>{for(let j=0;j<K;j++){const s=piece(j);if(!s.length)return;s.forEach(e=>e.classList.add('glow'));snd.pop(j+1);say(num(j+1),true);await wait(1000)}},1400);
 R.task(Lv==1?L('Chặt cây mía này thành các khúc, mỗi khúc hai đốt. Bé chạm vào chỗ nối giữa hai đốt để chặt nhé!','Cut this sugarcane into pieces with two sections in each. Tap a joint between two sections to cut!')
  :Lv==2?L(`Chặt cây mía thành các khúc dài bằng khúc mẫu, mỗi khúc ${ch(m)} đốt. Bé chạm vào chỗ nối để chặt nhé!`,`Cut the sugarcane into pieces as long as the sample, with ${E(m,'section')} in each. Tap a joint to cut!`)
  :L(`Chặt cây mía này thành ${ch(K)} khúc dài bằng nhau. Bé chạm vào chỗ nối để chặt nhé!`,`Cut this sugarcane into ${E(K,'piece')} of the same length. Tap a joint to cut!`));
 doneBtn(R,()=>{if(lock)return;const a=pcs();
  if(Lv<3){const j=a.findIndex(x=>x!=m);
   if(j>=0){R.miss();piece(j).forEach(shake);return R.no(a[j]>m?L(`Khúc này dài ${ch(a[j])} đốt, còn dài quá. Mỗi khúc chỉ ${ch(m)} đốt thôi. Bé chặt thêm nhé!`,`This piece has ${E(a[j],'section')}. That is too long. Each piece needs only ${en(m)}. Cut it again!`)
    :L(`Khúc này chỉ có ${ch(a[j])} đốt, ngắn quá. Mỗi khúc cần ${ch(m)} đốt. Bé chạm vào chỗ đã chặt để nối lại nhé!`,`This piece only has ${E(a[j],'section')}. That is too short. Each piece needs ${en(m)}. Tap a cut to join it again!`))}
   lock=true;snd.good();R.task(L('Chặt xong rồi! Bé được mấy khúc mía?','All cut! How many pieces of sugarcane do you have?'));
   return choose(R,K,{min:1,dot:Lv==1,onNo:()=>{R.no(L('Mình đếm từng khúc nhé!','Let us count the pieces one by one!'));count()},
    onYes:()=>R.ok(L(`Đúng rồi! Cây mía ${ch(N)} đốt chặt được ${ch(K)} khúc, mỗi khúc ${ch(m)} đốt.`,`That’s right! A cane with ${E(N,'section')} makes ${E(K,'piece')} with ${en(m)} in each.`),`${Array(K).fill(m).join(' + ')} = ${N}`)})}
  if(a.length!=K){R.miss();shake($('#cn'));return R.no(a.length<K?L(`Mới được ${ch(a.length)} khúc. Mình cần ${ch(K)} khúc, bé chặt thêm nhé!`,`Only ${E(a.length,'piece')} so far. We need ${en(K)}. Cut some more!`)
   :L(`Được ${ch(a.length)} khúc rồi, nhiều quá. Mình chỉ cần ${ch(K)} khúc. Bé chạm vào chỗ đã chặt để nối lại nhé!`,`That makes ${E(a.length,'piece')}. That is too many. We only need ${en(K)}. Tap a cut to join it again!`))}
  if(a.some(x=>x!=m)){R.miss();const hi=Math.max(...a),lo=Math.min(...a);piece(a.indexOf(hi)).forEach(shake);
   return R.no(L(`Các khúc chưa dài bằng nhau: khúc dài nhất ${ch(hi)} đốt, khúc ngắn nhất ${ch(lo)} đốt. Bé nối lại rồi chặt chỗ khác nhé!`,`The pieces are not the same length yet. The longest has ${E(hi,'section')} and the shortest has ${en(lo)}. Join it again and cut somewhere else!`))}
  lock=true;snd.good();R.task(L(`Đẹp quá, ${ch(K)} khúc dài bằng nhau! Bé đã chặt mấy nhát?`,`Lovely, ${E(K,'piece')} of the same length! How many cuts did you make?`));
  choose(R,K-1,{min:1,onNo:()=>R.no(L('Mỗi chỗ hở là một nhát chặt. Bé đếm các chỗ hở nhé!','Each gap is one cut. Count the gaps!')),
   onYes:()=>R.ok(L(`Đúng rồi! ${ch(K-1)} nhát chặt thì được ${ch(K)} khúc. Số khúc luôn nhiều hơn số nhát chặt một.`,`That’s right! ${E(K-1,'cut')} make ${E(K,'piece')}. There is always one more piece than cuts.`),`${K-1} + 1 = ${K}`)})},U('Chặt xong','Done cutting'));
}
// Trồng m cây mỗi hàng, rồi tính cả ruộng
function ruong(R){
 const Lv=R.lv,h=[0,2,3,4][Lv]+(Lv>1?rnd(-1,1):0),m=[0,rnd(2,3),rnd(2,4),rnd(3,5)][Lv],v=Array(h).fill(0);let lock=false,ripe=false;
 R.stage.innerHTML=`<div class="col" style="gap:8px">${rep(h,i=>`<div class="lr">${minus()}<button class="lane" data-i="${i}" aria-label="${U('Hàng','Row')} ${i+1}"></button></div>`)}</div>`;
 const draw=l=>$$('.lane').forEach((e,i)=>e.innerHTML=rep(v[i],j=>`<span class="tok ${l==i&&j==v[i]-1?'pop':''}">${ic(ripe?'wheat':'sprout')}</span>`));draw();
 $$('.lane').forEach((e,i)=>e.onclick=()=>{if(lock)return;if(v[i]>=7){shake(e);return R.no(L('Luống này đầy rồi. Chạm nút trừ để nhổ bớt nhé!','This row is full. Tap the minus button to pull one out!'))}v[i]++;snd.pop(v[i]);draw(i);say(num(v[i]),true)});
 onMinus(i=>{if(lock||!v[i])return;v[i]--;snd.back();draw();say(num(v[i]),true)});
 R.task(L(`Trồng ${ch(h)} hàng lúa, hàng nào cũng ${ch(m)} cây. Chạm vào luống đất để trồng nhé!`,`Plant ${E(h,'row')} of wheat, with ${E(m,'plant')} in every row. Tap the soil to plant!`));
 doneBtn(R,()=>{if(lock)return;const j=v.findIndex(x=>x!=m);if(j>=0){R.miss();shake($$('.lane')[j]);return R.no(v[j]>m?L(`Hàng này có ${ch(v[j])} cây, dư rồi. Mỗi hàng chỉ ${ch(m)} cây thôi. Chạm nút trừ để nhổ bớt nhé!`,`This row has ${E(v[j],'plant')}. That is too many. Each row needs only ${en(m)}. Tap the minus button to pull one out!`):L(`Hàng này mới có ${ch(v[j])} cây. Mỗi hàng cần ${ch(m)} cây, trồng thêm nhé!`,`This row only has ${E(v[j],'plant')}. Each row needs ${en(m)}. Plant some more!`))}
  lock=true;ripe=true;draw();snd.good();R.task(L('Lúa chín vàng rồi! Cả ruộng có tất cả mấy bông lúa?','The wheat is golden and ripe! How many ears of wheat are there in the whole field?'));
  choose(R,h*m,{near:3,min:1,dot:Lv==1,onNo:()=>{R.no(L('Mình đếm theo từng hàng nhé!','Let us count row by row!'));setTimeout(async()=>{let i=0;for(const t of $$('.lane')){if(!t.isConnected)return;i++;t.classList.add('glow');snd.pop(i*2);say(num(m*i),true);await wait(1100)}},1500)},
   onYes:()=>R.ok(L(`Đúng rồi! ${ch(h)} hàng, mỗi hàng ${ch(m)} bông, tất cả ${ch(h*m)} bông.`,`That’s right! ${E(h,'row')} with ${en(m)} in each makes ${en(h*m)} in all.`),`${Array(h).fill(m).join(' + ')} = ${h*m}`)})},U('Trồng xong','Done planting'));
}
// Xếp trứng vào vỉ, có thể dư
function trung(R){
 const Lv=R.lv,c=[0,2,rnd(3,4),rnd(4,5)][Lv],q=[0,rnd(2,3),rnd(2,3),rnd(2,4)][Lv],du=Lv==1?0:rnd(1,c-1),n=c*q+du;let bx=[0],lock=false;
 R.stage.innerHTML=`<div class="col"><div class="card"><h3>${U('Ổ trứng','Nest')}</h3><div class="ln" id="nest" style="max-width:340px;min-height:44px;justify-content:center"></div></div><div class="pals" id="bx"></div></div>`;
 const used=()=>bx.reduce((a,b)=>a+b,0);
 const draw=()=>{$('#nest').innerHTML=rep(n-used(),()=>`<button class="tok" aria-label="${U('Trứng','Egg')}">${ic('egg')}</button>`)||`<h3>${U('Hết trứng','No eggs left')}</h3>`;$('#bx').innerHTML=bx.map((v,i)=>`<button class="vi" style="--c:${Math.min(c,3)}" data-i="${i}" aria-label="${U('Vỉ','Tray')} ${i+1}">${rep(c,j=>`<span class="tok ${j<v?'':'e'}">${j<v?ic('egg'):''}</span>`)}</button>`).join('');
  $$('#nest .tok').forEach(b=>b.onclick=()=>{if(lock)return;let i=bx.findIndex(v=>v<c);if(i<0){bx.push(0);i=bx.length-1}bx[i]++;snd.pop(bx[i]);draw()});
  $$('.vi').forEach(b=>b.onclick=()=>{const i=+b.dataset.i;if(lock||!bx[i])return;bx[i]--;if(!bx[i]&&bx.length>1)bx.splice(i,1);snd.back();draw()})};draw();
 R.task(L(`Có ${ch(n)} quả trứng. Mỗi vỉ xếp ${ch(c)} quả. Chạm vào trứng để xếp cho đầy các vỉ nhé!${du?' Vỉ nào không đầy thì bỏ trứng lại vào ổ.':''}`,`There are ${E(n,'egg')}. Each tray holds ${en(c)}. Tap the eggs to fill the trays!${du?' If a tray is not full, put its eggs back in the nest.':''}`));
 doneBtn(R,()=>{if(lock)return;const half=bx.findIndex(v=>v>0&&v<c);if(half>=0){if(!(n-used())&&du){R.miss();shake($$('.vi')[half]);return R.no(L(`Vỉ này mới có ${ch(bx[half])} quả, chưa đầy. Trứng dư thì chạm vào vỉ để cất lại ổ.`,`This tray only has ${en(bx[half])}. It is not full. Tap the tray to put the extra eggs back in the nest.`))}R.miss();shake($$('.vi')[half]);return R.no(L('Vẫn có vỉ chưa đầy. Xếp thêm cho đầy nhé!','One tray is not full yet. Add more eggs to fill it!'))}
  if(n-used()>=c){R.miss();shake($('#nest'));return R.no(L(`Trong ổ còn ${ch(n-used())} quả, đủ thêm một vỉ nữa đó!`,`There are still ${E(n-used(),'egg')} in the nest. That is enough for one more tray!`))}
  lock=true;R.ok(L(`Đúng rồi! ${ch(n)} quả xếp được ${ch(q)} vỉ đầy${du?`, còn dư ${ch(du)} quả`:', không dư quả nào'}.`,`That’s right! ${E(n,'egg')} fill ${E(q,'tray')}${du?`, with ${en(du)} left over`:', with none left over'}.`),`${n} : ${c} = ${q}${du?` ${U('dư','left over')} ${du}`:''}`)});
}
// Đong đúng lượng bằng hai loại ca; mức cao cần dùng ít lần nhất
function sua(R){
 const Lv=R.lv,big=[0,2,3,5][Lv],n=[0,rnd(3,5),rnd(5,8),rnd(7,12)][Lv],best=Math.floor(n/big)+n%big,p=[];let lock=false,asked=false;
 const jug=v=>{const H=190,u=H/(n+big),y=x=>214-x*u;return`<svg viewBox="0 0 200 240" style="width:min(230px,52vw)" role="img" aria-label="${U(`Bình có ${v} lít`,`The jug has ${v} litres`)}"><path d="M150 70h22a14 14 0 0114 14v54a14 14 0 01-14 14h-22" fill="none" stroke="#57b4e9" stroke-width="12"/><rect x="30" y="14" width="124" height="208" rx="18" fill="#eef5f8" stroke="#57b4e9" stroke-width="8"/><rect x="36" y="${y(v)}" width="112" height="${214-y(v)}" rx="6" fill="#fff"/><rect x="118" y="${y(v)}" width="30" height="${214-y(v)}" rx="6" fill="#f0e5d0"/>${rep(n+big-1,i=>`<path d="M36 ${y(i+1)}h${i+1==n?112:18}" stroke="${i+1==n?'#ff7291':'#4a352666'}" stroke-width="${i+1==n?5:3}" ${i+1==n?'stroke-dasharray="10 6"':''}/>`)}<g><rect x="62" y="${y(n)-15}" width="50" height="30" rx="10" fill="#ff7291"/><text x="87" y="${y(n)+9}" text-anchor="middle" font-size="24" font-weight="800" fill="#fff" font-family="Baloo 2">${n}</text></g></svg>`};
 const ca=v=>`<svg viewBox="0 0 80 80"><path d="M56 30h8a8 8 0 018 8v12a8 8 0 01-8 8h-9" fill="none" stroke="#8190a0" stroke-width="6"/><path d="M12 ${v>1?14:34}H58L54 70H16Z" fill="#abb8c6"/><path d="M42 ${v>1?14:34}H58L54 70H40Z" fill="#8190a0"/><circle cx="35" cy="52" r="14" fill="#fff"/><text x="35" y="60" text-anchor="middle" font-size="23" font-weight="800" fill="${INK}" font-family="Baloo 2">${v}</text></svg>`;
 R.stage.innerHTML=`<div class="work"><div id="jg"></div><div class="col"><div class="srcs"><button class="src" data-v="1">${ca(1)}${U('Ca 1 lít','1 litre cup')}</button><button class="src" data-v="${big}">${ca(big)}${U(`Ca ${big} lít`,`${big} litre cup`)}</button></div><button class="big wt" id="un" style="padding:6px 18px;font-size:18px">${ic('undo')}${U('Đổ bớt ra','Pour one back')}</button><div class="ln" id="lg" style="min-height:40px;font-size:24px;font-weight:800"></div></div></div>`;
 const s=()=>p.reduce((a,b)=>a+b,0),draw=()=>{$('#jg').innerHTML=jug(Math.min(s(),n+big));$('#lg').textContent=p.join(' + ')};draw();
 $$('.src').forEach(b=>src(b,()=>{if(lock)return;const v=+b.dataset.v;if(s()+v>n+big)return shake($('#jg'));p.push(v);snd.pop(p.length);draw();say(num(s()),true)}));
 $('#un').onclick=()=>{if(lock||!p.length)return;p.pop();snd.back();draw()};
 R.task(L(`Đổ sữa vào bình cho đúng ${ch(n)} lít, tới vạch hồng nhé!${Lv>1?' Thử tìm cách đổ ít lần nhất.':''}`,`Pour exactly ${E(n,'litre')} of milk into the jug, up to the pink line!${Lv>1?' Try to do it with the fewest pours.':''}`));
 doneBtn(R,()=>{if(lock)return;const v=s();if(v!=n){R.miss();shake($('#jg'));return R.no(v<n?L(`Mới được ${ch(v)} lít, chưa tới vạch ${ch(n)}.`,`Only ${E(v,'litre')} so far. Not up to the ${en(n)} line yet.`):L(`Được ${ch(v)} lít, quá vạch ${ch(n)} rồi. Đổ bớt ra nhé!`,`That is ${E(v,'litre')}, past the ${en(n)} line. Pour some back!`))}
  if(Lv>1&&p.length>best&&!asked){asked=true;return tell(3,L(`Đúng ${ch(n)} lít rồi! Bé đổ ${ch(p.length)} lần. Có cách chỉ cần ${ch(best)} lần thôi, bé muốn thử không? Không thì chạm Xong lần nữa.`,`Exactly ${E(n,'litre')}! You poured ${en(p.length)} times. There is a way with only ${E(best,'pour')}. Want to try? If not, tap Done again.`),1)}
  lock=true;R.ok(L(`Đúng ${ch(n)} lít, đổ ${ch(p.length)} lần!`,`Exactly ${E(n,'litre')}, in ${E(p.length,'pour')}!`),`${p.join(' + ')} = ${n}`)});
}
// Hai luống dâu: luống nào nhiều hơn, nhiều hơn mấy
function dau(R){
 const Lv=R.lv,mn=[0,rnd(1,3),rnd(3,5),rnd(4,6)][Lv],d=[0,rnd(1,2),rnd(1,3),rnd(2,4)][Lv],up=Math.random()<.5,a=up?mn+d:mn,b=up?mn:mn+d,W=mn+d;
 // Mức 2, 3: khoảng cách không đều, nên luống dài hơn chưa chắc nhiều hơn
 const bed=(n,i,gap)=>`<button class="lane" data-i="${i}" style="gap:${gap}px;justify-content:flex-start;padding-left:10px" aria-label="${U(`Luống ${i?'dưới':'trên'}`,`${i?'Bottom':'Top'} row`)}">${rep(n,()=>`<span class="tok">${ic('straw')}</span>`)}</button>`,gp=n=>Lv==1?4:n==mn?Math.min(34,Math.round((W*48-mn*44)/mn)+4):2;
 R.stage.innerHTML=`<div class="col" id="bd">${bed(a,0,gp(a))}${bed(b,1,gp(b))}</div>`;R.foot.innerHTML='';let st=0;
 const pair=()=>{$$('.lane').forEach(e=>{e.style.gap='4px';$$('.tok',e).forEach((t,i)=>{t.style.background=i<mn?'#ffffff66':'var(--yel)'})})};
 R.task(L('Luống nào có nhiều dâu hơn? Chạm vào luống đó nhé!','Which row has more strawberries? Tap that row!'));
 $$('.lane').forEach(e=>e.onclick=()=>{if(st)return;if((+e.dataset.i==0)!=up){R.miss();shake(e);pair();return R.no(L('Mình xếp từng đôi dâu thẳng nhau nhé. Luống nào còn quả không có đôi?','Let us line the strawberries up in pairs. Which row has berries without a partner?'))}
  st=1;snd.good();R.task(L('Đúng rồi! Nhiều hơn mấy quả?','That’s right! How many more?'));choose(R,d,{min:1,dot:Lv==1,onNo:()=>{pair();R.no(L('Quả nào có đôi thì bỏ qua. Bé chỉ đếm những quả ô vàng không có đôi thôi.','Skip the berries that have a partner. Count only the yellow ones without a partner.'))},onYes:()=>{pair();R.ok(L(`Đúng rồi! ${ch(W)} nhiều hơn ${ch(mn)} là ${ch(d)} quả.`,`That’s right! ${en(W)} is ${en(d)} more than ${en(mn)}.`),`${W} − ${mn} = ${d}`)}})});
}
// Hái việt quất cho đầy hộp: nhìn ô trống là biết còn thiếu mấy. Mức 1 hộp năm ô, mức 2 hộp mười ô, mức 3 nghĩ trước rồi mới hái.
function viet(R){
 const Lv=R.lv,N=Lv==1?5:10,have=Lv==1?rnd(1,4):rnd(2,8),need=N-have,spare=Lv<3?rnd(1,3):0;let got=0,lock=false,mark=false;
 const cell=i=>i<have?`<span class="tok">${ic('blue')}</span>`:i<have+got?`<button class="tok new ${mark?'glow':''} ${!mark&&i==have+got-1?'pop':''}" aria-label="${U('Trả lại bụi','Put it back')}">${ic('blue')}</button>`:`<span class="tok e ${mark?'glow':''}"></span>`;
 R.stage.innerHTML=`<div class="work">${Lv<3?`<div class="card bushc"><h3>${U('Bụi việt quất','Blueberry bush')}</h3><div class="ln" id="bu"></div></div>`:''}<div class="card"><h3>${U(`Hộp ${ch(N)} ô`,`Box of ${en(N)}`)}</h3><div class="vi tenf" style="--c:5" id="bx"></div></div></div>`;
 const draw=()=>{$('#bx').innerHTML=rep(N,cell);if(Lv<3)$('#bu').innerHTML=rep(need+spare-got,()=>`<button class="tok" aria-label="${U('Hái một quả','Pick one')}">${ic('blue')}</button>`)||`<h3>${U('Hết quả chín','No ripe ones left')}</h3>`;
  $$('#bu .tok').forEach(b=>b.onclick=()=>{if(lock)return;if(got>=need){shake($('#bx'));return R.no(L('Hộp đầy rồi, không bỏ thêm được nữa.','The box is full. No more room.'))}got++;snd.pop(have+got);draw();say(L(ch(have+got),en(have+got)),true)});
  $$('#bx .new').forEach(b=>b.onclick=()=>{if(lock)return;got--;snd.back();draw();say(L(ch(have+got),en(have+got)),true)})};
 draw();
 const eq=`${have} + ${need} = ${N}`;
 if(Lv==3){ // nghĩ trước: đếm ô trống trong đầu, chọn đáp số, rồi quả mới bay vào hộp
  R.task(L(`Hộp ${ch(N)} ô đã có ${ch(have)} quả. Còn thiếu mấy quả nữa thì đầy hộp?`,`The box of ${en(N)} has ${E(have,'berry','berries')}. How many more to fill it?`));
  return choose(R,need,{min:1,onNo:()=>{mark=true;draw();R.no(L('Bé đếm những ô vàng còn trống nhé!','Count the empty yellow spaces!'))},onYes:()=>{mark=false;got=need;draw();R.ok(L(`Đúng rồi! ${ch(have)} quả, thêm ${ch(need)} quả nữa là đủ ${ch(N)}.`,`That’s right! ${en(have)} and ${en(need)} more make ${en(N)}.`),eq)}})}
 R.task(L(`Hộp đựng ${ch(N)} quả, trong hộp đã có ${ch(have)} quả. Bé chạm vào quả trên bụi, hái thêm cho đầy hộp nhé!`,`The box holds ${en(N)} berries and already has ${en(have)}. Tap the berries on the bush to fill the box!`));
 doneBtn(R,()=>{if(lock)return;if(got<need){R.miss();shake($('#bx'));return R.no(L(`Hộp còn ${ch(need-got)} ô trống. Bé hái thêm cho đầy nhé!`,`${E(need-got,'space')} ${need-got==1?'is':'are'} still empty. Pick some more!`))}
  lock=true;mark=true;draw();snd.good();R.task(L('Hộp đầy rồi! Bé đã hái thêm mấy quả?','The box is full! How many berries did you add?'));
  choose(R,need,{min:1,dot:Lv==1,onNo:()=>R.no(L('Bé đếm những quả ở ô vàng nhé, đó là những quả bé vừa hái thêm.','Count the berries in the yellow spaces. Those are the ones you added.')),onYes:()=>R.ok(L(`Đúng rồi! Có ${ch(have)} quả, hái thêm ${ch(need)} quả là đầy hộp ${ch(N)} quả.`,`That’s right! ${E(have,'berry','berries')} and ${en(need)} more fill the box of ${en(N)}.`),eq)})},U('Hái xong','Done picking'));
}
