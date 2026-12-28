/* Góc đố, màn 9 trở đi: các bài khó hơn tám màn đầu, vẫn giải bằng hình và suy luận, không đặt ẩn.
   9 bậc thang bánh (dãy lớn dần đều), 10 san cho bằng nhau, 11 gấp đôi gấp ba, 12 xếp từ nhẹ tới nặng; màn 13 tới 16 ở hàm doVui4 cuối file. */
// Hộp quà trong bài bập bênh: bốn hộp cùng cỡ, khác màu và khác hình dán, nên nhìn bên ngoài không đoán được hộp nào nặng
const BXK=['star','heart','flower','moon'],BXC={star:['#ff8fab','#f25d84'],heart:['#8fd3ff','#4aa9ea'],flower:['#c1a4ff','#9a78ee'],moon:['#8fe4be','#4fbf93']};
const BXV={star:'ngôi sao',heart:'trái tim',flower:'bông hoa',moon:'mặt trăng'},BXE={star:'star',heart:'heart',flower:'flower',moon:'moon'};
const boxIn=k=>`<rect x="-21" y="-17" width="42" height="38" rx="6" fill="${BXC[k][0]}"/><rect x="-23" y="-21" width="46" height="12" rx="5" fill="${BXC[k][1]}"/><rect x="-4" y="-21" width="8" height="42" fill="#ffffff88"/><circle cy="5" r="12.500" fill="#fffdf7"/><g transform="translate(0 5) scale(.48)">${ITEM[k]()}</g>`;
const boxSvg=k=>`<svg viewBox="-26 -26 52 52" aria-hidden="true">${boxIn(k)}</svg>`;
// Bập bênh: bên nào nặng hơn thì chìm xuống. d = 1 là bên phải nặng hơn, d = -1 là bên trái nặng hơn
const seesaw=(l,r,d)=>`<svg viewBox="0 -16 220 144" aria-hidden="true"><path d="M22 123H198" stroke="#cdb48a" stroke-width="5" stroke-linecap="round"/><path d="M110 74L135 123H85Z" fill="#ffb03a"/><path d="M110 74L135 123H113Z" fill="#e88c12"/><g transform="rotate(${d*12} 110 72)"><rect x="8" y="67" width="204" height="11" rx="5.500" fill="#a66d37"/><rect x="8" y="67" width="204" height="5" rx="2.500" fill="#c98a4b"/><g transform="translate(45 36.500) scale(1.450)">${boxIn(l)}</g><g transform="translate(175 36.500) scale(1.450)">${boxIn(r)}</g></g><circle cx="110" cy="74" r="7" fill="#ff7291"/></svg>`;

