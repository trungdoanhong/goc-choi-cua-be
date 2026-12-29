// Các màn toán. Mỗi hàm nhận R: {st,lv,r,t,who,stage,foot,task,ok,no,miss}
const rnd=(a,b)=>a+Math.floor(Math.random()*(b-a+1)), any=a=>a[rnd(0,a.length-1)], mix=a=>{a=[...a];for(let i=a.length-1;i;i--){const j=rnd(0,i);[a[i],a[j]]=[a[j],a[i]]}return a};
const rep=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
// Rút như rút bài: hết một lượt mới lặp lại, và không ra hai lần liền nhau
const decks={};
function deal(key,list,not){let d=decks[key];if(!d||!d.q.length){let q=mix(list);if(d&&q[0]==d.last)q.push(q.shift());d=decks[key]={q,last:d?.last}}
 let i=d.q.findIndex(x=>x!=not);if(i<0){d.q.push(...mix(list.filter(x=>x!=not&&x!=d.last)));i=d.q.findIndex(x=>x!=not)}return d.last=d.q.splice(i,1)[0]}
const CHU=['không','một','hai','ba','bốn','năm','sáu','bảy','tám','chín','mười','mười một','mười hai','mười ba','mười bốn','mười lăm','mười sáu','mười bảy','mười tám','mười chín','hai mươi','hai mươi mốt','hai mươi hai','hai mươi ba','hai mươi bốn','hai mươi lăm'];
const ch=n=>CHU[n]||(n>20&&n<100&&n%1==0?`${CHU[n/10|0]} mươi${n%10?' '+(n%10==1?'mốt':n%10==5?'lăm':CHU[n%10]):''}`:String(n));
const ENW=['zero','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve','thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen','twenty','twenty-one','twenty-two','twenty-three','twenty-four','twenty-five'];
const TENS=['','','twenty','thirty','forty','fifty','sixty','seventy','eighty','ninety'],en=n=>ENW[n]||(n>20&&n<100&&n%1==0?TENS[n/10|0]+(n%10?'-'+ENW[n%10]:''):String(n));
// Hai thứ tiếng. LANG: 'both' (phụ đề và giọng đọc cả tiếng Việt lẫn tiếng Anh), 'vi' hoặc 'en'. Lưu riêng theo máy, không nằm trong tiến độ.
const LANGS=['both','vi','en'];let LANG='both';try{const l=localStorage.getItem('tiem-banh-lang');if(LANGS.includes(l))LANG=l}catch{}document.documentElement.lang=LANG=='en'?'en':'vi';
const setLang=l=>{LANG=LANGS.includes(l)?l:'both';try{localStorage.setItem('tiem-banh-lang',LANG)}catch{}document.documentElement.lang=LANG=='en'?'en':'vi'};
// Lời nói (đưa cho tell, task, no, ok, say): L(Việt, Anh) gói cả hai bản vào một chuỗi; VI() và EN() lấy ra từng bản. Ghép nhiều L với nhau hay lồng nhau đều được.
const L=(vi,en)=>`\u0002${vi}\u0003${en}\u0004`;
const LRE=/\u0002([^\u0002-\u0004]*)\u0003([^\u0002-\u0004]*)\u0004/g;
const pickL=(t,i)=>{t=String(t??'');for(let k=0;k<8&&t.includes('\u0002');k++)t=t.replace(LRE,(m,a,b)=>i?b:a);return t.replace(/[\u0002-\u0004]/g,'')};
const VI=t=>pickL(t,0),EN=t=>pickL(t,1);
// Chữ trên nút và nhãn: chỉ một thứ tiếng (tiếng Anh khi chọn EN, còn lại tiếng Việt)
const U=(vi,en)=>LANG=='en'?en:vi;
const tx=t=>LANG=='en'?EN(t):VI(t);
// Số đọc thành lời, hai thứ tiếng
const num=n=>L(ch(n),en(n));
// Danh từ tiếng Anh theo số: E(2,'egg') -> "two eggs"; E(1,'box','boxes') -> "one box"
const E=(n,one,many)=>`${en(n)} ${n==1?one:many||one+'s'}`;
// Kể một dãy món: "trứng, đường và men" / "eggs, sugar and yeast"
const ke2=(a,va)=>a.length>1?a.slice(0,-1).join(', ')+va+a[a.length-1]:a.join(''),andV=a=>ke2(a,' và '),andE=a=>ke2(a,' and ');
const esc=s=>String(s).replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`);
const NAME={flour:['muỗng','bột'],sugar:['viên','đường'],egg:['quả','trứng'],straw:['quả','dâu'],blue:['quả','việt quất'],cherry:['quả','anh đào'],butter:['miếng','bơ'],milk:['hộp','sữa'],choco:['miếng','sô-cô-la'],star:['ngôi','sao đường'],heart:['cái','kẹo tim'],tomato:['quả','cà chua'],cheese:['miếng','phô mai'],sausage:['lát','xúc xích'],mushroom:['cây','nấm'],corn:['trái','bắp']};
const nm=(n,k)=>`${ch(n)} ${NAME[k][0]} ${NAME[k][1]}`;
// Tên tiếng Anh của từng món: [một, nhiều, tên ngắn trên nút, đơn vị một, đơn vị nhiều]
const NAME_EN={flour:['scoop of flour','scoops of flour','flour','scoop','scoops'],sugar:['sugar cube','sugar cubes','sugar','cube','cubes'],egg:['egg','eggs','eggs','egg','eggs'],straw:['strawberry','strawberries','strawberries','strawberry','strawberries'],blue:['blueberry','blueberries','blueberries','blueberry','blueberries'],cherry:['cherry','cherries','cherries','cherry','cherries'],butter:['piece of butter','pieces of butter','butter','piece','pieces'],milk:['carton of milk','cartons of milk','milk','carton','cartons'],choco:['piece of chocolate','pieces of chocolate','chocolate','piece','pieces'],star:['sugar star','sugar stars','sugar stars','star','stars'],heart:['candy heart','candy hearts','candy hearts','heart','hearts'],tomato:['tomato','tomatoes','tomatoes','tomato','tomatoes'],cheese:['piece of cheese','pieces of cheese','cheese','piece','pieces'],sausage:['slice of sausage','slices of sausage','sausage','slice','slices'],mushroom:['mushroom','mushrooms','mushrooms','mushroom','mushrooms'],corn:['corn cob','corn cobs','corn','cob','cobs']};
const nmE=(n,k)=>`${en(n)} ${NAME_EN[k][n==1?0:1]}`,nmL=(n,k)=>L(nm(n,k),nmE(n,k)),unE=(n,k)=>NAME_EN[k][n==1?3:4];
// Tên bánh tiếng Anh khi nói về nhiều cái
const CAKES_ENS={cookie:'cookies',cupcake:'cupcakes',donut:'donuts',cake:'cream cakes',bread:'bread',pizza:'pizzas',tart:'tarts'};
const toks=(k,n,{per=5,frame=0,cls='',last=-1,attr=''}={})=>`<div class="toks ${cls}" style="--n:${per}">${rep(Math.max(n,frame),i=>i<n?`<button class="tok ${i==last?'pop':''}" ${attr} data-i="${i}" aria-label="${U(NAME[k]?.[1]||'',NAME_EN[k]?.[2]||'')} ${i+1}">${ic(k)}</button>`:'<span class="tok e"></span>')}</div>`;
const dots=n=>`<div class="dots">${rep(n,()=>'<i></i>')}</div>`;
// Máy nào cũng phải bấm được. Ghi lại lần gần nhất trang nhận được pointerdown và lần gần nhất có ngón tay chạm,
// để biết một mousedown hay touchstart là sự kiện đi kèm (bỏ qua) hay là sự kiện duy nhất máy này gửi tới (phải nhận).
const IN={pd:-1e9,touch:-1e9};
addEventListener('pointerdown',e=>{IN.pd=performance.now();if(e.pointerType!='mouse')IN.touch=IN.pd},true);
for(const t of['pointerup','pointercancel'])addEventListener(t,e=>{if(e.pointerType!='mouse')IN.touch=performance.now()},true);
for(const t of['touchstart','touchend','touchcancel'])addEventListener(t,()=>{IN.touch=performance.now()},true);
const lonely=e=>{const t=performance.now();return t-IN.pd>80&&(e.type!='mousedown'||t-IN.touch>3000)};
// Nguồn nguyên liệu: chạm hay kéo ra đều được tính, nên nhận ngay lúc vừa chạm xuống (pointerdown; máy không có thì mousedown, touchstart).
// Máy không báo lúc chạm xuống thì nhận ở click. Mỗi lần chạm chỉ tính một lần.
function src(el,fn){let done=false;
 el.addEventListener('pointerdown',e=>{if(e.button>0)return;done=true;fn()});
 const alt=e=>{if(e.button>0||!lonely(e))return;done=true;fn()};
 el.addEventListener('mousedown',alt);el.addEventListener('touchstart',alt,{passive:true});
 el.addEventListener('click',e=>{if(e.detail===0)return fn();if(done){done=false;return}fn()})}
const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)];
// Chạm vào hàng, khay, đĩa luôn là thêm; nút trừ đi kèm luôn là bớt
const minus=()=>`<button class="mn" aria-label="${U('Bớt một','Take one away')}"><svg viewBox="-24 -24 48 48"><path d="M-13 0H13" stroke="currentColor" stroke-width="8" stroke-linecap="round"/></svg></button>`;
const onMinus=f=>$$('.mn').forEach((e,i)=>e.onclick=()=>f(i));
const shake=e=>{if(!e)return;e.classList.remove('bad');void e.getBoundingClientRect();e.classList.add('bad')};
const wait=ms=>new Promise(r=>setTimeout(r,ms));
function doneBtn(R,fn,label=U('Xong','Done')){R.foot.innerHTML=`<button class="big" id="ok">${ic('ok')}${label}</button>`;$('#ok').onclick=fn}
// Chọn một trong ba đáp số
function choose(R,ans,{dot=false,near=2,min=0,onNo,onYes,unit=''}){
 const set=new Set([ans]);let guard=0;while(set.size<3&&guard++<99){const v=ans+rnd(-near,near);if(v>=min&&v!=ans)set.add(v)}
 R.foot.innerHTML='';const o=document.createElement('div');o.className='opts';
 o.innerHTML=[...set].sort((a,b)=>a-b).map(v=>`<button class="opt" data-v="${v}">${v}${unit?`<small>${unit}</small>`:''}${dot?dots(v):''}</button>`).join('');
 R.foot.append(o);
 $$('.opt',o).forEach(b=>b.onclick=()=>{if(+b.dataset.v==ans){$$('.opt',o).forEach(x=>x.onclick=null);b.classList.add('yes');onYes()}else{b.classList.add('out');R.miss();onNo?.(+b.dataset.v)}});
}
// Đếm từng món cho bé nghe
async function countUp(els,from=0){for(let i=0;i<els.length;i++){if(!els[i].isConnected)return;els[i].classList.remove('pop');void els[i].getBoundingClientRect();els[i].classList.add('pop','glow');snd.pop(i);say(num(from+i+1),true);await wait(620)}}

/* 1. Đong đúng lượng */
// Mỗi loại bánh có món riêng: [món làm vỏ, món trang trí]. Bột luôn nhiều nhất, trứng và bơ luôn ít.
// Công thức phải giống ngoài đời: pizza là bánh mặn nên dùng cà chua và phô mai, không có đường, không có trái cây ngọt.
const MON={cookie:['butter','choco'],cupcake:['egg','cherry'],donut:['egg','star'],cake:['egg','straw'],bread:['butter','blue'],pizza:['tomato','cheese'],tart:['butter','blue']};
const MAN=t=>t=='pizza'; // bánh mặn
// Ba dòng trong sổ công thức của một loại bánh
const rowsOf=(t,lv)=>MAN(t)?['flour',...MON[t]]:['flour',lv>2?'sugar':MON[t][0],MON[t][1]];
// Món bày lên bánh (bài gộp lại) và món trong công thức (bài bớt đi) cho bánh mặn và bánh mì; các bánh ngọt dùng danh sách chung
const TOPM={pizza:['tomato','cheese','sausage','mushroom','corn'],bread:['butter','cheese','egg','sausage','tomato']};
const RECM={pizza:['tomato','cheese','sausage','mushroom','corn'],bread:['egg','butter','sugar','milk','cheese']};
// Món đặt lên miếng bánh trong bài chia phần
const PIETOP={pizza:'tomato',bread:'blue',tart:'blue',cupcake:'cherry'};
let trang=null; // trang công thức đang làm: ba dòng, mỗi lượt làm một dòng
function congThuc(t,lv,r){
 if(r&&trang&&trang.t==t&&trang.lv==lv&&trang.next==r)return trang;
 const q={1:[[2,3],[1,2],[1,3]],2:[[4,5],[3,3],[3,5]],3:[[8,10],[6,7],[6,10]],4:[[13,16],[11,12],[11,16]]}[lv];
 return trang={t,lv,next:r,rows:rowsOf(t,lv).map((k,i)=>({k,n:rnd(...q[i]),ok:0}))}}
function dong(R){
 const P=congThuc(R.t,R.lv,R.r),{k,n}=P.rows[R.r],tens=R.lv==4,me=R.lv>2?`một mẻ ${CAKES[R.t]}`:CAKES[R.t],meE=R.lv>2?`a batch of ${CAKES_ENS[R.t]}`:`the ${CAKES_EN[R.t]}`;
 const card=P.rows.map((x,i)=>`<div class="rl${i==R.r?' now':x.ok?' ok':''}">${R.lv==1?toks(x.k,x.n,{per:3,cls:'sm',attr:'disabled'}):`${toks(x.k,1,{per:1,cls:'sm',attr:'disabled'})}<b>${x.n}</b>${R.lv==2?dots(x.n):''}`}</div>`).join('');
 gather({...R,ok:(...a)=>{P.rows[R.r].ok=1;P.next=R.r+1;R.ok(...a)}},k,n,{tens,title:U(me,R.lv>2?`A batch of ${CAKES_ENS[R.t]}`:CAKES_EN[R.t]),card,frame:R.lv==1?0:R.lv==2?5:10,
  ask:L(`${me} cần ${nm(n,k)}. ${tens?k=='flour'?'Một cốc lớn bằng mười muỗng.':`Một giỏ có mười ${NAME[k][0]}.`:'Bé lấy cho đúng nhé!'}`,`${meE} needs ${nmE(n,k)}. ${tens?k=='flour'?'One big cup holds ten scoops.':`One basket holds ten ${NAME_EN[k][4]}.`:'Get just the right number!'}`),
  win:tens?L(`Đúng rồi! ${ch(n)} là một ${k=='flour'?'cốc':'giỏ'} mười và ${ch(n-10)} ${NAME[k][0]} lẻ.`,`That’s right! ${en(n)} is one ${k=='flour'?'cup':'basket'} of ten and ${en(n-10)} more.`):L(`Đúng rồi! Vừa đủ ${nm(n,k)}.`,`That’s right! Exactly ${nmE(n,k)}.`),eq:tens?`10 + ${n-10} = ${n}`:R.lv>1?String(n):''});
}
function gather(R,k,n,{tens,card,frame,ask,win,eq,per=5,hintRow=0,title=U('Công thức','Recipe'),order=''}){
 const T10=k=='flour'?'cup':'crate';let a=0,b=0,miss=0;
 R.stage.innerHTML=`<div class="work"><div class="card book"><h3>${title}</h3>${card}</div>${order}<div class="bowl" id="bowl"></div><div class="srcs">${tens?`<button class="src" id="ten">${ic(T10)}${T10=='cup'?U('Cốc 10','Cup of 10'):U('Giỏ 10','Basket of 10')}</button>`:''}<button class="src" id="one">${ic(k)}${U(NAME[k][1],NAME_EN[k][2])}</button></div></div>`;
 const bowl=$('#bowl'),tot=()=>a+b*10;
 const draw=(last=-1,lt=-1)=>{bowl.innerHTML=(b?toks(T10,b,{per:4,last:lt,attr:'data-ten'}):'')+toks(k,a,{per:miss>1&&hintRow?hintRow:frame||miss>1?per:Math.min(per,Math.max(1,a)),frame:tens?0:Math.max(frame,miss>1?n:0),last,cls:frame>5||tens||n>10||a>10?'sm':''});
  $$('button.tok',bowl).forEach(t=>t.onclick=()=>{if(lock)return;t.dataset.ten!==undefined?b--:a--;snd.back();draw();say(num(tot()),true)})};
 let lock=false;
 const add=(ten)=>{if(lock)return;if(ten?b>=2:a>=(tens?19:Math.max(12,n+4)))return shake(bowl);ten?b++:a++;snd.pop(tot());draw(ten?-1:a-1,ten?b-1:-1);say(num(tot()),true)};
 src($('#one'),()=>add(false));if(tens)src($('#ten'),()=>add(true));draw();
 R.task(ask);
 doneBtn(R,()=>{if(lock)return;const v=tot();if(v==n){lock=true;return R.ok(win,eq)}
  miss++;R.miss();shake(bowl);const d=Math.abs(v-n);
  R.no(v<n?(miss>1?L(`Bé có ${ch(v)}, cần ${ch(n)}. Còn thiếu ${ch(d)} nữa.`,`You have ${en(v)} and need ${en(n)}. ${en(d)} more to go.`):L(`Chưa đủ rồi. Bé có ${ch(v)}, cần ${ch(n)}.`,`Not enough yet. You have ${en(v)} and need ${en(n)}.`)):(miss>1?L(`Bé có ${ch(v)}, cần ${ch(n)}. Thừa ${ch(d)}, chạm vào để bỏ bớt ra.`,`You have ${en(v)} and need ${en(n)}. That is ${en(d)} too many. Tap one to take it out.`):L(`Hơi nhiều rồi. Bé có ${ch(v)}, cần ${ch(n)}. Chạm vào để bỏ bớt ra.`,`A bit too many. You have ${en(v)} and need ${en(n)}. Tap one to take it out.`)));if(miss>1)draw()});
}

/* 2. Cân */
function scaleSvg(l,r,wl,wr){
 const a=Math.max(-13,Math.min(13,(wr-wl)*(Math.abs(wr-wl)>3?3:4))),dy=Math.sin(a*Math.PI/180)*170;
 const pan=(x,d,items)=>`<g class="mv" style="transform:translate(${x}px,${100+d}px)"><path d="M0-28L-72 44H72Z" fill="none" stroke="#a66d37" stroke-width="4"/>${items}<path d="M-88 44H88Q70 72 0 72T-88 44Z" fill="#57b4e9"/><path d="M20 44H88Q70 72 6 72Q24 62 20 44Z" fill="#2793cf"/></g>`;
 return `<svg class="scale" viewBox="0 0 600 330"><path d="M190 322Q200 292 280 288L290 74H310L320 288Q400 292 410 322Z" fill="#df9e57"/><path d="M300 74H310L320 288Q400 292 410 322H330Q320 290 304 280Z" fill="#a66d37"/>${pan(130,-dy,l)}${pan(470,dy,r)}<g class="mv" style="transform-origin:300px 72px;transform:rotate(${a}deg)"><rect x="118" y="64" width="364" height="16" rx="8" fill="#ffd048"/><rect x="118" y="73" width="364" height="7" rx="3.500" fill="#e0a800"/></g><circle cx="300" cy="72" r="20" fill="#ff7291"/><circle cx="294" cy="66" r="6" fill="#ffacbd"/></svg>`;
}
const WC={1:'#8fe4be',2:'#ffb973',5:'#c1a4ff'};
const quan=(w,x,y,ex='')=>{const s={1:15,2:18,5:22}[w];return`<g transform="translate(${x} ${y})" ${ex}><path d="M${-s*.45} ${-s*1.7}a${s*.45} ${s*.45} 0 01${s*.9} 0v${s*.3}h${-s*.9}Z" fill="${dk(WC[w],.7)}"/><path d="M${-s*.8} ${-s*1.5}H${s*.8}L${s} 0H${-s}Z" fill="${WC[w]}"/><path d="M${s*.35} ${-s*1.5}H${s*.8}L${s} 0H${s*.5}Z" fill="${dk(WC[w])}"/><text y="${-s*.38}" text-anchor="middle" font-size="${s*1.05}" font-weight="800" fill="${INK}" font-family="Baloo 2">${w}</text></g>`};
const pack=(ws,at='')=>{const rows=[[],[],[]];ws.forEach((w,i)=>rows[Math.min(2,Math.floor(i/4))].push([w,i]));return rows.map((r,j)=>{const W=r.reduce((s,[w])=>s+{1:32,2:38,5:46}[w],0);let x=-W/2;return r.map(([w,i])=>{const q={1:32,2:38,5:46}[w];x+=q;return quan(w,x-q/2,44-j*30,at?at(i):'')}).join('')}).join('')};
// Xếp quả cân thành hàng trên đĩa cân 3D: trả về chỗ đứng [x, z] của từng quả
const packW=ws=>{const wd={1:.47,2:.57,5:.71},MAX=2.36,P=[];
 // quả to xếp trước ở hàng trong cùng, hàng đầy thì xếp tiếp ra hàng ngoài: quả thấp đứng trước nên không che quả cao, quả cùng cỡ đứng cạnh nhau cho bé dễ cộng
 const ord=ws.map((w,i)=>i).sort((a,b)=>ws[b]-ws[a]||a-b),rows=[[]];let x=0;
 ord.forEach(i=>{if(x+wd[ws[i]]>MAX+.02&&rows.length<3){rows.push([]);x=0}rows[rows.length-1].push(i);x+=wd[ws[i]]});
 const n=rows.length;rows.forEach((r,j)=>{const W=r.reduce((s,i)=>s+wd[ws[i]],0),k=Math.min(1,MAX/W);let x=-W*k/2+(n>1&&j%2?.2:0);r.forEach(i=>{P[i]=[x+wd[ws[i]]*k/2,n==1?.05:(j-(n-1)/2)*(n==2?.58:.5)+.05];x+=wd[ws[i]]*k})});return P};
// Trang cân của một lượt chơi: ba dòng bột, đường, bơ (pizza: bột, cà chua, phô mai), mỗi lượt cân một dòng. Bột luôn nặng nhất.
// Mỗi dòng: món k, các quả cân ws đặt sẵn ở đĩa trái (cộng lại là W), và số f đã có sẵn ở đĩa phải (màn 4).
let trangCan=null;
const tach=W=>{const o=[];for(const v of[5,2,1])while(W>=v){o.push(v);W-=v}return o};
function canPlan(t,lv,r){
 if(r&&trangCan&&trangCan.t==t&&trangCan.lv==lv&&trangCan.next==r)return trangCan;
 const q={2:[[4,5],[2,3],[2,3]],3:[[8,9],[6,7],[3,4]],4:[[9,10],[6,8],[5,6]]}[lv];
 return trangCan={t,lv,next:r,rows:(MAN(t)?['flour',...MON[t]]:['flour','sugar','butter']).map((k,i)=>{const W=rnd(...q[i]);return{k,W,ws:lv==2?Array(W).fill(1):tach(W),f:lv==4?rnd(Math.max(2,W-5),W-2):0,ok:0}})}}
// Chỗ đứng [x, z] của từng món trên đĩa cân 3D: hàng năm, xếp từ trái sang, hàng đầu nằm trong cùng
const packU=n=>{const rows=Math.ceil(n/5);return Array.from({length:n},(_,i)=>[(i%5-2)*.44,(Math.floor(i/5)-(rows-1)/2)*.56+.04])};
// Quả cân vẽ trong sổ công thức: hình phẳng, số to cho bé đọc được; quả 5 to hơn quả 1 một chút
const wq=w=>{const s={1:15,2:18,5:22}[w];return`<svg class="wi w${w}" viewBox="${-s-2} ${-s*2.2-1} ${2*s+4} ${s*2.2+3}" aria-hidden="true">${quan(w,0,0)}</svg>`};
// Một món vẽ phẳng trên đĩa cân (khi máy không vẽ được 3D): ụ bột, viên đường, miếng bơ, có viền cho dễ đếm
const U2={flour:(x,y)=>`<path d="M${x-13} ${y}Q${x-13} ${y-19} ${x} ${y-19}T${x+13} ${y}Z" fill="#fffdf7" stroke="${INK}" stroke-width="2"/>`,sugar:(x,y)=>`<rect x="${x-11}" y="${y-19}" width="22" height="19" rx="3" fill="#fff" stroke="${INK}" stroke-width="2"/>`,butter:(x,y)=>`<rect x="${x-13}" y="${y-14}" width="26" height="14" rx="3" fill="#ffd856" stroke="${INK}" stroke-width="2"/>`,
 tomato:(x,y)=>`<circle cx="${x}" cy="${y-11}" r="11" fill="#ff4a2e" stroke="${INK}" stroke-width="2"/><path d="M${x-5} ${y-21}L${x} ${y-17} ${x+5} ${y-21}" fill="none" stroke="#3a9c15" stroke-width="3" stroke-linecap="round"/>`,
 cheese:(x,y)=>`<path d="M${x-13} ${y}V${y-8}L${x+13} ${y-17}V${y}Z" fill="#ffd23f" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/><circle cx="${x+5}" cy="${y-6}" r="2.500" fill="#eaa900"/>`};
// Cân nguyên liệu theo công thức: quả cân nằm sẵn ở đĩa trái, bé cho từng muỗng bột (viên đường, miếng bơ, quả cà chua, miếng phô mai) lên đĩa phải tới khi hai bên bằng nhau.
// Chạm nút nguồn là thêm một, nút trừ là bớt một. Màn 2 chỉ có quả cân 1, màn 3 có quả 5, 2, 1, màn 4 đĩa đã có sẵn một ít.
function can(R){
 if(R.lv==1)return soSanh(R);
 const P=canPlan(R.t,R.lv,R.r),{k,W,ws,f}=P.rows[R.r],k3=has3(),n1=NAME[k][1],e1=NAME_EN[k][2],MAXU=Math.min(13,W+3);let put=0,miss=0,lock=false,prev=f,V=null;
 R.stage.innerHTML=`<div class="col can ${k3?'k3':''}"><div class="card book cb"><h3>${U(CAKES[R.t],CAKES_EN[R.t])}</h3>${P.rows.map((x,i)=>`<div class="rl${i==R.r?' now':x.ok?' ok':''}" role="img" aria-label="${U(`${NAME[x.k][1]}: quả cân ${x.ws.join(', ')}`,`${NAME_EN[x.k][2]}: weights ${x.ws.join(', ')}`)}">${ic(x.k)}<span class="wis">${x.ws.map(wq).join('')}</span></div>`).join('')}</div><div id="sc" ${k3?'class="sc3"':''}></div><div class="srcs"><button class="src" id="one">${ic(k)}${U(n1,e1)}</button>${minus()}</div></div>`;
 // Cân 3D: thêm bớt đúng số món ở đĩa phải, xếp lại chỗ rồi cho cân nghiêng theo. Các món dùng chung một lưới (món mẫu nằm ẩn trên đĩa),
 // nên mỗi lần bé chạm không phải nặn lại cả đĩa (cà chua nhiều nét nhất, nặn lại mười mấy quả mỗi lần chạm thì máy yếu khựng).
 const its=[];let mau=null;
 const upd3=()=>{const n=f+put,p=V.pans[1];
  if(!mau){mau=W3.make(M['u'+k]);mau.visible=false;p.add(mau)}
  while(its.length>n)p.remove(its.pop());
  while(its.length<n){const m=mau.clone();m.visible=true;p.add(m);its.push(m)}
  packU(n).forEach(([x,z],i)=>its[i].position.set(x,.018+V.panY,z));V.set(W,n)};
 const upd2=()=>{const n=f+put;$('#sc').innerHTML=scaleSvg(pack(ws),rep(n,i=>U2[k]((i%5-2)*30,43-Math.floor(i/5)*22)),W,prev);prev=n;
  requestAnimationFrame(()=>requestAnimationFrame(()=>{const d=document.createElement('div');d.innerHTML=scaleSvg('','',W,n);const A=$$('#sc .mv'),B=$$('.mv',d);A.forEach((e,i)=>e.style.transform=B[i].style.transform)}))};
 const upd=()=>k3?upd3():upd2();
 if(k3){V=World.scale(innerWidth<560);V.view.pitch=33;const at=packW(ws);V.put(0,[W3.make(M.liner),...ws.map((w,i)=>{const m=W3.make(M.weight,w);m.position.set(at[i][0],.018,at[i][1]);return m})]);V.put(1,[W3.make(M.liner)]);V.tags=[];W3.show($('#sc'),V);V.set(0,0,true)}
 upd();
 src($('#one'),()=>{if(lock)return;if(f+put>=MAXU)return shake($('#one'));put++;snd.pop(f+put);upd();say(num(f+put),true)});
 onMinus(()=>{if(lock)return;if(!put)return shake($('.mn'));put--;snd.back();upd();say(num(f+put),true)});
 R.task([,,L(`${n1} phải nặng bằng ${ch(W)} quả cân. Bé cho ${n1} lên cân tới khi hai bên bằng nhau nhé!`,`The ${e1} must be as heavy as ${E(W,'weight')}. Put ${e1} on the scale until both sides are level!`),
  L(`Các quả cân ghi ${andV(ws.map(ch))}. Bé cho ${n1} lên cân tới khi hai bên bằng nhau nhé!`,`The weights say ${andE(ws.map(en))}. Put ${e1} on the scale until both sides are level!`),
  L(`${n1} phải nặng ${ch(W)}, trên cân mới có ${ch(f)}. Thêm mấy ${NAME[k][0]} nữa thì thăng bằng?`,`The ${e1} must weigh ${en(W)}, and the scale only has ${en(f)} so far. How many more ${NAME_EN[k][4]} to balance?`)][R.lv]);
 doneBtn(R,()=>{if(lock)return;const n=f+put;
  if(n==W){lock=true;P.rows[R.r].ok=1;P.next=R.r+1;
   return R.ok(R.lv==2?L(`Thăng bằng rồi! ${nm(W,k)} nặng bằng ${ch(W)} quả cân.`,`Balanced! ${nmE(W,k)} weigh the same as ${E(W,'weight')}.`)
    :R.lv==3?L(`Thăng bằng rồi! ${ws.map(ch).join(' thêm ')} là ${ch(W)}, đúng bằng ${nm(W,k)}.`,`Balanced! ${ws.map(en).join(' and ')} make ${en(W)}, the same as ${nmE(W,k)}.`)
    :L(`Thăng bằng rồi! ${ch(f)} thêm ${ch(put)} bằng ${ch(W)}.`,`Balanced! ${en(f)} and ${en(put)} more make ${en(W)}.`),R.lv==2?`${W} = ${W}`:R.lv==3?`${ws.join(' + ')} = ${W}`:`${f} + ${put} = ${W}`)}
  miss++;R.miss();shake($('#sc'));
  R.no((n<W?L(`Bên quả cân còn chìm xuống, nghĩa là ${n1} còn nhẹ. Cho thêm ${n1} nhé!`,`The weights side is still down, so the ${e1} is too light. Add more ${e1}!`):L(`Bên ${n1} chìm xuống, nghĩa là ${n1} nặng quá rồi. Chạm nút trừ để bớt ra.`,`The ${e1} side is down, so the ${e1} is too heavy. Tap the minus button to take some off.`))
   +(miss>1?L(` Bên quả cân là ${ch(W)}, bên ${n1} đang là ${ch(n)}.`,` The weights make ${en(W)}, and the ${e1} side has ${en(n)} now.`):''))});
}
function soSanh(R){
 // Món to chưa chắc đã nặng: cặp thứ hai và ba cố ý to mà nhẹ
 const P=[[['sack',2,6,'bao bột','sack of flour'],['egg',1,1,'quả trứng','egg']],[['cloud',2.4,1,'kẹo bông','cotton candy'],['butter',1.3,4,'miếng bơ','piece of butter']],[['balloon',2.2,1,'bong bóng','balloon'],['melon',1.7,6,'quả dưa hấu','watermelon']]][R.r];
 let [a,b]=mix(P);const nhe=R.r==2,w=x=>x[2],target=(w(a)>w(b))!=nhe?a:b;
 if(has3()){R.stage.innerHTML='<div class="col k3"><div id="sc" class="sc3"></div></div>';const V=World.scale(innerWidth<560),v=new THREE.Vector3();
  V.tags=[a,b].map((x,side)=>{const m=W3.make(M[x[0]]);m.scale.setScalar(Math.min(x[1],2)*.68);V.put(side,[m]);const e=document.createElement('button');e.className='wh lg';e.dataset.k=x[0];e.setAttribute('aria-label',U(x[3],x[4]));$('#sc').append(e);
   return{el:e,up:-50,at:()=>V.pans[side].getWorldPosition(v).setY(v.y+V.panY+.62)}});
  W3.show($('#sc'),V);V.set(0,0,true);setTimeout(()=>V.set(w(a),w(b)),700)}
 else{const it=x=>`<g role="button" tabindex="0" data-k="${x[0]}" aria-label="${U(x[3],x[4])}"><rect x="-70" y="-60" width="140" height="110" fill="transparent"/>${g(x[0],0,44-21*x[1],x[1])}</g>`;
  R.stage.innerHTML='<div id="sc"></div>';$('#sc').innerHTML=scaleSvg(it(a),it(b),0,0);
  setTimeout(()=>{const d=document.createElement('div');d.innerHTML=scaleSvg('','',w(a),w(b));const B=$$('.mv',d);$$('#sc .mv').forEach((e,i)=>e.style.transform=B[i].style.transform)},700)}
 R.foot.innerHTML='';let lock=false;
 R.task(nhe?L('Món nào nhẹ hơn? Chạm vào món đó nhé!','Which one is lighter? Tap it!'):L('Món nào nặng hơn? Chạm vào món đó nhé!','Which one is heavier? Tap it!'));
 $$('#sc [data-k]').forEach(e=>{const f=()=>{if(lock)return;if(e.dataset.k==target[0]){lock=true;const o=target==a?b:a;R.ok(nhe?L(`Đúng rồi! ${target[3]} nhẹ hơn nên bay lên cao. To chưa chắc đã nặng!`,`That’s right! The ${target[4]} is lighter, so it goes up. Big does not always mean heavy!`):R.r==1?L(`Đúng rồi! ${target[3]} nhỏ mà nặng hơn ${o[3]}. To chưa chắc đã nặng!`,`That’s right! The ${target[4]} is small but heavier than the ${o[4]}. Big does not always mean heavy!`):L(`Đúng rồi! ${target[3]} nặng hơn nên chìm xuống.`,`That’s right! The ${target[4]} is heavier, so it goes down.`),'')}else{R.miss();shake($('#sc'));R.no(L('Nhìn hai đĩa cân nhé. Bên nặng thì chìm xuống, bên nhẹ thì bay lên.','Look at the two pans. The heavy side goes down and the light side goes up.'))}};e.onclick=f;e.onkeydown=v=>{if(v.key=='Enter'||v.key==' ')f()}});
}

/* 3. Gộp lại */
function gop(R){
 const L5=TOPM[R.t]||['straw','blue','cherry','star','heart'],dk5='gop'+(TOPM[R.t]?R.t:''),x=deal(dk5,L5),y=deal(dk5,L5,x);let A,B;
 if(R.lv==4){const n=rnd(5,10),a=rnd(2,n-1),need=n-a;let put=0,miss=0,lock=false;
  R.stage.innerHTML=`<div class="work"><div class="card book"><h3>${U('Bánh cần','The cake needs')}</h3><div class="num">${n}</div>${ic(x,'pic')}</div><div class="bowl" id="bowl"></div><div class="srcs"><button class="src" id="one">${ic(x)}${U(NAME[x][1],NAME_EN[x][2])}</button></div></div>`;$('.card .pic').style.width='44px';
  const draw=l=>{$('#bowl').innerHTML=toks(x,a+put,{frame:miss?n:0,last:l});$$('#bowl button').forEach((t,i)=>{if(i<a)t.style.background='#ffe5a2';else t.onclick=()=>{if(!lock){put--;snd.back();draw()}}})};draw();
  src($('#one'),()=>{if(lock)return;if(a+put>=15)return shake($('#bowl'));put++;snd.pop(put);draw(a+put-1);say(num(a+put),true)});
  R.task(L(`Bánh cần ${nm(n,x)}. Đã có ${ch(a)} rồi. Thêm mấy nữa cho đủ?`,`The cake needs ${nmE(n,x)}. It already has ${en(a)}. How many more to make enough?`));
  return doneBtn(R,()=>{if(lock)return;if(put==need){lock=true;return R.ok(L(`Giỏi quá! ${ch(a)} thêm ${ch(need)} là ${ch(n)}.`,`Well done! ${en(a)} and ${en(need)} more make ${en(n)}.`),`${a} + ${need} = ${n}`)}miss++;R.miss();shake($('#bowl'));draw();R.no(put<need?L(`Mới có ${ch(a+put)} thôi, cần ${ch(n)} cơ. Lấy thêm nhé!`,`Only ${en(a+put)} so far, and we need ${en(n)}. Add some more!`):L(`Có ${ch(a+put)} rồi, chỉ cần ${ch(n)}. Chạm để bỏ bớt ra.`,`That makes ${en(a+put)}, and we only need ${en(n)}. Tap one to take it out.`))})}
 if(R.lv==1){A=rnd(1,2);B=rnd(1,2)}else if(R.lv==2){A=rnd(1,3);B=rnd(2,3)}else{A=rnd(3,6);B=rnd(2,Math.min(4,10-A))}
 let a=0,b=0,lock=false;const o={t:R.t,f:0,c:5,face:0};
 R.stage.innerHTML=`<div class="work"><div class="card book"><h3>${U('Khách muốn','The customer wants')}</h3>${R.lv==1?toks(x,A,{per:3})+toks(y,B,{per:3}):`<div class="ln"><span class="num">${A}</span>${toks(x,1,{per:1})}<span class="num">${B}</span>${toks(y,1,{per:1})}</div>`}</div><div class="bowl" id="bowl"></div><div class="srcs"><button class="src" id="sa">${ic(x)}${U(NAME[x][1],NAME_EN[x][2])}</button><button class="src" id="sb">${ic(y)}${U(NAME[y][1],NAME_EN[y][2])}</button></div></div>`;
 const draw=(la=-1,lb=-1)=>{$('#bowl').innerHTML=`<div class="col" style="gap:8px">${toks(x,a,{last:la,attr:'data-a'})}${toks(y,b,{last:lb})}</div>`;$$('#bowl button').forEach(t=>t.onclick=()=>{if(lock)return;t.dataset.a!==undefined?a--:b--;snd.back();draw()})};draw();
 src($('#sa'),()=>{if(lock||a>8)return;a++;snd.pop(a);draw(a-1);say(num(a),true)});src($('#sb'),()=>{if(lock||b>8)return;b++;snd.pop(b);draw(-1,b-1);say(num(b),true)});
 R.task(L(`Lấy ${nm(A,x)} và ${nm(B,y)} nhé!`,`Get ${nmE(A,x)} and ${nmE(B,y)}!`));
 doneBtn(R,async()=>{if(lock)return;if(a!=A||b!=B){R.miss();shake($('#bowl'));const[k,h,n]=a!=A?[x,a,A]:[y,b,B];return R.no(L(`${NAME[k][1]}: bé có ${ch(h)}, khách muốn ${ch(n)}.`,`${NAME_EN[k][2]}: you have ${en(h)}, and the customer wants ${en(n)}.`))}
  lock=true;snd.good();$('.srcs').remove();R.task(L('Gộp hai nhóm lại, tất cả có mấy món?','Put the two groups together. How many are there in all?'));
  choose(R,A+B,{dot:R.lv<3,min:1,onNo:()=>{R.no(L('Mình cùng đếm hết nhé!','Let us count them all together!'));setTimeout(()=>countUp($$('#bowl .tok')),1300)},
   onYes:()=>R.ok(L(`Đúng rồi! ${ch(A)} và ${ch(B)} gộp lại là ${ch(A+B)}.`,`That’s right! ${en(A)} and ${en(B)} together make ${en(A+B)}.`),`${A} + ${B} = ${A+B}`)})});
}

/* 4. Lấy thừa thì bớt đi */
function bot(R){
 const k=RECM[R.t]?deal('bot'+R.t,RECM[R.t]):R.lv<3?deal('bot',['egg','straw','butter','sugar','choco']):deal('bot3',['straw','sugar','choco','blue','cherry']);let have,need;
 if(R.lv==1){need=rnd(1,3);have=need+rnd(1,2)}else if(R.lv==2){need=rnd(2,4);have=need+rnd(1,3)}else{have=rnd(6,10);need=rnd(2,have-2)}
 const d=have-need;
 if(R.lv==4){const t=R.t,ck=cake(mini(t,R.r)),sold=d,left=need;
  R.stage.innerHTML=`<div class="work"><div class="tray" style="width:min(420px,90vw)">${rep(have,()=>`<span class="tok" style="width:64px;height:60px">${ck.replace('<svg','<svg style="width:60px;height:60px"')}</span>`)}</div><div class="pal"><div class="hd">${pal(R.who)}</div><h3>${U('mua','buys')}</h3><div class="num">${sold}</div></div></div>`;
  R.task(L(`Trên khay có ${ch(have)} cái bánh. Khách mua ${ch(sold)} cái. Còn lại mấy cái?`,`There are ${E(have,'cake')} on the tray. The customer buys ${en(sold)}. How many are left?`));
  const show=()=>$$('.tray .tok').slice(left).forEach(e=>e.classList.add('gone'));
  return choose(R,left,{onNo:()=>{show();R.no(L(`Khách lấy đi ${ch(sold)} cái rồi, mờ đi đó. Đếm những cái còn lại nhé!`,`The customer took ${en(sold)}. See, they have faded. Count the ones that are left!`));setTimeout(()=>countUp($$('.tray .tok').slice(0,left)),2600)},onYes:()=>{show();R.ok(L(`Đúng rồi! ${ch(have)} bớt ${ch(sold)} còn ${ch(left)}.`,`That’s right! ${en(have)} take away ${en(sold)} leaves ${en(left)}.`),`${have} − ${sold} = ${left}`)}})}
 if(R.lv==3){
  R.stage.innerHTML=`<div class="work"><div class="card book"><h3>${U('Công thức cần','The recipe needs')}</h3><div class="ln"><div class="num">${need}</div>${toks(k,1,{per:1,attr:'disabled'})}</div></div><div class="bowl" id="bowl">${toks(k,have)}</div></div>`;
  R.task(L(`Ối, lỡ lấy ${nm(have,k)}! Công thức chỉ cần ${ch(need)}. Phải bớt đi mấy?`,`Oops, we took ${nmE(have,k)}! The recipe only needs ${en(need)}. How many must we take away?`));
  const show=()=>$$('#bowl .tok').slice(need).forEach(e=>e.classList.add('gone'));
  return choose(R,d,{min:1,onNo:()=>{$$('#bowl .tok').slice(0,need).forEach(e=>e.style.background='#ffe5a2');R.no(L(`Ô vàng là ${ch(need)} cái cần dùng. Đếm những cái nằm ngoài ô vàng nhé!`,`The yellow ones are the ${en(need)} we need. Count the ones that are not yellow!`))},onYes:()=>{show();R.ok(L(`Đúng rồi! ${ch(have)} bớt ${ch(d)} còn ${ch(need)}.`,`That’s right! ${en(have)} take away ${en(d)} leaves ${en(need)}.`),`${have} − ${d} = ${need}`)}})}
 let n=have,miss=0,lock=false;const row=R.lv==1;
 R.stage.innerHTML=`<div class="work">${row?'':`<div class="card book"><h3>${U('Công thức cần','The recipe needs')}</h3><div class="ln"><div class="num">${need}</div>${toks(k,1,{per:1,attr:'disabled'})}</div>${dots(need)}</div>`}<div class="col" style="gap:10px"><div class="card book" id="rc"></div><div class="card" id="mt"></div></div><div class="card"><h3>${U('Giỏ','Basket')}</h3><div id="bk"></div></div></div>`;
 const draw=()=>{$('#rc').hidden=!(row||miss);$('#rc').innerHTML=(row||miss?`<h3>${U('Công thức cần','The recipe needs')}</h3>${toks(k,need,{per:Math.max(5,have)>5?5:5,attr:'disabled'})}`:'');$('#mt').innerHTML=`<h3>${U('Bé đang có','You have')}</h3>${toks(k,n,{attr:'data-m'})}`;$('#bk').innerHTML=toks(k,have-n,{per:3,frame:3,attr:'data-b'});
  $$('[data-m]').forEach(t=>t.onclick=()=>{if(lock)return;n--;snd.back();draw()});$$('[data-b]').forEach(t=>t.onclick=()=>{if(lock)return;n++;snd.pop(n);draw()})};draw();
 R.task(L(`Ối, lỡ lấy thừa rồi! Có ${nm(have,k)}, chỉ cần ${ch(need)}. Chạm vào cái thừa để cất lại giỏ.`,`Oops, we took too many! We have ${nmE(have,k)} and only need ${en(need)}. Tap the extra ones to put them back in the basket.`));
 doneBtn(R,()=>{if(lock)return;if(n==need){lock=true;return R.ok(L(`Vừa đủ rồi! Có ${ch(have)}, bớt đi ${ch(d)}, còn ${ch(need)}.`,`Just right! We had ${en(have)}, took away ${en(d)}, and now have ${en(need)}.`),`${have} − ${d} = ${need}`)}miss++;R.miss();shake($('#mt'));draw();R.no(n>need?L(`Vẫn còn thừa. Bé có ${ch(n)}, chỉ cần ${ch(need)}.`,`Still too many. You have ${en(n)} and only need ${en(need)}.`):L(`Bớt nhiều quá rồi. Bé còn ${ch(n)}, cần ${ch(need)}. Lấy lại từ giỏ nhé!`,`Too many taken away. You have ${en(n)} and need ${en(need)}. Take some back from the basket!`))});
}

/* 5. Chia phần */
const frac=(a,b)=>`<span class="frac"><u>${a}</u><s>${b}</s></span>`;
const PHAN=n=>`một phần ${n==4?'tư':ch(n)}`;
// Phân số đọc bằng tiếng Anh: FRE(1,2) = "one half", FRE(3,4) = "three quarters"
const ORD={2:['half','halves'],3:['third','thirds'],4:['quarter','quarters'],5:['fifth','fifths'],6:['sixth','sixths']},FRE=(a,b)=>`${en(a)} ${ORD[b]?ORD[b][a==1?0:1]:'out of '+en(b)}`,PHANE=n=>FRE(1,n);
const friends=n=>mix(PALS.map((_,i)=>i)).slice(0,n);
function chia(R){
 const pz=MAN(R.t),top=PIETOP[R.t]||'straw',tn=NAME[top][1],te=NAME_EN[top][1];
 // PIE() vẽ bánh tròn theo loại bánh đang làm
 const PIE=(a,o={})=>pie(a,{pz,top,...o});
 if(R.lv==1){
  const f=[2,2,3][R.r],each=[rnd(1,2),3,2][R.r],tot=f*each,fr=friends(f),pl=Array(f).fill(0);let miss=0,lock=false;const ck=cake(mini(R.t,R.r));
  const tk=`<span class="tok">${ck}</span>`;
  R.stage.innerHTML=`<div class="col"><div class="card" id="pile"></div><div class="pals">${fr.map((p,i)=>`<div class="pal"><div class="hd">${pal(p)}</div><button class="plate" data-p="${i}" aria-label="${U(`Đĩa của ${PALS[p][0]}`,`${PALS_EN[p]}’s plate`)}"></button>${minus()}</div>`).join('')}</div></div>`;
  const left=()=>tot-pl.reduce((a,b)=>a+b,0);
  const draw=()=>{$('#pile').innerHTML=`<div class="ln" style="justify-content:center;min-height:44px">${rep(left(),()=>tk)||`<h3>${U('Hết bánh rồi!','All shared out!')}</h3>`}</div>`;$$('.plate').forEach((e,i)=>e.innerHTML=rep(pl[i],()=>tk))};draw();
  $$('.plate').forEach((e,i)=>e.onclick=()=>{if(lock)return;if(!left())return shake($('#pile'));pl[i]++;snd.pop(pl[i]);draw()});
  onMinus(i=>{if(lock||!pl[i])return;pl[i]--;snd.back();draw()});
  R.task(L(`Có ${ch(tot)} cái bánh cho ${ch(f)} bạn. Chạm vào đĩa để chia, bạn nào cũng được bằng nhau nhé!`,`There are ${E(tot,'cake')} for ${E(f,'friend')}. Tap a plate to share them out, so everyone gets the same!`));
  return doneBtn(R,()=>{if(lock)return;if(!left()&&pl.every(v=>v==each)){lock=true;return R.ok(L(`Công bằng quá! ${ch(tot)} cái chia cho ${ch(f)} bạn, mỗi bạn ${ch(each)} cái.`,`So fair! ${E(tot,'cake')} shared among ${E(f,'friend')} is ${en(each)} each.`),`${tot} : ${f} = ${each}`)}miss++;R.miss();
   if(left())return R.no(L('Vẫn còn bánh chưa chia hết kìa!','There are still cakes left to share!'));const mi=pl.indexOf(Math.min(...pl)),mx=pl.indexOf(Math.max(...pl));shake($$('.pal')[mi]);R.no(L(`Chưa đều rồi. Bạn ${PALS[fr[mx]][0]} có ${ch(pl[mx])}, bạn ${PALS[fr[mi]][0]} chỉ có ${ch(pl[mi])}. Chạm nút trừ ở đĩa nhiều để lấy bớt lại.`,`Not equal yet. ${PALS_EN[fr[mx]]} has ${en(pl[mx])}, but ${PALS_EN[fr[mi]]} only has ${en(pl[mi])}. Tap the minus button under the fuller plate to take one back.`))})}
 if(R.lv==2){
  const n=[2,4,3][R.r],good=even(n).map(a=>a+(n==2?any([0,45,90]):0)),bad={2:[[0,110],[20,130]],4:[[0,50,180,300],[0,130,190,240]],3:[[0,70,180],[0,200,290]]}[n];
  const os=mix([[good,1],[bad[0],0],[bad[1],0]]);
  R.stage.innerHTML=`<div class="opts">${os.map(([a,k],i)=>`<button class="opt" data-k="${k}" aria-label="${U('Cách cắt','Cut')} ${i+1}">${PIE(a,{c:R.r})}</button>`).join('')}</div>`;R.foot.innerHTML='';
  R.task(L(`Cắt bánh cho ${ch(n)} bạn, phần nào cũng to bằng nhau. Chọn cái bánh cắt đều nhé!`,`Cut the cake for ${E(n,'friend')}, with every piece the same size. Pick the cake that is cut fairly!`));let lock=false;
  $$('.opt').forEach((b,i)=>b.onclick=()=>{if(lock)return;b.innerHTML=PIE(os[i][0],{c:R.r,fly:14});if(+b.dataset.k){lock=true;b.classList.add('yes');R.ok(L(`Đúng rồi! ${ch(n)} phần đều bằng nhau. Mỗi bạn được ${n==2?'một nửa':PHAN(n)} cái bánh.`,`That’s right! ${en(n)} equal pieces. Each friend gets ${PHANE(n)} of the cake.`),frac(1,n))}else{R.miss();shake(b);R.no(L('Nhìn kỹ nhé, có miếng to, có miếng nhỏ. Như vậy chưa công bằng.','Look closely: some pieces are big and some are small. That is not fair.'));setTimeout(()=>b.classList.add('out'),900)}});return}
 if(R.lv==3){
  if(R.r==2){const[p,q]=any([[2,4],[2,3],[3,6]]),os=mix([p,q]);
   R.stage.innerHTML=`<div class="opts">${os.map(n=>`<button class="opt" data-n="${n}">${pieOne(n,pz)}${frac(1,n)}</button>`).join('')}</div>`;R.foot.innerHTML='';let lock=false;
   R.task(L(`Miếng nào to hơn: ${PHAN(p)} hay ${PHAN(q)}?`,`Which piece is bigger: ${PHANE(p)} or ${PHANE(q)}?`));
   $$('.opt').forEach(b=>b.onclick=()=>{if(lock)return;if(+b.dataset.n==p){lock=true;b.classList.add('yes');R.ok(L(`Đúng rồi! Chia cho càng ít bạn thì miếng càng to. ${PHAN(p)} to hơn ${PHAN(q)}.`,`That’s right! The fewer friends we share with, the bigger each piece. ${PHANE(p)} is bigger than ${PHANE(q)}.`),`${frac(1,p)} &gt; ${frac(1,q)}`)}else{R.miss();shake(b);R.no(L(`Số ${ch(q)} lớn hơn, nhưng cắt càng nhiều phần thì miếng càng nhỏ. Nhìn hình nhé!`,`The number ${en(q)} is bigger, but the more pieces we cut, the smaller each piece. Look at the picture!`))}});return}
  const n=[any([2,3]),4][R.r],fr=friends(n);let cut=1,lock=false;
  R.stage.innerHTML=`<div class="work"><div class="pals" style="max-width:340px">${fr.map(p=>`<div class="hd" style="width:72px">${pal(p)}</div>`).join('')}</div><div id="pz">${PIE([0])}</div><div class="srcs">${[2,3,4].map(v=>`<button class="opt" data-c="${v}">${v}<small>${U('phần','pieces')}</small></button>`).join('')}</div></div>`;
  $$('[data-c]').forEach(b=>b.onclick=()=>{if(lock)return;cut=+b.dataset.c;snd.pop(cut);$('#pz').innerHTML=PIE(even(cut));say(L(`${ch(cut)} phần`,`${en(cut)} pieces`),true)});
  R.task(L('Có một cái bánh to. Cắt làm mấy phần để mỗi bạn được một miếng bằng nhau?','Here is one big cake. How many pieces should we cut so each friend gets one equal piece?'));
  return doneBtn(R,()=>{if(lock)return;if(cut==n){lock=true;$('#pz').innerHTML=PIE(even(n),{fly:16,lab:true});return R.ok(L(`Tuyệt vời! Một cái bánh chia ${ch(n)} phần đều nhau, mỗi phần là ${PHAN(n)}.`,`Wonderful! One cake cut into ${en(n)} equal pieces. Each piece is ${PHANE(n)}.`),frac(1,n))}R.miss();shake($('#pz'));R.no(cut==1?L('Bánh chưa cắt. Bé chọn số phần nhé!','The cake is not cut yet. Choose how many pieces!'):cut<n?L(`Có ${ch(n)} bạn mà chỉ có ${ch(cut)} miếng, thiếu mất rồi.`,`There are ${E(n,'friend')} but only ${E(cut,'piece')}. That is not enough.`):L(`Có ${ch(n)} bạn mà có tới ${ch(cut)} miếng, bị dư rồi.`,`There are ${E(n,'friend')} but ${E(cut,'piece')}. That is too many.`))})}
 const b=[any([2,3]),4,6][R.r],a=b==2?1:rnd(R.r?2:1,b-1),tp=Array(b).fill(0);let miss=0,lock=false;
 R.stage.innerHTML=`<div class="work"><div class="card book"><h3>${U(`Khách muốn ${tn} ở`,`${te[0].toUpperCase()+te.slice(1)} on`)}</h3><div class="eq" style="font-size:88px;padding:4px">${frac(a,b)}</div></div><div id="pz"></div></div>`;
 const draw=()=>{$('#pz').innerHTML=PIE(even(b),{tops:tp,tap:true,c:5});$$('#pz .s').forEach((e,i)=>{const f=()=>{if(lock)return;tp[i]^=1;tp[i]?snd.pop(i):snd.back();draw()};e.onclick=f;e.onkeydown=v=>{if(v.key=='Enter'||v.key==' ')f()}})};draw();
 R.task(L(`Bánh cắt ${ch(b)} phần đều nhau. Bỏ ${tn} lên ${ch(a)} phần thôi nhé!`,`The cake is cut into ${en(b)} equal pieces. Put ${te} on just ${en(a)} of them!`));
 doneBtn(R,()=>{if(lock)return;const v=tp.reduce((x,y)=>x+y,0);if(v==a){lock=true;return R.ok(L(`Đúng rồi! ${ch(a)} trong ${ch(b)} phần có ${tn}, gọi là ${ch(a)} phần ${b==4?'tư':ch(b)}.`,`That’s right! ${en(a)} out of ${en(b)} pieces have ${te}. We call that ${FRE(a,b)}.`),frac(a,b))}R.miss();shake($('#pz'));R.no(L(`Bé bỏ ${tn} ${ch(v)} phần, khách muốn ${ch(a)} phần. Chạm vào miếng bánh để ${v<a?'thêm':'bớt'} nhé!`,`You put ${te} on ${E(v,'piece')}, and the customer wants ${en(a)}. Tap a piece to ${v<a?'add':'remove'} some!`))});
}
function pieOne(n,pz){const d=document.createElement('div');d.innerHTML=pie(even(n),{pz});$$('.s',d).forEach((e,i)=>{if(i)e.style.opacity=.13});return d.innerHTML}

/* 6. Nhân lên */
function nhan(R){
 const ck=(i=R.r)=>`<span class="tok">${cake(mini(R.t,i))}</span>`,sum=(m,g)=>Array(g).fill(m).join(' + ');
 if(R.lv==1){const gN=[2,3,3][R.r],m=[2,2,3][R.r],v=Array(gN).fill(0);let lock=false;
  R.stage.innerHTML=`<div class="col"><div class="card book"><h3>${U('Mỗi khay','Each tray')}</h3><div class="ln">${rep(m,()=>ck())}</div></div><div class="pals">${rep(gN,i=>`<div class="tw"><button class="tray" data-i="${i}" aria-label="${U('Khay','Tray')} ${i+1}"></button>${minus()}</div>`)}</div></div>`;
  const draw=()=>$$('.tray').forEach((e,i)=>e.innerHTML=rep(v[i],()=>ck()));
  $$('.tray').forEach((e,i)=>e.onclick=()=>{if(lock)return;if(v[i]>=6){shake(e);return R.no(L('Khay này đầy rồi. Chạm nút trừ để lấy bớt ra nhé!','This tray is full. Tap the minus button to take one off!'))}v[i]++;snd.pop(v[i]);draw();say(num(v[i]),true)});
  onMinus(i=>{if(lock||!v[i])return;v[i]--;snd.back();draw();say(num(v[i]),true)});
  R.task(L(`Có ${ch(gN)} khay, khay nào cũng xếp ${ch(m)} cái bánh. Chạm vào khay để xếp nhé!`,`There are ${E(gN,'tray')}. Put ${E(m,'cake')} on every tray. Tap a tray to fill it!`));
  return doneBtn(R,()=>{if(lock)return;const j=v.findIndex(x=>x!=m);if(j>=0){R.miss();shake($$('.tray')[j]);return R.no(v[j]>m?L(`Khay này có ${ch(v[j])} cái, dư rồi. Chạm nút trừ để chỉ còn ${ch(m)} cái nhé!`,`This tray has ${en(v[j])}. That is too many. Tap the minus button until there are ${en(m)}!`):L(`Khay này mới có ${ch(v[j])} cái, mỗi khay cần ${ch(m)} cái cơ.`,`This tray only has ${en(v[j])}. Each tray needs ${en(m)}.`))}lock=true;R.ok(L(`Giỏi quá! ${ch(gN)} khay, mỗi khay ${ch(m)} cái: ${Array.from({length:gN},(_,i)=>ch(m*(i+1))).join(', ')}. Tất cả là ${ch(m*gN)}.`,`Well done! ${E(gN,'tray')} with ${en(m)} on each: ${Array.from({length:gN},(_,i)=>en(m*(i+1))).join(', ')}. That makes ${en(m*gN)} in all.`),`${sum(m,gN)} = ${m*gN}`)})}
 if(R.lv==2){const gN=rnd(2,4),m=any(R.r==2?[4,5]:[2,3]),n=gN*m;
  R.stage.innerHTML=`<div class="pals">${rep(gN,()=>`<div class="tray">${rep(m,()=>ck())}</div>`)}</div>`;
  R.task(L(`${ch(gN)} khay, mỗi khay ${ch(m)} cái bánh. Tất cả có mấy cái?`,`${E(gN,'tray')}, with ${E(m,'cake')} on each. How many cakes in all?`));
  return choose(R,n,{near:3,min:1,onNo:()=>{R.no(L('Mình đếm theo từng khay nhé!','Let us count tray by tray!'));setTimeout(async()=>{let i=0;for(const t of $$('.tray')){if(!t.isConnected)return;i++;t.classList.add('glow','pop');snd.pop(i*2);say(num(m*i),true);await wait(1100)}},1500)},onYes:()=>R.ok(L(`Đúng rồi! ${ch(m)} lấy ${ch(gN)} lần là ${ch(n)}.`,`That’s right! ${en(m)} taken ${en(gN)} times is ${en(n)}.`),`${sum(m,gN)} = ${m} × ${gN} = ${n}`)})}
 const tt=MON[R.t][1],vo=R.t=='cake'?'egg':MAN(R.t)?MON[R.t][0]:'butter',k4=MAN(R.t)?'sausage':'sugar'; // món cho một cái bánh
 if(R.lv==3){const c=[2,3,rnd(3,4)][R.r],m=[rnd(2,3),2,3][R.r],k=['flour',vo,tt][R.r];
  return gather(R,k,c*m,{title:U('1 bánh cần','1 cake needs'),card:toks(k,m,{per:m}),order:`<div class="card"><h3>${U(`Khách đặt ${c} bánh`,`Order: ${c} cakes`)}</h3><div class="ln">${rep(c,()=>ck())}</div></div>`,frame:0,per:5,hintRow:m,ask:L(`Một cái bánh cần ${nm(m,k)}. Khách đặt ${ch(c)} cái bánh! Bé lấy đủ ${NAME[k][1]} cho tất cả nhé!`,`One cake needs ${nmE(m,k)}. The customer ordered ${E(c,'cake')}! Get enough ${NAME_EN[k][2]} for all of them!`),win:L(`Đúng rồi! Mỗi bánh ${ch(m)}, làm ${ch(c)} bánh thì cần ${ch(c*m)}.`,`That’s right! ${en(m)} for each cake, so ${E(c,'cake')} need ${en(c*m)}.`),eq:`${m} × ${c} = ${c*m}`})}
 const c=rnd(2+(R.r>0),3+R.r),[k,m,k2,m2]=[['flour',rnd(3,4),vo,rnd(1,2)],[tt,rnd(3,5),k4,2],['flour',rnd(4,5),tt,rnd(2,3)]][R.r];
 R.stage.innerHTML=`<div class="work"><div class="card book"><h3>${U('1 bánh cần','1 cake needs')}</h3>${toks(k,m,{per:Math.max(m,m2)})}${toks(k2,m2,{per:Math.max(m,m2)})}</div><div class="card"><h3>${U(`Khách đặt ${c} bánh`,`Order: ${c} cakes`)}</h3><div id="rows" class="ln" style="max-width:320px;justify-content:center">${rep(c,()=>ck())}</div></div></div>`;
 const rows=(kk,mm)=>{$('#rows').innerHTML=rep(c,()=>`<div class="ln">${ck()}${toks(kk,mm,{per:5,cls:'sm grp'})}</div>`)};
 const ask=(kk,mm,then)=>{R.task(L(`Một cái bánh cần ${nm(mm,kk)}. Làm ${ch(c)} cái thì cần mấy ${NAME[kk][0]} ${NAME[kk][1]}?`,`One cake needs ${nmE(mm,kk)}. How many ${NAME_EN[kk][1]} do ${E(c,'cake')} need?`));choose(R,c*mm,{near:3,min:1,onNo:()=>{rows(kk,mm);R.no(L(`Mỗi hàng là một cái bánh, có ${ch(mm)}. Có ${ch(c)} hàng, bé đếm hết nhé!`,`Each row is one cake, with ${en(mm)}. There are ${E(c,'row')}. Count them all!`))},onYes:()=>then()})};
 ask(k,m,()=>{rows(k,m);snd.good();setTimeout(()=>{if(!$('#rows'))return;$('#rows').innerHTML=rep(c,()=>ck());ask(k2,m2,()=>{rows(k2,m2);R.ok(L(`Giỏi quá! ${ch(c)} cái bánh cần ${nm(c*m,k)} và ${nm(c*m2,k2)}.`,`Well done! ${E(c,'cake')} need ${nmE(c*m,k)} and ${nmE(c*m2,k2)}.`),`${m2} × ${c} = ${c*m2}`)})},1800)});
}

/* Tiền trong game: các tờ 1, 2, 5, 10, 20, 50 nghìn đồng, vẽ kiểu tiền đồ chơi. Màu gần với tờ thật để bé quen mắt, hình cái bánh thay cho chân dung. Số tiền vẫn tính bằng nghìn. */
const NC={1:['#dfe688','#9aa402'],2:['#f7c7a9','#b27a5c'],5:['#8de6e8','#00a0ab'],10:['#ffdd5c','#ba9400'],20:['#aaceff','#2b73ea'],50:['#ffb8d7','#d83c8d']},NOTES=[50,20,10,5,2,1];
const note=(v,w=92)=>{const[c,d]=NC[v];return`<svg class="nt" viewBox="0 0 100 50" style="width:${w}px" role="img" aria-label="${U(`${v} nghìn đồng`,`${v} thousand dong`)}"><rect width="100" height="50" rx="6" fill="${d}"/><rect x="2.5" y="2.5" width="95" height="45" rx="4.5" fill="${c}"/><rect x="6" y="6" width="88" height="38" rx="3" fill="none" stroke="${d}" stroke-width="1.2" stroke-dasharray="1.5 2.6" opacity=".75"/><circle cx="23" cy="25" r="13" fill="#fffc"/>${g('pip',23,26,.5)}<text x="66" y="30" text-anchor="middle" font-size="${v>9?24:27}" font-weight="800" fill="${INK}" font-family="Baloo 2">${v}<tspan font-size="${v>9?13:15}">.000</tspan></text><text x="66" y="41" text-anchor="middle" font-size="8" font-weight="700" fill="${INK}" font-family="Baloo 2" opacity=".75">${U('nghìn đồng','thousand')}</text></svg>`};
// Đổi một số tiền ra các tờ, ưu tiên tờ lớn nhưng không lớn hơn max (ví của bé, tiền thối)
const split=(m,max=50)=>{const o=[];for(const v of NOTES)if(v<=max)while(m>=v){o.push(v);m-=v}return o};
const kv=v=>`${ch(v)} nghìn`,ke=v=>`${en(v)} thousand`;
// Bảng giá
const gia=v=>`<span class="tag" aria-label="${U(`Giá ${kv(v)}`,`Price ${ke(v)}`)}"><b>${v}</b>.000</span>`;
// Dải ô đếm tiền: n ô đánh số từ 1; f(i) trả về loại của ô thứ i (p: giá phải trả, g: đã đủ, b: tiền thừa, x: quá tay, e: trống)
// lo: dải bắt đầu sau số lo (ô đầu ghi lo+1), để số lớn chỉ hiện chục đang đếm
const strip=(n,f,lo=0)=>`<div class="trk" style="--n:${Math.min(10,n)}">${rep(n,i=>`<i class="${f(i)}">${lo+i+1}</i>`)}</div>`;
/* Đưa tờ tiền: có hai cách, cách nào cũng là tự tay bé chuyển tờ tiền sang ô nhận.
   1. Giữ tờ tiền rồi kéo tới ô nhận.
   2. Chạm vào tờ tiền: tờ tiền được nhấc lên, ô nhận nhấp nháy; chạm tiếp vào ô nhận là đặt vào. Chạm lại tờ tiền hoặc chạm ra chỗ khác
      là đặt xuống. (Thêm ngày 27/12/2026: người chơi không biết phải ấn giữ mới kéo được, và bàn rê của laptop khó giữ và kéo.)
   Vị trí lấy theo ngón tay (clientX, clientY) và dò ô nhận bằng elementsFromPoint, không dựa vào toạ độ phần tử:
   màn bị thu phóng bằng zoom thì mỗi trình duyệt tính toạ độ phần tử một kiểu.
   Nghe ngón tay ở window chứ không ở tờ tiền: màn có vẽ lại giữa chừng thì vẫn dọn được tờ tiền đang bay.
   Kéo nhận bằng pointer; máy không báo pointerdown thì nhận bằng sự kiện chuột hoặc sự kiện chạm.
   Bàn phím hoặc trình đọc màn hình thì bấm là đưa. */
const DRAG={ok:false,lost:0,stop:null,pick:null};
function unpick(){const p=DRAG.pick;if(!p)return;DRAG.pick=null;removeEventListener('click',p.on,true);p.b.classList.remove('picked');document.querySelectorAll('.want').forEach(z=>z.classList.remove('want'))}
function dragNote(b,v,{zones,drop,tap}){
 if(DRAG.pick&&!DRAG.pick.b.isConnected)unpick();
 let pd=false;const zs=()=>zones().filter(Boolean);
 // Nhấc tờ tiền lên, chờ bé chạm vào ô nhận. Chạm ra chỗ khác thì đặt xuống lại.
 const pick=()=>{unpick();const z0=zs();if(!z0.length)return false;
  const on=e=>{if(DRAG.pick?.on!=on)return;if(!b.isConnected)return unpick();const z=zs().find(z=>z.contains(e.target));
   if(z){e.stopPropagation();e.preventDefault();unpick();return drop(z)}
   if(!b.contains(e.target))unpick()};
  DRAG.pick={b,on};b.classList.add('picked');z0.forEach(z=>z.classList.add('want'));addEventListener('click',on,true);return true};
 // Chạm mà không kéo: nhấc tờ tiền lên (tap nhận thêm true để nói câu chỉ ô nhận); chạm lại tờ đang nhấc thì đặt xuống
 const tapped=()=>{
  if(DRAG.pick?.b==b){unpick();return snd.back()}
  if(pick())return tap&&tap(false,true);
  tap&&tap(false)};
 b.onclick=e=>{if(!e.detail)return drop();if(pd){pd=false;return}tapped()};
 b.oncontextmenu=e=>e.preventDefault();
 // fam: 'p' pointer, 'm' chuột, 't' chạm
 const begin=(e,fam)=>{
  if(e.button>0)return;
  // mỗi lúc chỉ kéo một tờ. Ngón thứ hai thì bỏ qua; ngón chính mới chạm xuống nghĩa là lần kéo trước đã dứt mà chưa dọn
  if(DRAG.stop){if(fam=='p'&&!e.isPrimary)return;DRAG.stop()}
  pd=true;
  const P=fam=='t'?e.changedTouches[0]:e,id=fam=='p'?e.pointerId:fam=='t'?P.identifier:0,w=Math.round(spot($('.nt',b)||b)?.w||72),x0=P.clientX,y0=P.clientY,up=fam=='m'||e.pointerType=='mouse'?0:22;let g=null,hot=null;
  if(fam=='p')try{b.setPointerCapture(id)}catch{}
  // ô nhận nằm dưới tờ tiền đang bay: dò ở tâm và bốn điểm quanh tâm cho bé dễ thả trúng
  const hit=(x,y)=>{const z0=zs();for(const[dx,dy]of[[0,0],[-18,0],[18,0],[0,-14],[0,14]]){const at=document.elementsFromPoint(x+dx,y+dy),z=z0.find(z=>at.some(el=>z.contains(el)));if(z)return z}};
  const put=(x,y,tilt)=>g.style.transform=`translate(${Math.round(x-w/2)}px,${Math.round(y-w/4)}px)${tilt?' rotate(-5deg) scale(1.1)':''}`;
  const end=()=>{DRAG.stop=null;for(const k in on)removeEventListener(k,on[k],true);hot?.classList.remove('aim');if(fam=='p')try{b.releasePointerCapture(id)}catch{}};
  const clear=()=>{g?.remove();b.classList.remove('lifted')};
  const back=()=>{if(!g)return;const h=g;h.style.transition='transform .2s';put(x0,y0);setTimeout(()=>{h.remove();b.classList.remove('lifted')},210)};
  const move=(cx,cy)=>{if(!b.isConnected){end();return clear()}
   const x=cx,y=cy-up;
   if(!g){if(Math.hypot(x-x0,cy-y0)<9)return;unpick();g=document.createElement('div');g.className='ghost';g.innerHTML=note(v,w);document.body.append(g);b.classList.add('lifted')}
   put(x,y,1);const z=hit(x,y);if(z!=hot){hot?.classList.remove('aim');hot=z;z?.classList.add('aim')}};
  const rel=(cx,cy)=>{end();if(!b.isConnected)return clear();
   if(!g)return tapped();
   const z=hit(cx,cy-up);
   if(z){DRAG.ok=true;clear();return drop(z)}
   back();tap&&tap(true)};
  const lose=()=>{end();DRAG.lost++;back()};
  // chỉ nghe đúng ngón tay hay con trỏ đang kéo
  const mine=ev=>fam=='p'?(ev.pointerId==id?ev:null):fam=='m'?ev:[...ev.changedTouches].find(t=>t.identifier==id);
  const on=fam=='p'?{pointermove:ev=>{const q=mine(ev);q&&move(q.clientX,q.clientY)},pointerup:ev=>{const q=mine(ev);q&&rel(q.clientX,q.clientY)},pointercancel:ev=>{mine(ev)&&lose()}}
   :fam=='m'?{mousemove:ev=>ev.buttons?move(ev.clientX,ev.clientY):lose(),mouseup:ev=>rel(ev.clientX,ev.clientY)}
   :{touchmove:ev=>{const q=mine(ev);q&&move(q.clientX,q.clientY)},touchend:ev=>{const q=mine(ev);q&&rel(q.clientX,q.clientY)},touchcancel:ev=>{mine(ev)&&lose()}};
  for(const k in on)addEventListener(k,on[k],true);
  DRAG.stop=()=>{end();clear()};
 };
 b.onpointerdown=e=>begin(e,'p');
 // máy không báo pointerdown: kéo bằng sự kiện chuột hoặc sự kiện chạm
 b.onmousedown=e=>{if(lonely(e))begin(e,'m')};
 b.ontouchstart=e=>{if(lonely(e))begin(e,'t')};
}
// Chỗ thật trên màn hình của một phần tử (tâm và cỡ). Phần tử nằm trong vùng bị zoom thì có trình duyệt trả toạ độ chưa nhân zoom:
// thử cả hai cách, cách nào trỏ trúng phần tử thì dùng; không cách nào trúng thì trả về rỗng.
function spot(el){
 if(!el?.isConnected)return;const r=el.getBoundingClientRect();let k=1;
 for(let a=el;a&&a!=document.documentElement;a=a.parentElement)k*=+getComputedStyle(a).zoom||1;
 for(const f of Math.abs(k-1)<.01?[1]:[1,k]){const x=(r.left+r.width/2)*f,y=(r.top+r.height/2)*f;if(document.elementsFromPoint(x,y).some(a=>el.contains(a)))return{x,y,w:r.width*f,h:r.height*f}}
}
// Làm mẫu một lần: tờ tiền tự trượt từ chỗ của nó tới ô nhận rồi mờ đi, để bé thấy phải kéo đi đâu
function dragDemo(b,v,z){
 if(!b||!z||$('.ghost'))return;const r=spot($('.nt',b)||b),q=spot(z);if(!r||!q)return;
 const g=document.createElement('div'),at=(x,y)=>g.style.transform=`translate(${Math.round(x-r.w/2)}px,${Math.round(y-r.h/2)}px)`;
 g.className='ghost demo';g.innerHTML=note(v,Math.round(r.w))+'<i class="fing"></i>';at(r.x,r.y);document.body.append(g);
 requestAnimationFrame(()=>requestAnimationFrame(()=>{at(q.x,q.y);g.style.opacity=0}));
 setTimeout(()=>g.remove(),1000);
}

/* Quầy thu tiền: khách bước tới quầy, đưa tiền, bé nhận rồi thối lại */
function thoiTien(R){
 // R.q: mẻ bánh đang bán (Shop.quote). Khách trả theo số tiền trên hóa đơn (q.T), nên tiền bé thối khớp với tiền vào hũ.
 const Lv=R.lv,who=R.who,q=R.q||{T:rnd(2,4),n:1},price=q.T,n=q.n;let pay,base=0;
 // Mức 1: phần tròn năm, tròn chục cất sẵn vào hũ, bé chỉ tách các tờ một nghìn. Mức 2: đếm tiếp bằng tờ 1 nghìn tới số tròn năm kế tiếp.
 // Mức 3: tới số tròn chục kế tiếp, có tờ 1, 2, 5. Mức 4: khách đưa tờ 10, 20 hoặc 50.
 if(Lv==1){base=price-(price%5||5);pay=price+rnd(1,2)}else if(Lv==2)pay=(Math.floor(price/5)+1)*5;else if(Lv==3)pay=(Math.floor(price/10)+1)*10;else pay=price<10?any([10,20]):price<20?20:(Math.floor(price/50)+1)*50;
 const d=pay-price,paid=Lv==1?[...split(base),...Array(pay-base).fill(1)]:split(pay),bv=n>1?`${ch(n)} bánh giá`:'bánh giá',be=n>1?`the ${en(n)} cakes cost`:'the cake costs';
 let lock=false,miss=0;
 // Cảnh nhìn từ sau quầy: bánh có bảng giá, khách đi tới và chìa tiền ra
 R.stage.innerHTML=`<div class="col sellc"><div class="scn" id="scn"><div class="ck">${cake(R.cake)}${gia(price)}${n>1?`<b class="xn">×${n}</b>`:''}</div><button class="hd" id="hd" aria-label="${U('Nhận tiền','Take the money')}"></button><div class="kh in" id="kh">${pal(who,0)}</div></div><div class="work" id="wk" hidden></div></div>`;
 R.foot.innerHTML='';
 tell(who,L(`${q.kind?'Cảm ơn bé! ':'Chào bé! '}${bv} ${kv(price)}. Mình gửi bé ${kv(pay)} nè!`,`${q.kind?'Thank you! ':'Hello! '}${be} ${ke(price)}. Here is ${ke(pay)}!`));fit(1.3);
 // Bán xong: tiền thối và cái bánh sang tay khách
 const back=notes=>{const h=$('#hd');if(!h)return;h.className='hd';h.innerHTML=notes.map(v=>note(v,notes.length>3?46:notes.length>1?58:84)).join('');void h.offsetWidth;h.classList.add('back');$('#scn').classList.add('sold');$('#kh').innerHTML=pal(who,1)};
 const win=give=>{lock=true;R.earned=price;back(give);R.ok(L(`Đúng rồi! Khách đưa ${kv(pay)}, ${bv} ${kv(price)}, thối lại ${kv(d)}.`,`That’s right! The customer gave ${ke(pay)}, ${be} ${ke(price)}, so the change is ${ke(d)}.`),`${pay} − ${price} = ${d}`)};
 const work=()=>{const W=$('#wk');if(!W)return;W.hidden=false;
  if(Lv==1){ // Tách tiền: phần của tiệm cất vào hũ, phần còn lại trả khách
   let till=0;const m=pay-base,bn=split(base),w=base||m>5?62:92;
   W.innerHTML=`<div class="card"><h3>${U('Tiền khách đưa','Money from the customer')}</h3><div class="ln" id="cu" style="max-width:310px;min-height:50px;justify-content:center"></div></div><div class="card" style="background:#ffe5a2"><h3>${U('Hũ tiền của tiệm','The bakery jar')}</h3><div class="ln" id="ti" style="width:200px;min-height:100px;justify-content:center;align-content:center"></div></div>`;
   const draw=()=>{$('#cu').innerHTML=rep(m-till,()=>`<button aria-label="${U('Cất 1 nghìn vào hũ','Put 1 thousand in the jar')}">${note(1,w)}</button>`);$('#ti').innerHTML=bn.map(v=>`<span class="pre">${note(v,w)}</span>`).join('')+rep(till,()=>`<button aria-label="${U('Lấy lại 1 nghìn','Take 1 thousand back')}">${note(1,w)}</button>`);$$('#cu button').forEach(b=>b.onclick=()=>{if(lock)return;till++;snd.pop(till);say(num(base+till),true);draw()});$$('#ti button').forEach(b=>b.onclick=()=>{if(lock)return;till--;snd.back();draw()})};draw();
   R.task(base?L(`${bv} ${kv(price)}, khách đưa ${kv(pay)}. Mình cất sẵn ${kv(base)} vào hũ rồi. Bé cất thêm cho đủ ${kv(price)}, còn lại thối cho khách nhé!`,`${be} ${ke(price)} and the customer gave ${ke(pay)}. ${ke(base)} is already in the jar. Add more to make ${ke(price)}, and give the rest back!`):L(`${bv} ${kv(price)}. Khách đưa ${kv(pay)}. Bé cất đúng ${kv(price)} vào hũ, còn lại thối cho khách nhé!`,`${be} ${ke(price)}. The customer gave ${ke(pay)}. Put exactly ${ke(price)} in the jar and give the rest back!`));
   return doneBtn(R,()=>{if(lock)return;const s=base+till;if(s==price){$('#cu').innerHTML=`<span class="hintt">${U('Đã thối lại cho khách','Given back to the customer')}</span>`;return win(Array(d).fill(1))}miss++;R.miss();shake($('#ti'));R.no(!till?(base?L('Bé chạm vào tờ một nghìn khách đưa để cất thêm vào hũ nhé!','Tap the one-thousand notes to add them to the jar!'):L('Hũ còn trống. Bé chạm vào tiền khách đưa để cất vào hũ nhé!','The jar is empty. Tap the money to put it in the jar!')):s<price?L(`Trong hũ mới có ${kv(s)}, phải đủ ${kv(price)} cơ.`,`The jar has only ${ke(s)}. We need ${ke(price)}.`):L(`Bé cất ${kv(s)}, nhiều hơn ${kv(price)} rồi. Trả bớt lại cho khách nhé!`,`You kept ${ke(s)}. That is more than ${ke(price)}. Give some back!`))},U('Thối tiền','Give change'))}
  // Đếm tiếp từ giá bánh lên số tiền khách đưa
  const give=[],av=Lv==2?[1]:Lv==3?[1,2,5]:[1,2,5,10,20].filter(v=>v<=d||v<10),sum=()=>give.reduce((a,b)=>a+b,0),lo=Math.floor((price-1)/10)*10;
  W.innerHTML=`<div class="card"><h3>${U('Bé thối lại','Change to give back')}</h3><div class="ln" id="gv" style="width:260px;min-height:44px;justify-content:center"></div><div id="tr"></div></div><div class="srcs">${av.map(v=>`<button class="src nsrc" data-v="${v}" aria-label="${U(`Tờ ${v} nghìn`,`${v} thousand note`)}">${note(v,84)}</button>`).join('')}</div>`;
  const draw=()=>{const s=sum();$('#gv').innerHTML=give.map((v,i)=>`<button data-i="${i}" aria-label="${U(`Bỏ tờ ${v} nghìn`,`Remove the ${v} thousand note`)}">${note(v,60)}</button>`).join('');$$('#gv button').forEach(b=>b.onclick=()=>{if(lock)return;give.splice(+b.dataset.i,1);snd.back();draw()});
   // Dải số chỉ hiện chục đang đếm (từ lo+1), và chỉ khi không quá hai hàng
   $('#tr').innerHTML=(Lv<4||miss)&&pay-lo<=20?strip(Math.max(pay,Math.min(lo+20,price+s))-lo,i=>{const k=lo+i;return k<price?'p':k<price+s?k<pay?'g':'x':'e'},lo):''};
  $$('.nsrc').forEach(b=>src(b,()=>{if(lock)return;if(give.length>=10)return shake(b);give.push(+b.dataset.v);snd.pop(give.length);draw();say(L(ch(price+sum()),en(price+sum())),true)}));draw();
  R.task(L(`${bv} ${kv(price)}, khách đưa ${kv(pay)}. Bé đếm tiếp từ ${ch(price)} đến ${ch(pay)} để thối tiền nhé!`,`${be} ${ke(price)} and the customer gave ${ke(pay)}. Count on from ${en(price)} up to ${en(pay)} to give the change!`));
  doneBtn(R,()=>{if(lock)return;const s=sum();if(s==d)return win([...give]);miss++;R.miss();shake($('#gv'));draw();R.no(!s?L(`Bé chạm vào tờ tiền ở dưới để thối cho khách nhé! Đếm tiếp từ ${ch(price)} đến ${ch(pay)}.`,`Tap the notes below to give change! Count on from ${en(price)} up to ${en(pay)}.`):s<d?L(`Giá bánh ${ch(price)}, thêm ${ch(s)} mới tới ${ch(price+s)}. Phải tới ${ch(pay)} cơ, thối thêm nhé!`,`The price is ${en(price)}. Adding ${en(s)} only gets to ${en(price+s)}. We need to reach ${en(pay)}, so give more!`):L(`Thối nhiều quá rồi! Giá bánh ${ch(price)}, thêm ${ch(s)} là ${ch(price+s)}, vượt quá ${ch(pay)}. Chạm để lấy bớt lại.`,`Too much change! The price is ${en(price)}, plus ${en(s)} makes ${en(price+s)}. That is past ${en(pay)}. Tap a note to take it back.`))},U('Thối tiền','Give change'))};
 // Khách chìa tiền ra; bé chạm vào tiền (hoặc nút) để nhận. Từ mức 2, tờ tiền khách đưa nằm lại trên quầy cho bé nhìn.
 const take=()=>{const h=$('#hd');if(!h||!h.classList.contains('offer'))return;h.classList.remove('offer');h.classList.add(Lv==1?'took':'kept');h.onclick=null;snd.good();R.foot.innerHTML='';setTimeout(()=>{if(R.stage.isConnected)work()},Lv==1?420:320)};
 setTimeout(()=>{const h=$('#hd');if(!h||!R.stage.isConnected)return;h.innerHTML=paid.map(v=>note(v,Lv==1?50:paid.length>2?62:paid.length>1?76:92)).join('');h.classList.add('offer');snd.pop(3);
  R.foot.innerHTML=`<button class="big" id="rc">${ic('ok')}${U('Nhận tiền','Take the money')}</button>`;$('#rc').onclick=take;h.onclick=take},1100);
}

/* 7. Góc đố: suy luận bằng hình, không đặt ẩn */
function doVui(R){
 if(R.lv>8)return doVui3(R);   // màn 9 trở đi nằm ở puzzle.js
 if(R.lv>4)return doVui2(R);
 if(R.lv==1){ // Quy luật
  const it=mix(['straw','blue','cherry','star','heart','flower']),u=[[0,1],[0,0,1],[0,1,2]][R.r].map(i=>it[i]),n=u.length*2+rnd(0,u.length-1)+1,seq=Array.from({length:n},(_,i)=>u[i%u.length]),ans=u[n%u.length];
  R.stage.innerHTML=`<div class="card"><div class="ln" style="justify-content:center;gap:8px">${seq.map(k=>`<span class="tok">${ic(k)}</span>`).join('')}<span class="tok e num" style="font-size:34px;padding:0" id="q">?</span></div></div>`;
  R.foot.innerHTML=`<div class="opts">${mix([...new Set([...u,it[3]])]).map(k=>`<button class="opt" data-k="${k}" aria-label="${k}"><span style="width:56px">${ic(k)}</span></button>`).join('')}</div>`;
  R.task(L('Dây trang trí này cứ lặp đi lặp lại. Tiếp theo là món nào?','This string of decorations repeats again and again. What comes next?'));let lock=false;
  $$('.opt',R.foot).forEach(b=>b.onclick=()=>{if(lock)return;if(b.dataset.k==ans){lock=true;$('#q').innerHTML=ic(ans);R.ok(L('Đúng rồi! Bé đã nhìn ra nhóm nào cứ lặp đi lặp lại.','That’s right! You spotted the group that keeps repeating.'),'')}else{b.classList.add('out');R.miss();R.no(L('Bé đọc to từng món từ trái sang phải, nghe xem đoạn nào lặp lại nhé!','Say each one out loud from left to right, and listen for the part that repeats!'));$$('.stage .tok').forEach((e,i)=>{if(i<n&&Math.floor(i/u.length)%2==0)e.style.background='#ffe5a2'})}});return}
 if(R.lv==2){ // Tổng và hiệu
  const small=rnd(1+(R.r>0),2+R.r),diff=[1,2,rnd(2,3)][R.r],tot=small*2+diff,fr=friends(2),pl=[0,0];let lock=false,miss=0;const tk=`<span class="tok">${cake(mini(R.t,R.r))}</span>`,N=fr.map(p=>PALS[p][0]),NE=fr.map(p=>PALS_EN[p]);
  R.stage.innerHTML=`<div class="col"><div class="card" id="pile"></div><div class="pals">${fr.map((p,i)=>`<div class="pal" style="width:min(200px,42vw)"><div class="hd">${pal(p)}</div><h3>${U(PALS[p][0],PALS_EN[p])}</h3><button class="plate" data-p="${i}" aria-label="${U(`Đĩa của ${PALS[p][0]}`,`${PALS_EN[p]}’s plate`)}"></button>${minus()}</div>`).join('')}</div></div>`;
  const draw=()=>{$('#pile').innerHTML=`<div class="ln" style="min-height:44px;justify-content:center">${rep(tot-pl[0]-pl[1],()=>tk)||`<h3>${U('Hết bánh rồi!','All shared out!')}</h3>`}</div>`;$$('.plate').forEach((e,i)=>{e.innerHTML=rep(pl[i],()=>tk);if(miss>1&&!i)$$('.tok',e).slice(0,diff).forEach(x=>x.style.background='#ffe5a2')})};draw();
  $$('.plate').forEach((e,i)=>e.onclick=()=>{if(lock)return;if(!(tot-pl[0]-pl[1]))return shake($('#pile'));pl[i]++;snd.pop(pl[i]);draw()});
  onMinus(i=>{if(lock||!pl[i])return;pl[i]--;snd.back();draw()});
  R.task(L(`Có ${ch(tot)} cái bánh. Chia hết cho hai bạn, sao cho ${N[0]} nhiều hơn ${N[1]} đúng ${ch(diff)} cái.`,`There are ${E(tot,'cake')}. Share them all between the two friends, so that ${NE[0]} gets exactly ${en(diff)} more than ${NE[1]}.`));
  return doneBtn(R,()=>{if(lock)return;if(pl[0]==small+diff&&pl[1]==small){lock=true;return R.ok(L(`Giỏi quá! ${N[0]} ${ch(small+diff)} cái, ${N[1]} ${ch(small)} cái. Đưa phần nhiều hơn ra trước, rồi chia đều phần còn lại.`,`Well done! ${NE[0]} has ${en(small+diff)} and ${NE[1]} has ${en(small)}. Give the extra ones first, then share the rest equally.`),`${small+diff} ${U('và','and')} ${small}`)}miss++;R.miss();shake($('.pals'));R.no(miss>1?L(`Mẹo nè: đưa ${N[0]} ${ch(diff)} cái trước, phần còn lại chia đều cho hai bạn. Chạm nút trừ để lấy lại.`,`Here is a tip: give ${NE[0]} ${en(diff)} first, then share the rest equally between the two. Tap the minus button to take cakes back.`):tot-pl[0]-pl[1]?L('Vẫn còn bánh chưa chia hết kìa!','There are still cakes left to share!'):L(`Đếm thử xem: ${N[0]} có ${ch(pl[0])}, ${N[1]} có ${ch(pl[1])}. Đã hơn đúng ${ch(diff)} chưa?`,`Let us count: ${NE[0]} has ${en(pl[0])} and ${NE[1]} has ${en(pl[1])}. Is that exactly ${en(diff)} more?`))})}
 if(R.lv==3){ // Thay thế trên cân
  const a=rnd(2,3),b=R.r==0?2:rnd(2,3),n=a*b,I=(t,c)=>`<span class="tok" style="width:52px;height:52px">${cake(mini(t,c)).replace('<svg','<svg style="width:52px;height:52px"')}</span>`,row2=(x,y)=>`<div class="ln">${x}<b class="num" style="font-size:38px;padding:4px 8px 0">=</b>${y}</div>`,big=I('cake',0),mid=I('cupcake',2),sm=I('cookie',1);
  R.stage.innerHTML=`<div class="card" style="align-items:flex-start"><h3>${U('Nặng bằng nhau','These weigh the same')}</h3>${row2(big,rep(a,()=>mid))}${row2(mid,rep(b,()=>sm))}<div id="sw">${row2(big,'<b class="num" style="font-size:44px">?</b>'+sm)}</div></div>`;
  R.task(L(`Một bánh kem nặng bằng ${ch(a)} bánh cốc. Một bánh cốc nặng bằng ${ch(b)} bánh quy. Vậy bánh kem nặng bằng mấy bánh quy?`,`One cream cake weighs the same as ${E(a,'cupcake')}. One cupcake weighs the same as ${E(b,'cookie')}. So how many cookies does the cream cake weigh?`));
  const sw=()=>$('#sw').innerHTML=row2(big,`<div class="col" style="gap:4px;align-items:flex-start">${rep(a,()=>`<div class="ln glow">${rep(b,()=>sm)}</div>`)}</div>`);
  return choose(R,n,{min:2,onNo:()=>{sw();R.no(L('Mình đổi từng bánh cốc thành bánh quy nhé. Bây giờ bé đếm bánh quy thử xem!','Let us swap each cupcake for cookies. Now count the cookies!'))},onYes:()=>{sw();R.ok(L(`Đúng rồi! Đổi mỗi bánh cốc thành ${ch(b)} bánh quy, được tất cả ${ch(n)} bánh quy.`,`That’s right! Swap each cupcake for ${E(b,'cookie')} and we get ${E(n,'cookie')} in all.`),'')}})}
 // Giả sử tất cả là hộp nhỏ, rồi đổi dần sang hộp to
 const n=rnd(3+R.r,4+R.r),big=rnd(1,n-1),tot=n*2+big*2,bx=Array(n).fill(2);let lock=false,miss=0;
 R.stage.innerHTML=`<div class="col"><div class="card"><div class="ln" style="gap:20px;justify-content:center"><div><h3>${U('Phải xếp hết','To pack')}</h3><div class="num">${tot}</div></div><div><h3>${U('Đang xếp được','Packed so far')}</h3><div class="num" id="now"></div></div></div></div><div class="pals">${rep(n,i=>`<button class="tray" data-i="${i}" style="width:112px;min-height:112px;padding:4px" aria-label="${U('Hộp','Box')} ${i+1}"></button>`)}</div></div>`;
 const s=()=>bx.reduce((a,b)=>a+b,0),draw=()=>{$('#now').textContent=s();$$('.tray').forEach((e,i)=>{e.style.background=bx[i]==4?'#ffacbd':'#8fe4be';e.style.borderColor=bx[i]==4?'#ff7291':'#52be95';e.innerHTML=rep(bx[i],()=>`<span class="tok">${cake(mini(R.t,R.r))}</span>`)})};draw();
 $$('.tray').forEach((e,i)=>e.onclick=()=>{if(lock)return;bx[i]=bx[i]==2?4:2;bx[i]==4?snd.pop(i+3):snd.back();draw();say(num(s()),true)});
 R.task(L(`Có ${ch(n)} hộp để đựng ${ch(tot)} cái bánh. Hộp nhỏ đựng hai, hộp to đựng bốn. Chạm vào hộp để đổi nhỏ thành to. Cần mấy hộp to?`,`There are ${E(n,'box','boxes')} to hold ${E(tot,'cake')}. A small box holds two and a big box holds four. Tap a box to change it from small to big. How many big boxes do we need?`));
 doneBtn(R,()=>{if(lock)return;if(s()==tot){lock=true;return R.ok(L(`Đúng rồi! ${ch(big)} hộp to và ${ch(n-big)} hộp nhỏ. Mỗi lần đổi một hộp nhỏ thành to là thêm được hai cái.`,`That’s right! ${E(big,'big box','big boxes')} and ${E(n-big,'small box','small boxes')}. Each time a small box becomes a big one, two more cakes fit.`),`${big} ${U('to','big')}, ${n-big} ${U('nhỏ','small')}`)}miss++;R.miss();shake($('.pals'));const d=Math.abs(tot-s());R.no((s()<tot?L(`Còn ${ch(d)} cái chưa có chỗ. `,`${E(d,'cake')} still ${d==1?'has':'have'} no place. `):L(`Hộp còn trống ${ch(d)} chỗ. `,`There ${d==1?'is':'are'} ${E(d,'empty space')} in the boxes. `))+(miss>1?L('Mỗi lần đổi một hộp thì khác đi hai cái. Vậy cần đổi mấy hộp?','Each swap changes the count by two. So how many boxes should we swap?'):L('Bé đổi thêm thử nhé!','Try swapping another one!')))});
}

/* Góc đố, màn 5 tới 8: loại trừ, liệt kê cho đủ, đếm khoảng trống, đi ngược từ cuối. Vẫn giải bằng hình và suy luận, không đặt ẩn. */
// Bánh cốc trong câu đố: mỗi món bày trên bánh đi với một màu kem riêng để bé dễ phân biệt
const DQK=['straw','blue','cherry','choco'],DQC={straw:0,blue:6,cherry:5,choco:1},DQV={straw:'dâu',blue:'việt quất',cherry:'anh đào',choco:'sô-cô-la'},DQE={straw:'strawberry',blue:'blueberry',cherry:'cherry',choco:'chocolate'};
const dqCake=(k,c=DQC[k])=>cake({t:'cupcake',f:0,c,face:0,hat:k||'',tops:[]});
const DQNO='<svg class="no" viewBox="-24 -24 48 48" aria-hidden="true"><circle r="19" fill="none" stroke="#f0304e" stroke-width="5"/><path d="M-13.4-13.4L13.4 13.4" stroke="#f0304e" stroke-width="5" stroke-linecap="round"/></svg>';
const DQOVEN='<svg viewBox="0 0 64 64" aria-hidden="true"><rect x="6" y="8" width="52" height="50" rx="9" fill="#ff8fab"/><rect x="6" y="44" width="52" height="14" rx="7" fill="#f96a8d"/><rect x="13" y="24" width="38" height="24" rx="6" fill="#5b3b2e"/><rect x="16" y="27" width="32" height="18" rx="4" fill="#ffc94a"/><path d="M19 43c4-9 8-9 13-3 4-6 9-6 13 3z" fill="#ff8a2b"/><circle cx="17" cy="16" r="3.5" fill="#fff6e8"/><circle cx="28" cy="16" r="3.5" fill="#fff6e8"/><rect x="38" y="13" width="14" height="6" rx="3" fill="#fff6e8"/></svg>';
function doVui2(R){
 const tk=`<span class="tok">${cake(mini(R.t,R.r))}</span>`;
 if(R.lv==5){ // Loại trừ: mỗi bạn nói mình không thích món gì; chỉ có đúng một cách chia để bạn nào cũng vừa ý
  const n=R.r?3:2,tp=mix(DQK).slice(0,n),fr=friends(n),at=Array(n).fill(-1);let sel=-1,lock=false,miss=0,tip=-1;
  // NO[i]: những món bạn thứ i không thích (số thứ tự trong tp). Mẫu nào cũng chỉ có một cách chia; xáo thứ tự để bạn kén ăn nhất không đứng mãi một chỗ.
  const NO=mix(R.r==0?[[0],[]]:R.r==1?[[0,1],[0],[]]:any([[[0],[1],[0,1]],[[1],[0,2],[0]]]));
  const wish=i=>{const a=NO[i].map(j=>tp[j]);return a.length?L(`Mình không thích ${DQV[a[0]]}.`,`I do not like ${NAME_EN[a[0]][2]}.`)+(a[1]?' '+L(`Mình cũng không thích ${DQV[a[1]]}.`,`I do not like ${NAME_EN[a[1]][2]} either.`):''):L('Bánh nào mình cũng thích.','I like every cake.')};
  const sad=i=>NO[i].includes(at[i]),left=()=>tp.map((_,j)=>j).filter(j=>!at.includes(j));
  R.stage.innerHTML=`<div class="dq5"><div class="card" id="pile"></div><div class="pals">${fr.map((p,i)=>`<div class="pal" data-f="${i}"><div class="dqp"><button class="hd" data-w="${i}" tabindex="-1" aria-hidden="true"></button><button class="dqw" data-w="${i}" data-no="${NO[i].join('')}" aria-label="${U(`Nghe bạn ${PALS[p][0]} nói`,`Hear what ${PALS_EN[p]} says`)}">${NO[i].map(j=>`<span class="dqx">${ic(tp[j])}${DQNO}</span>`).join('')||`<span class="dqx">${ic('heart')}</span>`}</button></div><h3>${U(PALS[p][0],PALS_EN[p])}</h3><button class="plate" data-p="${i}" aria-label="${U(`Đĩa của ${PALS[p][0]}`,`${PALS_EN[p]}’s plate`)}"></button>${minus()}</div>`).join('')}</div></div>`;
  const draw=()=>{
   $('#pile').innerHTML=`<div class="ln">${left().map(j=>`<button class="dqc${j==sel?' on':''}" data-c="${j}" aria-label="${U('Bánh '+DQV[tp[j]],'The '+DQE[tp[j]]+' cake')}">${dqCake(tp[j])}</button>`).join('')||`<h3>${U('Hết bánh rồi!','All shared out!')}</h3>`}</div>`;
   $$('#pile .dqc').forEach(b=>b.onclick=()=>{if(lock)return;const j=+b.dataset.c;sel=sel==j?-1:j;snd.pop(j);draw()});
   $$('.dq5 .plate').forEach((e,i)=>{e.innerHTML=at[i]<0?'':`<span class="dqc">${dqCake(tp[at[i]])}</span>`;e.classList.toggle('want',sel>=0&&!lock);e.parentNode.classList.toggle('has',at[i]>=0&&!lock)});
   $$('.dq5 .hd').forEach((e,i)=>e.innerHTML=pal(fr[i],at[i]<0?0:sad(i)?2:1));
   $$('.dqw').forEach((e,i)=>e.classList.toggle('glow',i==tip))};
  // Chạm vào bạn (hay ô lời của bạn) thì bạn ấy nói lại điều mình muốn
  $$('.dq5 [data-w]').forEach(b=>b.onclick=()=>{if(lock)return;const i=+b.dataset.w,w=$(`.dqw[data-w="${i}"]`);w.classList.remove('pop');void w.getBoundingClientRect();w.classList.add('pop');tell(fr[i],wish(i),sad(i)?2:0)});
  // Chạm một cái bánh rồi chạm đĩa của bạn. Đĩa đang có bánh thì bánh cũ quay về chỗ cũ; chạm đĩa có bánh (chưa chọn bánh nào) là lấy lại.
  $$('.dq5 .plate').forEach((e,i)=>e.onclick=()=>{if(lock)return;const lf=left();
   if(sel<0){if(at[i]>=0){at[i]=-1;snd.back();return draw()}
    if(lf.length!=1){shake($('#pile'));return tell(R.who,L('Bé chạm vào một cái bánh trước, rồi chạm vào đĩa của bạn nhé!','Tap a cake first, then tap a friend’s plate!'))}sel=lf[0]}
   at[i]=sel;sel=-1;snd.pop(i+2);draw();if(sad(i)){shake($(`.pal[data-f="${i}"]`));tell(fr[i],wish(i),2)}});
  onMinus(i=>{if(lock||at[i]<0)return;at[i]=-1;snd.back();draw()});
  draw();R.task(L('Mỗi bạn một cái bánh. Bé chạm vào từng bạn để nghe bạn ấy nói, rồi chia bánh sao cho bạn nào cũng vừa ý nhé!','One cake for each friend. Tap each friend to hear what they say, then share the cakes so that everyone is happy!'));
  return doneBtn(R,()=>{if(lock)return;
   if(at.includes(-1)){shake($('#pile'));return R.no(L('Còn bạn chưa có bánh kìa!','A friend still has no cake!'))}
   const b=at.findIndex((_,i)=>sad(i));
   if(b<0){lock=true;tip=-1;draw();return R.ok(L('Giỏi quá! Bạn nào cũng vừa ý. Bạn nào kén ăn nhất thì mình chia trước, các bạn còn lại sẽ dễ chia hơn.','Well done! Everyone is happy. Serve the pickiest friend first, and the rest becomes easy.'),'')}
   miss++;R.miss();if(miss>1){tip=NO.findIndex(a=>a.length==n-1);draw()}shake($(`.pal[data-f="${b}"]`));
   R.no(miss>1?L('Mẹo nè: bạn nào chỉ ăn được một loại bánh thì bé chia cho bạn ấy trước.','Here is a tip: first serve the friend who can eat only one kind of cake.'):L('Có bạn chưa vừa ý kìa. Bé chạm vào bạn ấy để nghe lại nhé!','A friend is not happy yet. Tap that friend to listen again!'))})}
 if(R.lv==6){ // Liệt kê cho đủ: mỗi màu kem đi với từng món trang trí, không sót kiểu nào, không trùng kiểu nào
  const nc=R.r<2?2:3,nt=R.r?3:2,N=nc*nt,cr=mix([0,1,3,4,6]).slice(0,nc),tp=mix(['straw','blue','cherry','star','heart','flower']).slice(0,nt),has=[];let c=-1,t=-1,lock=false,miss=0,grid=false,last=-1;
  const mk=v=>dqCake(tp[v%nt],cr[v/nt|0]),cell=v=>`<span class="dqc${v==last?' pop':''}" data-v="${v}">${mk(v)}</span>`;   // một kiểu bánh là số c*nt+t
  R.stage.innerHTML=`<div class="dq6"><div class="card" id="shelf"></div><div class="card dqb"><h3>${U('Màu kem','Cream')}</h3><div class="ln" id="oc">${cr.map((k,i)=>`<button class="dqo" aria-label="${U('Màu kem','Cream')} ${i+1}">${dqCake('',k)}</button>`).join('')}</div><h3>${U('Trang trí','Topping')}</h3><div class="ln" id="ot">${tp.map((k,i)=>`<button class="dqo" aria-label="${U('Món trang trí','Topping')} ${i+1}">${ic(k)}</button>`).join('')}</div></div></div>`;
  // Bình thường bánh bày theo thứ tự bé làm. Khi bé cần giúp thì xếp lại thành bảng: mỗi hàng một màu kem, mỗi cột một món trang trí, ô trống là kiểu còn thiếu.
  const draw=()=>{$('#shelf').innerHTML=`<h3>${U('Tủ kính','The window')}</h3>`+(grid?`<div class="dqt" style="--n:${nt}"><i></i>${tp.map(k=>`<i>${ic(k)}</i>`).join('')}${cr.map((k,i)=>`<i>${dqCake('',k)}</i>`+tp.map((_,j)=>has.includes(i*nt+j)?cell(i*nt+j):'<span class="dqc e"></span>').join('')).join('')}</div>`:`<div class="ln dqs" style="--n:${nt}">${has.map(cell).join('')||'<span class="dqc e"></span>'}</div>`);
   $$('#oc .dqo').forEach((b,i)=>b.classList.toggle('on',i==c));$$('#ot .dqo').forEach((b,i)=>b.classList.toggle('on',i==t))};
  // Có đủ màu kem và món trang trí là thành một cái bánh, bày ngay vào tủ. Màu kem được giữ lại để bé thử tiếp các món khác.
  const make=()=>{if(c<0||t<0)return draw();const v=c*nt+t;t=-1;
   if(has.includes(v)){last=-1;draw();const e=$(`#shelf [data-v="${v}"]`);e.classList.add('glow');shake(e);R.miss();return R.no(L('Kiểu này có trong tủ rồi. Bé thử kiểu khác nhé!','This kind is already in the window. Try a different one!'))}
   has.push(last=v);snd.pop(has.length);draw();say(num(has.length),true)};
  $$('#oc .dqo').forEach((b,i)=>b.onclick=()=>{if(lock)return;c=i;snd.pop(i);make()});
  $$('#ot .dqo').forEach((b,i)=>b.onclick=()=>{if(lock)return;t=i;snd.pop(i+3);if(c<0){draw();return tell(R.who,L('Bé chọn thêm một màu kem nữa nhé!','Now pick a cream colour too!'))}make()});
  draw();R.task(L('Tủ kính cần đủ mọi kiểu bánh, không cái nào giống cái nào. Bé chọn một màu kem rồi chọn một món trang trí để làm từng kiểu nhé!','The window needs every kind of cake, and no two the same. Pick a cream colour, then a topping, to make each kind!'));
  return doneBtn(R,()=>{if(lock)return;last=-1;grid=true;
   if(has.length==N){lock=true;c=t=-1;draw();return R.ok(L(`Giỏi quá! Có ${ch(nc)} màu kem, mỗi màu đi với ${ch(nt)} món trang trí: tất cả là ${ch(N)} kiểu bánh.`,`Well done! There are ${en(nc)} cream colours, and each one goes with ${en(nt)} toppings: that makes ${en(N)} kinds of cake.`),`${Array(nc).fill(nt).join(' + ')} = ${N}`)}
   miss++;R.miss();draw();shake($('#shelf'));
   R.no(miss>1?L('Bé nhìn từng hàng nhé: mỗi màu kem phải đi với đủ mọi món trang trí. Ô nào còn trống thì bé làm kiểu bánh đó.','Look at each row: every cream colour must go with every topping. Make the cake for each empty spot.'):L('Còn thiếu kiểu bánh. Mình xếp lại cho dễ nhìn nhé: mỗi hàng một màu kem. Ô nào còn trống thì bé làm kiểu bánh đó.','Some kinds are still missing. Let us line them up, one row for each cream colour. Make the cake for each empty spot.'))})}
 if(R.lv==7){ // Khoảng trống: n cái bánh xếp một hàng thì có n − 1 chỗ ở giữa; cắt k nhát thì được k + 1 khúc
  let lock=false,miss=0;
  if(R.r==0){ // Tự tay đặt hoa. Hai đầu hàng cũng chạm được, nhưng hoa ở đó không nằm giữa hai cái bánh.
   const n=innerWidth<480?3:rnd(3,4),f=Array(n+1).fill(0),slot=i=>`<button class="dqg${f[i]?' on':''}" data-g="${i}" aria-label="${U('Chỗ đặt hoa','A spot for a flower')} ${i+1}">${f[i]?ic('flower'):''}</button>`;
   R.stage.innerHTML='<div class="card dq7"><div class="dqr" id="row"></div></div>';
   const draw=()=>{$('#row').innerHTML=rep(n,i=>slot(i)+tk)+slot(n);$$('.dqg').forEach((b,i)=>b.onclick=()=>{if(lock)return;f[i]^=1;f[i]?snd.pop(i):snd.back();draw()})};draw();
   R.task(L('Bé trang trí khay bánh nhé: giữa hai cái bánh đứng cạnh nhau thì đặt một bông hoa. Chạm vào chỗ trống để đặt hoa.','Let us decorate the tray: put one flower between every two cakes that stand side by side. Tap a spot to put a flower there.'));
   return doneBtn(R,()=>{if(lock)return;const end=f[0]||f[n];
    if(!end&&f.slice(1,n).every(x=>x)){lock=true;return R.ok(L(`Xinh quá! ${ch(n)} cái bánh thì cần ${ch(n-1)} bông hoa. Số hoa ít hơn số bánh một, vì hoa chỉ nằm ở giữa.`,`Lovely! ${E(n,'cake')} need ${E(n-1,'flower')}. There is one flower fewer than cakes, because flowers only go in between.`),`${n} ${U('bánh','cakes')}, ${n-1} ${U('hoa','flowers')}`)}
    miss++;R.miss();$$('.dqg').forEach((b,i)=>{if(end?(i==0||i==n)&&f[i]:!f[i]&&i>0&&i<n)shake(b)});
    R.no(end?L('Bông hoa ở đầu hàng không nằm giữa hai cái bánh. Bé chạm vào nó để lấy ra nhé!','The flower at the end of the row is not between two cakes. Tap it to take it away!'):L('Còn chỗ giữa hai cái bánh chưa có hoa kìa!','There is still a spot between two cakes with no flower!'))})}
  if(R.r==1){ // Đoán trước rồi mới đặt hoa
   const n=rnd(5,6);R.stage.innerHTML=`<div class="card dq7"><div class="dqr hid" id="row">${rep(n,i=>(i?'<span class="dqg"></span>':'')+tk)}</div></div>`;
   const fill=()=>{$('#row').classList.remove('hid');const g=$$('.dqg');g.forEach(e=>{e.innerHTML=ic('flower');e.classList.add('on')});return g};
   R.task(L(`Có ${ch(n)} cái bánh xếp một hàng. Giữa hai cái bánh đứng cạnh nhau, mình đặt một bông hoa. Bé đoán xem cần mấy bông hoa?`,`${E(n,'cake')} stand in a row. Between every two cakes side by side, we put one flower. Can you guess how many flowers we need?`));
   return choose(R,n-1,{near:1,min:1,onNo:()=>{R.no(L('Mình đặt hoa vào rồi đếm thử nhé!','Let us put the flowers in and count them!'));const g=fill();setTimeout(()=>countUp(g),2600)},
    onYes:()=>{fill();R.ok(L(`Đúng rồi! ${ch(n)} cái bánh thì có ${ch(n-1)} chỗ ở giữa, nên cần ${ch(n-1)} bông hoa.`,`That’s right! ${E(n,'cake')} have ${E(n-1,'gap')} between them, so we need ${E(n-1,'flower')}.`),`${n} ${U('bánh','cakes')}, ${n-1} ${U('hoa','flowers')}`)}})}
  // Cắt ổ bánh mì dài: mỗi lần chạm là thêm một nhát cắt, nút trừ là bớt một nhát
  const p=rnd(3,5),fr=friends(p);let k=0;
  R.stage.innerHTML=`<div class="col dq7"><div class="card"><button class="dql" id="loaf" aria-label="${U('Ổ bánh mì. Chạm để cắt một nhát','The loaf. Tap to make one cut')}"></button><div class="ln dqn"><span id="nk"></span>${minus()}<span id="np"></span></div></div><div class="ln dqf">${fr.map(q=>`<span>${pal(q)}</span>`).join('')}</div></div>`;
  const draw=()=>{$('#loaf').innerHTML=rep(k+1,()=>'<i></i>');$('#nk').innerHTML=`<b>${k}</b>${U('nhát cắt',k==1?'cut':'cuts')}`;$('#np').innerHTML=`<b>${k+1}</b>${U('khúc',k?'pieces':'piece')}`};draw();
  $('#loaf').onclick=()=>{if(lock)return;if(k>=7)return shake($('#loaf'));k++;snd.pop(k);draw();say(num(k+1),true)};
  onMinus(()=>{if(lock||!k)return;k--;snd.back();draw();say(num(k+1),true)});
  R.task(L(`Có ${ch(p)} bạn tới ăn bánh mì. Bé cắt ổ bánh mì dài thành ${ch(p)} khúc, mỗi bạn một khúc nhé! Chạm vào ổ bánh để cắt một nhát.`,`${E(p,'friend')} have come for bread. Cut the long loaf into ${en(p)} pieces, one for each friend! Tap the loaf to make one cut.`));
  return doneBtn(R,()=>{if(lock)return;
   if(k+1==p){lock=true;return R.ok(L(`Đúng rồi! Cắt ${ch(p-1)} nhát thì được ${ch(p)} khúc. Số nhát cắt ít hơn số khúc một.`,`That’s right! ${E(p-1,'cut')} make ${E(p,'piece')}. There is one cut fewer than pieces.`),`${p-1} ${U('nhát','cuts')}, ${p} ${U('khúc','pieces')}`)}
   miss++;R.miss();shake($('#loaf'));
   R.no(L(`Bé đếm số khúc thử xem: đang có ${ch(k+1)} khúc, mà mình cần ${ch(p)} khúc.`,`Count the pieces: there ${k?'are':'is'} ${E(k+1,'piece')} now, and we need ${en(p)}.`)+' '+(k+1>p?L('Chạm nút trừ để bớt một nhát cắt.','Tap the minus button to undo a cut.'):L('Bé cắt thêm nhé!','Cut some more!')))})}
 // Màn 8. Đi ngược từ cuối: biết bây giờ có mấy cái và đã xảy ra những gì, tìm xem lúc đầu có mấy cái.
 // Bé trả lời ngay cũng được; chưa ra thì chạm vào từng việc để quay ngược lại: bánh đã mua thì trả về khay, bánh mới nướng thì lấy ra.
 const a=rnd(1,2),b0=rnd(1,3),b=R.r==2&&b0==a?3:b0,s0=R.r==1?rnd(2,5):rnd(3,6);
 const steps=R.r==0?[['buy',a]]:R.r==1?[['bake',b]]:any([[['buy',a],['bake',b]],[['bake',b],['buy',a]]]),now=steps.reduce((v,[k,x])=>k=='buy'?v-x:v+x,s0),und=steps.map(()=>0);
 let cur=now,lock=false,hint=false;
 const act=()=>{for(let i=steps.length-1;i>=0;i--)if(und[i]<steps[i][1])return i;return -1};   // việc đang quay ngược: việc sau cùng còn chưa quay hết
 R.stage.innerHTML=`<div class="dq8${steps.length>1?' two':''}"><div class="card dqz"><h3>${U('Lúc đầu','At the start')}</h3><div class="num" id="q0">?</div></div>${steps.map(([k,x],i)=>`<i class="dqa"></i><button class="card dqe" data-e="${i}" data-k="${k}" aria-label="${k=='buy'?U(`Đã mua ${x} cái. Chạm để trả lại một cái`,`Bought ${x}. Tap to put one back`):U(`Nướng thêm ${x} cái. Chạm để lấy ra một cái`,`Baked ${x} more. Tap to take one away`)}"><span class="dqu">${ic('undo')}</span><span class="dqh">${k=='buy'?pal(R.who,1):DQOVEN}</span><span class="ln"></span></button>`).join('')}<i class="dqa dn"></i><div class="card dqy"><h3 id="yl"></h3><div class="tray" id="ty"></div></div></div>`;
 const draw=()=>{const j=act();$$('.dqe').forEach((e,i)=>{const x=steps[i][1];$('.ln',e).innerHTML=rep(x,q=>q<x-und[i]?tk:'<span class="tok e"></span>');e.classList.toggle('act',i==j);e.classList.toggle('off',und[i]>=x);e.classList.toggle('glow',hint&&i==j)});
  $('#ty').innerHTML=rep(cur,()=>tk);$('#yl').textContent=j<0?U('Lúc đầu','At the start'):U('Bây giờ','Now')};draw();
 $$('.dqe').forEach((e,i)=>e.onclick=()=>{if(lock)return;const j=act(),buy=steps[i][0]=='buy';if(j<0||i>j)return;
  if(i<j){shake(e);hint=true;draw();return tell(R.who,L('Việc xảy ra sau cùng thì mình quay ngược lại trước nhé!','Undo the thing that happened last, first!'))}
  und[i]++;cur+=buy?1:-1;buy?snd.pop(cur):snd.back();draw();say(num(cur),true)});
 const one=([k,x],then)=>k=='buy'?L(`${then?'Sau đó mình':'Mình đã'} mua ${ch(x)} cái.`,`${then?'Then I':'I'} bought ${en(x)}.`):L(`${then?'Sau đó bé':'Bé'} nướng thêm ${ch(x)} cái.`,`${then?'Then you':'You'} baked ${en(x)} more.`);
 R.task(L('Lúc đầu khay có mấy cái bánh, mình quên mất rồi.','I forgot how many cakes were on the tray at the start.')+' '+steps.map(one).join(' ')+' '+L(`Bây giờ khay có ${ch(now)} cái. Vậy lúc đầu khay có mấy cái?`,`Now the tray has ${en(now)}. So how many were there at the start?`)+(R.r?'':' '+L('Bé chạm vào bánh mình đã mua để trả lại khay thử xem!','Tap the cakes I bought to put them back on the tray and see!')));
 const set=new Set([s0,now]);while(set.size<3){const v=s0+rnd(-2,2);if(v>0)set.add(v)}
 R.foot.innerHTML=`<div class="opts">${[...set].sort((x,y)=>x-y).map(v=>`<button class="opt" data-v="${v}">${v}</button>`).join('')}</div>`;
 $$('.opt',R.foot).forEach(o=>o.onclick=()=>{if(lock)return;
  if(+o.dataset.v==s0){lock=true;hint=false;steps.forEach((s,i)=>und[i]=s[1]);cur=s0;draw();$('#q0').textContent=s0;
   return R.ok(steps.length>1?L(`Đúng rồi! Lúc đầu có ${ch(s0)} cái. Mình đi ngược từ cuối về đầu, việc nào cũng làm ngược lại.`,`That’s right! There were ${en(s0)} at the start. We went backwards from the end and undid each step.`):steps[0][0]=='buy'?L(`Đúng rồi! Trả lại ${ch(a)} cái đã mua thì khay có ${ch(s0)} cái, y như lúc đầu.`,`That’s right! Put back the ${en(a)} I bought, and the tray has ${en(s0)} again, just like at the start.`):L(`Đúng rồi! Lấy ra ${ch(b)} cái mới nướng thì khay còn ${ch(s0)} cái, y như lúc đầu.`,`That’s right! Take away the ${en(b)} just baked, and the tray has ${en(s0)}, just like at the start.`),
    now+steps.slice().reverse().map(([k,x])=>(k=='buy'?' + ':' − ')+x).join('')+' = '+s0)}
  o.classList.add('out');R.miss();hint=true;draw();
  R.no(act()<0?L('Bé đếm số bánh trên khay xem: lúc đầu có mấy cái?','Count the cakes on the tray: how many were there at the start?'):steps.length>1?L('Mình đi ngược từ cuối về đầu nhé. Bé chạm vào việc xảy ra sau cùng để quay ngược lại.','Let us go backwards from the end. Tap the thing that happened last to undo it.'):steps[0][0]=='buy'?L('Mình trả bánh lại khay thử xem: bé chạm vào bánh mình đã mua nhé!','Let us put the cakes back on the tray: tap the cakes I bought!'):L('Mình làm ngược lại nhé: bé chạm vào bánh mới nướng để lấy ra khỏi khay.','Let us undo it: tap the freshly baked cakes to take them off the tray.'))});
}

