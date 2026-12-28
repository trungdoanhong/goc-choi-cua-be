// Nước Pháp: bạn gà trống Coco đón bé. Bốn việc như ở Nhật Bản: làm quen, giao bánh, đổi tiền, mua sắm, nhưng bài toán khác:
// đếm bằng ngón tay kiểu Pháp, tìm nửa đối xứng, xếp bánh vào hộp hai cái (nhân và chia cho hai), trả tiền bằng đồng 1, 2 euro và tờ 5, 10, 20 euro.
// Nạp sau trip.js. Cả file nằm trong một hàm để tên riêng không đụng file khác; chỉ đăng ký bằng nuoc('fr',…), PALX.fr, và các hình ITEM.fr_…, M.fr_….
(()=>{
/* Hình phẳng (dùng khi máy không vẽ được 3D) */
Object.assign(ITEM,{
 fr_croiss:()=>`<path d="M-22 12C-24-6-13-17 0-17S24-6 22 12C20 16 14 15 12 10 10 2 6-1 0-1S-10 2-12 10C-14 15-20 16-22 12Z" fill="#f0a544"/><path d="M0-17C13-17 24-6 22 12 20 16 14 15 12 10 11 5 9 2 6 0 13-3 12-13 0-17Z" fill="#d98a2b"/><path d="M-19-3L-10 4M-10-14L-6-1M10-14L6-1M19-3L10 4" stroke="#b86f1c" stroke-width="2.400" stroke-linecap="round"/><path d="M-14-6Q-12-10-9-11" stroke="#ffd99a" stroke-width="2.600" stroke-linecap="round" fill="none"/>`,
 fr_beret:()=>`<path d="M1-14Q1-20 5-20" fill="none" stroke="#c81e3a" stroke-width="4" stroke-linecap="round"/><path d="M-22 3C-24-9-10-15 2-15S25-9 22 3C20 10 10 9 0 9S-20 10-22 3Z" fill="#f0304e"/><path d="M2-15C15-15 25-9 22 3 20 10 10 9 4 9 16 5 17-8 2-15Z" fill="#c81e3a"/><path d="M-14 7Q0 13 14 7L13 13Q0 18-13 13Z" fill="#4a3526"/><ellipse cx="-10" cy="-6" rx="5" ry="2.600" fill="#ff93a4" transform="rotate(-20 -10 -6)"/>`,
 fr_macaron:()=>[[0,11,'#ff9eb8','#f27a9b'],[-1,-9,'#9ddf7a','#78c552']].map(([x,y,a,b])=>`<g transform="translate(${x} ${y})"><path d="M-17 4H17Q17 11 0 11T-17 4Z" fill="${b}"/><rect x="-16" y="0" width="32" height="5" rx="2.500" fill="#fff6dc"/><path d="M-17 0C-17-8-8-11 0-11S17-8 17 0Q0 3-17 0Z" fill="${a}"/><path d="M-11-4Q-8-8-3-8" fill="none" stroke="#fff" stroke-width="2.400" stroke-linecap="round" opacity=".8"/></g>`).join(''),
 fr_khinh:()=>`<path d="M-8 6L-4 14M8 6L4 14" stroke="#a66d37" stroke-width="1.800"/><path d="M0-23C13-23 18-14 18-7 18 1 10 5 8 8H-8C-10 5-18 1-18-7-18-14-13-23 0-23Z" fill="#ffd648"/><path d="M0-23C-6-23-9-14-9-7S-6 4-4 8H4C6 4 9 0 9-7S6-23 0-23Z" fill="#ff5a6e"/><path d="M0-23C-2-23-3-14-3-7S-2 4-1.500 8H1.500C2 4 3 0 3-7S2-23 0-23Z" fill="#fffdf7"/><rect x="-6" y="13" width="12" height="9" rx="2.500" fill="#df9e57"/><path d="M-6 16.500H6" stroke="#a66d37" stroke-width="1.600"/>`,
 fr_eiffel:()=>`<path d="M0-23V-17" stroke="#b5762f" stroke-width="2.400" stroke-linecap="round"/><path d="M-1.500-18H1.500L4 0 16 22H8Q7 12 0 12T-8 22H-16L-4 0Z" fill="#e39a45"/><path d="M1.500-18L4 0 16 22H8Q7 15 3 13L1 0Z" fill="#b5762f"/><rect x="-7" y="-2" width="14" height="3.600" rx="1.500" fill="#8a5523"/><rect x="-11" y="8" width="22" height="3.800" rx="1.500" fill="#8a5523"/><path d="M-3-8H3" stroke="#8a5523" stroke-width="2"/>`,
 fr_buom:()=>`<rect x="-22" y="-20" width="44" height="40" rx="3" fill="#df9e57"/><rect x="-18" y="-16" width="36" height="32" rx="1.500" fill="#fffdf7"/><path d="M0-1C-4-13-15-13-14-5-13 1-5 1 0-1-6 1-11 6-8 10-4 13 0 6 0-1Z" fill="#5fbdf2"/><path d="M0-1C4-13 15-13 14-5 13 1 5 1 0-1 6 1 11 6 8 10 4 13 0 6 0-1Z" fill="#5fbdf2"/><circle cx="-9" cy="-6" r="2" fill="#ffd648"/><circle cx="9" cy="-6" r="2" fill="#ffd648"/><path d="M0-8V9" stroke="#4a3526" stroke-width="2.400" stroke-linecap="round"/>`
});

const P0='#4a3526',COCO='fr';
// Bạn Coco vẽ phẳng; bản 3D ở dưới
PALX.fr={name:['Coco','Coco'],svg(mood=0,c=''){const I=P0,two=f=>f(-1)+f(1);
 return`<svg viewBox="0 -6 120 126" class="${c}" aria-hidden="true"><g fill="#f0304e"><ellipse cx="45" cy="26" rx="10" ry="13" transform="rotate(-18 45 26)"/><ellipse cx="60" cy="18" rx="11" ry="17"/><ellipse cx="75" cy="26" rx="10" ry="13" transform="rotate(18 75 26)"/></g><path d="M60 30C92 30 106 52 106 76S90 116 60 116 14 100 14 76 28 30 60 30Z" fill="#fffaf0" stroke="#eadfd3" stroke-width="2"/><path d="M84 37C100 46 106 60 106 76 106 100 90 116 60 116 96 104 98 66 84 37Z" fill="#efe6d6"/>${two(s=>mood==1?`<path d="M${60+s*19-6} 68Q${60+s*19} 59 ${60+s*19+6} 68" fill="none" stroke="${I}" stroke-width="4" stroke-linecap="round"/>`:`<circle cx="${60+s*19}" cy="66" r="5" fill="${I}"/><circle cx="${60+s*19-1.500}" cy="64.500" r="1.800" fill="#fff"/>`)}${mood==2?two(s=>`<path d="M${60+s*11} 53L${60+s*25} 58" stroke="${I}" stroke-width="3.500" stroke-linecap="round"/>`):''}<ellipse cx="30" cy="82" rx="7" ry="5" fill="#ff93a4" opacity=".6"/><ellipse cx="90" cy="82" rx="7" ry="5" fill="#ff93a4" opacity=".6"/><ellipse cx="55" cy="95" rx="5.500" ry="9" fill="#f0304e"/><ellipse cx="65" cy="95" rx="5.500" ry="9" fill="#f0304e"/><path d="M46 76Q60 66 74 76 66 ${mood==1?94:88} 60 ${mood==1?94:88}T46 76Z" fill="#ffc21f"/><path d="M47 77Q60 82 73 77" fill="none" stroke="#e09a12" stroke-width="2.500"/><path d="M29 104Q60 119 91 104" fill="none" stroke="#2f7fe0" stroke-width="6" stroke-linecap="round"/><path d="M33 109Q60 122 87 109" fill="none" stroke="#fff" stroke-width="4"/><path d="M37 113Q60 124 83 113" fill="none" stroke="#f0304e" stroke-width="4" stroke-linecap="round"/></svg>`}};

/* Mô hình 3D ít mặt */
if(typeof M!='undefined'){
 const two=f=>{f(-1);f(1)},bar=(B,a,b,r,c)=>B.tube([a,b],r,c,{n:[1,5]});
 M.fr_croiss=B=>{for(let i=-3;i<=3;i++){const a=i*27/57.3,r=[.3,.28,.22,.14][Math.abs(i)];B.g(Math.sin(a)*.52,r*.86,.3-Math.cos(a)*.52,{r:[0,-i*27,0]},()=>{B.ball(r,i%2?'#e2963a':'#f0a544',0,0,0,{s:[.78,.9,1],n:[10,8],c2:'#ffd08a',g:.16})})}};
 M.fr_croiss.view={yaw:8,pitch:38};
 M.fr_beret=B=>B.g(0,0,0,{r:[0,0,-6]},()=>{B.cyl(.4,.38,.14,P.ink,0,0,0,{n:16});B.ball(.62,'#f0304e',.04,.24,0,{s:[1.06,.38,1],n:[18,10],c2:'#ff6f84'});B.cyl(.03,.04,.16,'#c81e3a',.04,.44,0,{n:6,r:[0,0,-14]})});
 M.fr_beret.view={yaw:14,pitch:18};
 M.fr_macaron=B=>{const one=(x,y,z,a,b)=>B.g(x,y,z,()=>{B.ball(.36,b,0,.12,0,{s:[1,.42,1],n:[16,8]});B.cyl(.33,.33,.1,'#fff6dc',0,.15,0,{n:16,...q0});B.tor(.33,.035,b,0,.14,0,{r:[90,0,0],n:[5,18]});B.tor(.33,.035,a,0,.26,0,{r:[90,0,0],n:[5,18]});B.ball(.36,a,0,.27,0,{s:[1,.44,1],n:[16,8],t1:90,c2:'#ffffff',g:.05})});
  one(-.34,0,0,'#ff9eb8','#f27a9b');one(.36,0,.06,'#ffd648','#f3b61d');one(.02,.42,.02,'#9ddf7a','#78c552')};
 M.fr_macaron.view={yaw:6,pitch:18};
 // Khinh khí cầu: quả bóng nhiều múi, giỏ mây ở dưới
 M.fr_khinh=B=>{const C=['#ff5a6e','#ffd648','#fffdf7','#5fbdf2'];for(let i=0;i<12;i++)B.g(0,1.02,0,{r:[0,i*30,0]},()=>B.add(new THREE.SphereGeometry(.62,2,12,0,Math.PI/6,0,Math.PI*.86),C[i%4],[0,0,0,{s:[1,1.12,1],j:0,g:.1}],false));
  B.cyl(.27,.2,.1,'#f0304e',0,.36,0,{n:12});for(const[x,z]of[[-.13,-.13],[.13,-.13],[-.13,.13],[.13,.13]])B.cyl(.012,.012,.2,P.woodD,x,.2,z,{n:4});B.box(.34,.24,.34,P.wood,0,0,0,{c2:P.woodL,t:1.08});B.box(.4,.05,.4,P.woodD,0,.22,0)};
 M.fr_khinh.view={yaw:16,pitch:8};
 // Tháp Ép-phen: bốn chân choãi, hai tầng, ngọn nhọn
 M.fr_eiffel=B=>{const c='#e39a45',d='#b5762f',Y=[0,.62,1.12,2.3],W=[.62,.34,.18,.035],R=[.075,.055,.04];
  for(let k=0;k<3;k++)for(const sx of[-1,1])for(const sz of[-1,1])bar(B,[sx*W[k],Y[k],sz*W[k]],[sx*W[k+1],Y[k+1],sz*W[k+1]],R[k],c);
  const X=(a,b,y0,y1,r)=>{for(const s of[-1,1])for(const t of[-1,1]){bar(B,[s*a,y0,t*a],[-s*b,y1,t*b],r,d);bar(B,[t*a,y0,s*a],[t*b,y1,-s*b],r,d)}};
  X(.34,.18,.66,1.08,.02);X(.18,.12,1.16,1.55,.016);X(.12,.075,1.55,1.95,.014);
  for(const a of[0,90,180,270])B.g(0,0,0,{r:[0,a,0]},()=>B.tor(.36,.03,d,0,.18,.47,{arc:180,n:[5,12]}));
  B.box(.84,.08,.84,d,0,.58,0,{c2:c});B.box(.48,.07,.48,d,0,1.09,0,{c2:c});B.box(.16,.06,.16,d,0,2.08,0);B.cyl(.012,.02,.26,d,0,2.28,0,{n:5});
  for(const x of[-1,1])for(const z of[-1,1])B.box(.24,.07,.24,'#fff0d2',x*.62,0,z*.62)};
 M.fr_eiffel.view={yaw:24,pitch:8};
 // Bức tranh con bướm trong khung gỗ
 M.fr_buom=B=>B.g(0,.52,0,{r:[-8,0,0]},()=>{B.box(1.16,1.02,.08,P.wood,0,-.51,0,{c2:P.woodL});B.box(.98,.84,.03,'#fffdf7',0,-.42,.04,q0);
  two(s=>{B.ball(.2,'#5fbdf2',s*.22,.12,.07,{s:[1,1,.18],n:[12,8],...q0});B.ball(.14,'#ff9eb8',s*.16,-.17,.07,{s:[1,1,.2],n:[10,8],...q0});B.ball(.055,'#ffd648',s*.24,.14,.1,{s:[1,1,.4],n:[8,6],...q0});B.g(s*.03,.2,.09,{r:[0,0,-s*28]},()=>B.box(.018,.16,.015,P.ink,0,0,0,q0))});B.ball(.045,P.ink,0,-.01,.09,{s:[1,5,.6],n:[8,8],...q0})});
 M.fr_buom.view={yaw:-10,pitch:8};
 // Quán bánh nhỏ có mái hiên xanh trắng đỏ
 M.fr_quan=B=>{B.box(1.1,.95,.7,'#fff0d2',0,0,0,{c2:'#fffaf0'});B.box(1.2,.1,.8,'#5fbdf2',0,.95,0);B.box(.9,.24,.6,'#7f9fd8',0,1.05,0,{t:.8,c2:'#a9c4ef'});B.box(.3,.6,.03,'#2f97dd',-.28,0,.35,q0);B.box(.42,.34,.03,'#bfe6fb',.24,.22,.35,q0);
  for(let i=0;i<6;i++)B.g(-.46+i*.184,.8,.36,{r:[52,0,0]},()=>B.box(.184,.03,.34,['#2f7fe0','#fffdf7','#f0304e'][i%3],0,0,.16,q0))};
 // Bạn Coco: gà trống lông trắng, mào đỏ, mỏ vàng, khăn quàng xanh trắng đỏ
 PALX.fr.m3=(B,mood=0)=>{const w='#fffaf0',r='#f0304e';
  B.ball(.5,w,0,.5,0,{s:[1.02,.95,.97],n:[18,12],c2:'#ffffff',g:.07});
  for(const[x,y,z,q]of[[-.15,.98,.02,.12],[0,1.05,.02,.15],[.15,.98,.02,.12]])B.ball(q,r,x,y,z,{s:[.9,1.3,.7],n:[10,8],c2:'#ff6f84'});
  two(d=>B.g(d*.2,.58,.445,{r:[0,d*22,0]},()=>{if(mood==1)B.tor(.07,.024,P.ink,0,-.02,.03,{...q0,arc:180,n:[5,8]});else{B.ball(.062,P.ink,0,0,0,{...q0,s:[1,1.12,.55],n:[8,6]});B.ball(.022,'#ffffff',-.02,.026,.03,{...q0,n:[6,4]});if(mood==2)B.g(0,.13,.02,{r:[0,0,-d*24]},()=>B.ball(.07,P.ink,0,0,0,{...q0,s:[1,.24,.3],n:[8,4]}))}}));
  two(d=>B.g(d*.35,.42,.33,{r:[0,d*48,0]},()=>B.ball(.07,'#ff93a4',0,0,0,{...q0,s:[1,.7,.3],n:[8,6]})));
  two(d=>B.ball(.075,r,d*.055,.26,.48,{s:[.8,1.35,.7],n:[8,6]}));if(mood==1)B.ball(.09,'#c70031',0,.38,.5,{s:[1,.7,.7],n:[8,6],...q0});
  B.cone(.13,.27,'#ffb31a',0,.44,.46,{r:[96,0,0],n:8,s:[1.1,1,.75],c2:'#ffd648'});
  B.tor(.4,.055,'#2f7fe0',0,.13,.02,{r:[90,0,0],n:[6,20],s:[1.04,.95,1]});B.tor(.37,.05,'#ffffff',0,.055,.02,{r:[90,0,0],n:[6,20],s:[1.04,.95,1]});B.tor(.33,.05,r,0,-.02,.02,{r:[90,0,0],n:[6,20],s:[1.04,.95,1]})};
}

// Cảnh nước Pháp: tháp Ép-phen, quán bánh, đồng hoa oải hương, khinh khí cầu
const frScene=()=>(has3()&&pic3(W3.url('frscene',()=>W3.make(B=>{B.cyl(3.1,3,.3,'#c69c64',0,-.3,0,{n:28,s:[1,1,.62],c2:'#a9e27c',g:0,j:0});B.use(M.fr_eiffel,-.35,0,-.35,{s:1.22});B.use(M.fr_quan,1.75,0,.1,{s:1.02,r:[0,-16,0]});B.use(M.fr_khinh,-2.0,.95,-.3,{s:.92});B.use(M.fr_khinh,.95,1.95,-.9,{s:.5});
  for(let r=0;r<3;r++)for(let i=0;i<5;i++)B.g(-2.35+i*.3+r*.12,0,.45+r*.34,()=>{B.cone(.09,.16,'#6bbf2e',0,0,0,{n:5});B.ball(.085,i%2?'#a97bf0':'#c1a4ff',0,.2,0,{s:[1,1.5,1],n:[6,5]})});
  for(const[x,z]of[[-1.05,-1.1],[2.62,-.25],[-2.75,-.15]]){B.cyl(.05,.07,.3,P.woodD,x,0,z,{n:5});B.ico(.3,'#78c552',x,.52,z,{d:1,noise:.08,c2:'#b4e38c'})}
  for(const[x,z]of[[.5,.95],[.62,1.35]])B.cyl(.2,.2,.03,'#f2e2c0',x,0,z,{n:8,s:[1,1,.7],...q0});for(const[x,z,c]of[[1.1,1.3,'#ff5a6e'],[1.5,1.15,'#ffffff'],[2.1,1.05,'#5fbdf2'],[-.4,1.6,'#ffd648']])B.ball(.055,c,x,.05,z,{n:[6,5]})}),{px:640,yaw:6,pitch:13,pad:.01,shadow:false}),'jpsc'))
 ||`<svg class="jpsc" viewBox="0 0 240 137" aria-hidden="true"><ellipse cx="120" cy="116" rx="116" ry="18" fill="#a9e27c"/><g transform="translate(112 66) scale(2.500)">${ITEM.fr_eiffel()}</g><g transform="translate(40 40) scale(1.500)">${ITEM.fr_khinh()}</g><g transform="translate(170 26) scale(.700)">${ITEM.fr_khinh()}</g>${rep(8,i=>`<path d="M${24+i*8} 118V106" stroke="#6bbf2e" stroke-width="2.500"/><ellipse cx="${24+i*8}" cy="102" rx="3.500" ry="6.500" fill="${i%2?'#a97bf0':'#c1a4ff'}"/>`)}<rect x="164" y="72" width="54" height="44" fill="#fff0d2"/><path d="M160 72L168 58H214L222 72Z" fill="#7f9fd8"/><rect x="172" y="90" width="14" height="26" fill="#2f97dd"/><rect x="192" y="90" width="20" height="15" fill="#bfe6fb"/>${rep(6,i=>`<rect x="${161+i*10}" y="76" width="10" height="11" fill="${['#2f7fe0','#fffdf7','#f0304e'][i%3]}"/>`)}</svg>`;

/* Trường lưu và tiền euro */
const MAXE=99,DE=2;   // ví nhiều nhất 99 euro; hai nghìn đồng đổi được một euro
const FR=()=>S.trip.fr,fresh=()=>({eur:0,del:0,meet:0,got:{}});
const clean=j=>{const n=(v,m)=>Math.min(m,Math.max(0,Math.floor(+v)||0));j=j&&typeof j=='object'?j:{};return{eur:n(j.eur,MAXE),del:n(j.del,999),meet:n(j.meet,3),got:Object.fromEntries([...GF,BUOM].filter(g=>j.got?.[g.k]===true).map(g=>[g.k,true]))}};
const sum=a=>a.reduce((x,y)=>x+y,0),desc=(p,q)=>q-p;
const uv=v=>`${ch(v)} euro`,ue=v=>`${en(v)} ${v==1?'euro':'euros'}`;
// Đồng 1 euro viền vàng ruột bạc, đồng 2 euro viền bạc ruột vàng; tờ 5, 10, 20 euro có cây cầu. Vẽ kiểu đồ chơi, không chép tiền thật.
const EN_={5:['#c3d3c6','#7f9a86'],10:['#ffb3a6','#e2604c'],20:['#a9cdfa','#4c86d8']};
const eur=(v,w=44)=>{const lab=U(`${v} euro`,`${v} ${v==1?'euro':'euros'}`);if(v<5){const[o,i]=v==1?['#ffcf4a','#e8eef3']:['#dbe4ec','#ffd766'];
  return`<svg class="yc" viewBox="-25 -25 50 50" style="width:${w}px" role="img" aria-label="${lab}"><circle r="24" fill="${v==1?'#c48a12':'#92a4b4'}"/><circle r="21.500" fill="${o}"/><circle r="15.500" fill="${i}" stroke="${v==1?'#c48a12':'#92a4b4'}" stroke-width="1.200"/><text y="4" text-anchor="middle" font-size="21" font-weight="800" fill="#4a3526" font-family="Baloo 2">${v}</text><text y="12" text-anchor="middle" font-size="7" font-weight="800" fill="#4a3526" font-family="Baloo 2">euro</text></svg>`}
 const[c,d]=EN_[v];return`<svg class="eun" viewBox="0 0 100 54" style="width:${Math.round(w*1.45)}px" role="img" aria-label="${lab}"><rect width="100" height="54" rx="6" fill="${d}"/><rect x="2.500" y="2.500" width="95" height="49" rx="4.500" fill="${c}"/><path d="M50 40V30Q58 20 66 30V40M66 40V30Q74 20 82 30V40M46 40H90M46 20H90" fill="none" stroke="${d}" stroke-width="3" stroke-linecap="round"/><text x="24" y="33" text-anchor="middle" font-size="28" font-weight="800" fill="#4a3526" font-family="Baloo 2">${v}</text><text x="24" y="45" text-anchor="middle" font-size="12" font-weight="800" fill="#4a3526" font-family="Baloo 2">euro</text></svg>`};
const greedy=(n,L0)=>{const o=[];for(const v of L0)while(n>=v){o.push(v);n-=v}return o};
// Ví bày sao cho món nào (2, 3, 5, 7 euro) bé cũng trả vừa đúng: tới 5 euro thì toàn đồng 1; nhiều hơn thì có vài đồng 1, vài đồng 2, phần tròn năm thì luôn có ít nhất một tờ 5
const eurSplit=n=>{if(n<6)return Array(n).fill(1);const s=(n%5)+5,r=n-s,k=s%2?3:2;
 return[...(r?[...greedy(r-5,[20,10,5]),5]:[]),...Array((s-k)/2).fill(2),...Array(k).fill(1)]};
const eurHtml=(n,w)=>eurSplit(n).map(v=>eur(v,w)).join('')||`<span class="hintt">${U('Bé chưa có tiền euro','No euros yet')}</span>`;
const etag=v=>`<span class="ytag" aria-label="${U(`Giá ${v} euro`,`Price ${v} euros`)}"><b>${v}</b> euro</span>`;
const wallet=(w,big)=>{const n=FR().eur,a=eurSplit(n);return`<div class="card jpy"><h3>${U('Tiền euro của bé','Your euros')}</h3><div class="yl${a.length>big?' pile':''}">${eurHtml(n,w)}</div><p class="tot"><b>${n}</b> euro</p></div>`};
// Quà ở Pháp: bốn món mua bằng tiền euro; bức tranh con bướm là quà Coco tặng khi làm quen
const GF=[
 {k:'beret',c:2,u:['mũ nồi','beret'],say:['Mũ nồi tròn và dẹt như cái đĩa. Nhiều hoạ sĩ ở Pháp thích đội mũ này.','A beret is round and flat like a plate. Many painters in France like to wear one.']},
 {k:'macaron',c:3,u:['bánh macaron','macarons'],say:['Bánh macaron có hai lớp vỏ tròn, kẹp nhân kem ở giữa.','A macaron has two round shells with cream in the middle.']},
 {k:'khinh',c:5,u:['khinh khí cầu','hot air balloon'],say:['Lần đầu tiên có người bay lên trời bằng khinh khí cầu là ở nước Pháp đó.','The very first time people flew in a hot air balloon was in France.']},
 {k:'eiffel',c:7,u:['tháp Ép-phen nhỏ','little Eiffel Tower'],say:['Tháp Ép-phen thật ở thủ đô Pa-ri cao lắm, buổi tối sáng đèn lấp lánh.','The real Eiffel Tower in Paris is very tall, and at night it sparkles with lights.']}];
const BUOM={k:'buom',u:['bức tranh con bướm','butterfly picture']};
const the=g=>g.k=='macaron'?['The macarons','cost']:[`The ${g.u[1]}`,'costs'];
const word=(f,vi,e)=>`<div class="jw frwd"><b lang="fr">${f}</b><small>${U(vi,e)}</small></div>`;
const open_=(n,i,back)=>{cur=null;frame(n,i,back);$('.play').classList.add('trp','frl')};
const nut=(id,cls,html)=>`<button class="big ${cls}" id="${id}">${html}</button>`;
const on=(id,f,p=2)=>{const b=$('#'+id);if(b)b.onclick=()=>{snd.pop(p);hush();f()}};

/* Màn chính của nước Pháp */
const phap=mode=>{
 open_(1,0,trip);const J=FR(),all=[...GF,BUOM];
 const cheap=Math.min(...GF.filter(g=>!J.got[g.k]).map(g=>g.c)),hint=J.meet<3&&!J.del?['jq']:J.eur>=cheap?['jm']:S.fin.money>=DE&&cheap<1e9?['jd','jg']:['jg'],hc=k=>hint.includes(k)?'hint':'';
 const jb=(id,pic,v,e,sv,se)=>`<button class="jb ${hc(id)}" id="${id}"><i>${pic}</i><b>${U(v,e)}</b><small>${U(sv,se)}</small></button>`;
 $('.stage').innerHTML=`<div class="jp"><div class="jpv">${frScene()}<span class="jpn">${flag('fr')}<b>${U('Nước Pháp','France')}</b></span></div>
<div class="jpw"><div class="jpa">${jb('jq',pal(COCO,1),'Làm quen','Say hello',...(J.meet>=3?['Đã quen Coco','You know Coco']:['Chào bạn Coco','Meet Coco']))}${jb('jg',cookie(1),'Giao bánh','Deliver','Nhận tiền euro','Earn euros')}${jb('jd',ic('doi'),'Đổi tiền','Change money','Đổi ra tiền euro','Dong into euros')}${jb('jm',ic('fr_eiffel'),'Mua sắm','Shop','Quà nước Pháp','Gifts from France')}</div>
<div class="jpr">${wallet(34,7)}<div class="card jpk"><h3>${U('Quà của bé','Your gifts')}</h3><div class="jgl">${all.map(g=>`<span class="gf ${J.got[g.k]?'':'e'}" role="img" aria-label="${cap(U(...g.u))}${J.got[g.k]?'':U(': chưa có',': not yet')}">${ic('fr_'+g.k)}</span>`).join('')}</div></div></div></div></div>`;
 $('.foot').innerHTML=nut('bk','wt',U('Bay về làng','Fly home'));
 tell(COCO,mode==1?(!J.meet&&!J.del?L('Bông-giua! Xin chào bé! Mình là gà trống Coco. Chào mừng bé tới nước Pháp! Chạm vào Làm quen để chào nhau nhé!','Bonjour! Hello! I am Coco the rooster. Welcome to France! Tap Say hello so we can meet!')
   :L('Bông-giua! Bé lại tới chơi rồi! Hôm nay mình giao bánh, đổi tiền hay mua sắm nào?','Bonjour! You are back! Shall we deliver cookies, change money, or go shopping today?'))
  :L('Bé muốn làm gì tiếp nào?','What would you like to do next?'),1,mode===true);fit(1.3);
 on('jq',()=>quen(0));on('jg',giao);on('jd',()=>doi());on('jm',()=>mua());on('bk',home,1)};

/* Làm quen: vẫy tay chào, đếm một hai ba bằng ngón tay kiểu Pháp, tìm nửa còn lại của con bướm */
// Người Pháp đếm bắt đầu từ ngón cái: một là ngón cái, hai thêm ngón trỏ, ba thêm ngón giữa
const FNUM=[['un','ơn'],['deux','đơ'],['trois','troa']];
const hand=n=>{const s=`fill="#ffd9b0" stroke="${P0}" stroke-width="2.600" stroke-linejoin="round"`,up=(x,h)=>`<rect x="${x}" y="${46-h}" width="11" height="${h+10}" rx="5.500" ${s}/>`,dn=x=>`<rect x="${x}" y="33" width="11" height="18" rx="5.500" ${s}/>`;
 return`<svg viewBox="0 0 78 82" aria-hidden="true"><g transform="rotate(-52 26 58)"><rect x="19" y="24" width="12.500" height="36" rx="6.200" ${s}/></g>${n>1?up(23,36):''}${n>2?up(34.500,40):''}<path d="M22 50Q22 42 30 42H62Q69 42 69 50V62Q69 78 46 78 22 78 22 60Z" ${s}/>${n>1?'':dn(23)}${n>2?'':dn(34.500)}${dn(46)}${dn(57.500)}</svg>`};
// Con bướm: nửa phải vẽ ở x dương, nửa trái là hình soi gương. o: [màu cánh trên, màu cánh dưới, số chấm, màu chấm]
const DOTS=[[30,-22],[18,-10],[34,-6]];
const wing=([a,b,n,d])=>`<path d="M1-4C6-40 46-46 47-20 48-2 20 0 1-2Z" fill="${a}"/><path d="M1-2C24 0 38 12 31 28 22 42 4 24 1 4Z" fill="${b}"/>${DOTS.slice(0,n).map(([x,y])=>`<circle cx="${x}" cy="${y}" r="5" fill="${d}"/>`).join('')}<path d="M1-14Q6-32 14-38" fill="none" stroke="${P0}" stroke-width="2.600" stroke-linecap="round"/><path d="M0-18A4.500 4.500 0 010-14V28A4 18 0 004 6V-10Q4-18 0-18Z" fill="${P0}"/>`;
const HALF=`<path d="M0-50H52V44H0Z" fill="#fffdf7"/>`,FOLD=`<path d="M0-50V44" stroke="#c9b79c" stroke-width="2" stroke-dasharray="5 4"/>`;
const paper=(l,r)=>`<svg viewBox="-56 -54 112 104" aria-hidden="true"><rect x="-54" y="-47" width="108" height="96" rx="4" fill="#4a352622"/><rect x="-52" y="-50" width="104" height="94" rx="3" fill="#fffdf7"/><g transform="scale(-1 1)">${wing(l)}</g>${r?wing(r):`<text x="26" y="10" text-anchor="middle" font-size="36" font-weight="800" fill="#c9b79c" font-family="Baloo 2">?</text>`}${FOLD}<rect x="-52" y="-50" width="104" height="94" rx="3" fill="none" stroke="${P0}" stroke-width="2.600"/></svg>`;
const halfP=r=>`<svg viewBox="-3 -54 60 104" aria-hidden="true">${HALF}${wing(r)}<path d="M0-50H52V44H0Z" fill="none" stroke="${P0}" stroke-width="2.600" stroke-linejoin="round"/></svg>`;
const quen=(i=0)=>{
 open_(3,i,phap);const J=FR(),st=$('.stage'),ft=$('.foot');
 const next=()=>i<2?quen(i+1):phap(),done=()=>{if(J.meet<i+1){J.meet=i+1;tripSave()}};
 const nx=(label=U('Tiếp','Next'),f=next)=>{ft.innerHTML=nut('nx','pk',label+ic('go'));on('nx',f)};
 if(i==0){
  st.innerHTML=`<div class="qh"><div class="qhh" id="hn">${pal(COCO,0)}</div>${word('Bonjour','Xin chào','Hello')}</div>`;ft.innerHTML=nut('bow','',U('Vẫy tay','Wave'));
  tell(COCO,L('Ở nước Pháp, gặp nhau thì mọi người nói: Bông-giua! Bé chạm nút Vẫy tay để chào Coco nhé!','In France, people say Bonjour when they meet. Tap the Wave button to greet Coco!'));fit(1.5);
  $('#bow').onclick=()=>{snd.good();const h=$('#hn');h.innerHTML=pal(COCO,1);h.classList.add('wave');done();tell(COCO,L('Bông-giua! Bé chào hay quá! Gà trống là con vật tiêu biểu của nước Pháp đó. Ò ó o!','Bonjour! What a lovely greeting! The rooster is a symbol of France. Cock-a-doodle-doo!'),1);nx()};
 }else if(i==1){
  // Ba thẻ số bằng ngón tay; Coco xin bánh sừng bò bằng số tiếng Pháp, bé đặt lên đĩa cho đủ
  const asks=mix([1,2,3]).slice(0,2),dish=[];let a=-1,lock=true;
  st.innerHTML=`<div class="qd"><div class="jqn">${FNUM.map((n,k)=>`<button class="qc" data-n="${k+1}" aria-label="${U(`Thẻ ${n[1]}`,`The ${n[0]} card`)}">${hand(k+1)}<i lang="fr">${n[0]}</i></button>`).join('')}</div>
<div class="jqp" id="qp" hidden><div class="card qpl"><h3>${U('Đĩa của Coco','Coco’s plate')}</h3><div class="jdish" id="pl"></div></div><div class="card qtr"><h3>${U('Bánh sừng bò','Croissants')}</h3><div class="jdish" id="tr2"></div></div></div></div>`;
  const glow=n=>{$$('.qc').forEach(c=>c.classList.remove('lit'));const c=$(`.qc[data-n="${n}"]`);void c.offsetWidth;c.classList.add('lit')};
  $$('.qc').forEach(c=>c.onclick=()=>{const n=+c.dataset.n;snd.pop(n);glow(n);say(L(`${cap(FNUM[n-1][1])} là ${ch(n)}.`,`${cap(FNUM[n-1][0])} is ${en(n)}.`))});
  const draw=()=>{$('#pl').innerHTML=dish.map(k=>`<button class="jmo" data-k="${k}" aria-label="${U('Lấy bánh ra khỏi đĩa','Take the croissant off the plate')}">${ic('fr_croiss')}</button>`).join('')||`<span class="hintt">${U('Đĩa đang trống','The plate is empty')}</span>`;
   $('#tr2').innerHTML=rep(5,k=>dish.includes(k)?'<span class="jmo e"></span>':`<button class="jmo" data-k="${k}" aria-label="${U('Đặt bánh lên đĩa','Put the croissant on the plate')}">${ic('fr_croiss')}</button>`);
   $$('#tr2 button').forEach(b=>b.onclick=()=>{if(lock)return;dish.push(+b.dataset.k);snd.pop(dish.length);draw();say(num(dish.length),true)});
   $$('#pl button').forEach(b=>b.onclick=()=>{if(lock)return;dish.splice(dish.indexOf(+b.dataset.k),1);snd.back();draw();say(num(dish.length),true)})};
  const ask=()=>{a++;dish.length=0;lock=false;const t=asks[a],[f,vi]=FNUM[t-1];$('#qp').hidden=false;draw();fit(1.4);
   tell(COCO,L(`Coco xin ${vi} cái bánh sừng bò. Bé chạm vào bánh để đặt lên đĩa nhé!`,`May I have ${f} ${t==1?'croissant':'croissants'}, please? Tap the croissants to put them on my plate!`));
   ft.innerHTML=nut('ok','',ic('ok')+U('Mời Coco','Here you are'));
   $('#ok').onclick=()=>{if(lock)return;const n=dish.length;
    if(n==t){lock=true;snd.good();glow(t);if(a==1)done();tell(COCO,L(`Méc-xi! Cảm ơn bé! ${cap(vi)} là ${ch(t)}, đúng rồi!`,`Merci! Thank you! ${cap(f)} is ${en(t)}, that is right!`),1);return a<1?nx(undefined,ask):nx()}
    snd.no();glow(t);shake($('.qpl'));
    tell(COCO,!n?L('Đĩa còn trống. Bé chạm vào bánh sừng bò để đặt lên đĩa nhé!','The plate is empty. Tap the croissants to put them on the plate!')
     :n<t?L(`Trên đĩa mới có ${ch(n)} cái. Bé đếm số ngón tay giơ lên ở thẻ ${vi} rồi đặt thêm nhé!`,`There ${n==1?'is':'are'} only ${en(n)} on the plate. Count the fingers held up on the ${f} card, then add more!`)
     :L(`Trên đĩa có ${ch(n)} cái, nhiều quá rồi. Bé đếm số ngón tay giơ lên ở thẻ ${vi}, rồi chạm vào bánh trên đĩa để lấy bớt nhé!`,`There are ${en(n)} on the plate, and that is too many. Count the fingers held up on the ${f} card, then tap a croissant on the plate to take it back!`))}};
  tell(COCO,L('Người Pháp đếm một, hai, ba là: ơn, đơ, troa. Khi đếm bằng tay thì giơ ngón cái trước, rồi tới ngón trỏ, rồi ngón giữa. Bé chạm vào từng thẻ để nghe và giơ tay theo nhé!','In France we count one, two, three like this: un, deux, trois. On our hands we start with the thumb, then the pointing finger, then the middle finger. Tap each card and hold up your fingers too!'));fit(1.5);nx(undefined,ask);
 }else{
  // Vẽ một nửa tờ giấy, gấp đôi lại rồi mở ra: hai bên giống hệt nhau như soi gương. Bé tìm nửa còn lại.
  const[c1,c2,c3]=mix(['#5fbdf2','#ff9eb8','#ffd648','#9ddf7a','#c1a4ff','#ff9a5c']),n=rnd(1,3),good=[c1,c2,n,c3],o=mix([[good,''],[[c2,c1,n,c3],'mau'],[[c1,c2,n==1?rnd(2,3):n==2?any([1,3]):rnd(1,2),c3],'cham']]);
  st.innerHTML=`<div class="qd frm"><div class="frp" id="fp">${paper(good)}</div><div class="jqo">${o.map(([w],k)=>`<button class="qpp frh" data-k="${k}" aria-label="${U('Nửa con bướm','Butterfly half')} ${k+1}">${halfP(w)}</button>`).join('')}</div></div>`;ft.innerHTML='';
  tell(COCO,L('Mình vẽ tranh con bướm nhé! Coco tô màu một nửa, gấp đôi tờ giấy lại rồi mở ra, thế là hai bên giống hệt nhau như soi gương. Bé tìm nửa còn lại của con bướm nhé!','Let us paint a butterfly! I paint one half, fold the paper, then open it, and both sides match like in a mirror. Find the other half of the butterfly!'));fit(1.5);
  let lock=false;$$('.frh').forEach(b=>b.onclick=()=>{if(lock)return;const w=o[+b.dataset.k][1];
   if(w){snd.no();shake(b);b.classList.add('out');return tell(COCO,w=='mau'?L('Nửa này khác màu rồi. Bé nhìn xem cánh trên màu gì, cánh dưới màu gì nhé!','The colours are different on this half. Look at the colour of the top wing and the bottom wing!'):L(`Nửa này có số chấm khác rồi. Bé đếm số chấm trên cánh Coco vẽ nhé!`,'This half has a different number of dots. Count the dots on the wing I painted!'))}
   lock=true;snd.good();b.classList.add('yes');$$('.frh').forEach(x=>x!=b&&x.classList.add('out'));$('#fp').innerHTML=paper(good,good);
   setTimeout(()=>{if(!b.isConnected)return;st.innerHTML=`<div class="qcr frf"><i>${paper(good,good)}</i></div>`;fit(1.5);J.got.buom=true;done();tripSave();snd.win();confetti();
    tell(COCO,L('Đúng rồi! Hai bên giống hệt nhau. Bức tranh con bướm đẹp quá! Coco tặng bé nè!','That is right! Both sides match. What a beautiful butterfly! This picture is for you!'),1);nx(U('Xong','Done'))},calmNow()?200:1100)});
 }};

/* Giao bánh: mỗi hộp hai cái bánh quy, mỗi hộp một euro. Chuyến đầu hai hộp, hai chuyến sau ba tới năm hộp (biết số hộp, tìm số bánh: nhân hai);
   từ chuyến thứ tư, chuyến lẻ thì biết số bánh, tìm số euro (chia thành từng hộp hai cái). Mỗi chuyến tốn một mẻ bột như mọi lần làm bánh. */
const giao=()=>{
 if(!Shop.ready())return hetBot(giao,phap);
 open_(2,0,phap);const J=FR(),F=S.fin,nb=Shop.batch(),chia=J.del>=3&&J.del%2==1,h=J.del<1?2:rnd(3,5),n=h*2,box=[];let lock=false;
 $('.stage').innerHTML=`<div class="gb"><div class="gbl"><div class="card gbo"><h3>${U('Coco đặt','Coco’s order')}</h3><div class="gor">${chia?`<span class="gon"><b>${n}</b>${cookie(1)}</span>`:`<span class="gon"><b>${h}</b>${U('<small>hộp</small>','<small>boxes</small>')}</span>`}<span class="frbx sm">${cookie(1)}${cookie(1)}</span></div></div>
<div class="card gbt"><h3>${U('Khay bánh quy của tiệm','Our cookie tray')}</h3><div class="gtr" id="tray"></div><p class="gbf">${rep(nb,()=>ic('sack'))}<span>${U(`Làm từ ${nb} túi bột`,`Made from ${nb} ${nb>1?'bags':'bag'} of flour`)}</span></p></div></div>
<div class="card gbx frgb" id="gbx"><h3>${U('Mỗi hộp 2 cái','2 in each box')}</h3><div class="frbs" id="box"></div></div></div>`;
 const draw=()=>{$('#tray').innerHTML=rep(12,i=>box.includes(i)?'<span class="jck e"></span>':`<button class="jck" data-i="${i}" aria-label="${U('Xếp bánh vào hộp','Put the cookie in a box')}">${cookie(1)}</button>`);
  $('#box').innerHTML=rep(5,k=>`<span class="frbx${box.length>=2*k+2?' full':''}">${[2*k,2*k+1].map(s=>box[s]==null?'<span class="sl"></span>':`<button class="sl f" data-s="${s}" aria-label="${U('Lấy bánh ra khỏi hộp','Take the cookie out')}">${cookie(1)}</button>`).join('')}</span>`);
  $$('#tray button').forEach(x=>x.onclick=()=>{if(lock)return;if(box.length>=10){snd.no();shake($('#gbx'));return tell(COCO,L('Năm hộp đầy hết rồi. Bé chạm vào bánh trong hộp để lấy bớt ra nhé!','All five boxes are full. Tap a cookie in a box to take it out!'))}box.push(+x.dataset.i);snd.pop(box.length);draw();say(num(box.length),true)});
  $$('#box button').forEach(x=>x.onclick=()=>{if(lock)return;box.splice(+x.dataset.s,1);snd.back();draw();say(num(box.length),true)})};
 draw();
 tell(COCO,chia?L(`Coco muốn đặt ${ch(n)} cái bánh quy, xếp vào hộp, mỗi hộp hai cái. Bé chạm vào bánh trong khay để xếp nhé!`,`I would like ${en(n)} cookies, packed in boxes, two in each box. Tap the cookies on the tray to pack them!`)
  :L(`Coco muốn đặt ${ch(h)} hộp bánh quy, mỗi hộp hai cái. Bé chạm vào bánh trong khay để xếp đủ ${ch(h)} hộp nhé!`,`I would like ${en(h)} boxes of cookies, two in each box. Tap the cookies on the tray to fill ${en(h)} boxes!`));fit(1.4);
 $('.foot').innerHTML=nut('ok','pk',U('Giao bánh','Deliver')+ic('go'));
 $('#ok').onclick=()=>{if(lock)return;const m=box.length,hb=m>>1,hB=k=>`${en(k)} full ${k==1?'box':'boxes'}`;
  // Giao xong mới trừ bột: đồ mua trước thì dùng trước, như lúc bán bánh
  if(m==n){lock=true;snd.good();hush();F.stock=Math.max(0,F.stock-nb);if(F.buy)F.buy.flour=Math.max(0,(F.buy.flour||0)-nb);Shop.touch();return traEuro(h,chia)}
  snd.no();shake($('#gbx'));
  tell(COCO,!m?L('Hộp còn trống. Bé chạm vào bánh trong khay để xếp vào hộp nhé!','The boxes are empty. Tap the cookies on the tray to pack them!')
   :chia?(m<n?L(`Bé mới xếp ${ch(m)} cái. Coco đặt ${ch(n)} cái. Bé xếp thêm nhé!`,`You have packed ${en(m)}. I ordered ${en(n)}. Please add more!`):L(`Bé xếp ${ch(m)} cái, nhiều hơn Coco đặt rồi. Coco đặt ${ch(n)} cái thôi. Bé chạm vào bánh trong hộp để lấy bớt ra nhé!`,`You have packed ${en(m)}, and that is more than I ordered. I ordered ${en(n)}. Tap a cookie in a box to take it out!`))
   :m>n?L(`Coco đặt ${ch(h)} hộp thôi. Bé chạm vào bánh trong hộp để lấy bớt ra nhé!`,`I ordered only ${en(h)} boxes. Tap a cookie in a box to take it out!`)
   :m%2?L('Có một hộp mới có một cái bánh. Mỗi hộp phải đủ hai cái. Bé xếp thêm nhé!','One box has only one cookie. Each box needs two. Please add more!')
   :L(`Bé mới xếp đầy ${ch(hb)} hộp. Coco đặt ${ch(h)} hộp. Bé xếp thêm nhé!`,`You have ${hB(hb)}. I ordered ${en(h)} boxes. Please fill more!`))}};
// Coco trả tiền: mỗi hộp một đồng 1 euro. Câu hỏi: h hộp có tất cả mấy cái bánh (đếm cách hai), hoặc tất cả bao nhiêu euro (đếm hộp)
const traEuro=(h,chia)=>{
 open_(2,1,phap);const J=FR(),n=2*h,ans=chia?h:n,step=chia?1:2;
 // Bánh đã giao thì tiền vào ví ngay, để bé rời màn giữa chừng cũng không mất
 J.eur=Math.min(MAXE,J.eur+h);J.del++;tripSave();let paid=false;
 $('.stage').innerHTML=`<div class="gp"><div class="gph"><div class="gpf">${pal(COCO,1)}</div>${word('Merci','Cảm ơn','Thank you')}</div>
<div class="card gpc"><h3>${U('Mỗi hộp 2 cái, giá 1 euro','2 in each box, 1 euro a box')}</h3><div class="frpr">${rep(h,i=>`<button class="frpb" aria-label="${U(`Hộp thứ ${i+1}`,`Box ${i+1}`)}"><span class="frbx sm">${cookie(1)}${cookie(1)}</span>${eur(1,38)}</button>`)}</div></div></div>`;
 const B=$$('.frpb'),mark=k=>B.forEach((c,i)=>c.classList.toggle('lit',i<=k)),tick=i=>{snd.pop(i);mark(i);say(num(step*(i+1)),true)};
 B.forEach((c,i)=>c.onclick=()=>tick(i));
 const all=async()=>{for(let i=0;i<B.length;i++){if(!B[i].isConnected||paid)return;tick(i);await wait(720)}};
 tell(COCO,chia?L('Méc-xi! Cảm ơn bé! Mỗi hộp Coco trả một euro. Bé chạm vào từng hộp để đếm, rồi chọn xem tất cả là mấy euro nhé!','Merci! Thank you! I pay one euro for each box. Tap the boxes to count, then pick how many euros that makes!')
  :L(`Méc-xi! Cảm ơn bé! Mỗi hộp có hai cái bánh. Bé chạm vào từng hộp để đếm, rồi chọn xem ${ch(h)} hộp có tất cả mấy cái bánh nhé!`,`Merci! Thank you! Each box has two cookies. Tap the boxes to count, then pick how many cookies there are in ${en(h)} boxes!`),1);fit(1.4);
 const lo=Math.max(1,ans-rnd(0,2)),ft=$('.foot');
 ft.innerHTML=`<div class="opts">${[lo,lo+1,lo+2].map(v=>`<button class="opt yo" data-v="${v}">${v}<small>${chia?'euro':U('cái','cookies')}</small></button>`).join('')}</div>`;
 $$('.yo').forEach(o=>o.onclick=()=>{if(paid)return;
  if(+o.dataset.v!=ans){o.classList.add('out');snd.no();tell(COCO,chia?L('Chưa đúng rồi. Mình cùng đếm từng hộp nhé: một, hai, ba…','Not quite. Let us count the boxes together: one, two, three…'):L('Chưa đúng rồi. Mỗi hộp hai cái, mình cùng đếm nhé: hai, bốn, sáu…','Not quite. Two in each box, so let us count together: two, four, six…'));return setTimeout(all,calmNow()?300:2600)}
  o.classList.add('yes');paid=true;mark(h-1);snd.good();confetti();
  tell(COCO,chia?L(`Đúng rồi! ${cap(ch(n))} cái bánh, mỗi hộp hai cái, được ${ch(h)} hộp. Coco trả ${uv(h)}. Bé có ${uv(J.eur)} rồi!`,`That is right! ${cap(en(n))} cookies, two in each box, make ${en(h)} boxes. I pay ${ue(h)}. You have ${ue(J.eur)} now!`)
   :L(`Đúng rồi! Hai cái bánh lấy ${ch(h)} lần là ${ch(n)} cái. ${cap(ch(h))} hộp, Coco trả ${uv(h)}. Bé có ${uv(J.eur)} rồi!`,`That is right! Two cookies, ${en(h)} times, make ${en(n)}. For ${en(h)} boxes, I pay ${ue(h)}. You have ${ue(J.eur)} now!`),1);
  $('.gpc').insertAdjacentHTML('beforeend',`<div class="eq">${chia?`${n} : 2 = ${h}`:`2 × ${h} = ${n}`}</div>`);fit(1.4);ft.innerHTML=nut('mo','wt',U('Giao nữa','Deliver again'))+nut('nx','pk',U('Xong','Done')+ic('go'));on('mo',giao);on('nx',()=>phap())})};

/* Đổi tiền: hai nghìn đồng đổi được một euro (làm tròn cho bé dễ đếm; ngoài đời khác, Góc ba mẹ có ghi). Hai tờ 1 nghìn hay một tờ 2 nghìn đều được một euro,
   nên bé gộp từng đôi. Số nghìn lẻ thì máy còn dư một nghìn: máy nhắc bé thêm một tờ hoặc lấy lại một tờ. */
// Ví tiền Việt: phần tròn chục là tờ lớn, còn lại là vài tờ 2 nghìn và hai hoặc ba tờ 1 nghìn
const vndSplit=m=>{if(m<4)return Array(m).fill(1);const o=(m-4)%10+4,k=o%2?3:2;return[...greedy(m-o,[50,20,10]),...Array((o-k)/2).fill(2),...Array(k).fill(1)]};
const v2e=n=>n<20?Array(n>>1).fill(1):greedy(n>>1,[20,10,5,2,1]),e2v=c=>c<5?Array(c).fill(2):greedy(c*DE,[20,10]);
const doi=(o={})=>{
 const J=FR(),F=S.fin,g=o.gift||null,back=()=>g?mua(g.k):phap();open_(1,0,back);
 // wv, wy: tiền Việt và tiền euro còn trong ví; tv, ty: tiền bé đã đưa vào máy (mỗi lần máy chỉ nhận một loại)
 let wv=vndSplit(F.money),wy=eurSplit(J.eur),tv=[],ty=[];
 const RV='Hai nghìn đổi được một euro.',RE='Two thousand dong changes into one euro.';
 $('.stage').innerHTML=`<div class="dx"><div class="dxm" id="dxm"><div class="dxh"><button class="dxs" id="rt" aria-label="${U('Bảng đổi tiền: hai nghìn đổi được một euro','Rate board: two thousand dong changes into one euro')}">${note(2,62)}${AR2}${eur(1,40)}</button>${g?`<span class="dxg" id="dxg" role="img" aria-label="${cap(U(...g.u))}, ${g.c} euro"><i>${ic('fr_'+g.k)}</i>${etag(g.c)}</span>`:''}</div>
<div class="dxr"><div class="dxt" id="tvc"><h3 id="tvh"></h3><div class="ln" id="tv"></div><p class="tot"><b id="tvs">0</b> ${U('nghìn','thousand')}</p></div><i class="dxa" id="dxa">${DXA}</i>
<div class="dxt" id="tyc"><h3 id="tyh"></h3><div class="yl" id="ty"></div><p class="tot"><b id="tys">0</b> euro</p></div></div></div>
<div class="card dxv" id="wvc"><h3>${U('Tiền Việt của bé','Your dong')}</h3><div class="ln" id="wv"></div><p class="tot"><b id="wvs">0</b> ${U('nghìn','thousand')}</p></div>
<div class="card dxy" id="wyc"><h3>${U('Tiền euro của bé','Your euros')}</h3><div class="yl" id="wy"></div><p class="tot"><b id="wys">0</b> euro</p></div></div>`;
 const nb=(v,i,l)=>`<button class="xn" data-i="${i}" aria-label="${l}">${note(v,54)}</button>`,cb=(c,i,l)=>`<button class="yb" data-i="${i}" aria-label="${l}">${eur(c,40)}</button>`,hint=t=>`<span class="hintt">${t}</span>`,E1=c=>c==1?'1 euro coin':c==2?'2 euro coin':`${c} euro note`,V1=c=>c<5?`đồng ${c} euro`:`tờ ${c} euro`;
 // Lúc bé chạm: đọc số tiền trong máy và số tiền máy sẽ đổi ra, để bé nghe hai số đi cùng nhau; lẻ một nghìn thì nói luôn
 const count=()=>{const n=sum(tv),y=sum(ty);if(n)say(n%2?(n<2?L('Một nghìn, chưa đủ một euro','One thousand, not enough for a euro'):L(`${kv(n)}, ${uv(n>>1)}, lẻ một nghìn`,`${ke(n)}, ${ue(n>>1)}, one thousand left over`)):L(`${kv(n)}, ${uv(n>>1)}`,`${ke(n)}, ${ue(n>>1)}`),true);else if(y)say(L(`${uv(y)}, ${kv(DE*y)}`,`${ue(y)}, ${ke(DE*y)}`),true)};
 const mixed=k=>{snd.no();shake($('#dxm'));tell(COCO,k=='v'?L('Máy đổi từng loại tiền một. Bé bấm Đổi tiền trước, rồi mới đưa tiền euro vào nhé!','The machine changes one kind of money at a time. Press Change first, then put your euros in!')
  :L('Máy đổi từng loại tiền một. Bé bấm Đổi tiền trước, rồi mới đưa tiền Việt Nam vào nhé!','The machine changes one kind of money at a time. Press Change first, then put your Vietnamese money in!'))};
 const draw=()=>{const dir=tv.length?'v':ty.length?'y':'',pv=ty.flatMap(e2v),py=v2e(sum(tv)),IN=U('Bé đưa vào','You put in'),OUT=U('Máy đổi ra','You get'),odd=sum(tv)%2;
  $('#tvc').className='dxt'+(dir=='v'?' in':dir=='y'?' out':'');$('#tyc').className='dxt'+(dir=='y'?' in':dir=='v'?' out':'');$('#dxa').className='dxa '+dir;
  $('#tvh').textContent=dir=='y'?OUT:dir=='v'?IN:U('Tiền Việt','Dong');$('#tyh').textContent=dir=='v'?OUT:dir=='y'?IN:U('Tiền euro','Euros');
  $('#tv').className='ln'+(dir=='y'&&pv.length>9?' pile':'');$('#ty').className='yl'+(dir=='v'&&py.length>9?' pile':'');$('#wvc').classList.remove('got');$('#wyc').classList.remove('got');
  $('#tv').innerHTML=dir=='y'?pv.map(v=>note(v,38)).join(''):tv.map((v,i)=>nb(v,i,U(`Lấy lại tờ ${v} nghìn`,`Take back the ${v} thousand note`))).join('')||(wv.length?hint(U('Chạm tờ tiền của bé','Tap one of your notes')):'');
  $('#ty').innerHTML=dir=='v'?py.map(c=>eur(c,c>2?34:30)).join('')+(odd?hint(U('Lẻ 1 nghìn','1 thousand left over')):''):ty.map((c,i)=>cb(c,i,U(`Lấy lại ${V1(c)}`,`Take back the ${E1(c)}`))).join('')||(!wv.length&&wy.length?hint(U('Chạm tiền euro của bé','Tap your euros')):'');
  $('#tvs').textContent=dir=='y'?sum(pv):sum(tv);$('#tys').textContent=dir=='v'?sum(py):sum(ty);
  $('#wv').className='ln'+(wv.length>12?' pile':'');$('#wy').className='yl'+(wy.length>12?' pile':'');
  $('#wv').innerHTML=wv.map((v,i)=>nb(v,i,U(`Đưa tờ ${v} nghìn vào máy`,`Put the ${v} thousand note in`))).join('')||hint(tv.length?U('Bé đưa hết vào máy rồi','All in the machine'):U('Bé chưa có tiền Việt','No dong here'));
  $('#wy').innerHTML=wy.map((c,i)=>cb(c,i,U(`Đưa ${V1(c)} vào máy`,`Put the ${E1(c)} in`))).join('')||hint(ty.length?U('Bé đưa hết vào máy rồi','All in the machine'):U('Bé chưa có tiền euro','No euros yet'));
  $('#wvs').textContent=sum(wv);$('#wys').textContent=sum(wy);if(g)$('#dxg').classList.toggle('ok',J.eur>=g.c);
  $$('#wv .xn').forEach(x=>x.onclick=()=>{if(ty.length)return mixed('y');const i=+x.dataset.i;
   if(J.eur+((sum(tv)+wv[i])>>1)>MAXE){snd.no();shake($('#wyc'));return tell(COCO,L('Ví tiền euro của bé đầy rồi, không đổi thêm được nữa. Bé mua quà trước nhé!','Your euro purse is full, so we cannot change more. Buy a gift first!'))}
   tv.push(...wv.splice(i,1));snd.pop(tv.length);draw();count()});
  $$('#wy .yb').forEach(x=>x.onclick=()=>{if(tv.length)return mixed('v');ty.push(...wy.splice(+x.dataset.i,1));snd.pop(ty.length);draw();count()});
  $$('#tv .xn').forEach(x=>x.onclick=()=>{wv.push(...tv.splice(+x.dataset.i,1));wv.sort(desc);snd.back();draw();count()});
  $$('#ty .yb').forEach(x=>x.onclick=()=>{wy.push(...ty.splice(+x.dataset.i,1));wy.sort(desc);snd.back();draw();count()})};
 const glow=id=>{const c=$(id);c.classList.remove('got');void c.offsetWidth;c.classList.add('got')};
 const foot=()=>{const enough=g&&!J.got[g.k]&&J.eur>=g.c,none=F.money<DE&&!J.eur;
  $('.foot').innerHTML=nut('bk','wt',g?U('Về quầy quà','Back to gifts'):U('Về','Back'))+(none?nut('dg','pk',U('Đi giao bánh','Go deliver')+ic('go')):nut('ok',enough?'wt':'pk',U('Đổi tiền','Change'))+(enough?nut('nx','pk',U('Mua quà','Buy the gift')+ic('go')):''));
  on('bk',back,1);on('dg',giao);on('nx',()=>traMua(g));if(!none)$('#ok').onclick=go};
 const go=()=>{const n=sum(tv),y=sum(ty);
  if(!n&&!y){snd.no();shake($('#dxm'));return tell(COCO,L('Máy chưa có tiền. Bé chạm vào tiền của bé để đưa vào máy trước nhé!','The machine is empty. Tap your money to put it in first!'))}
  if(n%2){snd.no();shake($('#tvc'));return tell(COCO,n<2?L('Một nghìn chưa đủ đổi một euro. Phải hai nghìn mới được một euro. Bé đưa thêm một nghìn nữa nhé!','One thousand is not enough for a euro. It takes two thousand. Put in one thousand more!')
    :L(`${cap(kv(n))} đổi được ${uv(n>>1)}, còn lẻ một nghìn. Bé đưa thêm một nghìn, hoặc lấy lại một nghìn nhé!`,`${cap(ke(n))} makes ${ue(n>>1)}, with one thousand left over. Put in one thousand more, or take one thousand back!`))}
  let said;
  if(n){const got=n/DE;F.money-=n;J.eur+=got;wy=[...wy,...v2e(n)].sort(desc);tv=[];said=[`Xong rồi! ${kv(n)} đổi được ${uv(got)}. Bây giờ bé có ${uv(J.eur)}.`,`Done! ${ke(n)} dong changed into ${ue(got)}. Now you have ${ue(J.eur)}.`]}
  else{const got=y*DE;J.eur-=y;F.money+=got;wv=[...wv,...ty.flatMap(e2v)].sort(desc);ty=[];said=[`Xong rồi! ${uv(y)} đổi được ${kv(got)}. Bây giờ bé có ${kv(F.money)}.`,`Done! ${ue(y)} changed into ${ke(got)} dong. Now you have ${ke(F.money)} dong.`]}
  // một lần đổi sửa cả tiền của tiệm lẫn tiền euro: hai phần lưu cùng mang một mốc giờ
  S.fin.at=S.trip.at=Date.now();Store.save();draw();glow(n?'#wyc':'#wvc');
  const enough=g&&!J.got[g.k]&&J.eur>=g.c;
  if(g&&!J.got[g.k]){const[v,e]=g.u;said=enough?[`${said[0]} Đủ tiền mua ${v} rồi!`,`${said[1]} That is enough for the ${e}!`]:[`${said[0]} Còn thiếu ${uv(g.c-J.eur)} nữa mới mua được ${v}.`,`${said[1]} You need ${ue(g.c-J.eur)} more for the ${e}.`]}
  if(enough){snd.win();confetti()}else snd.good();tell(COCO,L(said[0],said[1]),1);foot()};
 draw();foot();fit(matchMedia('(max-width:560px)').matches?1:1.3);
 $('#rt').onclick=()=>{snd.pop(3);tell(COCO,L('Hai nghìn đổi được một euro: một tờ hai nghìn, hoặc hai tờ một nghìn. Một euro cũng đổi lại được hai nghìn.','Two thousand dong changes into one euro: one two thousand note, or two one thousand notes. One euro changes back into two thousand dong.'))};
 const[v,e]=g?g.u:[];
 tell(COCO,F.money<DE&&!J.eur?L('Bé chưa đủ tiền để đổi. Bé giao bánh cho Coco để nhận tiền euro nhé!','You do not have enough money to change yet. Deliver cookies to Coco to earn euros!')
  :F.money<DE?L('Bé không đủ tiền Việt Nam để đổi rồi. Tiền euro cũng đổi lại được: một euro đổi được hai nghìn.','You do not have enough Vietnamese money to change. Euros can be changed back too: one euro changes into two thousand dong.')
  :g&&J.eur<g.c?L(`Bé còn thiếu ${uv(g.c-J.eur)} để mua ${v}. ${RV} Bé chạm vào tờ tiền nhé!`,`You need ${ue(g.c-J.eur)} more for the ${e}. ${RE} Tap a note!`)
  :L(`Ở nước Pháp mua đồ bằng tiền euro. ${RV} Bé chạm vào tờ tiền để đưa vào máy nhé!`,`In France we pay with euros. ${RE} Tap a note to put it in the machine!`))};

/* Mua sắm: quầy quà nước Pháp. Bé chọn món, rồi gộp đồng 1, 2 euro và tờ 5 euro cho vừa đúng giá. */
const mua=pick=>{
 open_(1,0,phap);const J=FR();let sel=pick?GF.find(g=>g.k==pick):null;
 const draw=()=>{$('.stage').innerHTML=`<div class="ms"><div class="msg">${GF.map(g=>`<button class="mg ${J.got[g.k]?'has':''}${sel==g?' on':''}" data-k="${g.k}" aria-label="${cap(U(...g.u))}, ${g.c} euro${J.got[g.k]?U(', bé đã có',', you have it'):''}"><i>${ic('fr_'+g.k)}</i><b>${cap(U(...g.u))}</b>${J.got[g.k]?`<em>${ic('ok')}${U('Đã có','Yours')}</em>`:etag(g.c)}</button>`).join('')}</div>${wallet(36,9)}</div>`;
  $$('.mg').forEach(x=>x.onclick=()=>pickG(GF.find(g=>g.k==x.dataset.k)));fit(1.3)};
 // Thiếu tiền euro thì có hai cách: đổi tiền Việt ở máy đổi tiền (khi bé có từ hai nghìn), hoặc đi giao bánh
 const foot=()=>{const need=sel&&!J.got[sel.k]&&J.eur<sel.c,ok=sel&&!J.got[sel.k]&&!need,ex=need&&S.fin.money>=DE;
  $('.foot').innerHTML=nut('bk','wt',U('Về','Back'))+(ok?nut('by','pk',U('Mua món này','Buy this')+ic('go')):'')+(ex?nut('dx','pk',U('Đổi tiền','Change money')):'')+(need?nut('dg','pk',ex?U('Giao bánh','Deliver'):U('Đi giao bánh','Go deliver')+ic('go')):'');
  on('bk',()=>phap(),1);on('by',()=>traMua(sel));on('dg',giao);on('dx',()=>doi({gift:sel}))};
 const pickG=g=>{sel=g;draw();foot();const[v,e]=g.u,[T,C]=the(g);
  if(J.got[g.k]){snd.back();return tell(COCO,L(`Bé có ${v} rồi. ${g.say[0]}`,`You already have the ${e}. ${g.say[1]}`))}
  if(J.eur<g.c){const x=S.fin.money>=DE;snd.no();shake($('.jpy'));return tell(COCO,L(`${cap(v)}, ${uv(g.c)}. ${J.eur?`Bé có ${uv(J.eur)}, còn thiếu ${uv(g.c-J.eur)}`:'Bé chưa có tiền euro'}. ${x?'Bé đổi tiền ở máy đổi tiền, hoặc giao bánh cho Coco để có thêm tiền euro nhé!':'Giao bánh cho Coco để có thêm tiền euro nhé!'}`,`${T} ${C} ${ue(g.c)}. ${J.eur?`You have ${ue(J.eur)}, so you need ${ue(g.c-J.eur)} more`:'You have no euros yet'}. ${x?'Change money at the machine, or deliver cookies to earn more euros!':'Deliver cookies to earn more euros!'}`))}
  snd.pop(3);tell(COCO,L(`${cap(v)}, ${uv(g.c)}. ${g.say[0]}`,`${T} ${C} ${ue(g.c)}. ${g.say[1]}`))};
 draw();foot();
 if(!sel)tell(COCO,GF.every(g=>J.got[g.k])?L('Bé mua đủ bốn món quà rồi! Giỏi quá!','You have bought all four gifts! Well done!'):L('Đây là quầy quà nước Pháp. Bé chạm vào món bé thích để nghe kể nhé!','This is the French gift stall. Tap a gift you like to hear about it!'));
 else pickG(sel)};
// Trả tiền euro vừa đúng giá: chạm tiền trong ví để đưa, chạm tiền đã đưa để lấy lại
const traMua=g=>{
 open_(1,0,()=>mua(g.k));const J=FR(),wl=eurSplit(J.eur),gv=[],[v,e]=g.u,[T,C]=the(g);let lock=false;
 $('.stage').innerHTML=`<div class="mp"><div class="card mpi"><i>${ic('fr_'+g.k)}</i><b>${cap(U(v,e))}</b>${etag(g.c)}</div>
<div class="mpw"><div class="card mpg" id="gvc"><h3>${U('Bé trả','You pay')}</h3><div class="yl" id="gv"></div><p class="tot"><b id="gs">0</b> euro</p></div><div class="card jpy"><h3>${U('Tiền euro của bé','Your euros')}</h3><div class="yl" id="wl"></div></div></div></div>`;
 const V1=c=>c<5?`đồng ${c} euro`:`tờ ${c} euro`,E1=c=>`${c} euro ${c<5?'coin':'note'}`,b=(c,i,l)=>`<button class="yb" data-i="${i}" aria-label="${l}">${eur(c,46)}</button>`;
 const draw=()=>{$('#gv').innerHTML=gv.map((c,i)=>b(c,i,U(`Lấy lại ${V1(c)}`,`Take back the ${E1(c)}`))).join('')||`<span class="hintt">${U('Chạm tiền euro để trả','Tap your euros to pay')}</span>`;
  $('#wl').innerHTML=wl.map((c,i)=>b(c,i,U(`Đưa ${V1(c)}`,`Pay with the ${E1(c)}`))).join('')||`<span class="hintt">${U('Bé đưa hết tiền rồi','All your money is out')}</span>`;
  $('#gs').textContent=sum(gv);
  $$('#wl button').forEach(x=>x.onclick=()=>{if(lock)return;gv.push(...wl.splice(+x.dataset.i,1));snd.pop(gv.length);draw();say(num(sum(gv)),true)});
  $$('#gv button').forEach(x=>x.onclick=()=>{if(lock)return;wl.push(...gv.splice(+x.dataset.i,1));wl.sort(desc);snd.back();draw();say(num(sum(gv)),true)})};
 draw();fit(1.4);
 tell(COCO,L(`${cap(v)} giá ${uv(g.c)}. Bé nhìn số trên từng đồng tiền, rồi chạm để trả cho vừa đủ ${uv(g.c)} nhé!`,`${T} ${C} ${ue(g.c)}. Look at the number on each coin or note, then tap to pay exactly ${ue(g.c)}!`));
 $('.foot').innerHTML=nut('bk','wt',U('Chọn món khác','Pick another'))+nut('ok','pk',U('Trả tiền','Pay')+ic('go'));on('bk',()=>mua(),1);
 $('#ok').onclick=()=>{if(lock)return;const s=sum(gv);
  if(s==g.c){lock=true;J.eur-=g.c;J.got[g.k]=true;tripSave();snd.win();confetti();$('#gvc').classList.add('paid');
   tell(COCO,L(`Méc-xi! Vừa đủ ${uv(g.c)}. ${cap(v)} là của bé rồi! ${J.eur?`Bé còn ${uv(J.eur)}.`:'Bé tiêu vừa hết tiền euro.'}`,`Merci! Exactly ${ue(g.c)}. ${T} ${g.k=='macaron'?'are':'is'} yours! ${J.eur?`You have ${ue(J.eur)} left.`:'You have spent all your euros.'}`),1);
   $('.foot').innerHTML=nut('mo','wt',U('Mua nữa','Buy more'))+nut('nx','pk',U('Xong','Done')+ic('go'));on('mo',()=>mua());on('nx',()=>phap());return}
  snd.no();shake($('#gvc'));
  tell(COCO,!s?L('Bé chạm vào tiền trong ví để trả nhé!','Tap the money in your purse to pay!')
   :s<g.c?L(`Bé đưa ${uv(s)}, còn thiếu ${uv(g.c-s)} nữa mới đủ ${uv(g.c)}. Bé đưa thêm nhé!`,`You gave ${ue(s)}. We need ${ue(g.c-s)} more to make ${ue(g.c)}. Please add more!`)
   :L(`Bé đưa ${uv(s)}, dư ${uv(s-g.c)} rồi. ${cap(v)} giá ${uv(g.c)} thôi. Bé chạm vào tiền đã đưa để lấy bớt lại nhé!`,`You gave ${ue(s)}, and that is ${ue(s-g.c)} too much. ${T} ${C} ${ue(g.c)}. Tap the money you gave to take it back!`))}};

/* Góc ba mẹ */
const pc=()=>[U('Nước Pháp','France'),U(`${FR().del} chuyến giao`,`${FR().del} ${FR().del==1?'delivery':'deliveries'}`),
 U('Bạn gà trống Coco đón bé. Làm quen: bé chào Bonjour, đếm un, deux, trois bằng ngón tay kiểu Pháp (bắt đầu từ ngón cái) rồi đặt đúng số bánh sừng bò, và tìm nửa còn lại của con bướm cho hai bên giống nhau như soi gương. Giao bánh: mỗi hộp hai cái, mỗi hộp một euro. Khi biết số hộp thì bé tìm tất cả mấy cái bánh (hai lấy mấy lần, là phép nhân); từ chuyến thứ tư, có chuyến biết số bánh thì bé tìm được mấy hộp, mấy euro (chia thành từng nhóm hai). Mỗi chuyến tốn một mẻ bột như mọi lần làm bánh. Mua sắm: bé gộp đồng 1, đồng 2 và tờ 5 euro cho vừa đúng giá món quà. Đổi tiền: tỷ giá trong game làm tròn, hai nghìn đồng đổi được một euro, đổi ngược lại cũng vậy, không mất gì; đưa số nghìn lẻ thì máy nhắc thêm hoặc bớt một nghìn. Ngoài đời tỷ giá thay đổi mỗi ngày; cuối năm 2026, một euro khoảng 29 nghìn đồng. Ở nhà: cùng bé xếp tất thành từng đôi rồi đếm cách hai.','Coco the rooster welcomes your child. Say hello: they say Bonjour, count un, deux, trois on their fingers the French way (starting with the thumb), put the right number of croissants on a plate, and find the other half of a butterfly so both sides match like in a mirror. Deliver: two cookies in each box, one euro a box. Given the number of boxes, your child finds how many cookies there are (two, so many times, which is multiplying); from the fourth delivery, some give the number of cookies and ask how many boxes and euros that makes (sharing into groups of two). Each delivery uses one batch of flour, like any bake. Shop: your child puts together 1 and 2 euro coins and 5 euro notes to match the price exactly. Change money: the rate in the game is rounded, two thousand dong for one euro, the same both ways, and nothing is lost; with an odd thousand, the machine asks for one more or one less. The real rate moves every day; at the end of 2026, one euro was about 29 thousand dong. At home: pair up socks together and count in twos.')];
nuoc('fr',{go:phap,fresh,clean,pc});
})();