function doVui3(R){
 if(R.lv>12)return doVui4(R);   // màn 13 tới 16 ở cuối file
 const tk=`<span class="tok">${cake(mini(R.t,R.r))}</span>`;
 if(R.lv==9){ // Bậc thang bánh: khay sau nhiều hơn khay trước cùng một số bánh. Bé xếp khay còn trống: khay cuối, rồi tới một khay ở giữa.
  const mid=R.r==2,step=R.r==0?1:R.r==1?2:any([2,3]),n=mid&&step==2?5:4,s0=step==3?1:rnd(1,2),seq=Array.from({length:n},(_,i)=>s0+i*step),q=mid?rnd(2,n-2):n-1,ans=seq[q];
  let v=0,lock=false,miss=0;
  R.stage.innerHTML=`<div class="card dq9${R.r?'':' nn'}"><div class="dqst">${seq.map((x,i)=>i==q?`<button class="dqk q" id="qk" aria-label="${U('Khay còn trống. Chạm để xếp thêm một cái bánh','The empty tray. Tap to add one cake')}"></button>`:'<div class="dqk"></div>').join('')}</div>${minus()}</div>`;
  // Một khay: số ở dưới cùng, rồi tới cái khay, bánh chồng dần lên. Khi bé cần giúp, mấy cái bánh trên cùng (phần nhiều hơn khay trước) sáng viền vàng.
  const col=(x,i)=>`<b class="dqv">${i==q&&!x?'?':x}</b><i></i>`+rep(x,j=>`<span class="tok${miss>1&&i&&i!=q&&j>=x-step?' glow':''}">${cake(mini(R.t,R.r))}</span>`);
  const draw=()=>$$('.dq9 .dqk').forEach((e,i)=>e.innerHTML=col(i==q?v:seq[i],i));draw();
  $('#qk').onclick=()=>{if(lock)return;if(v>=12)return shake($('#qk'));v++;snd.pop(v);draw();say(num(v),true)};
  onMinus(()=>{if(lock||!v)return;v--;snd.back();draw();if(v)say(num(v),true)});
  R.task(L('Các khay bánh xếp thành bậc thang: khay sau nhiều hơn khay trước.','The trays make a staircase: each tray has more cakes than the one before.')+' '+(mid?L('Một khay ở giữa còn trống.','One tray in the middle is empty.'):L('Khay cuối còn trống.','The last tray is empty.'))+' '+L('Bé chạm vào khay trống để xếp bánh cho đúng nhé!','Tap the empty tray to put the right number of cakes on it!'));
  return doneBtn(R,()=>{if(lock)return;
   if(v==ans){lock=true;$('.dq9').classList.remove('nn');return R.ok(L(`Đúng rồi! Khay sau nhiều hơn khay trước ${ch(step)} cái.`,`That’s right! Each tray has ${en(step)} more than the one before.`),seq.join(', '))}
   shake($('#qk'));if(!v)return R.no(L('Khay còn trống. Bé chạm vào khay trống để xếp bánh nhé!','The tray is still empty. Tap the empty tray to add cakes!'));
   miss++;R.miss();$('.dq9').classList.remove('nn');draw();
   R.no(miss>1?L(`Mẹo nè: khay sau nhiều hơn khay trước ${ch(step)} cái. Khay trước đó có ${ch(seq[q-1])} cái, thêm ${ch(step)} cái nữa là mấy?`,`Here is a tip: each tray has ${en(step)} more than the one before. The tray before it has ${en(seq[q-1])}. What is ${en(step)} more?`)
    :L('Chưa đúng rồi. Bé đếm từng khay nhé: khay sau nhiều hơn khay trước mấy cái?','Not quite. Count each tray: how many more does each tray have than the one before?'))})}
 if(R.lv==10){ // San cho bằng nhau: chuyển bánh từ chồng cao sang chồng thấp. Hơn nhau bốn cái thì chỉ cần đưa hai cái. Vòng cuối có ba bạn.
  const n=R.r==2?3:2,fr=n==2?[[2,7],[6,4]][R.r]:friends(3),N=fr.map(p=>PALS[p][0]),NE=fr.map(p=>PALS_EN[p]);let t,v;
  if(n==2){const b=rnd(1,3),d=R.r?4:2;t=b+d/2;v=mix([b+d,b])}else{t=rnd(3,4);v=mix(any([[t+3,t-1,t-2],[t+2,t+1,t-3],[t+2,t,t-2]]))}
  const v0=[...v],A=v0.indexOf(Math.max(...v0)),B=v0.indexOf(Math.min(...v0));let sel=-1,lock=false,miss=0,tip=false;
  // Mặt các bạn nằm dưới, bánh chồng lên trên như cột: chồng nào cao hơn là thấy ngay
  R.stage.innerHTML=`<div class="pals dqA">${fr.map((p,i)=>`<div class="pal"><button class="dqpl" data-p="${i}" aria-label="${U(`Chồng bánh của ${N[i]}`,`${NE[i]}’s pile of cakes`)}"></button><b class="dqv"></b><div class="hd"></div><h3>${U(N[i],NE[i])}</h3></div>`).join('')}</div>`;
  // Khi bé cần giúp: ô trống là chỗ còn thiếu cho đủ phần, bánh sáng viền vàng là bánh dư
  const draw=()=>$$('.dqA .pal').forEach((e,i)=>{const x=v[i],b=$('.dqpl',e);
   b.innerHTML=rep(tip?Math.max(x,t):x,j=>j<x?`<span class="tok${tip&&j>=t?' glow':''}${sel==i&&j==x-1?' up':''}">${cake(mini(R.t,R.r))}</span>`:'<span class="tok e"></span>');
   b.classList.toggle('on',sel==i);b.classList.toggle('want',sel>=0&&sel!=i);$('.dqv',e).textContent=x;$('.hd',e).innerHTML=pal(fr[i],lock?1:0)});
  draw();
  // Hai bạn: chạm chồng nào thì một cái bánh ở chồng đó sang chồng kia. Ba bạn: chạm để nhấc một cái lên, rồi chạm chồng muốn đặt xuống.
  $$('.dqA .dqpl').forEach((b,i)=>b.onclick=()=>{if(lock)return;
   if(n==2){if(!v[i])return shake(b);v[i]--;v[1-i]++;snd.pop(v[1-i]);draw();return say(num(v[1-i]),true)}
   if(sel<0){if(!v[i])return shake(b);sel=i;snd.pop(2);return draw()}
   if(sel!=i){v[sel]--;v[i]++;snd.pop(v[i]);say(num(v[i]),true)}else snd.back();sel=-1;draw()});
  R.task(n==2?L(`${N[A]} có ${ch(v0[A])} cái bánh, ${N[B]} chỉ có ${ch(v0[B])} cái. Bé chạm vào chồng bánh để chuyển một cái sang cho bạn kia, sao cho hai bạn bằng nhau nhé!`,`${NE[A]} has ${E(v0[A],'cake')} and ${NE[B]} has only ${en(v0[B])}. Tap a pile to move one cake to the other friend, until both have the same!`)
   :L('Ba bạn có số bánh khác nhau. Bé chạm vào một chồng bánh để nhấc một cái lên, rồi chạm vào chồng của bạn khác để đặt xuống, sao cho ba bạn bằng nhau nhé!','The three friends have different numbers of cakes. Tap a pile to pick one cake up, then tap another friend’s pile to put it down, until all three have the same!'));
  return doneBtn(R,()=>{if(lock)return;sel=-1;
   if(v.every(x=>x==t)){lock=true;tip=false;draw();const d=v0[A]-v0[B];
    return R.ok(n==2?L(`Đúng rồi! Mỗi bạn ${ch(t)} cái. ${N[A]} hơn ${N[B]} ${ch(d)} cái thì chỉ cần đưa ${ch(d/2)} cái, vì bên này bớt một thì bên kia thêm một.`,`That’s right! ${en(t)} each. ${NE[A]} had ${en(d)} more than ${NE[B]}, so giving ${en(d/2)} is enough: one pile loses one and the other gains one.`)
     :L(`Giỏi quá! Mỗi bạn ${ch(t)} cái. Chồng cao san bớt sang chồng thấp thì tất cả bằng nhau.`,`Well done! ${en(t)} each. Move cakes from the tall piles to the short ones and they all become equal.`),Array(n).fill(t).join(' = '))}
   miss++;R.miss();if(miss>1)tip=true;draw();shake($('.dqA'));
   R.no(miss>1?L('Mẹo nè: ô trống là chỗ còn thiếu, bánh sáng viền vàng là bánh dư. Bé chuyển bánh dư vào ô trống nhé!','Here is a tip: the empty spots show what is missing, and the glowing cakes are extra. Move the extra cakes into the empty spots!')
    :n==2?L(`Chưa bằng nhau: ${N[0]} có ${ch(v[0])} cái, ${N[1]} có ${ch(v[1])} cái.`,`Not the same yet: ${NE[0]} has ${en(v[0])} and ${NE[1]} has ${en(v[1])}.`)
    :L('Chưa bằng nhau. Bé nhìn xem chồng nào cao nhất, chồng nào thấp nhất nhé!','Not the same yet. Look for the tallest pile and the shortest pile!'))})}
 if(R.lv==11){ // Gấp đôi, gấp ba: bạn này một cái thì bạn kia k cái. Đĩa xếp thành hàng (một cột và k cột) để bé so từng lượt chia.
  const[k,u]=R.r==0?[2,2]:R.r==1?any([[2,3],[3,2]]):any([[3,3],[2,4]]),tot=u*(k+1),fr=[[0,1],[3,5],[8,4]][R.r],pl=[0,0],N=fr.map(p=>PALS[p][0]),NE=fr.map(p=>PALS_EN[p]);
  const gv=k==2?'gấp đôi':'gấp ba',ge=k==2?'twice':'three times';let lock=false,miss=0,tip=false;
  R.stage.innerHTML=`<div class="col dqB"><div class="card" id="pile"></div><div class="pals">${fr.map((p,i)=>`<div class="pal"><div class="hd">${pal(p)}</div><h3>${U(N[i],NE[i])}</h3><button class="plate" data-p="${i}" style="--k:${i?k:1}" aria-label="${U(`Đĩa của ${N[i]}`,`${NE[i]}’s plate`)}"></button>${minus()}</div>`).join('')}</div></div>`;
  // Khi bé cần giúp, mỗi đĩa hiện đủ ô cho phần của bạn đó: ô trống là bánh còn thiếu, bánh sáng viền vàng là bánh dư.
  // Đĩa của bạn ăn ít mà có quá sáu cái thì xếp hai cột cho khỏi cao quá.
  const draw=()=>{
   $('#pile').innerHTML=`<div class="ln" style="min-height:44px;justify-content:center">${rep(tot-pl[0]-pl[1],()=>tk)||`<h3>${U('Hết bánh rồi!','All shared out!')}</h3>`}</div>`;
   $$('.dqB .plate').forEach((e,i)=>{const g=u*(i?k:1);e.style.setProperty('--k',i?k:pl[0]>6?2:1);
    e.innerHTML=rep(pl[i],j=>`<span class="tok${tip&&j>=g?' glow':''}">${cake(mini(R.t,R.r))}</span>`)+(tip?rep(Math.max(0,g-pl[i]),()=>'<span class="tok e"></span>'):'')})};draw();
  $$('.dqB .plate').forEach((e,i)=>e.onclick=()=>{if(lock)return;if(!(tot-pl[0]-pl[1]))return shake($('#pile'));pl[i]++;snd.pop(pl[i]);draw()});
  onMinus(i=>{if(lock||!pl[i])return;pl[i]--;snd.back();draw()});
  R.task(L(`Có ${ch(tot)} cái bánh. ${N[1]} đang đói lắm nên ăn nhiều ${gv} ${N[0]}: ${N[0]} một cái thì ${N[1]} ${ch(k)} cái. Bé chia hết bánh cho hai bạn nhé!`,`There are ${E(tot,'cake')}. ${NE[1]} is very hungry and eats ${ge} as many as ${NE[0]}: for every one ${NE[0]} gets, ${NE[1]} gets ${en(k)}. Share out all the cakes!`));
  return doneBtn(R,()=>{if(lock)return;
   if(pl[0]==u&&pl[1]==k*u){lock=true;tip=false;draw();return R.ok(L(`Giỏi quá! ${N[0]} ${ch(u)} cái, ${N[1]} ${ch(k*u)} cái. ${N[1]} được ${gv} ${N[0]}.`,`Well done! ${NE[0]} has ${en(u)} and ${NE[1]} has ${en(k*u)}. ${NE[1]} has ${ge} as many as ${NE[0]}.`),Array(k).fill(u).join(' + ')+' = '+k*u)}
   miss++;R.miss();if(miss>1)tip=true;draw();shake($('.dqB .pals'));
   R.no(miss>1?L(`Mẹo nè: mỗi lượt bé đưa ${N[0]} một cái, rồi đưa ${N[1]} ${ch(k)} cái. Cứ thế cho tới khi hết bánh. Chạm nút trừ để lấy lại.`,`Here is a tip: each turn, give ${NE[0]} one, then give ${NE[1]} ${en(k)}. Keep going until the cakes are gone. Tap the minus button to take cakes back.`)
    :tot-pl[0]-pl[1]?L('Vẫn còn bánh chưa chia hết kìa!','There are still cakes left to share!')
    :!pl[0]||!pl[1]?L(`${N[pl[0]?1:0]} chưa có cái bánh nào kìa!`,`${NE[pl[0]?1:0]} has no cake yet!`)
    :L(`Đếm thử xem: ${N[0]} có ${ch(pl[0])}, ${N[1]} có ${ch(pl[1])}. ${N[1]} đã được ${gv} ${N[0]} chưa?`,`Let us count: ${NE[0]} has ${en(pl[0])} and ${NE[1]} has ${en(pl[1])}. Is that ${ge} as many?`))})}
 // Màn 12. Xếp từ nhẹ tới nặng: mỗi bập bênh chỉ so hai hộp, bé nối các lần so lại để xếp cả hàng. Vòng đầu các bập bênh đã theo thứ tự, vòng cuối có bốn hộp.
 const n=R.r==2?4:3,ks=mix(BXK).slice(0,n);   // ks: các hộp theo thứ tự từ nhẹ tới nặng
 const cl=ks.slice(1).map((k,i)=>({l:ks[i],h:k,hr:R.r?rnd(0,1):1})),clues=R.r?mix(cl):cl;   // một lần so: hộp nhẹ l, hộp nặng h; hr: hộp nặng ngồi bên phải
 const pile=mix(ks),at=Array(n).fill('');let sel='',lock=false,miss=0,bad=-1;
 const bv=k=>`hộp ${BXV[k]}`,be=k=>`the ${BXE[k]} box`,rest=()=>pile.filter(k=>!at.includes(k));
 R.stage.innerHTML=`<div class="dqC"><div class="dqsw">${clues.map(c=>`<button class="card" data-h="${c.h}" data-l="${c.l}" aria-label="${U(`${cap(bv(c.h))} nặng hơn ${bv(c.l)}`,`${cap(be(c.h))} is heavier than ${be(c.l)}`)}">${c.hr?seesaw(c.l,c.h,1):seesaw(c.h,c.l,-1)}</button>`).join('')}</div><div class="card dqso"><div class="ln" id="pile"></div><div class="dqsl" id="sl"></div><div class="dqwg"><b>${U('Nhẹ','Light')}</b><i></i><b>${U('Nặng','Heavy')}</b></div></div></div>`;
 // Chạm một hộp rồi chạm một ô. Ô đang có hộp thì hộp cũ quay về chỗ chờ; chạm ô có hộp (khi chưa chọn hộp nào) là lấy hộp ra.
 const draw=()=>{
  $('#pile').innerHTML=rest().map(k=>`<button class="dqc${k==sel?' on':''}" data-k="${k}" aria-label="${U(cap(bv(k)),cap(be(k)))}">${boxSvg(k)}</button>`).join('')||`<h3>${U('Xếp hết rồi!','All lined up!')}</h3>`;
  $('#sl').innerHTML=at.map((k,i)=>`<button class="dqc${k?'':' e'}${sel&&!lock?' want':''}" data-k="${k}" aria-label="${U('Ô thứ','Spot')} ${i+1}${k?': '+U(bv(k),be(k)):''}">${k?boxSvg(k):''}</button>`).join('');
  $$('#pile .dqc').forEach(b=>b.onclick=()=>{if(lock)return;sel=sel==b.dataset.k?'':b.dataset.k;snd.pop(2);draw()});
  $$('#sl .dqc').forEach((b,i)=>b.onclick=()=>{if(lock)return;
   if(!sel){if(at[i]){at[i]='';snd.back();return draw()}const r=rest();if(r.length!=1){shake($('#pile'));return tell(R.who,L('Bé chạm vào một hộp trước, rồi chạm vào ô muốn đặt nhé!','Tap a box first, then tap the spot where it goes!'))}sel=r[0]}
   at[i]=sel;sel='';snd.pop(i+2);draw()});
  $$('.dqsw .card').forEach((b,i)=>b.classList.toggle('glow',i==bad))};
 // Chạm vào bập bênh để nghe lại điều nó cho biết
 $$('.dqsw .card').forEach((b,i)=>b.onclick=()=>{if(lock)return;const c=clues[i];snd.pop(3);tell(R.who,L(`${bv(c.h)} nặng hơn ${bv(c.l)}.`,`${be(c.h)} is heavier than ${be(c.l)}.`))});
 draw();R.task(L(`${n==3?'Ba':'Bốn'} hộp quà nặng nhẹ khác nhau. Trên bập bênh, bên nào chìm xuống là bên đó nặng hơn. Bé chạm vào một hộp rồi chạm vào ô, để xếp các hộp từ nhẹ nhất tới nặng nhất nhé!`,`These ${n==3?'three':'four'} gift boxes have different weights. On a seesaw, the side that goes down is heavier. Tap a box, then tap a spot, to line the boxes up from lightest to heaviest!`));
 doneBtn(R,()=>{if(lock)return;sel='';
  if(at.includes('')){draw();shake($('#pile'));return R.no(L('Còn hộp chưa xếp kìa!','A box is still waiting to be lined up!'))}
  bad=clues.findIndex(c=>at.indexOf(c.h)<at.indexOf(c.l));
  if(bad<0){lock=true;draw();return R.ok(L(`Đúng rồi! ${bv(ks[0])} nhẹ nhất. ${bv(ks[n-1])} nặng nhất.`,`That’s right! ${be(ks[0])} is the lightest. ${be(ks[n-1])} is the heaviest.`)+' '+L('Hai hộp chưa ngồi chung bập bênh, mình vẫn biết hộp nào nặng hơn nhờ hộp ở giữa.','Even when two boxes never shared a seesaw, the box in between tells us which one is heavier.'),'')}
  miss++;R.miss();draw();const c=clues[bad];$$('#sl .dqc').forEach((b,i)=>{if(at[i]==c.h||at[i]==c.l)shake(b)});
  R.no(L(`Bé nhìn bập bênh đang sáng nhé! ${bv(c.h)} nặng hơn ${bv(c.l)}.`,`Look at the glowing seesaw! ${be(c.h)} is heavier than ${be(c.l)}.`)+' '+L('Vậy hộp nặng hơn phải đứng sau.','So the heavier box must come after.')
   +(miss>1?' '+L('Mẹo nè: hộp nhẹ nhất là hộp không bao giờ chìm xuống. Bé tìm hộp đó trước nhé!','Here is a tip: the lightest box never goes down. Find that box first!'):''))});
}