/* Tờ hóa đơn bán hàng: bé tự viết số. Ba cách viết, đổi qua lại lúc nào cũng được:
   tô theo nét mẫu (có nét chạy chỉ đường), tự viết (máy đọc gần đúng), hoặc chạm phím số (không cần vẽ). */
// Nét mẫu trong ô 100×140, mỗi chữ số một hay hai nét theo thứ tự viết. NET2: kiểu viết khác mà máy cũng nhận khi bé tự viết.
const NET=[['M50 14C30 14 22 40 22 70S30 126 50 126S78 100 78 70S70 14 50 14'],['M26 48L56 14V126'],['M24 40C26 8 76 6 76 38C76 60 44 92 22 126H80'],
 ['M24 32C30 8 76 8 76 38C76 58 56 66 44 66C60 66 80 74 80 96C80 128 36 134 22 108'],['M60 14L18 98H84','M64 42V126'],['M30 14V66C50 54 80 62 80 90C80 122 42 136 22 112','M30 14H78'],
 ['M72 18C42 26 22 62 22 94C22 114 34 126 50 126C66 126 78 114 78 98C78 82 66 70 50 70C36 70 24 82 22 96'],['M22 14H78L42 126','M40 70H74'],
 ['M70 36C66 12 28 10 28 38C28 60 78 72 78 100C78 134 22 134 22 100C22 72 72 62 70 36'],['M76 46C76 26 64 14 48 14C34 14 22 26 22 44C22 60 34 72 48 72C64 72 76 62 76 46V92C76 114 62 126 46 126C36 126 28 122 22 114']];
const NET2={1:[['M50 14V126']],3:[['M24 14H74L44 58C66 52 82 70 80 92C78 120 44 136 22 110']],4:[['M70 126V14L18 96H86']],5:[['M78 14H30V66C50 54 80 62 80 90C80 122 42 136 22 112']],7:[['M22 14H78L42 126']],9:[['M76 46C76 26 64 14 48 14C34 14 22 26 22 44C22 60 34 72 48 72C64 72 76 62 76 46V126']]};
// Đổi đường M L H V C S (toạ độ tuyệt đối) thành dãy điểm
const netPts=d=>{const o=[];let x=0,y=0,px=0,py=0;for(const m of d.matchAll(/([MLHVCS])([^MLHVCS]*)/g)){const a=m[2].trim().split(/[\s,]+/).map(Number),c=m[1];
  if(c=='M'||c=='L'){x=a[0];y=a[1];o.push([x,y])}else if(c=='H'){x=a[0];o.push([x,y])}else if(c=='V'){y=a[0];o.push([x,y])}
  else for(let i=0;i<a.length;i+=c=='C'?6:4){const x1=c=='C'?a[i]:2*x-px,y1=c=='C'?a[i+1]:2*y-py,j=c=='C'?i+2:i,x2=a[j],y2=a[j+1],x3=a[j+2],y3=a[j+3];
   for(let t=1;t<=12;t++){const u=t/12,v=1-u;o.push([v*v*v*x+3*v*v*u*x1+3*v*u*u*x2+u*u*u*x3,v*v*v*y+3*v*v*u*y1+3*v*u*u*y2+u*u*u*y3])}px=x2;py=y2;x=x3;y=y3}
  if(c!='C'&&c!='S'){px=x;py=y}}return o};