/* Góc đố, màn 13 tới 16: so hai giỏ để tìm giá, khay bánh không trùng hàng cột, cân tìm cái bánh nặng, lấy mấy cái thì chắc chắn.
   Vẫn giải bằng hình và suy luận, không đặt ẩn. */
// Ba loại bánh khác hẳn nhau về hình dáng, không chỉ khác màu
const QK=['cookie','cupcake','donut'],QKC={cookie:1,cupcake:0,donut:3},qk=k=>cake(mini(k,QKC[k])),qv=k=>CAKES[k],qe=(k,n=1)=>CAKES_EN[k]+(n==1?'':'s');

function doVui4(R){
 if(R.lv==13){ // So hai giỏ để tìm giá. Hai giỏ chỉ khác nhau một cái bánh (vòng cuối: hai cái), nên chỗ chênh giá chính là giá của bánh dư ra.
  const[a,b]=[['cookie','cupcake'],['cupcake','donut'],['donut','cookie']][R.r],more=R.r==2?2:1,pa=rnd(1,3),pb=any([2,3,4,5].filter(x=>x!=pa)),P=pa+pb,Q=P+more*pa;
  const A=qv(a),B=qv(b),AE=qe(a),BE=qe(b),exV=`${ch(more)} cái ${A}`,exE=more==1?`one extra ${AE}`:`two extra ${qe(a,2)}`;let step=0,miss=0,hint=0;
  const bk=(n,pr)=>`<div class="dqbk" role="img" aria-label="${U(`Giỏ ${n>1?'to':'nhỏ'}: ${n+1} cái bánh, giá ${pr} nghìn`,`The ${n>1?'big':'small'} basket: ${n+1} cakes for ${pr} thousand`)}"><div class="in">${rep(n,j=>`<span class="tok${j?' ex':''}">${qk(a)}</span>`)}<span class="tok">${qk(b)}</span></div><i></i>${gia(pr)}</div>`;
  R.stage.innerHTML=`<div class="col dqD"><div class="dqbks">${bk(1,P)}${bk(1+more,Q)}</div><div class="card dqq" id="qq"></div></div>`;
  const row=(k,v,now)=>`<div class="ln${now?' now':''}"><span class="tok">${qk(k)}</span><b class="num">=</b>${v?gia(v):'<b class="num">?</b>'}</div>`;
  // hint 1: bánh nào hai giỏ đều có thì mờ đi, bánh dư ra sáng viền vàng. hint 2: giỏ nhỏ sáng lên, để tính nốt cái bánh còn lại.
  const draw=()=>{$('#qq').innerHTML=row(a,step&&pa,!step)+(R.r?row(b,step>1&&pb,step==1):'');
   $$('.dqbk').forEach((e,g)=>{e.classList.toggle('glow',hint==2&&!g);$$('.tok',e).forEach(t=>{const ex=t.classList.contains('ex');t.classList.toggle('x',hint==1&&!ex);t.classList.toggle('glow',hint==1&&ex)})})};
  const ask=()=>{draw();choose(R,step?pb:pa,{min:1,unit:U('nghìn','thousand'),
   onNo:()=>{miss++;hint=step?2:1;draw();
    R.no(step?(miss>1?L(`Mẹo nè: giỏ nhỏ giá ${kv(P)}. Bớt ${kv(pa)} của cái ${A} đi, còn lại là giá của cái ${B}.`,`Here is a tip: the small basket costs ${ke(P)}. Take away the ${ke(pa)} for the ${AE}, and what is left is the price of the ${BE}.`)
      :L(`Chưa đúng rồi. Bé nhìn giỏ nhỏ đang sáng nhé: một cái ${A} và một cái ${B} giá ${kv(P)}.`,`Not quite. Look at the small basket, the one that glows: one ${AE} and one ${BE} cost ${ke(P)}.`))
     :(miss>1?L(`Mẹo nè: giỏ to đắt hơn giỏ nhỏ ${kv(Q-P)}. Số tiền đó là giá của ${exV} dư ra.`,`Here is a tip: the big basket costs ${ke(Q-P)} more than the small one. That is the price of the ${exE}.`)+(more>1?' '+L('Vậy một cái giá mấy nghìn?','So how many thousand is one?'):'')
      :L(`Chưa đúng rồi. Bánh nào hai giỏ đều có thì mình cho mờ đi. Giỏ to dư ra ${exV}.`,`Not quite. The cakes that both baskets have are faded now. The big basket has ${exE}.`)))},
   onYes:()=>{hint=0;
    if(!step&&R.r){step=1;miss=0;snd.good();
     tell(R.who,(more>1?L(`Đúng rồi! Hai cái ${A} giá ${kv(2*pa)}, nên một cái giá ${kv(pa)}.`,`That’s right! Two ${qe(a,2)} cost ${ke(2*pa)}, so one costs ${ke(pa)}.`):L(`Đúng rồi! Một cái ${A} giá ${kv(pa)}.`,`That’s right! One ${AE} costs ${ke(pa)}.`))
      +' '+L(`Giỏ nhỏ có một cái ${A} và một cái ${B}. Vậy một cái ${B} giá mấy nghìn?`,`The small basket has one ${AE} and one ${BE}. So how many thousand is one ${BE}?`),1);
     ask();const o=$('.opts',R.foot);o.style.pointerEvents='none';return setTimeout(()=>o.style.pointerEvents='',600)}   // chạm đúp lỡ tay không tính vào câu hỏi mới
    step=2;draw();
    R.ok(R.r?L(`Giỏi quá! Một cái ${B} giá ${kv(pb)}. So hai giỏ gần giống nhau là tìm ra giá của từng cái bánh.`,`Well done! One ${BE} costs ${ke(pb)}. Comparing two baskets that are almost the same tells us the price of each cake.`)
     :L(`Đúng rồi! Hai giỏ chỉ khác nhau một cái ${A}, mà giỏ to đắt hơn ${kv(pa)}. Vậy một cái ${A} giá ${kv(pa)}.`,`That’s right! The baskets differ by just one ${AE}, and the big basket costs ${ke(pa)} more. So one ${AE} costs ${ke(pa)}.`),R.r?`${P} − ${pa} = ${pb}`:`${Q} − ${P} = ${pa}`)}})};
  draw();
  R.task(L('Ở chợ, giỏ bánh nào cũng có ghi giá.','At the market, every basket of cakes has a price tag.')+' '+(R.r?L('Bé so hai giỏ xem chúng khác nhau chỗ nào nhé.','Compare the two baskets and see how they differ.'):L(`Giỏ to chỉ nhiều hơn giỏ nhỏ một cái ${A}.`,`The big basket has just one more ${AE} than the small basket.`))+' '+L(`Vậy một cái ${A} giá mấy nghìn?`,`So how many thousand is one ${AE}?`));
  return ask()}
 if(R.lv==14){ // Khay bánh: hàng nào, cột nào cũng đủ ba loại, không trùng. Ô trống nào cũng suy ra được từ hàng và cột của nó, không phải đoán.
  const K=mix(QK),B3=[[0,1,2],[1,2,0],[2,0,1]],I3=[0,1,2],rp=mix(I3),cp=mix(I3),sol=[];
  for(const i of rp)for(const j of cp)sol.push(K[B3[i][j]]);
  const line=(c,row)=>I3.map(t=>row?(c/3|0)*3+t:t*3+c%3);   // ba ô cùng hàng (row) hoặc cùng cột với ô c
  // Ô c chỉ còn một loại bánh đặt được, khi hàng và cột của nó (trong bảng g) đã có đủ hai loại kia
  const one=(g,c)=>{const s=new Set([...line(c,1),...line(c,0)].map(x=>g[x]).filter(Boolean));return s.size==2};
  // Thứ tự suy ra các ô trống, mỗi bước một ô chỉ còn một loại đặt được. Có ô không suy ra được thì trả về rỗng.
  const order=bl=>{const g=sol.map((k,c)=>bl.includes(c)?'':k),o=[];for(let go=true;go;){go=false;for(const c of bl)if(!g[c]&&one(g,c)){g[c]=sol[c];o.push(c);go=true}}return o.length==bl.length?o:[]};
  let nb=[2,4,rnd(5,6)][R.r],bl=[],ord=[];
  for(let t=1;!ord.length;t++){if(t%80==0)nb--;bl=mix([0,1,2,3,4,5,6,7,8]).slice(0,nb);ord=order(bl)}
  const v=sol.map((k,c)=>bl.includes(c)?'':k),CY=['',...K];let lock=false,miss=0,hl=[],tipc=-1;
  const nm=c=>U(`Ô hàng ${(c/3|0)+1}, cột ${c%3+1}`,`Row ${(c/3|0)+1}, column ${c%3+1}`);
  R.stage.innerHTML=`<div class="card dqE"><div class="dqgr">${sol.map((k,c)=>bl.includes(c)?`<button class="dqc e" data-c="${c}"></button>`:`<div class="dqc" role="img" aria-label="${nm(c)}: ${U(qv(k),qe(k))}">${qk(k)}</div>`).join('')}</div></div>`;
  const draw=()=>$$('.dqE .dqc').forEach((e,c)=>{e.classList.toggle('glow',hl.includes(c));if(!bl.includes(c))return;
   e.innerHTML=v[c]?qk(v[c]):'';e.classList.toggle('e',!v[c]);e.classList.toggle('want',c==tipc);e.setAttribute('aria-label',nm(c)+': '+(v[c]?U(qv(v[c]),qe(v[c])):U('còn trống','empty')))});
  draw();
  // Chạm ô trống để đổi lần lượt qua ba loại bánh, chạm thêm lần nữa là bỏ trống lại
  $$('.dqE button.dqc').forEach(b=>b.onclick=()=>{if(lock)return;const c=+b.dataset.c;v[c]=CY[(CY.indexOf(v[c])+1)%4];hl=[];if(c==tipc)tipc=-1;v[c]?snd.pop(CY.indexOf(v[c])+1):snd.back();draw()});
  R.task(R.r?L('Khay này trống nhiều ô hơn. Hàng nào, cột nào cũng phải có đủ ba loại bánh nhé!','This tray has more empty spots. Every row and every column needs all three kinds of cake!')
   :L('Bé bày khay bánh cho thật đẹp nhé: hàng nào, cột nào cũng phải có đủ ba loại bánh, không loại nào lặp lại.','Lay out the tray so it looks lovely: every row and every column needs all three kinds of cake, with none repeated.')+' '+L('Bé chạm vào ô trống để đổi bánh.','Tap an empty spot to change its cake.'));
  return doneBtn(R,()=>{if(lock)return;
   if(bl.some(c=>!v[c])){$$('.dqE .dqc.e').forEach(shake);return R.no(L('Còn ô trống kìa! Bé chạm vào ô trống để đặt bánh nhé.','There is still an empty spot! Tap it to put a cake there.'))}
   const bad=[];for(const t of I3)for(const row of[1,0]){const c=row?t*3:t;if(new Set(line(c,row).map(x=>v[x])).size<3)bad.push([c,row])}
   if(!bad.length){lock=true;tipc=-1;draw();return R.ok(L('Giỏi quá! Hàng nào, cột nào cũng đủ ba loại bánh, không trùng cái nào.','Well done! Every row and every column has all three kinds, with no repeats.'),'')}
   miss++;R.miss();
   if(miss>1){ // Mẹo: lấy ra những cái đặt chưa đúng, rồi chỉ vào ô suy ra được sớm nhất
    bl.forEach(c=>{if(v[c]!=sol[c])v[c]=''});hl=[];tipc=ord.find(c=>!v[c]);draw();shake($$('.dqE .dqc')[tipc]);
    return R.no(L('Mẹo nè: mấy cái bánh đặt chưa đúng mình lấy ra rồi. Bé nhìn ô có viền nhấp nháy: hàng của ô đó đã có bánh nào, cột của ô đó đã có bánh nào? Ô đó là loại bánh còn thiếu.','Here is a tip: the cakes in the wrong place are taken out now. Look at the spot with the blinking edge: which cakes are already in its row, and which are in its column? That spot takes the kind that is missing.'))}
   const[c0,row]=any(bad);hl=line(c0,row);draw();hl.forEach(c=>shake($$('.dqE .dqc')[c]));
   R.no((row?L('Bé nhìn hàng đang sáng nhé! Hàng đó có hai cái bánh giống nhau.','Look at the glowing row! It has two cakes that are the same.'):L('Bé nhìn cột đang sáng nhé! Cột đó có hai cái bánh giống nhau.','Look at the glowing column! It has two cakes that are the same.'))+' '+L('Bé chạm vào ô để đổi bánh khác nhé!','Tap a spot to change its cake!'))})}
 if(R.lv==15){ // Cân tìm cái bánh nặng. Cái nào nặng thì chưa định trước: sau mỗi lần cân, máy chọn kết quả còn lại nhiều bánh nhất, nên đoán mò không trúng được, phải chia nhóm cho khéo.
  const n=[3,6,9][R.r],W=R.r?2:1,mx=n>>1,gs=n/3,all=Array.from({length:n},(_,i)=>i),ck=cake(mini(R.t,R.r));
  let pans=[[],[]],out=new Set(),C=new Set(all),left=W,mode='put',tilt=0,fails=0,lock=false,heavy=-1;   // mode: put (xếp bánh lên cân), res (vừa cân xong), pick (chỉ ra cái bánh nặng), fail (hết lượt cân)
  const str='<svg class="str" viewBox="0 0 100 60" preserveAspectRatio="none" aria-hidden="true"><path d="M50 1L3 59M50 1L97 59" fill="none" stroke="#a66d37" stroke-width="3.500" stroke-linecap="round" vector-effect="non-scaling-stroke"/></svg>';
  R.stage.innerHTML=`<div class="dqF"><div class="dqsc"><div class="dqtry" id="try"></div><div class="dqbal" id="bal"><div class="post"></div><div class="beam"></div><div class="hub"></div>${[0,1].map(s=>`<button class="dqpan ${s?'r':'l'}" aria-label="${s?U('Đĩa cân bên phải','Right pan'):U('Đĩa cân bên trái','Left pan')}">${str}<span class="in"></span><i></i></button>`).join('')}</div></div><div class="card dqpool" id="pile"></div></div>`;
  const fill=i=>i==heavy?`<i class="dqin">${ic('choco')}</i>`:'',cls=i=>(out.has(i)?' x':'')+(i==heavy?' glow':'');
  const draw=()=>{
   $('#try').innerHTML=`<b>${U('Lượt cân','Weighings')}</b>${rep(W,i=>`<i class="${i<left?'on':''}"></i>`)}`;
   $('#bal').style.setProperty('--d',tilt);
   $$('.dqpan').forEach((e,s)=>{$('.in',e).style.setProperty('--n',Math.max(2,pans[s].length));$('.in',e).innerHTML=pans[s].map(i=>`<span class="tok${cls(i)}">${ck}${fill(i)}</span>`).join('');
    e.classList.toggle('next',mode=='put'&&!lock&&pans[s].length<mx&&s==(pans[0].length<=pans[1].length?0:1))});
   $('#pile').classList.toggle('tip',fails>0&&gs>1&&mode=='put');
   $('#pile').innerHTML=rep(3,g=>`<div class="dqgp">${rep(gs,j=>{const i=g*gs+j;return pans[0].includes(i)||pans[1].includes(i)?'<span class="dqc e"></span>':`<button class="dqc${cls(i)}" data-i="${i}" aria-label="${U('Cái bánh thứ','Cake')} ${i+1}${out.has(i)?U(': bánh thường',': an ordinary cake'):''}">${ck}${fill(i)}</button>`})}</div>`);
   $$('#pile button.dqc').forEach(b=>b.onclick=()=>tap(+b.dataset.i))};
  const dim=L('Cái bánh mờ là bánh thường rồi. Bé chọn bánh còn sáng nhé!','A faded cake is an ordinary one. Pick a cake that is still bright!');
  const btn=()=>doneBtn(R,act,mode=='res'?U('Cân tiếp','Weigh again'):mode=='fail'?U('Thử lại','Try again'):U('Cân','Weigh'));
  const down=()=>{pans=[[],[]];tilt=0;mode='put';btn()};   // lấy hết bánh trên cân xuống
  // Chỉ ra cái bánh nặng (khi chỉ còn một cái có thể nặng)
  const pick=i=>{
   if(C.has(i)){lock=true;heavy=i;all.forEach(j=>j==i||out.add(j));draw();
    return R.ok(L('Đúng rồi! Bé tìm ra cái bánh nặng rồi.','That’s right! You found the heavy cake.')+(tilt?'':' '+L('Hai cái bánh trên cân nặng bằng nhau, nên cái nặng là cái để ngoài.','The two cakes on the scale weigh the same, so the heavy one is the cake left out.'))
     +(R.r?' '+L('Chia bánh thành ba nhóm bằng nhau thì mỗi lần cân bỏ được hai nhóm.','With three equal groups, each weighing rules out two groups.'):''),'')}
   if(out.has(i)){snd.no();return tell(R.who,dim)}
   R.miss();all.forEach(j=>C.has(j)||out.add(j));draw();
   R.no(tilt?L('Chưa đúng. Đĩa nào chìm xuống thì cái bánh nặng nằm ở đĩa đó.','Not quite. The pan that goes down holds the heavy cake.'):L('Chưa đúng. Hai đĩa ngang nhau, nên hai cái bánh trên cân đều là bánh thường. Cái bánh nặng là cái chưa lên cân.','Not quite. The pans are level, so both cakes on the scale are ordinary. The heavy cake is the one that was not on the scale.'))};
  // Chạm một cái bánh trong khay: bánh lên đĩa đang ít bánh hơn (bằng nhau thì đĩa trái), để hai đĩa luôn có số bánh ngang nhau
  const tap=i=>{if(lock)return;if(mode=='pick')return pick(i);if(mode=='fail')return shake($('#ok'));
   if(mode=='res')down();
   if(out.has(i)){draw();shake($(`#pile [data-i="${i}"]`));snd.no();return tell(R.who,dim)}
   const s=pans[0].length<=pans[1].length?0:1;
   if(pans[s].length>=mx){snd.no();shake($('#bal'));return tell(R.who,L('Đĩa cân đầy rồi. Bé bấm Cân nhé!','The pans are full. Press Weigh!'))}
   pans[s].push(i);snd.pop(pans[0].length+pans[1].length);draw()};
  // Chạm một đĩa cân: lấy cái bánh đặt sau cùng ở đĩa đó xuống
  $$('.dqpan').forEach((e,s)=>e.onclick=()=>{if(lock)return;if(mode=='pick')return pans[s].length?pick(pans[s][0]):0;if(mode=='fail')return shake($('#ok'));
   if(mode=='res'){down();snd.back();return draw()}
   if(!pans[s].length)return;pans[s].pop();snd.back();draw()});
  const act=()=>{if(lock)return;
   if(mode=='res'){down();snd.back();return draw()}
   if(mode=='fail'){fails++;out=new Set();C=new Set(all);left=W;down();draw();
    return tell(R.who,L('Mẹo nè: bé chia bánh thành ba nhóm bằng nhau, như mấy cái khung này. Đặt hai nhóm lên cân, còn một nhóm để ngoài.','Here is a tip: split the cakes into three equal groups, like these frames. Put two groups on the scale and leave one group out.'))}
   const[l,r]=pans;
   if(!l.length){shake($('#pile'));return R.no(L('Bé chạm vào bánh để đặt lên cân trước nhé!','Tap cakes to put them on the scale first!'))}
   if(l.length!=r.length){shake($('#bal'));return R.no(L('Hai đĩa phải có số bánh bằng nhau thì mới so được.','Both pans need the same number of cakes to compare them.'))}
   left--;
   // Ba kết quả có thể xảy ra: đĩa trái chìm, đĩa phải chìm, hai đĩa ngang nhau. Chọn kết quả còn lại nhiều bánh nhất; hoà nhau thì hay chọn "ngang nhau" để bé gặp cách suy luận "cái nặng là cái để ngoài".
   const os=[[-1,l],[1,r],[0,[...C].filter(i=>!l.includes(i)&&!r.includes(i))]],big=Math.max(...os.map(o=>o[1].length)),best=os.filter(o=>o[1].length==big),lv=best.find(o=>!o[0]),o=lv&&Math.random()<.5?lv:any(best);
   tilt=o[0];C=new Set(o[1]);
   const see=tilt?(tilt<0?L('Đĩa bên trái chìm xuống.','The left pan goes down.'):L('Đĩa bên phải chìm xuống.','The right pan goes down.')):L('Hai đĩa ngang nhau.','The two pans are level.');
   if(C.size==1){mode='pick';R.foot.innerHTML='';snd.ding();draw();return tell(R.who,see+' '+L('Vậy cái bánh nặng là cái nào? Bé chạm vào cái bánh đó nhé!','So which cake is the heavy one? Tap that cake!'))}
   all.forEach(i=>C.has(i)||out.add(i));
   const so=tilt?L('Vậy cái bánh nặng nằm ở đĩa đó.','So the heavy cake is on that pan.'):L('Vậy cái bánh nặng không nằm trên cân.','So the heavy cake is not on the scale.');
   if(left){mode='res';btn();snd.ding();draw();return tell(R.who,see+' '+so+' '+L('Mấy cái bánh mờ đi là bánh thường. Bé còn một lần cân nữa.','The faded cakes are ordinary ones. You have one more weighing.'))}
   mode='fail';R.miss();btn();snd.no();draw();
   tell(R.who,see+' '+so+' '+L(`Hết lượt cân rồi, mà vẫn còn ${ch(C.size)} cái bánh chưa biết cái nào nặng. Mình thử lại nhé!`,`No weighings are left, and ${en(C.size)} cakes could still be the heavy one. Let us try again!`))};
  draw();
  R.task(n==6?L('Giờ có sáu cái bánh, vẫn chỉ một cái nặng hơn. Bé được cân hai lần.','Now there are six cakes, and still just one is heavier. You may weigh twice.')
   :n==9?L('Giờ có chín cái bánh, vẫn chỉ một cái nặng hơn. Bé được cân hai lần.','Now there are nine cakes, and still just one is heavier. You may weigh twice.')
   :L('Ba cái bánh này nhìn giống hệt nhau, nhưng có một cái nặng hơn vì có thêm nhân sô-cô-la bên trong.','These three cakes look just the same, but one is heavier because it has chocolate inside.')+' '+L('Bé chỉ được cân một lần.','You may weigh only once.')+' '+L('Bé chạm vào bánh để đặt lên cân, rồi bấm Cân nhé!','Tap cakes to put them on the scale, then press Weigh!'));
  return btn()}
 // Màn 16. Lấy mấy cái thì chắc chắn: bạn nhỏ lấy bánh trong hộp kín. Bé đoán một số, rồi xem bạn lấy ra theo cách xui nhất.
 const fr=[[0,2],[2,8],[8,0]][R.r].find(i=>i!=R.who),N=PALS[fr][0],NE=PALS_EN[fr],two=R.r<2,ks=R.r==1?['cookie','cupcake','donut']:R.r?['donut','cupcake']:['cookie','donut'],k=ks.length,dr=mix(ks),a=rnd(2,3),[X,Y]=ks,ans=two?k+1:a+1;
 const box=two?ks.map(kd=>[kd,3]):[[X,a],[Y,2]];let miss=0;   // two: muốn hai cái giống nhau; vòng cuối: muốn có bánh Y
 R.stage.innerHTML=`<div class="dqG"><div class="card dqhb"><h3>${U('Trong hộp có','In the box')}</h3><div class="ln">${box.map(([kd,c])=>`<div class="dqkd" data-k="${kd}">${rep(c,()=>`<span class="tok">${qk(kd)}</span>`)}<b class="dqv">${c}</b></div>`).join('')}</div></div><div class="card dqout"><div class="hd">${pal(fr)}</div><div class="dqow"><h3>${U(`${N} lấy ra`,`${NE} takes out`)}</h3><div class="ln" id="got"></div></div></div></div>`;
 // Lấy v cái theo cách xui nhất: mỗi loại một cái trước (vòng cuối: lấy hết bánh X trước), rồi mới tới cái làm bạn vừa ý
 const seq=v=>Array.from({length:v},(_,i)=>two?(i<k?dr[i]:dr[rnd(0,k-1)]):i<a?X:Y);
 const show=async(v,then)=>{const o=$('.opts',R.foot);if(o)o.style.pointerEvents='none';
  const s=seq(v),hit=two?(v>k?[s.indexOf(s[k]),k]:[]):v>a?[a]:[];
  $('#got').innerHTML=s.map(kd=>`<span class="tok hid" data-k="${kd}">${qk(kd)}</span>`).join('');const els=$$('#got .tok');
  for(let i=0;i<v;i++){if(!els[i].isConnected)return;els[i].classList.remove('hid');els[i].classList.add('pop');snd.pop(i);say(num(i+1),true);await wait(560)}
  if(!R.stage.isConnected||!els[0].isConnected)return;hit.forEach(i=>els[i].classList.add('glow'));if(o&&o.isConnected)o.style.pointerEvents='';then()};
 const XV=qv(X),YV=qv(Y),XE=qe(X,2),YE=qe(Y);
 R.task(R.r==1?L(`Giờ trong hộp kín có ba loại bánh, mỗi loại ba cái. ${N} cũng muốn có hai cái bánh giống nhau. Phải lấy ít nhất mấy cái thì chắc chắn được như vậy?`,`Now the closed box holds three kinds of cake, three of each. ${NE} also wants two cakes that are the same. What is the smallest number to take to be sure of that?`)
  :two?L(`Trong hộp kín có ${andV(box.map(([kd,c])=>`${ch(c)} cái ${qv(kd)}`))}. ${N} thò tay vào lấy bánh mà không nhìn thấy gì. ${N} muốn có hai cái bánh giống nhau. Phải lấy ít nhất mấy cái thì chắc chắn được như vậy?`,`The closed box holds ${andE(box.map(([kd,c])=>E(c,qe(kd))))}. ${NE} reaches in without looking. ${NE} wants two cakes that are the same. What is the smallest number to take to be sure of that?`)
  :L(`Trong hộp kín có ${ch(a)} cái ${XV} và hai cái ${YV}. ${N} thích ${YV}, nhưng thò tay vào thì không nhìn thấy gì. Phải lấy ít nhất mấy cái thì chắc chắn có ${YV}?`,`The closed box holds ${en(a)} ${XE} and two ${qe(Y,2)}. ${NE} likes ${qe(Y,2)}, but reaches in without looking. What is the smallest number to take to be sure of getting a ${YE}?`));
 choose(R,ans,{near:1,min:2,
  onNo:v=>show(v,()=>{miss++;
   R.no(v>ans?L(`Lấy ${ch(v)} cái thì chắc chắn rồi, nhưng lấy ít hơn cũng đủ. Ít nhất là mấy cái?`,`Taking ${en(v)} is sure, but fewer is enough. What is the smallest number?`)
    :two?L(`Xui quá! ${ch(v)} cái bánh, mỗi cái một loại. Lấy ${ch(v)} cái thì chưa chắc có hai cái giống nhau.`,`Bad luck! ${en(v)} cakes, and every one is different. Taking ${en(v)} does not make sure of two the same.`)+(miss>1?' '+L(`Mẹo nè: có ${ch(k)} loại bánh. Lúc xui nhất, ${ch(k)} cái đầu mỗi cái một loại. Lấy thêm một cái nữa thì sao?`,`Here is a tip: there are ${en(k)} kinds. With the worst luck, the first ${en(k)} are all different. What if one more is taken?`):'')
    :L(`Xui quá! ${ch(v)} cái đều là ${XV}. Lấy ${ch(v)} cái thì chưa chắc có ${YV}.`,`Bad luck! All ${en(v)} are ${XE}. Taking ${en(v)} does not make sure of a ${YE}.`)+(miss>1?' '+L(`Mẹo nè: lúc xui nhất, ${N} lấy hết ${ch(a)} cái ${XV} trước. Lấy thêm một cái nữa thì sao?`,`Here is a tip: with the worst luck, ${NE} takes all ${en(a)} ${XE} first. What if one more is taken?`):''))}),
  onYes:()=>show(ans,()=>R.ok(two?L(`Đúng rồi! Có ${ch(k)} loại bánh. Lúc xui nhất, ${ch(k)} cái đầu mỗi cái một loại. Cái tiếp theo chắc chắn giống một cái đã lấy.`,`That’s right! There are ${en(k)} kinds. With the worst luck, the first ${en(k)} are all different. The next one must match one already taken.`)
   :L(`Đúng rồi! Lúc xui nhất, ${ch(a)} cái đầu đều là ${XV}. Trong hộp hết ${XV} rồi, nên cái tiếp theo chắc chắn là ${YV}.`,`That’s right! With the worst luck, the first ${en(a)} are all ${XE}. Then the box has no ${XE} left, so the next one must be a ${YE}.`),`${ans-1} + 1 = ${ans}`))});
}