// Rải n điểm cách đều dọc các nét (không tính quãng nhấc bút)
const netRai=(S,n)=>{const g=[];let T=0;for(const p of S)for(let i=1;i<p.length;i++){const l=Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]);if(l>0){g.push([p[i-1],p[i],l]);T+=l}}
 if(!g.length)return S[0]&&S[0][0]?Array.from({length:n},()=>[S[0][0][0],S[0][0][1]]):[];
 const o=[];let k=0,acc=0;for(let i=0;i<n;i++){const w=T*i/(n-1||1);while(k<g.length-1&&acc+g[k][2]<w){acc+=g[k][2];k++}const[a,b,l]=g[k],t=Math.min(1,Math.max(0,(w-acc)/l));o.push([a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t])}return o};
const netLen=S=>{let T=0;for(const p of S)for(let i=1;i<p.length;i++)T+=Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]);return T};
// Đám điểm chuẩn hoá: co về khung đơn vị (giữ tỉ lệ ngang dọc), dời trọng tâm về gốc
const netChuan=P=>{let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9,cx=0,cy=0;for(const[x,y]of P){x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y);cx+=x;cy+=y}const s=Math.max(x1-x0,y1-y0)||1;cx/=P.length;cy/=P.length;return P.map(([x,y])=>[(x-cx)/s,(y-cy)/s])};
// Độ lệch giữa hai đám điểm (ghép tham lam, không phụ thuộc thứ tự hay chiều viết)
const netGhep=(A,B,st)=>{const n=A.length,u=new Uint8Array(n);let s=0,i=st;do{let m=1e9,k=0;for(let j=0;j<n;j++)if(!u[j]){const d=(A[i][0]-B[j][0])**2+(A[i][1]-B[j][1])**2;if(d<m){m=d;k=j}}u[k]=1;s+=(1-((i-st+n)%n)/n)*Math.sqrt(m);i=(i+1)%n}while(i!=st);return s};
const netLech=(A,B)=>{let b=1e9;for(let i=0;i<A.length;i+=6)b=Math.min(b,netGhep(A,B,i),netGhep(B,A,i));return b};
// Bộ mẫu để đọc chữ bé tự viết: mỗi kiểu chữ số thêm bản hẹp, bản rộng, bản nghiêng; và bản quay ngược (bé nhỏ hay viết ngược)
let NETM=null;const netMau=()=>{if(NETM)return NETM;NETM=[];const add=(d,S,mir)=>{for(const[sx,sk]of[[1,0],[.72,0],[1.3,0],[1,.22],[1,-.22]])NETM.push({d,mir,c:netChuan(netRai(S.map(p=>p.map(([x,y])=>[(mir?100-x:x)*sx+(70-y)*sk,y])),32))})};
 NET.forEach((s,d)=>[s,...(NET2[d]||[])].forEach(v=>{const S=v.map(netPts);add(d,S,0);if(d>1&&d!=8)add(d,S,1)}));return NETM};
// Ngưỡng chọn bằng bài thử với chữ viết méo và run tay: chữ viết thật vẫn được nhận, nét nguệch ngoạc thì hiếm khi lọt
// Đọc chữ số bé viết khi đã biết ô ấy phải là số e. Trả về {ok} đúng số; {mir} số ấy viết ngược; {k} rõ ràng là số khác; {} chưa đọc ra.
const netDoc=(strokes,e)=>{const P=netChuan(netRai(strokes,32)),sc=Array(10).fill(9e9);let mir=9e9;for(const m of netMau()){const v=netLech(P,m.c);if(m.mir){if(m.d==e)mir=Math.min(mir,v)}else if(v<sc[m.d])sc[m.d]=v}
 let b=0;for(let d=1;d<10;d++)if(sc[d]<sc[b])b=d;
 return mir<1.4&&mir<sc[e]*.8&&mir<sc[b]*.95?{mir:1,sc}:(sc[e]<1.4&&sc[e]<=sc[b]*1.2)||(b==e&&sc[e]<1.8)?{ok:1,sc}:sc[b]<1.4&&sc[e]>sc[b]*1.4?{k:b,sc}:{sc}};
const netD=S=>S.map(p=>p.length>1?'M'+p.map(q=>q[0].toFixed(1)+' '+q[1].toFixed(1)).join('L'):`M${p[0][0].toFixed(1)} ${p[0][1].toFixed(1)}l.1 0`).join('');
// Cách viết bé chọn lần trước: chỉ nhớ trên máy này, không nằm trong bản lưu tiến độ
let HDM='to',HDK=null;try{const m=localStorage.getItem('tiem-banh-hd');if(['to','tu','so'].includes(m))HDM=m}catch(e){}
const HDMODE=[['to','Tô theo mẫu','Trace','<path d="M7 5h10l-6 7c5-1 7 6 1 7" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-dasharray="1 4.4"/>'],
 ['tu','Tự viết','Write','<path d="M4 20l3-1L19 7l-2-2L5 17Z" fill="currentColor"/><path d="M4 21h16" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>'],
 ['so','Chạm số','Keys','<g fill="currentColor"><rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/></g>']];
/* Ô viết tay một chữ số, dùng chung cho tờ hóa đơn và góc học. P: khung chứa ô viết.
   o: {e: chữ số phải viết, guide: có nét mẫu để tô theo, who: bạn thú đang nói, clue(): lời gợi ý khi bé viết sai số,
       fill(nét): bé viết xong, over(): cả tờ đã xong (không nhận nét nữa), stuck(lời): bé loay hoay mãi, nơi gọi chỉ cho bé lối dễ hơn,
       under(): (tuỳ chọn) HTML các nút đặt cạnh nút tẩy dưới ô viết, bind(): gắn việc cho các nút ấy sau mỗi lần vẽ lại ô,
       bg: (tuỳ chọn) hình SVG lót dưới ô viết (góc học kẻ ô li), missed(n): (tuỳ chọn) bé vừa viết hỏng lần thứ n ở ô này}.
   Trả về {stop()}: dừng nét chạy và hẹn giờ khi rời ô. */
function oViet(P,o){
 const e=o.e,who=o.who;let S=[],cov=null,tm=0,raf=0,miss=0,taps=0,help=false;
 const stop=()=>{clearTimeout(tm);cancelAnimationFrame(raf)},fin=k=>{stop();o.fill(k)};
 const pad=()=>{stop();S=[];
  // CP: các điểm mốc dọc nét mẫu, cách nhau 5 đơn vị (lo, hi: mốc đầu và mốc cuối của từng nét); bé tô tới đâu thì mốc ở đó được tính
  const G=(o.guide||help)?NET[e].map(netPts):null,CP=[],lo=[],hi=[];if(G)G.forEach((s,si)=>netRai([s],Math.max(2,Math.round(netLen([s])/5))).forEach(c=>{if(lo[si]==null)lo[si]=CP.length;hi[si]=CP.length;CP.push([c[0],c[1],si])}));cov=new Uint8Array(CP.length);
  const HX=`<button class="hx" id="hx" disabled aria-label="${U('Viết lại','Write it again')}">${ic('undo')}</button>`;
  P.innerHTML=`<div class="hsw"><svg class="hsv" id="hsv" viewBox="0 0 100 140" role="img" aria-label="${U('Ô viết số','Writing box')}">${o.bg||''}<path class="nl" d="M8 14H92M8 126H92"/>${G?`<path class="ng" d="${NET[e].join('')}"/><path class="nk" id="hgk" d=""/><path class="nt" id="htr" d=""/><path class="nc" d="${NET[e].join('')}"/>${G.map((s,si)=>`<circle class="ns" cx="${s[0][0]}" cy="${s[0][1]}" r="${G.length>1?7.5:6}"/>${G.length>1?`<text class="nn" x="${s[0][0]}" y="${s[0][1]+3.2}">${si+1}</text>`:''}`).join('')}<circle class="np" id="hpn" r="6.5" cx="-20" cy="-20"/>`:''}<path class="ni" id="hik" d=""/></svg>${o.under?`<div class="hxr">${HX}${o.under()}</div>`:HX}</div>`;o.bind?.();
  const sv=$('#hsv'),ik=$('#hik'),hx=$('#hx');let drawing=false,pid=0,idle=performance.now(),t0=0,stall=0,seen=0,r2=196;
  const clear=()=>{S=[];cov.fill(0);ik.setAttribute('d','');if(G)$('#hgk').setAttribute('d','');hx.disabled=true;seen=0;idle=performance.now()};hx.onclick=()=>{clearTimeout(tm);snd.back();clear()};
  const pt=ev=>{const r=sv.getBoundingClientRect();return[Math.max(0,Math.min(100,(ev.clientX-r.left)/r.width*100)),Math.max(0,Math.min(140,(ev.clientY-r.top)/r.height*140))]};
  /* Tô theo mẫu là đi dọc theo nét: một mốc chỉ được tính khi ngón tay tới gần nó VÀ nó nằm sát đầu nét hoặc sát một mốc đã tính.
     Nhờ vậy vẽ nguệch ngoạc qua lại không được tính là tô, còn tô ngược chiều hay nhấc tay giữa chừng thì vẫn được.
     Độ gần tính theo ngón tay thật (khoảng 24 điểm ảnh), đổi ra đơn vị của ô: ô nhỏ thì rộng rãi hơn. Các ngưỡng chọn bằng bài thử giả lập bé tô gọn, tô ẩu, và vẽ bậy. */
  const near=i=>{const s=CP[i][2];if(i-lo[s]<3||hi[s]-i<3)return true;for(let j=Math.max(lo[s],i-3);j<=Math.min(hi[s],i+3);j++)if(cov[j])return true;return false};
  const mark=a=>{let any=false,ch=true;while(ch){ch=false;for(let i=0;i<CP.length;i++)if(!cov[i]&&(CP[i][0]-a[0])**2+(CP[i][1]-a[1])**2<r2&&near(i)){cov[i]=1;ch=any=true}}return any};
  const green=()=>{let d='',on=false;for(let i=0;i<CP.length;i++){if(cov[i]){d+=on&&CP[i-1][2]==CP[i][2]?`L${CP[i][0].toFixed(1)} ${CP[i][1].toFixed(1)}`:`M${CP[i][0].toFixed(1)} ${CP[i][1].toFixed(1)}l.1 0`;on=true}else on=false}$('#hgk').setAttribute('d',d)};
  const seg=(l,a)=>{if(!G)return;const k=Math.max(1,Math.ceil(Math.hypot(a[0]-l[0],a[1]-l[1])/3));let any=false;for(let i=1;i<=k;i++)if(mark([l[0]+(a[0]-l[0])*i/k,l[1]+(a[1]-l[1])*i/k]))any=true;if(any)green()};
  const keysHint=t=>o.stuck(t);
  const judge=()=>{const last=S[S.length-1];
   // Chỉ chạm mà không kéo: nhắc cách viết và chỉ cho bé nút phím số. Khi tô theo mẫu thì chấm ấy vẫn được tính, nên chạm lần lượt dọc theo nét cũng tô được.
   if(last.length<3&&netLen([last])<6){if(!G){S.pop();ik.setAttribute('d',netD(S));if(!S.length)hx.disabled=true}
    if(++taps==2)keysHint(G?L('Bé giữ ngón tay rồi kéo theo nét mờ nhé! ','Keep your finger down and slide it along the dotted line! '):L('Bé giữ ngón tay rồi kéo để viết số nhé! ','Keep your finger down and slide it to write the number! '));
    if(!G)return}else taps=0;
   if(!S.length)return;
   if(G){const D=S.map(s=>s.length>1?netRai([s],Math.max(2,Math.round(netLen([s])/3))):s);
    // xét lại mọi nét bé đã vẽ, xuôi rồi ngược, để nét bắt đầu từ giữa cũng được nối vào
    let ch=true,g=0;while(ch&&g++<6){ch=false;for(const s of D){for(let i=0;i<s.length;i++)if(mark(s[i]))ch=true;for(let i=s.length-1;i>=0;i--)if(mark(s[i]))ch=true}}green();
    const now=cov.reduce((a,b)=>a+b,0),c=now/CP.length,mn=Math.min(...lo.map((l,s)=>{let k=0;for(let i=l;i<=hi[s];i++)k+=cov[i];return k/(hi[s]-l+1)})),ink=D.flat();
    let far=0;for(const q of ink){let m=1e9;for(const b of CP){const d=(q[0]-b[0])**2+(q[1]-b[1])**2;if(d<m)m=d}if(m>r2)far++}
    const fr=far/ink.length,long=netLen(S)>netLen(G)*2.2,full=c>=.85&&mn>=.6;
    if(full&&fr<=.2&&!long)return fin(S);
    // Vẽ lung tung khắp ô, hoặc tô đủ nét nhưng lem ra ngoài nhiều: xoá để bé tô lại
    if(long||fr>.45||full){miss++;o.missed?.(miss);snd.no();clear();return tell(who,full&&!long&&fr<=.45?L('Gần được rồi! Bé tô gọn trong nét mờ nhé!','Almost! Keep your line inside the dotted path!'):L('Bé tô theo nét mờ nhé! Bắt đầu từ chấm xanh.','Trace along the dotted line! Start at the green dot.'))}
    // Mấy lần liền không tô thêm được đoạn nào: nhắc cách tô và chỉ cho bé nút phím số
    if(now>seen)stall=0;else if(++stall==3){stall=0;keysHint(L('Bé bắt đầu từ chấm xanh rồi đi dọc theo nét mờ nhé! ','Start at the green dot and follow the dotted line! '))}
    seen=now;return}
   // Tự viết: chờ bé nhấc bút một lúc rồi mới đọc. Số 4, 5, 7 có khi viết hai nét: mới một nét mà chưa đọc ra thì chờ thêm.
   const read=end=>{if(!sv.isConnected||o.over()||drawing||!S.length)return;let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;for(const[x,y]of S.flat()){x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y)}
    if(Math.max(x1-x0,y1-y0)<30){snd.no();clear();return tell(who,L('Nhỏ quá, mình chưa đọc được. Bé viết thật to nhé!','That is too small for me to read. Please write it nice and big!'))}
    const r=netDoc(S,e);if(r.ok)return fin(S);
    if(!end&&S.length<2&&[4,5,7].includes(e)){tm=setTimeout(()=>read(true),1500);return}
    miss++;o.missed?.(miss);snd.no();
    if(r.mir||miss>1){help=true;pad();return tell(who,r.mir?L(`Số ${ch(e)} bị quay ngược rồi. Bé nhìn nét mẫu rồi tô theo nhé!`,`That ${en(e)} is the wrong way round. Look at the dotted line and trace it!`):L(`Mình cùng tô theo mẫu nhé! Đây là số ${ch(e)}.`,`Let us trace it together! This is the number ${en(e)}.`))}
    clear();tell(who,r.k!=null?L(`Hình như bé viết số ${ch(r.k)}. `,`That looks like a ${en(r.k)}. `)+o.clue():L('Mình chưa đọc ra số này. Bé viết lại thật to và rõ nhé!','I cannot read this number yet. Please write it again, nice and big!'))};
   tm=setTimeout(()=>read(false),1100)};
  sv.onpointerdown=ev=>{if(o.over()||drawing||ev.button>0)return;ev.preventDefault();clearTimeout(tm);try{sv.setPointerCapture(ev.pointerId)}catch(x){}drawing=true;pid=ev.pointerId;
   const w=sv.getBoundingClientRect().width/100,r=Math.max(12,Math.min(16,24/(w||1.5)));r2=r*r;const a=pt(ev);S.push([a]);if(G&&mark(a))green();ik.setAttribute('d',netD(S));hx.disabled=false};
  sv.onpointermove=ev=>{if(!drawing||ev.pointerId!=pid)return;const a=pt(ev),s=S[S.length-1],l=s[s.length-1];if((a[0]-l[0])**2+(a[1]-l[1])**2<2.2)return;s.push(a);seg(l,a);ik.setAttribute('d',netD(S))};
  sv.onpointerup=sv.onpointercancel=ev=>{if(!drawing||ev.pointerId!=pid)return;drawing=false;idle=performance.now();judge()};
  sv.oncontextmenu=ev=>ev.preventDefault();
  // Nét chạy: một chấm hồng đi dọc nét mẫu và để lại vệt, chỉ cho bé đường đi của ngón tay; bé đang vẽ thì nét chạy nghỉ
  if(G&&!W3.calm()){const pen=$('#hpn'),tr=$('#htr'),LN=CP.length,run=t=>{if(!sv.isConnected)return;raf=requestAnimationFrame(run);
    if(drawing||S.length&&t-idle<2600){if(t0){t0=0;tr.setAttribute('d','');pen.setAttribute('cx',-20)}return}
    if(!t0)t0=t;const u=((t-t0)/1000*11)%(LN+9),i=Math.min(LN-1,Math.floor(u)),f=Math.min(1,u-i),a=CP[i],b=CP[Math.min(LN-1,i+1)],same=b[2]==a[2],x=a[0]+(same?(b[0]-a[0])*f:0),y=a[1]+(same?(b[1]-a[1])*f:0);
    let d='';for(let k=0;k<=i;k++)d+=(k&&CP[k-1][2]==CP[k][2]?'L':'M')+CP[k][0].toFixed(1)+' '+CP[k][1].toFixed(1);
    tr.setAttribute('d',d+'L'+x.toFixed(1)+' '+y.toFixed(1));pen.setAttribute('cx',x.toFixed(1));pen.setAttribute('cy',y.toFixed(1));pen.style.opacity=u>LN?0:1};raf=requestAnimationFrame(run)}};
 pad();return{stop};
}
function hoaDon(R,then){
 const q=R.q,who=R.who,n=q.n,p=q.p,T=q.T;
 // Ba dòng: số bánh, giá một bánh, tất cả. Chỉ một bánh thì dòng "tất cả" tự điền, bé khỏi viết lại cùng một số.
 const FS=[{v:n,vi:'Số bánh',en:'Cakes',u:['cái','']},{v:p,vi:'Giá một bánh',en:'One cake',u:['nghìn','thousand']}];if(n>1)FS.push({v:T,vi:'Tất cả',en:'Total',u:['nghìn','thousand']});
 FS.forEach(f=>{f.d=String(f.v).split('').map(Number);f.ink=f.d.map(()=>null)});
 let fi=0,di=0,miss=0,over=false,PAD=null;
 const cur=()=>FS[fi].d[di];
 R.stage.classList.add('hds');
 R.stage.innerHTML=`<div class="hdw"><div class="hdp" id="hdp"></div><div class="hpd" id="hpd"></div></div>`;
 // Ô đã viết hiện đúng nét của bé (hoặc chữ số, nếu bé chạm phím); chạm vào ô ấy để viết lại
 const box=(f,i,j)=>{const k=f.ink[j],on=!over&&i==fi&&j==di,tg=over?'span role="img"':`button data-b="${i},${j}"`;return`<${tg} class="hb${on?' hon':''}${k?' hfk':''}" aria-label="${U(`Ô số của dòng ${f.vi}`,`Number box for ${f.en}`)}${k?': '+f.d[j]:''}">${k?(k===1?`<b>${f.d[j]}</b>`:`<svg viewBox="0 0 100 140" aria-hidden="true"><path d="${netD(k)}"/></svg>`):on?'<i></i>':''}</${over?'span':'button'}>`};
 // Chữ "thousand" dài quá khổ giấy trên điện thoại: ở cỡ ấy bản tiếng Anh ghi .000 như trên bảng giá
 const paper=()=>{const P=$('#hdp'),nar=LANG=='en'&&innerWidth<=430,unit=u=>nar&&u[1]?'.000':U(...u);P.style.setProperty('--hu',(nar?34:LANG=='en'?62:42)+'px');
  P.innerHTML=`<h3>${U('Hóa đơn','Bill')}${over?`<span class="hst" aria-hidden="true">${ic('ok')}</span>`:''}</h3><p class="hsn">${esc(tx(shopName()))}</p><div class="hck${n>2?' h3':''}" role="img" aria-label="${U(`${n} cái bánh, mỗi cái ${p} nghìn`,`${E(n,'cake')}, ${p} thousand each`)}">${rep(n,()=>`<span>${cake(R.cake)}</span>`)}${gia(p)}</div>`
   +FS.map((f,i)=>`<div class="hr${i==2?' hto':''}${!over&&i==fi?' hon':''}"><span class="ht">${U(f.vi,f.en)}</span><span class="hbs">${f.d.map((d,j)=>box(f,i,j)).join('')}</span><em>${unit(f.u)}</em></div>`).join('')
   +(n>1?'':`<div class="hr hto"><span class="ht">${U('Tất cả','Total')}</span><span class="hbs">${over?String(T).split('').map(c=>`<span class="hb hfk"><b>${c}</b></span>`).join(''):'<span class="hb"></span>'}</span><em>${unit(['nghìn','thousand'])}</em></div>`)
   // Cộng hai, ba cái bánh: dải ô đánh số để bé đếm tiếp, mỗi bánh một màu
   +(n>1&&fi==2&&!over&&T<=30?strip(T,i=>'pgb'[Math.floor(i/p)%3]):'');
  $$('#hdp .hb[data-b]').forEach(b=>b.onclick=()=>{if(over)return;const[i,j]=b.dataset.b.split(',').map(Number);if(!FS[i].ink[j])return;snd.pop(1);FS[i].ink[j]=null;go(i,j,i!=fi?-1:undefined)})};
 const how=()=>HDM=='to'?L('Bé tô theo nét mờ, bắt đầu từ chấm xanh nhé!','Trace the dotted line, starting at the green dot!'):HDM=='tu'?L('Bé viết số thật to vào ô nhé!','Write the number nice and big in the box!'):L('Bé chạm vào phím số nhé!','Tap the number key!');
 // prev: dòng bé vừa viết xong (khách nhắc lại cho bé nghe), -1 khi bé quay lại sửa một dòng, bỏ trống ở câu mở đầu
 const ask=prev=>{const two=FS[fi].d.length>1?L(' Số này có hai chữ số, bé viết từng chữ số một nhé!',' This number has two digits. Write one digit at a time!'):'',
   pre=prev===0?L(`Đúng rồi, ${ch(n)} cái bánh! `,`Yes, ${E(n,'cake')}! `):prev===1?L(`Đúng rồi, ${n>1?'mỗi cái ':''}${kv(p)}! `,`Yes, ${ke(p)}${n>1?' each':''}! `):'';
  tell(who,pre+(fi==0?(prev===undefined?L('Bé viết hóa đơn cho mình nhé! ','Please write my bill! '):'')+L('Mình mua mấy cái bánh?','How many cakes am I buying?')+(prev===undefined?' '+how():'')
   :fi==1?L(`${n>1?'Một cái bánh':'Cái bánh này'} giá mấy nghìn? Bé nhìn bảng giá nhé!`,`How much is ${n>1?'one cake':'this cake'}? Look at the price tag!`)+two
   :(pre?L(`${ch(n)} cái bánh, tất cả là mấy nghìn?`,`${E(n,'cake')}: how much is that altogether?`):L(`${ch(n)} cái bánh, mỗi cái ${kv(p)}. Tất cả là mấy nghìn?`,`${E(n,'cake')} at ${ke(p)} each. How much is that altogether?`))+two))};
 // Sai ở dòng nào thì gợi ý cách tìm ra số của dòng ấy
 const clue=()=>fi==0?L('Bé đếm lại số bánh trên hóa đơn nhé!','Count the cakes on the bill again!'):fi==1?L('Bé nhìn số trên bảng giá nhé!','Look at the number on the price tag!')
  :T<=30?L('Bé nhìn dải ô màu ở dưới: ô cuối cùng là số mấy?','Look at the coloured boxes below: what number is on the last one?'):L(`Bé cộng ${Array(n).fill(ch(p)).join(' với ')} nhé!`,`Add ${Array(n).fill(en(p)).join(' and ')}!`);
 const fill=k=>{PAD?.stop();const was=fi,d=cur();FS[fi].ink[di]=k;snd.pop(3);
  // sang ô còn trống đầu tiên; hết dòng thì khách hỏi dòng kế
  for(let i=0;i<FS.length;i++)for(let j=0;j<FS[i].d.length;j++)if(!FS[i].ink[j]){if(i==was)say(num(d),true);return go(i,j,i==was?undefined:FS[was].ink.every(Boolean)?was:-1)}
  done()};
 const done=()=>{over=true;PAD?.stop();paper();$('#hpd').innerHTML=`<div class="hok">${cake(R.cake)}</div>`;snd.good();
  tell(who,L(`Hóa đơn xong rồi! ${n>1?`${ch(n)} cái bánh, tất cả`:'Một cái bánh, giá'} ${kv(T)}.`,`The bill is ready! ${n>1?`${E(n,'cake')}, ${ke(T)} altogether`:`One cake, ${ke(T)}`}.`),1);
  R.foot.innerHTML=`<button class="big pk" id="nx">${U('Đưa hóa đơn','Give the bill')}${ic('go')}</button>`;$('#nx').onclick=()=>{hush();R.stage.classList.remove('hds');then()}};
 const go=(i,j,prev)=>{fi=i;di=j;miss=0;paper();pad();if(prev!==undefined)ask(prev)};
 const modes=()=>{R.foot.innerHTML=`<div class="hmd" role="group" aria-label="${U('Cách viết số','How to write the number')}">${HDMODE.map(m=>`<button data-m="${m[0]}" class="${m[0]==HDM?'hon':''}" aria-pressed="${m[0]==HDM}"><svg viewBox="0 0 24 24" aria-hidden="true">${m[3]}</svg>${U(m[1],m[2])}</button>`).join('')}</div>`;
  $$('.hmd button').forEach(b=>b.onclick=()=>{if(over||b.dataset.m==HDM)return;HDM=b.dataset.m;try{localStorage.setItem('tiem-banh-hd',HDM)}catch(e){}snd.pop(2);miss=0;modes();pad();tell(who,how())})};
 // Phím số trên màn và phím số của bàn phím máy tính dùng chung một đường
 const tap=(k,b)=>{if(over)return;if(k==cur())return fill(1);miss++;snd.no();shake(b);tell(who,L('Chưa đúng. ','Not quite. ')+clue());if(miss>1)$(`.hky [data-k="${cur()}"]`)?.classList.add('hht')};
 if(HDK)document.removeEventListener('keydown',HDK);HDK=ev=>{if($('#hdp')&&/^[0-9]$/.test(ev.key)&&!ev.ctrlKey&&!ev.metaKey&&!ev.altKey)tap(+ev.key,$(`.hky [data-k="${ev.key}"]`))};document.addEventListener('keydown',HDK);
 // Ô viết: bàn phím số, hoặc ô viết tay dùng chung (oViet): tô theo nét mẫu hay tự viết
 const pad=()=>{PAD?.stop();PAD=null;const P=$('#hpd'),e=cur();
  if(HDM=='so'){P.innerHTML=`<div class="hky">${[1,2,3,4,5,6,7,8,9,0].map(k=>`<button data-k="${k}" aria-label="${U('Số','Number')} ${k}">${k}</button>`).join('')}</div>`;$$('.hky button').forEach(b=>b.onclick=()=>tap(+b.dataset.k,b));return}
  PAD=oViet(P,{e,guide:HDM=='to',who,clue,fill,over:()=>over,stuck:t=>{$('.hmd [data-m="so"]')?.classList.add('hht');tell(who,t+L('Khó quá thì chạm nút Chạm số ở dưới.','If that is hard, tap Keys below.'))}})};
 paper();modes();pad();ask();fit(innerWidth<600?1:1.2,'#hdp');
}
