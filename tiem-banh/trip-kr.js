// Hàn Quốc: bạn hổ con Mina đón bé. Bốn việc như ở Nhật Bản: làm quen, giao bánh, đổi tiền, mua sắm.
// Bài toán mới so với Nhật Bản: đếm một, hai, ba bằng tiếng Hàn; đếm que rồi đếm bước (trò ném que yut); bày bánh ra các đĩa bằng nhau và chia đều; đếm cách một trăm.
// Cả file nằm trong một hàm riêng (khối { } trần thì các function bên trong vẫn tràn ra ngoài và đè hàm của trip.js); chỉ đăng ký bằng nuoc('kr',...) và PALX.kr. File này chạy sau trip.js và dùng lại các hàm chung, hình máy đổi tiền và các lớp CSS của phần Nhật Bản.
(()=>{
const MINA='kr';   // pal('kr') là bạn Mina

/* Hình phẳng (dùng khi máy không vẽ được 3D) */
Object.assign(ITEM,{
 kr_top:()=>`<path d="M-2-22H2V-12H-2Z" fill="#a66d37"/><ellipse cy="-9" rx="18" ry="6" fill="#ffd856"/><path d="M-18-9C-18 0-8 10 0 22 8 10 18 0 18-9A18 6 0 01-18-9Z" fill="#2b73ea"/><path d="M-16.500-3C-10 2 10 2 16.500-3L13 3C6 7-6 7-13 3Z" fill="#ff5a6e"/><path d="M8-4C14-5 18-7 18-9 18 0 8 10 0 22 4 12 8 4 8-4Z" fill="#1a4fb0" opacity=".45"/><ellipse cy="-9" rx="9" ry="3" fill="#ff5a6e"/>`,
 kr_kite:()=>`<rect x="-16" y="-22" width="32" height="38" rx="2" fill="#fffdf7" stroke="#4a3526" stroke-width="2"/><path d="M-16-22H0V-11A8 8 0 00-8-3H-16Z" fill="#ff5a6e"/><path d="M16-22H0V-11A8 8 0 018-3H16Z" fill="#2b73ea"/><path d="M-16-3H-8A8 8 0 000 5V16H-16Z" fill="#ffd048"/><path d="M16-3H8A8 8 0 010 5V16H16Z" fill="#53b022"/><circle cy="-3" r="8" fill="#fff" stroke="#4a3526" stroke-width="2"/><path d="M-10 16Q-14 20-10 24M10 16Q14 20 10 24" fill="none" stroke="#ff5a6e" stroke-width="3" stroke-linecap="round"/>`,
 kr_drum:()=>`<path d="M-17-13L-4-4V6L-17 15ZM17-13L4-4V6L17 15Z" fill="#e8413a"/><rect x="-5" y="-4" width="10" height="10" fill="#ffc933"/><path d="M-17-13L17 15M-17 15L17-13M-17 1H17" stroke="#ffe9b0" stroke-width="1.800"/><ellipse cx="-17" cy="1" rx="5" ry="15" fill="#fff4d6" stroke="#a66d37" stroke-width="2"/><ellipse cx="17" cy="1" rx="5" ry="15" fill="#fff4d6" stroke="#a66d37" stroke-width="2"/>`,
 kr_hanbok:()=>`<path d="M-7-4H7L20 21Q0 26-20 21Z" fill="#ff5a8a"/><path d="M-3-4L-7 23M4-4L8 23" stroke="#ffa3bf" stroke-width="2"/><path d="M-8-19H8L22-6 16 2 8-4V2H-8V-4L-16 2-22-6Z" fill="#ffd648"/><path d="M-22-6L-16 2-12.500-1-18.500-9.500ZM22-6L16 2 12.500-1 18.500-9.500Z" fill="#5fbdf2"/><path d="M-6-19L2-7M6-19L-2-9" stroke="#fff" stroke-width="3.500" stroke-linecap="round"/><path d="M1-7L-4 11M2-7L6 8" stroke="#d9143a" stroke-width="3.500" stroke-linecap="round"/><circle cx="1.500" cy="-7" r="3" fill="#d9143a"/>`,
 kr_bag:()=>`<path d="M-9-11C-22-2-22 19-9 21H9C22 19 22-2 9-11Z" fill="#ff4d6d"/><path d="M9-11C22-2 22 19 9 21H3C15 14 14-3 4-11Z" fill="#d92a52"/><path d="M-13-20L-7-11H7L13-20 6-17 0-21-6-17Z" fill="#ff7f97"/><path d="M-10-11H10" stroke="#ffd048" stroke-width="4" stroke-linecap="round"/><path d="M0-10L-6 0M0-10L6 0" stroke="#ffd048" stroke-width="2.500" stroke-linecap="round"/><g transform="translate(0 9)">${[0,72,144,216,288].map(a=>`<circle cy="-4.500" r="3.600" fill="#ffd048" transform="rotate(${a})"/>`).join('')}<circle r="3" fill="#fff6c4"/></g>`,
 kr_tteok:()=>`<ellipse cy="13" rx="18" ry="4" fill="#4a352622"/><path d="M-22 5C-17-16 17-16 22 5 14 16-14 16-22 5Z" fill="#a9e08a"/><path d="M13-6C18-3 21 1 22 5 16 13 4 14-2 13 8 9 14 2 13-6Z" fill="#7fc95c"/>${[[-17,-3],[-11,-8],[-4,-10.500],[4,-10.500],[11,-8],[17,-3]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="3.600" fill="#c9f0b2" stroke="#7fc95c" stroke-width="1.200"/>`).join('')}<path d="M-9 3Q0 7 9 3" fill="none" stroke="#7fc95c" stroke-width="2" stroke-linecap="round"/>`
});
// Bạn Mina: hổ con màu cam, có vằn, cổ thắt nơ đỏ như áo hanbok. Chỉ có mặt ở Hàn Quốc.
const minaSvg=(mood,c)=>{const two=f=>f(-1)+f(1),K=INK;
 const eye=two(s=>mood==1?`<path d="M${60+s*17-6} 72Q${60+s*17} 63 ${60+s*17+6} 72" fill="none" stroke="${K}" stroke-width="4" stroke-linecap="round"/>`:`<circle cx="${60+s*17}" cy="70" r="5" fill="${K}"/><circle cx="${60+s*17-1.500}" cy="68.500" r="1.800" fill="#fff"/>`);
 const mouth=mood==1?`<path d="M51 86H69Q68 98 60 98T51 86Z" fill="#d10038"/>`:mood==2?`<path d="M53 93Q60 86 67 93" fill="none" stroke="${K}" stroke-width="3" stroke-linecap="round"/>`:`<path d="M53 87Q60 94 67 87" fill="none" stroke="${K}" stroke-width="3" stroke-linecap="round"/>`;
 return`<svg viewBox="0 -6 120 126" class="${c}" aria-hidden="true">${two(s=>`<circle cx="${60+s*31}" cy="38" r="14" fill="#ff9d2e"/><circle cx="${60+s*31}" cy="38" r="7" fill="#fff1dc"/>`)}<path d="M60 32C92 32 106 52 106 76S90 116 60 116 14 100 14 76 28 32 60 32Z" fill="#ff9d2e"/><path d="M84 38C100 46 106 60 106 76 106 100 90 116 60 116 96 104 98 66 84 38Z" fill="#ef8418"/>
<path d="M60 36V52M50 38L52 49M70 38L68 49" stroke="${K}" stroke-width="5" stroke-linecap="round"/>${two(s=>`<path d="M${60+s*44} 66L${60+s*34} 68M${60+s*45} 77L${60+s*36} 77" stroke="${K}" stroke-width="4.500" stroke-linecap="round"/>`)}<ellipse cx="60" cy="86" rx="21" ry="15" fill="#fff6e6"/>${eye}<ellipse cx="33" cy="89" rx="6" ry="4.500" fill="#ff7f8f" opacity=".6"/><ellipse cx="87" cy="89" rx="6" ry="4.500" fill="#ff7f8f" opacity=".6"/><ellipse cx="60" cy="80" rx="5" ry="3.800" fill="#e0526e"/>${mouth}
<path d="M30 107Q60 121 90 107" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round"/><path d="M60 114L46 107V120ZM60 114L74 107V120Z" fill="#2b73ea" stroke="#2b73ea" stroke-width="2" stroke-linejoin="round"/><circle cx="60" cy="114" r="4.500" fill="#1a4fb0"/></svg>`};

/* Mô hình 3D ít mặt */
let mina3=null;
if(typeof M!='undefined'){
 const two=f=>{f(-1);f(1)};
 mina3=(B,mood=0)=>{const a='#ff9d2e',ink=P.ink,w='#fff6e6';
  B.ball(.5,a,0,.5,0,{s:[1.07,.92,.97],n:[18,12],c2:'#ffb75e',g:.07});
  two(d=>{B.ball(.17,a,d*.4,.88,-.03,{n:[10,8]});B.ball(.1,'#fff1dc',d*.4,.88,.07,{s:[1,1,.5],n:[8,6],...q0})});
  // Vằn: ba vệt trên trán, hai vệt mỗi bên má
  for(const[x,y,z,rx,rz,l]of[[0,.88,.27,-48,0,.1],[-.13,.865,.27,-48,10,.075],[.13,.865,.27,-48,-10,.075]])B.g(x,y,z,{r:[rx,0,rz]},()=>B.ball(l,ink,0,0,0,{s:[.3,1,.3],n:[8,5],...q0}));
  two(d=>{for(const[y,l]of[[.6,.1],[.47,.085]])B.g(d*.475,y,.2,{r:[0,d*66,0]},()=>B.ball(l,ink,0,0,0,{s:[1,.27,.3],n:[8,5],...q0}))});
  two(d=>B.g(d*.2,.56,.445,{r:[0,d*22,0]},()=>{if(mood==1)B.tor(.07,.024,ink,0,-.02,.03,{...q0,arc:180,n:[5,8]});else{B.ball(.062,ink,0,0,0,{...q0,s:[1,1.12,.55],n:[8,6]});B.ball(.022,'#ffffff',-.02,.026,.03,{...q0,n:[6,4]});
   if(mood==2)B.g(0,.13,.02,{r:[0,0,-d*24]},()=>B.ball(.07,ink,0,0,0,{...q0,s:[1,.24,.3],n:[8,4]}))}}));
  two(d=>B.g(d*.34,.36,.35,{r:[0,d*44,0]},()=>B.ball(.06,'#ff7f8f',0,0,0,{...q0,s:[1,.7,.3],n:[8,6]})));
  B.ball(.2,w,0,.37,.38,{s:[1.15,.78,.6],n:[12,8],g:.04});B.ball(.05,'#e0526e',0,.44,.52,{...q0,s:[1.25,.85,.6],n:[8,6]});
  if(mood==1)B.cyl(.085,.085,.03,'#c70031',0,.34,.5,{...q0,arc:180,a0:-90,r:[90,0,0],n:10});else if(mood==2)B.tor(.065,.022,ink,0,.27,.495,{...q0,arc:180,n:[5,10]});else B.tor(.07,.022,ink,0,.35,.495,{...q0,arc:180,r:[0,0,180],n:[5,10]});
  B.tor(.4,.055,'#ffffff',0,.13,.02,{r:[90,0,0],n:[6,20],s:[1.04,.95,1]});two(d=>B.g(0,.1,.43,{r:[0,0,d*90]},()=>B.cone(.09,.17,'#2b73ea',0,0,0,{n:5,s:[1,1,.5]})));B.ball(.05,'#1a4fb0',0,.1,.46,{n:[8,6]})};
 // Con quay gỗ
 M.kr_top=B=>B.g(0,.04,0,{r:[0,0,-10]},()=>{B.lathe([[0,0],[.05,.05],[.24,.34],[.4,.56]],'#2b73ea',{n:16,c2:'#6fa8ff'});B.cyl(.44,.41,.16,'#ff5a6e',0,.56,0,{n:16});B.cyl(.45,.45,.06,'#ffd856',0,.72,0,{n:16,c2:'#ffe88a'});B.cyl(.24,.24,.02,'#ff5a6e',0,.78,0,{n:14,...q0});B.cyl(.045,.05,.24,'#a66d37',0,.79,0,{n:7})});
 M.kr_top.view={yaw:14,pitch:22};
 // Diều hình cái khiên: tờ giấy chữ nhật có lỗ tròn ở giữa
 M.kr_kite=B=>B.g(0,.16,0,{r:[-8,0,6]},()=>{B.box(1,1.24,.03,P.ink,0,-.02,-.02,q0);
  for(const[x,y,c]of[[-.24,.62,'#ff5a6e'],[.24,.62,'#2b73ea'],[-.24,.03,'#ffd048'],[.24,.03,'#53b022']])B.box(.46,.57,.04,c,x,y,0,q0);
  B.cyl(.29,.29,.03,P.ink,0,.61,.01,{r:[90,0,0],n:20,...q0});B.cyl(.25,.25,.05,'#ffffff',0,.61,.01,{r:[90,0,0],n:20,...q0});
  two(d=>{for(let i=0;i<3;i++)B.box(.08,.13,.02,i%2?'#ffd048':'#ff5a6e',d*(.34+i%2*.04),-.14-i*.12,0,q0)})});
 M.kr_kite.view={yaw:14,pitch:6};
 // Trống janggu: hai mặt trống, eo thắt ở giữa
 M.kr_drum=B=>B.g(0,.44,0,{r:[0,0,90]},()=>{B.lathe([[.38,-.62],[.33,-.44],[.13,-.12],[.13,.12],[.33,.44],[.38,.62]],'#e8413a',{n:16,c2:'#ff6a5c'});B.cyl(.15,.15,.16,'#ffc933',0,-.08,0,{n:14});
  two(d=>{B.cyl(.44,.44,.07,'#fff4d6',0,d*.62-.035,0,{n:18});B.tor(.44,.025,'#a66d37',0,d*.62,0,{r:[90,0,0],n:[4,18],...q0})});
  for(let i=0;i<8;i++){const p=i*45/57.3,q=(i+1)*45/57.3,a=i%2?-.6:.6;B.tube([[Math.cos(p)*.42,a,Math.sin(p)*.42],[Math.cos((p+q)/2)*.4,0,Math.sin((p+q)/2)*.4],[Math.cos(q)*.42,-a,Math.sin(q)*.42]],.012,'#ffe9b0',{n:[3,4],...q0})}});
 M.kr_drum.view={yaw:32,pitch:14};
 // Áo hanbok: áo ngắn màu vàng, váy hồng xoè, nơ đỏ
 M.kr_hanbok=B=>{B.lathe([[0,0],[.56,0],[.54,.08],[.4,.42],[.2,.74],[0,.74]],'#ff5a8a',{n:18,c2:'#ff94b4'});B.tor(.55,.022,'#ffd6e2',0,.05,0,{r:[90,0,0],n:[4,20],...q0});
  B.cyl(.17,.24,.4,'#ffd648',0,.68,0,{n:12,s:[1,1,.8],c2:'#ffe88a'});
  two(d=>B.g(d*.16,.98,0,{r:[0,0,d*-118]},()=>{B.cyl(.13,.1,.44,'#ffd648',0,-.04,0,{n:10,r:[0,0,0]});B.cyl(.14,.135,.1,'#5fbdf2',0,.4,0,{n:10,...q0})}));
  two(d=>B.g(d*.05,.94,.17,{r:[-14,0,d*28]},()=>B.box(.05,.24,.03,'#ffffff',0,-.08,0,q0)));
  B.ball(.05,'#d9143a',.02,.84,.23,{n:[8,6],...q0});B.g(-.02,.82,.24,{r:[-22,0,-8]},()=>B.box(.055,.42,.02,'#d9143a',0,-.42,0,q0));B.g(.07,.82,.24,{r:[-22,0,10]},()=>B.box(.055,.34,.02,'#ff4d6d',0,-.34,0,q0))};
 M.kr_hanbok.view={yaw:8,pitch:10};
 // Túi phúc: túi vải đỏ thắt dây vàng
 M.kr_bag=B=>{B.lathe([[0,0],[.34,.02],[.46,.2],[.44,.44],[.26,.68],[.15,.76]],'#ff4d6d',{n:16,c2:'#ff7f97'});B.lathe([[.14,.76],[.3,.98],[.27,.99],[.1,.8]],'#ff7f97',{n:10,c2:'#ffb0c0'});B.tor(.155,.04,'#ffd048',0,.76,0,{r:[90,0,0],n:[6,14],...q0});
  two(d=>B.g(d*.03,.74,.16,{r:[-26,0,d*20]},()=>{B.box(.03,.26,.02,'#ffd048',0,-.26,0,q0);B.ball(.045,'#ffd048',0,-.28,0,{n:[6,5],...q0})}));
  B.g(0,.3,.455,{r:[-4,0,0]},()=>{for(let i=0;i<5;i++){const a=i*72/57.3;B.ball(.062,'#ffd048',Math.sin(a)*.085,Math.cos(a)*.085,0,{s:[1,1,.45],n:[8,6],...q0})}B.ball(.05,'#fff6c4',0,0,.02,{s:[1,1,.5],n:[8,6],...q0})})};
 M.kr_bag.view={yaw:8,pitch:12};
 // Bánh gạo songpyeon: hình nửa vầng trăng, mép trên nặn thành nếp
 M.kr_tteok=B=>{B.ball(.42,'#a9e08a',0,.2,0,{s:[1.25,.72,.72],n:[14,10],c2:'#d6f5c2',g:.12});for(let i=0;i<9;i++){const a=(18+i*18)/57.3;B.ball(.062,'#c9f0b2',Math.cos(a)*.53,.2+Math.sin(a)*.31,.02,{n:[7,5],g:.05})}};
 M.kr_tteok.view={yaw:12,pitch:20};
 // Cổng mái ngói cong
 M.kr_gate=B=>{B.box(2.5,.2,1.2,'#d9d3c6',0,0,0,{c2:'#efeae0'});for(const x of[-.95,-.33,.33,.95])B.cyl(.085,.095,1,'#d8382f',x,.2,.3,{n:8,c2:'#ef5a4c'});
  B.box(1.95,.92,.1,'#fff1d6',0,.2,-.12);B.box(.56,.78,.12,'#a8542f',0,.2,-.1,q0);two(d=>B.box(.4,.4,.12,'#7fcfa0',d*.64,.42,-.1,q0));
  B.box(2.16,.16,.86,'#1f9e78',0,1.18,.04,{c2:'#39c096'});for(let i=0;i<7;i++)B.box(.1,.09,.04,i%2?'#ffd048':'#ff5a6e',-.9+i*.3,1.215,.48,q0);
  B.ext([[-1.56,.2],[-1.2,.05],[-.6,0],[.6,0],[1.2,.05],[1.56,.2],[1.16,.44],[.9,.62],[-.9,.62],[-1.16,.44]],1.1,'#4a5a78',0,1.32,.04,{c2:'#7f93b8'});
  B.ext([[-1.06,.1],[-.8,0],[.8,0],[1.06,.1],[.92,.16],[-.92,.16]],.3,'#33415c',0,1.9,.04,q0);
  for(let i=0;i<9;i++)B.ball(.045,'#c3cfe6',-1.04+i*.26,1.35+Math.abs(i-4)**3*.0012,.6,{n:[6,5],...q0})};
 M.kr_pine=B=>{B.cyl(.07,.12,.9,'#a8643c',0,0,0,{n:6,r:[0,0,-6]});for(const[r,x,y,z]of[[.44,.05,1.05,0],[.32,-.34,.86,.08],[.34,.42,.8,-.04],[.28,.1,1.38,0]])B.ico(r,'#3faa5c',x,y,z,{d:1,noise:.1,s:[1.2,.62,1],c2:'#8edb80',g:.16})};
 M.kr_onggi=B=>{B.lathe([[0,0],[.18,0],[.27,.16],[.25,.34],[.17,.42],[0,.42]],'#8a4a2c',{n:12,c2:'#b46a42'});B.cyl(.12,.2,.06,'#6f3a22',0,.42,0,{n:12});B.ball(.035,'#6f3a22',0,.5,0,{n:[6,5]})};
}
PALX.kr={svg:minaSvg,m3:mina3,name:['Mina','Mina']};
// Cảnh Hàn Quốc: cổng mái ngói cong, núi xanh, cây thông, mấy chum tương, diều bay
const krScene=()=>(has3()&&pic3(W3.url('krscene',()=>W3.make(B=>{B.cyl(3.1,3,.3,'#c69c64',0,-.3,0,{n:28,s:[1,1,.62],c2:'#a9e27c',g:0,j:0});
  for(const[r,h,x,z,c,d]of[[1.2,1.9,-1.75,-.9,'#5fae8c','#a5dcb8'],[1.1,1.5,1.95,-.9,'#6cb89a','#b4e6c4'],[1.3,2.2,-.45,-1.25,'#7cc3ae','#c4eed6']])B.cone(r,h,c,x,0,z,{n:7,c2:d,s:[1,1,.6],g:.16});
  B.use(M.kr_gate,.3,0,.1,{s:.86,r:[0,-6,0]});B.use(M.kr_pine,-2.05,0,.55);B.use(M.kr_pine,2.45,0,.3,{s:.8});for(const[x,z,s]of[[-1.42,1.12,1],[-1.86,1.28,.76],[-1.08,1.4,.68]])B.use(M.kr_onggi,x,0,z,{s});
  for(const[x,z]of[[.26,1.12],[.24,1.46]])B.cyl(.2,.2,.03,'#f2e2c0',x,0,z,{n:8,s:[1.1,1,.7],...q0});for(const[x,z,c]of[[1.2,1.3,'#ff9fc4'],[1.55,1.1,'#ffd1e2'],[1.85,1.28,'#ff9fc4'],[-.5,1.58,'#ffd1e2']]){B.ball(.075,c,x,.09,z,{n:[7,5]});B.ball(.03,'#ffd048',x,.12,z+.06,{n:[5,4],...q0})}
  B.use(M.kr_kite,1.9,1.85,.2,{s:.42,r:[0,0,-12]})}),{px:640,yaw:6,pitch:15,pad:.01,shadow:false}),'jpsc'))
 ||`<svg class="jpsc" viewBox="0 0 240 130" aria-hidden="true"><path d="M8 108L52 38 92 108ZM150 108L196 48 234 108Z" fill="#8fd0b0"/><path d="M64 108L112 22 162 108Z" fill="#aee0c8"/><ellipse cx="120" cy="112" rx="116" ry="17" fill="#a9e27c"/><rect x="76" y="100" width="92" height="9" rx="2" fill="#e4ded2"/><rect x="86" y="70" width="72" height="31" fill="#fff1d6"/><path d="M89 70V101M110 70V101M134 70V101M155 70V101" stroke="#d8382f" stroke-width="6"/><rect x="114" y="76" width="16" height="25" fill="#a8542f"/><rect x="80" y="64" width="84" height="7" fill="#1f9e78"/><path d="M62 54Q80 64 98 64H146Q164 64 182 54 170 40 160 37H84Q74 40 62 54Z" fill="#5a6c90"/><path d="M80 33H164L159 40H85Z" fill="#33415c"/><path d="M28 112V84" stroke="#a8643c" stroke-width="6"/><ellipse cx="28" cy="80" rx="24" ry="11" fill="#3faa5c"/><ellipse cx="30" cy="66" rx="16" ry="9" fill="#5fc276"/><path d="M50 104C44 104 42 118 48 120H60C66 118 64 104 58 104ZM68 108C63 108 62 119 66 121H75C79 119 78 108 73 108Z" fill="#8a4a2c"/><g transform="translate(212 26) rotate(12) scale(.8)">${ITEM.kr_kite()}</g></svg>`;

/* Trường lưu: tiền won, số chuyến đã giao, các bước làm quen, quà đã có */
const QK=['kr_top','kr_kite','kr_drum','kr_hanbok','kr_bag'],WMAX=9900,fresh=()=>({won:0,del:0,meet:0,got:{}});
const clean=j=>{const n=v=>Math.max(0,Math.floor(+v)||0);j=j&&typeof j=='object'?j:{};const w=Math.min(WMAX,n(j.won));return{won:w-w%100,del:Math.min(999,n(j.del)),meet:Math.min(3,n(j.meet)),got:Object.fromEntries(QK.filter(k=>j.got?.[k]===true).map(k=>[k,true]))}};
const KR=()=>S.trip.kr||(S.trip.kr=fresh());
/* Tiền won đồ chơi: đồng 100 và 500 won, tờ 1000 won. Vẽ kiểu đồ chơi, không chép đồng tiền thật. */
// Số tiền won luôn tròn trăm, viết bằng chữ để phụ đề và giọng đọc giống nhau
const cat=(k,h,a,b)=>[k?a(k):'',h?b(h):''].filter(Boolean).join(' ');
const ww=v=>v?cat(Math.floor(v/1000),v%1000/100,k=>`${ch(k)} nghìn`,h=>`${ch(h)} trăm`):ch(0),wwe=v=>v?cat(Math.floor(v/1000),v%1000/100,k=>`${en(k)} thousand`,h=>`${en(h)} hundred`):en(0);
const wov=v=>`${ww(v)} won`,woe=v=>`${wwe(v)} won`,wnum=v=>L(ww(v),wwe(v));
const dv=c=>c>=1000?'tờ':'đồng',de=c=>c>=1000?'note':'coin';
const wonPic=(v,w=46)=>v>=1000?`<svg class="krn" viewBox="0 0 84 46" style="width:${Math.round(w*1.5)}px" role="img" aria-label="${U(`tờ ${v} won`,`${v} won note`)}"><rect width="84" height="46" rx="6" fill="#4f8fe0"/><rect x="2.500" y="2.500" width="79" height="41" rx="4.500" fill="#bfe0ff"/><circle cx="16" cy="23" r="9" fill="#fffc"/><path d="M16 16.500L18 21 22.500 23 18 25 16 29.500 14 25 9.500 23 14 21Z" fill="#4f8fe0"/><text x="53" y="26" text-anchor="middle" font-size="22" font-weight="800" fill="#4a3526" font-family="Baloo 2">1000</text><text x="53" y="38" text-anchor="middle" font-size="11" font-weight="700" fill="#4a3526" font-family="Baloo 2">won</text></svg>`
 :`<svg class="yc" viewBox="-25 -25 50 50" style="width:${w}px" role="img" aria-label="${U(`${v} won`,`${v} won`)}"><circle cy="1.500" r="23" fill="${v>100?'#c98a1c':'#8fa5b8'}"/><circle r="22.500" fill="${v>100?'#ffd65c':'#e9f0f5'}"/><circle r="19" fill="none" stroke="${v>100?'#c98a1c':'#a9b8c6'}" stroke-width="1.600" ${v>100?'':'stroke-dasharray="2 2.400"'}/><text y="5" text-anchor="middle" font-size="18" font-weight="800" fill="#4a3526" font-family="Baloo 2">${v}</text><text y="14" text-anchor="middle" font-size="8.500" font-weight="700" fill="#4a3526" font-family="Baloo 2">won</text></svg>`;
const wtag=v=>`<span class="ytag" aria-label="${U(`Giá ${v} won`,`Price ${v} won`)}"><b>${v}</b> won</span>`;
// Ví won bày sao cho món nào (giá tới 800 won) bé cũng trả được vừa đúng: dưới 1000 won thì toàn đồng 100; từ 1000 won thì luôn có ít nhất năm đồng 100 và một đồng 500
const wonSplit=w=>{const u=w/100,a=[];if(u<10)return Array(u).fill(100);const t=(u-5)%5+5,r=u-t,f=r%10==5?1:2;return[...Array((r-5*f)/10).fill(1000),...Array(f).fill(500),...Array(t).fill(100)]};
const wonHtml=(w,s=40)=>wonSplit(w).map(v=>wonPic(v,v>100?s+4:s)).join('')||`<span class="hintt">${U('Bé chưa có tiền won','No won yet')}</span>`;
const QUA=[
 {k:'kr_top',c:200,u:['con quay gỗ','wooden top'],say:['Mùa đông ở Hàn Quốc, các bạn nhỏ chơi quay trên băng.','In winter, children in Korea spin tops on the ice.']},
 {k:'kr_kite',c:400,u:['con diều','kite'],say:['Ngày Tết ở Hàn Quốc, các bạn thả diều. Diều này có một lỗ tròn ở giữa để gió thổi qua.','At New Year, children in Korea fly kites. This kite has a round hole in the middle for the wind.']},
 {k:'kr_drum',c:500,u:['cái trống','drum'],say:['Cái trống này có hai mặt, gõ được cả hai bên.','This Korean drum has two sides, and you can play them both.']},
 {k:'kr_hanbok',c:800,u:['áo hanbok','hanbok'],say:['Hanbok là áo đẹp của Hàn Quốc, mặc vào ngày Tết.','Hanbok is the beautiful dress of Korea, worn at New Year.']}];
const TUI={k:'kr_bag',u:['túi may mắn','lucky pouch']};
const krWord=(ko,ro,vi,e)=>`<div class="jw"><b lang="ko">${ko}</b><i>${ro}</i><small>${U(vi,e)}</small></div>`;
// Đếm một, hai, ba bằng tiếng Hàn: [viết chữ Hàn, cách đọc quốc tế, cách đọc cho bé Việt]
const KNUM=[['하나','hana','ha-na'],['둘','dul','tul'],['셋','set','xết']];
const cup=(k=1,px=128)=>cake(mini('cupcake',k),'',px);

/* Màn chính của Hàn Quốc */
function han(mode){
 cur=null;const J=KR(),all=[...QUA,TUI];frame(1,0,trip);$('.play').classList.add('trp','krl');
 // Viền sáng gợi ý việc nên làm, cùng cách với Nhật Bản
 const cheap=Math.min(...QUA.filter(g=>!J.got[g.k]).map(g=>g.c)),hint=J.meet<3&&!J.del?['jq']:J.won>=cheap?['jm']:S.fin.money&&cheap<1e9?['jd','jg']:['jg'],hc=k=>hint.includes(k)?'hint':'';
 $('.stage').innerHTML=`<div class="jp"><div class="jpv">${krScene()}<span class="jpn">${flag('kr')}<b>${U('Hàn Quốc','Korea')}</b></span></div>
<div class="jpw"><div class="jpa"><button class="jb ${hc('jq')}" id="jq"><i>${pal(MINA,1)}</i><b>${U('Làm quen','Say hello')}</b><small>${J.meet>=3?U('Đã quen Mina','You know Mina'):U('Chào bạn Mina','Meet Mina')}</small></button>
<button class="jb ${hc('jg')}" id="jg"><i>${cup()}</i><b>${U('Giao bánh','Deliver')}</b><small>${U('Nhận tiền won','Earn won')}</small></button>
<button class="jb ${hc('jd')}" id="jd"><i>${ic('doi')}</i><b>${U('Đổi tiền','Change money')}</b><small>${U('Đổi ra tiền won','Dong into won')}</small></button>
<button class="jb ${hc('jm')}" id="jm"><i>${ic('kr_kite')}</i><b>${U('Mua sắm','Shop')}</b><small>${U('Quà Hàn Quốc','Gifts from Korea')}</small></button></div>
<div class="jpr"><div class="card jpy"><h3>${U('Tiền won của bé','Your won')}</h3><div class="yl${wonSplit(J.won).length>8?' pile':''}">${wonHtml(J.won,34)}</div><p class="tot"><b>${J.won}</b> won</p></div>
<div class="card jpk"><h3>${U('Quà của bé','Your gifts')}</h3><div class="jgl">${all.map(g=>`<span class="gf ${J.got[g.k]?'':'e'}" role="img" aria-label="${cap(U(g.u[0],g.u[1]))}${J.got[g.k]?'':U(': chưa có',': not yet')}">${ic(g.k)}</span>`).join('')}</div></div></div></div></div>`;
 $('.foot').innerHTML=`<button class="big wt" id="bk">${U('Bay về làng','Fly home')}</button>`;
 tell(MINA,mode==1?(!J.meet&&!J.del?L('An-nhơng-ha-xê-yô! Xin chào bé! Mình là hổ con Mina. Chào mừng bé tới Hàn Quốc! Chạm vào Làm quen để chào nhau nhé!','Annyeonghaseyo! Hello! I am Mina the little tiger. Welcome to Korea! Tap Say hello so we can meet!')
   :L('An-nhơng-ha-xê-yô! Bé lại tới chơi rồi! Hôm nay mình giao bánh, đổi tiền hay mua sắm nào?','Annyeonghaseyo! You are back! Shall we deliver cupcakes, change money, or go shopping today?'))
  :L('Bé muốn làm gì tiếp nào?','What would you like to do next?'),1,mode===true);fit(1.3);
 const to=(id,f)=>$(id).onclick=()=>{snd.pop(2);hush();f()};to('#jq',()=>quen(0));to('#jg',giao);to('#jd',()=>doi());to('#jm',()=>mua());
 $('#bk').onclick=()=>{snd.pop(1);hush();home()}}

/* Làm quen: cúi chào, đếm một hai ba bằng tiếng Hàn, chơi ném que yut */
function quen(i=0){
 cur=null;const J=KR();frame(3,i,han);$('.play').classList.add('trp','krl');const st=$('.stage'),ft=$('.foot');
 const next=()=>{snd.pop(2);hush();i<2?quen(i+1):han()},done=()=>{if(J.meet<i+1){J.meet=i+1;tripSave()}};
 const nx=(label=U('Tiếp','Next'),f=next)=>{ft.innerHTML=`<button class="big pk" id="nx">${label}${ic('go')}</button>`;$('#nx').onclick=f};
 if(i==0){
  st.innerHTML=`<div class="qh"><div class="qhh" id="hn">${pal(MINA,0)}</div>${krWord('안녕하세요','Annyeonghaseyo','Xin chào','Hello')}</div>`;
  ft.innerHTML=`<button class="big" id="bow">${U('Cúi chào','Bow')}</button>`;
  tell(MINA,L('Ở Hàn Quốc, các bạn nhỏ cúi đầu chào và nói: An-nhơng-ha-xê-yô! Bé chạm nút Cúi chào để chào Mina nhé!','In Korea, children bow their heads and say: Annyeonghaseyo! Tap the Bow button to greet Mina!'));fit(1.5);
  $('#bow').onclick=()=>{snd.good();const h=$('#hn');h.innerHTML=pal(MINA,1);h.classList.add('bow');done();tell(MINA,L('An-nhơng-ha-xê-yô! Bé chào giỏi quá. Mina cũng cúi chào bé nè!','Annyeonghaseyo! What a lovely greeting. I am bowing back to you!'),1);nx()};
 }else if(i==1){
  // Ba thẻ số có chấm tròn. Mina xin bánh gạo bằng số tiếng Hàn, bé đặt lên đĩa cho đủ.
  const asks=mix([1,2,3]).slice(0,2),on=[];let a=-1,lock=true;
  st.innerHTML=`<div class="qd"><div class="jqn">${KNUM.map((n,k)=>`<button class="qc" data-n="${k+1}" aria-label="${U(`Thẻ ${n[2]}`,`The ${n[1]} card`)}"><span class="krd">${rep(k+1,()=>'<u></u>')}</span><b lang="ko">${n[0]}</b><i>${n[1]}</i></button>`).join('')}</div>
<div class="jqp" id="qp" hidden><div class="card qpl"><h3>${U('Đĩa của Mina','Mina’s plate')}</h3><div class="jdish" id="pl"></div></div><div class="card qtr"><h3>${U('Bánh gạo','Rice cakes')}</h3><div class="jdish" id="tr2"></div></div></div></div>`;
  const glow=n=>{$$('.qc').forEach(c=>c.classList.remove('lit'));const c=$(`.qc[data-n="${n}"]`);void c.offsetWidth;c.classList.add('lit')};
  $$('.qc').forEach(c=>c.onclick=()=>{const n=+c.dataset.n;snd.pop(n);glow(n);say(L(`${cap(KNUM[n-1][2])} là ${ch(n)}.`,`${cap(KNUM[n-1][1])} is ${en(n)}.`))});
  const draw=()=>{$('#pl').innerHTML=on.map(k=>`<button class="jmo" data-k="${k}" aria-label="${U('Lấy bánh ra khỏi đĩa','Take the rice cake off the plate')}">${ic('kr_tteok')}</button>`).join('')||`<span class="hintt">${U('Đĩa đang trống','The plate is empty')}</span>`;
   $('#tr2').innerHTML=rep(5,k=>on.includes(k)?'<span class="jmo e"></span>':`<button class="jmo" data-k="${k}" aria-label="${U('Đặt bánh lên đĩa','Put the rice cake on the plate')}">${ic('kr_tteok')}</button>`);
   $$('#tr2 button').forEach(b=>b.onclick=()=>{if(lock)return;on.push(+b.dataset.k);snd.pop(on.length);draw();say(num(on.length),true)});
   $$('#pl button').forEach(b=>b.onclick=()=>{if(lock)return;on.splice(on.indexOf(+b.dataset.k),1);snd.back();draw();say(num(on.length),true)})};
  const ask=()=>{a++;on.length=0;lock=false;const t=asks[a],[,ro,vi]=KNUM[t-1];$('#qp').hidden=false;draw();fit(1.4);
   tell(MINA,L(`Mina xin ${vi} cái bánh gạo. Bé chạm vào bánh để đặt lên đĩa nhé!`,`May I have ${ro} rice ${t>1?'cakes':'cake'}, please? Tap the rice cakes to put them on my plate!`));
   ft.innerHTML=`<button class="big" id="ok">${ic('ok')}${U('Mời Mina','Here you are')}</button>`;
   $('#ok').onclick=()=>{if(lock)return;const n=on.length;
    if(n==t){lock=true;snd.good();glow(t);if(a==1)done();tell(MINA,L(`Cam-sa-ham-ni-đa! Cảm ơn bé! ${cap(vi)} là ${ch(t)}, đúng rồi!`,`Gamsahamnida! Thank you! ${cap(ro)} is ${en(t)}, that is right!`),1);
     return nx(undefined,()=>a<1?(snd.pop(2),ask()):next())}
    snd.no();glow(t);shake($('.qpl'));
    tell(MINA,!n?L('Đĩa còn trống. Bé chạm vào bánh gạo để đặt lên đĩa nhé!','The plate is empty. Tap the rice cakes to put them on the plate!')
     :n<t?L(`Trên đĩa mới có ${ch(n)} cái. Bé đếm số chấm trên thẻ ${vi} rồi đặt thêm nhé!`,`There ${n==1?'is':'are'} only ${en(n)} on the plate. Count the dots on the ${ro} card, then add more!`)
     :L(`Trên đĩa có ${ch(n)} cái, nhiều quá rồi. Bé đếm số chấm trên thẻ ${vi}, rồi chạm vào bánh trên đĩa để lấy bớt nhé!`,`There are ${en(n)} on the plate, and that is too many. Count the dots on the ${ro} card, then tap a rice cake on the plate to take it back!`))}};
  tell(MINA,L('Người Hàn Quốc đếm một, hai, ba là: ha-na, tul, xết. Bé chạm vào từng thẻ để nghe nhé!','In Korea we count one, two, three like this: hana, dul, set. Tap each card to hear it!'));fit(1.5);
  nx(undefined,()=>{snd.pop(2);ask()});
 }else yut(done,nx,st,ft);
}
/* Ném que yut: bốn que gỗ, mỗi que một mặt phẳng, một mặt tròn có dấu nhân. Mấy que nằm ngửa mặt phẳng lên thì được đi bấy nhiêu bước.
   Hai lần ném cộng lại vừa đúng năm bước tới túi may mắn (bốn que tròn hết là luật khó hơn, không dùng ở đây). */
function yut(done,nx,st,ft){
 const N=5,n1=rnd(1,3),thr=[n1,N-n1],J=KR();let t=-1,at=0,faces=[],lock=true;
 const stick=f=>f?`<svg viewBox="0 0 30 110" aria-hidden="true"><rect x="3" y="4" width="26" height="104" rx="11" fill="#4a352622"/><rect x="2" y="1" width="26" height="104" rx="11" fill="#c98a4b"/><rect x="5" y="4" width="20" height="98" rx="9" fill="#ffe9bd"/><path d="M11 20V46M18 58V88" stroke="#f0cd8e" stroke-width="2.500" stroke-linecap="round"/></svg>`
  :`<svg viewBox="0 0 30 110" aria-hidden="true"><rect x="3" y="4" width="26" height="104" rx="13" fill="#4a352622"/><rect x="2" y="1" width="26" height="104" rx="13" fill="#8a4f2a"/><path d="M8 10Q6 53 8 96" stroke="#b5764a" stroke-width="4" stroke-linecap="round" fill="none"/>${[25,53,81].map(y=>`<path d="M10 ${y-6}L21 ${y+6}M21 ${y-6}L10 ${y+6}" stroke="#ffe9bd" stroke-width="3.500" stroke-linecap="round"/>`).join('')}</svg>`;
 st.innerHTML=`<div class="yut"><div class="card yub"><div class="yus" id="yus"></div></div><div class="yur" id="yur"></div><div class="eq" id="yueq" hidden></div></div>`;
 const road=()=>{$('#yur').innerHTML=rep(N+1,k=>`<span class="yuc${k==N?' end':''}${k<at?' on':''}" data-k="${k}">${k==N&&at<N?`<i>${ic('kr_bag')}</i>`:k&&k!=at?`<b>${k}</b>`:''}${k==at?`<i class="me">${pal(MINA,at==N?1:0)}</i>`:''}</span>`);$('#yur').setAttribute('aria-label',U(`Mina đang ở ô ${at}`,`Mina is on square ${at}`))};
 const sticks=(mv='')=>{$('#yus').innerHTML=faces.map((f,k)=>`<button class="yuk ${mv}" data-k="${k}" style="--r:${[-7,4,-3,8][k]}deg;--d:${k*60}ms" aria-label="${f?U('Que nằm ngửa','Flat side up'):U('Que nằm sấp','Round side up')}">${stick(f)}</button>`).join('');
  let c=0;$$('.yuk').forEach(b=>b.onclick=()=>{if(lock||b.classList.contains('lit'))return;if(!faces[+b.dataset.k]){snd.back();shake(b);return say(L('Que này nằm sấp, không đếm.','This one is round side up, so we do not count it.'),true)}b.classList.add('lit');c++;snd.pop(c);say(num(c),true)})};
 const count=async()=>{let c=0;for(const b of $$('.yuk')){b.classList.remove('lit')}for(const b of $$('.yuk')){if(!b.isConnected||lock)return;if(faces[+b.dataset.k]){b.classList.add('lit');snd.pop(++c);say(num(c),true);await wait(620)}}};
 const ready=()=>{ft.innerHTML=`<button class="big pk" id="th">${U('Ném que','Throw')}</button>`;$('#th').onclick=toss};
 const toss=async()=>{t++;faces=mix([...Array(thr[t]).fill(1),...Array(4-thr[t]).fill(0)]);ft.innerHTML='';lock=true;sticks('fly2');snd.pop(4);hush();const box=$('#yus');await wait(calmNow()?100:850);if(!box.isConnected)return;lock=false;
  tell(MINA,L('Có mấy que nằm ngửa, mặt phẳng ở trên? Bé chạm vào từng que ngửa để đếm, rồi chọn số nhé!','How many sticks have the flat side up? Tap each flat one to count, then pick the number!'));
  ft.innerHTML=`<div class="opts">${[1,2,3,4].map(v=>`<button class="opt yuo" data-v="${v}">${v}</button>`).join('')}</div>`;
  $$('.yuo').forEach(o=>o.onclick=()=>{if(lock)return;const n=thr[t];
   if(+o.dataset.v!=n){o.classList.add('out');snd.no();tell(MINA,L('Chưa đúng rồi. Que ngửa có màu sáng, không có dấu nhân. Mình cùng đếm nhé!','Not quite. The flat side is pale and has no crosses. Let us count together!'));return setTimeout(count,calmNow()?300:2600)}
   lock=true;o.classList.add('yes');$$('.yuo').forEach(x=>x!=o&&x.classList.add('out'));snd.good();go(n)})};
 // Mina đi từng bước, mỗi bước đọc một số
 const go=async n=>{const from=at,el=$('#yur');tell(MINA,L(`Đúng rồi! ${cap(ch(n))} que ngửa thì đi ${ch(n)} bước!`,`That is right! ${cap(en(n))} flat ${n>1?'sticks':'stick'}, so I move ${en(n)} ${n>1?'steps':'step'}!`),1);await wait(calmNow()?200:2300);
  for(let k=0;k<n;k++){if(!el.isConnected)return;at++;road();snd.pop(at);say(num(k+1),true);await wait(calmNow()?80:620)}
  if(!el.isConnected)return;
  if(t==0){tell(MINA,L(`Mina đi được ${ch(at)} bước, còn ${ch(N-at)} bước nữa là tới túi may mắn. Bé ném lần nữa nhé!`,`I have moved ${en(at)} ${at>1?'steps':'step'}. It is ${en(N-at)} more to the lucky pouch. Please throw again!`),1);return ready()}
  const e=$('#yueq');e.hidden=false;e.textContent=`${from} + ${n} = ${N}`;J.got.kr_bag=true;done();tripSave();snd.win();confetti();$('.yur .end').insertAdjacentHTML('beforeend',`<i class="tui">${ic('kr_bag')}</i>`);fit(1.5);
  tell(MINA,L(`Tới rồi! ${cap(ch(from))} bước, thêm ${ch(n)} bước là ${ch(N)} bước. Mina tặng bé túi may mắn nè!`,`We made it! ${cap(en(from))} ${from>1?'steps':'step'} and ${en(n)} more make ${en(N)} steps. This lucky pouch is for you!`),1);nx(U('Xong','Done'))};
 faces=[1,0,1,0];road();sticks();ready();fit(1.5);
 tell(MINA,L('Ngày Tết ở Hàn Quốc, cả nhà chơi ném que. Que có mặt phẳng màu sáng và mặt tròn có dấu nhân. Mấy que nằm ngửa mặt phẳng lên thì Mina đi mấy bước. Bé chạm Ném que nhé!','At New Year in Korea, families play a stick game. Each stick has a pale flat side and a round side with crosses. I move one step for each flat side facing up. Tap Throw!'))}

/* Giao bánh: Mina mời các bạn ăn bánh. Bé bày bánh ra các đĩa, đĩa nào cũng bằng nhau. Một chuyến tốn một mẻ bột như mọi lần làm bánh.
   Chuyến đầu 2 đĩa, mỗi đĩa 2 cái; sau tăng dần; từ chuyến thứ tư, chuyến lẻ thì đổi lại: Mina đặt sẵn tất cả mấy cái, bé tự chia đều. Tổng không quá 9 cái. */
function giao(){
 if(!Shop.ready())return hetBot(giao,han);
 cur=null;const J=KR(),F=S.fin,nb=Shop.batch(),share=J.del>=3&&J.del%2==1;
 const[p,q]=J.del<1?[2,2]:J.del<3?any([[2,3],[3,2]]):any([[2,3],[3,2],[2,4],[4,2],[3,3]]),n=p*q,all=share?n:12,fr=friends(p),pl=Array(p).fill(0);let lock=false;
 const left=()=>all-pl.reduce((x,y)=>x+y,0),plate=w=>`<svg class="krp" viewBox="0 0 60 40" aria-hidden="true"><ellipse cx="30" cy="24" rx="28" ry="13" fill="#8fb8dc"/><ellipse cx="30" cy="21" rx="28" ry="13" fill="#fff"/><ellipse cx="30" cy="21" rx="19" ry="8" fill="#e7f1f8"/></svg>`;
 frame(2,0,han);$('.play').classList.add('trp','krl');
 $('.stage').innerHTML=`<div class="gk"><div class="gkt"><div class="card gbo"><h3>${U('Mina đặt','Mina’s order')}</h3><div class="gor">${share?`<span class="gon"><b>${n}</b>${cup()}</span><small>${U('chia đều','share equally')}</small>`:`<span class="gon"><b>${q}</b>${cup()}</span><small>${U('mỗi đĩa','on each plate')}</small>`}</div></div>
<div class="card gkk" id="gkk"><h3>${U('Khay bánh của tiệm','Our cupcake tray')}</h3><button class="gkr" id="tray" aria-label="${U('Khay bánh','Cupcake tray')}"></button><p class="gbf">${rep(nb,()=>ic('sack'))}<span>${U(`Làm từ ${nb} túi bột`,`Made from ${nb} ${nb>1?'bags':'bag'} of flour`)}</span></p></div></div>
<div class="gkp n${p}">${fr.map((f,i)=>`<div class="gkd" data-i="${i}"><span class="gkf">${pal(f)}</span><button class="gkb" data-i="${i}" aria-label="${U(`Đĩa của ${PALS[f][0]}`,`${PALS_EN[f]}’s plate`)}"></button>${minus()}</div>`).join('')}</div></div>`;
 const draw=()=>{$('#tray').innerHTML=rep(all,i=>i<left()?`<span class="jck">${cup()}</span>`:'<span class="jck e"></span>');
  $$('.gkd').forEach((d,i)=>{$('.gkb',d).innerHTML=plate()+`<span class="gkc${pl[i]>4?' m':''}">${rep(pl[i],()=>cup())}</span>`;$('.mn',d).classList.toggle('no',!pl[i])})};
 $('#tray').onclick=()=>{if(lock)return;snd.pop(1);$$('.gkb').forEach(shake);say(L('Bé chạm vào đĩa của từng bạn để đặt bánh nhé!','Tap each friend’s plate to put a cupcake on it!'))};
 $$('.gkd').forEach((d,i)=>{$('.gkb',d).onclick=()=>{if(lock)return;
   if(!left()){snd.no();shake($('#gkk'));return tell(MINA,L('Khay hết bánh rồi. Bé chạm nút trừ ở đĩa nhiều để lấy bớt lại nhé!','The tray is empty. Tap minus on a fuller plate to take a cupcake back!'))}
   if(pl[i]>=6){snd.no();shake(d);return tell(MINA,L('Đĩa này đầy rồi. Bé đặt bánh sang đĩa khác nhé!','This plate is full. Try another plate!'))}
   pl[i]++;snd.pop(pl[i]);draw();say(num(pl[i]),true)};
  $('.mn',d).onclick=()=>{if(lock||!pl[i])return;pl[i]--;snd.back();draw();say(num(pl[i]),true)}});
 draw();
 tell(MINA,share?L(`Mina đặt ${ch(n)} cái bánh cho ${ch(p)} bạn. Bé chạm vào đĩa để chia bánh, bạn nào cũng được bằng nhau nhé!`,`I would like ${E(n,'cupcake')} for ${E(p,'friend')}. Tap the plates to share them so that everyone gets the same!`)
  :L(`Mina mời ${ch(p)} bạn ăn bánh, mỗi bạn ${ch(q)} cái. Bé chạm vào từng đĩa để đặt bánh nhé!`,`I have ${E(p,'friend')} coming, and each one gets ${E(q,'cupcake')}. Tap each plate to put the cupcakes on!`));fit(1.4);
 $('.foot').innerHTML=`<button class="big pk" id="ok">${U('Giao bánh','Deliver')}${ic('go')}</button>`;
 $('#ok').onclick=()=>{if(lock)return;const N=i=>PALS[fr[i]][0],NE=i=>PALS_EN[fr[i]],co=k=>k?`có ${ch(k)} cái`:'chưa có cái nào',coE=k=>k?`has ${en(k)}`:'has none yet';
  if(pl.every(x=>x==q)){lock=true;snd.good();hush();
   // Giao xong mới trừ bột: đồ mua trước thì dùng trước, như lúc bán bánh
   F.stock=Math.max(0,F.stock-nb);if(F.buy)F.buy.flour=Math.max(0,(F.buy.flour||0)-nb);Shop.touch();return traWon(p,q,share)}
  snd.no();
  if(pl.every(x=>!x)){$$('.gkb').forEach(shake);return tell(MINA,L('Các đĩa còn trống. Bé chạm vào từng đĩa để đặt bánh nhé!','The plates are empty. Tap each plate to put cupcakes on it!'))}
  if(share){const hi=pl.indexOf(Math.max(...pl)),lo=pl.indexOf(Math.min(...pl));
   if(pl[hi]>q||!left()){shake($$('.gkb')[lo]);return tell(MINA,L(`Chưa đều rồi. Bạn ${N(hi)} ${co(pl[hi])}, bạn ${N(lo)} ${co(pl[lo])}. Bé chạm nút trừ ở đĩa nhiều để lấy bớt lại nhé!`,`Not equal yet. ${NE(hi)} ${coE(pl[hi])}, and ${NE(lo)} ${coE(pl[lo])}. Tap minus on the fuller plate to take some back!`))}
   shake($('#gkk'));return tell(MINA,L(`Trong khay còn ${ch(left())} cái. Bé chia tiếp cho các bạn nhé!`,`There ${left()==1?'is':'are'} still ${en(left())} on the tray. Keep sharing!`))}
  const i=pl.findIndex(x=>x!=q);shake($$('.gkb')[i]);
  tell(MINA,L(`Mỗi bạn ${ch(q)} cái mà. Đĩa của bạn ${N(i)} ${co(pl[i])}. Bé ${pl[i]<q?'đặt thêm':'chạm nút trừ để lấy bớt'} nhé!`,`Each friend gets ${en(q)}. ${NE(i)}’s plate ${coE(pl[i])}. Please ${pl[i]<q?'add more':'tap minus to take some back'}!`))}}
// Mina trả tiền: mỗi bánh một đồng 100 won, bày theo từng đĩa. Bé đếm cách một trăm rồi chọn tất cả bao nhiêu won.
function traWon(p,q,share){
 const J=KR(),n=p*q,ans=100*n;frame(2,1,han);$('.play').classList.add('trp','krl');
 // Bánh đã giao thì tiền won vào ví ngay, để bé rời màn giữa chừng cũng không mất
 J.won=Math.min(WMAX,J.won+ans);J.del++;tripSave();let paid=false,z=0;
 $('.stage').innerHTML=`<div class="gp"><div class="gph"><div class="gpf">${pal(MINA,1)}</div>${krWord('감사합니다','Gamsahamnida','Cảm ơn','Thank you')}</div>
<div class="card gpc"><h3>${U('Mỗi bánh 100 won','100 won for each cupcake')}</h3><div class="gks n${p}">${rep(p,()=>`<div class="gkg">${rep(q,()=>{const i=z++;return`<span class="pp"><i>${cup()}</i><button class="yb" data-i="${i}" aria-label="${U(`Đồng 100 won thứ ${i+1}`,`100 won coin number ${i+1}`)}">${wonPic(100,40)}</button></span>`})}</div>`)}</div></div></div>`;
 const coins=$$('.yb'),mark=k=>coins.forEach((c,i)=>c.classList.toggle('lit',i<=k));
 coins.forEach((c,i)=>c.onclick=()=>{snd.pop(i);mark(i);say(wnum(100*(i+1)),true)});
 const count=async()=>{for(let i=0;i<n;i++){if(!coins[i].isConnected||paid)return;mark(i);snd.pop(i);say(wnum(100*(i+1)),true);await wait(720)}};
 tell(MINA,L('Cam-sa-ham-ni-đa! Cảm ơn bé! Mỗi cái bánh Mina trả một đồng một trăm won. Bé chạm vào từng đồng để đếm, rồi chọn xem tất cả là bao nhiêu won nhé!','Gamsahamnida! Thank you! I pay a one hundred won coin for each cupcake. Tap the coins to count them, then pick how many won that makes!'),1);fit(1.4);
 const lo=any([ans-200,ans-100,ans].filter(v=>v>=100&&v+200<=1000)),ft=$('.foot');
 ft.innerHTML=`<div class="opts">${[lo,lo+100,lo+200].map(v=>`<button class="opt yo" data-v="${v}">${v}<small>won</small></button>`).join('')}</div>`;
 $$('.yo').forEach(o=>o.onclick=()=>{if(paid)return;
  if(+o.dataset.v!=ans){o.classList.add('out');snd.no();tell(MINA,L('Chưa đúng rồi. Mình cùng đếm từng đồng nhé: một trăm, hai trăm, ba trăm…','Not quite. Let us count the coins together: one hundred, two hundred, three hundred…'));return setTimeout(count,calmNow()?300:2800)}
  o.classList.add('yes');paid=true;mark(n-1);snd.good();confetti();
  tell(MINA,L(`Đúng rồi! ${cap(ch(p))} đĩa, mỗi đĩa ${ch(q)} cái, là ${ch(n)} cái bánh. Mỗi cái một trăm won, tất cả là ${wov(ans)}. Bé có ${wov(J.won)} rồi!`,`That is right! ${cap(E(p,'plate'))} with ${en(q)} on each make ${E(n,'cupcake')}. At one hundred won each, that is ${woe(ans)}. You have ${woe(J.won)} now!`),1);
  // Phép nhân viết như ở trạm nhân của game và sách Việt Nam, thứ tiếng nào cũng vậy: số cái mỗi đĩa trước, số đĩa sau (3 được lấy 2 lần là 3 × 2)
  $('.gpc').insertAdjacentHTML('beforeend',`<div class="gke"><div class="eq">${share?`${n} : ${p} = ${q}`:`${q} × ${p} = ${n}`}</div><div class="eq">100 × ${n} = ${ans}</div></div>`);fit(1.4);
  ft.innerHTML=`<button class="big wt" id="mo">${U('Giao nữa','Deliver again')}</button><button class="big pk" id="nx">${U('Xong','Done')}${ic('go')}</button>`;
  $('#mo').onclick=()=>{snd.pop(2);hush();giao()};$('#nx').onclick=()=>{snd.pop(2);hush();han()}})}

// Mục Hàn Quốc trong Góc ba mẹ : [tiêu đề, số chuyến, đoạn giải thích]
const pc=()=>[U('Hàn Quốc','Korea'),U(`${KR().del} chuyến giao`,`${KR().del} ${KR().del==1?'delivery':'deliveries'}`),U('Hổ con Mina đón bé. Làm quen: bé cúi chào, nghe đếm một, hai, ba bằng tiếng Hàn rồi đặt đúng số bánh gạo Mina xin, và chơi ném que yut, trò ngày Tết của người Hàn: đếm mấy que nằm ngửa thì đi bấy nhiêu bước, hai lần ném cộng lại đủ năm bước. Giao bánh: bé bày bánh ra các đĩa, đĩa nào cũng bằng nhau (bản chất của phép nhân); từ chuyến thứ tư có lúc Mina cho biết tất cả mấy cái và bé tự chia đều (bản chất của phép chia). Mỗi bánh được một đồng một trăm won, bé đếm cách một trăm. Đổi tiền và mua sắm làm như ở Nhật Bản. Tỷ giá trong game làm tròn cho dễ đếm: một tờ một nghìn đồng đổi được một đồng một trăm won. Ngoài đời tỷ giá thay đổi mỗi ngày; cuối tháng 12 năm 2026, một nghìn đồng đổi được khoảng năm mươi mốt won.','A little tiger called Mina welcomes your child. Say hello: your child bows, hears one, two, three in Korean and puts the number of rice cakes Mina asks for on her plate, then plays yut, a Korean New Year stick game: count the sticks with the flat side up and move that many steps, with two throws adding up to five. Deliver: your child puts the same number of cupcakes on every plate (what multiplying means); from the fourth trip, Mina sometimes gives only the total and your child shares it equally (what dividing means). Each cupcake earns a 100 won coin, counted in hundreds. Changing money and shopping work as they do in Japan. The rate in the game is rounded so a child can count it: one 1,000 dong note for one 100 won coin. The real rate moves every day; in late December 2026, 1,000 dong bought about 51 won.')+' '+U('Ở nhà: cùng bé dọn bát đũa, hỏi “mỗi người hai chiếc đũa, nhà mình bốn người thì lấy mấy chiếc?”','At home: set the table together and ask “two chopsticks each for four people, how many do we need?”')];

/* Đổi tiền: ở Hàn Quốc tiêu tiền won. Một tờ 1 nghìn đồng đổi được một đồng 100 won, đổi ngược lại cũng vậy, không mất gì.
   Tỷ giá này làm tròn cho bé dễ đếm (ngoài đời khác, và đổi mỗi ngày: Góc ba mẹ có ghi). Cách chơi giống máy đổi tiền ở Nhật Bản. */
const WPK=100;   // một nghìn đồng đổi được một trăm won
// Tờ dưới 10 nghìn đổi ra toàn đồng 100 won để bé đếm từng trăm; tờ lớn đổi ra tờ 1000 won. Đổi ngược: đồng 100 ra tờ 1 nghìn, đồng 500 ra tờ 5 nghìn, tờ 1000 ra tờ 10 nghìn
const v2w=v=>v<10?Array(v).fill(100):Array(v/10).fill(1000),w2v=c=>[c/WPK];
function doi(o={}){
 cur=null;const J=KR(),F=S.fin,g=o.gift||null,back=()=>g?mua(g.k):han(),sum=a=>a.reduce((x,y)=>x+y,0),desc=(p,q)=>q-p;
 frame(1,0,back);$('.play').classList.add('trp','krl');
 // wv, wy: tiền Việt và tiền won còn trong ví; tv, ty: tiền bé đã đưa vào máy (mỗi lần máy chỉ nhận một loại)
 let wv=exSplit(F.money),wy=wonSplit(J.won),tv=[],ty=[];
 const RULE=L('Một tờ một nghìn đổi được một đồng một trăm won.','A one thousand dong note changes into a one hundred won coin.');
 $('.stage').innerHTML=`<div class="dx"><div class="dxm" id="dxm"><div class="dxh"><button class="dxs" id="rt" aria-label="${U('Bảng đổi tiền: một tờ một nghìn đổi được một đồng một trăm won','Rate board: a one thousand dong note changes into a one hundred won coin')}">${note(1,62)}${AR2}${wonPic(100,40)}</button>${g?`<span class="dxg" id="dxg" role="img" aria-label="${cap(U(g.u[0],g.u[1]))}, ${g.c} ${U('won','won')}"><i>${ic(g.k)}</i>${wtag(g.c)}</span>`:''}</div>
<div class="dxr"><div class="dxt" id="tvc"><h3 id="tvh"></h3><div class="ln" id="tv"></div><p class="tot"><b id="tvs">0</b> ${U('nghìn','thousand')}</p></div><i class="dxa" id="dxa">${DXA}</i>
<div class="dxt" id="tyc"><h3 id="tyh"></h3><div class="yl" id="ty"></div><p class="tot"><b id="tys">0</b> ${U('won','won')}</p></div></div></div>
<div class="card dxv" id="wvc"><h3>${U('Tiền Việt của bé','Your dong')}</h3><div class="ln" id="wv"></div><p class="tot"><b id="wvs">0</b> ${U('nghìn','thousand')}</p></div>
<div class="card dxy" id="wyc"><h3>${U('Tiền won của bé','Your won')}</h3><div class="yl" id="wy"></div><p class="tot"><b id="wys">0</b> ${U('won','won')}</p></div></div>`;
 const nb=(v,i,l)=>`<button class="xn" data-i="${i}" aria-label="${l}">${note(v,54)}</button>`,cb=(c,i,l)=>`<button class="yb" data-i="${i}" aria-label="${l}">${wonPic(c,c>100?44:40)}</button>`,hint=t=>`<span class="hintt">${t}</span>`;
 // Lúc bé chạm: đọc số tiền đang nằm trong máy và số tiền máy sẽ đổi ra, để bé nghe được hai số đi cùng nhau
 const count=()=>{const n=sum(tv),y=sum(ty);if(n)say(L(`${kv(n)}, ${wov(WPK*n)}`,`${ke(n)}, ${woe(WPK*n)}`),true);else if(y)say(L(`${wov(y)}, ${kv(y/WPK)}`,`${woe(y)}, ${ke(y/WPK)}`),true)};
 const mixed=k=>{snd.no();shake($('#dxm'));tell(MINA,k=='v'?L('Máy đổi từng loại tiền một. Bé bấm Đổi tiền trước, rồi mới đưa tiền won vào nhé!','The machine changes one kind of money at a time. Press Change first, then put your won in!')
  :L('Máy đổi từng loại tiền một. Bé bấm Đổi tiền trước, rồi mới đưa tiền Việt Nam vào nhé!','The machine changes one kind of money at a time. Press Change first, then put your Vietnamese money in!'))};
 const draw=()=>{const dir=tv.length?'v':ty.length?'y':'',pv=ty.flatMap(w2v),py=tv.flatMap(v2w),IN=U('Bé đưa vào','You put in'),OUT=U('Máy đổi ra','You get');
  $('#tvc').className='dxt'+(dir=='v'?' in':dir=='y'?' out':'');$('#tyc').className='dxt'+(dir=='y'?' in':dir=='v'?' out':'');$('#dxa').className='dxa '+dir;
  $('#tvh').textContent=dir=='y'?OUT:dir=='v'?IN:U('Tiền Việt','Dong');$('#tyh').textContent=dir=='v'?OUT:dir=='y'?IN:U('Tiền won','Won');
  $('#tv').className='ln'+(dir=='y'&&pv.length>9?' pile':'');$('#ty').className='yl'+(dir=='v'&&py.length>9?' pile':'');$('#wvc').classList.remove('got');$('#wyc').classList.remove('got');
  $('#tv').innerHTML=dir=='y'?pv.map(v=>note(v,38)).join(''):tv.map((v,i)=>nb(v,i,U(`Lấy lại tờ ${v} nghìn`,`Take back the ${v} thousand note`))).join('')||(wv.length?hint(U('Chạm tờ tiền của bé','Tap one of your notes')):'');
  $('#ty').innerHTML=dir=='v'?py.map(c=>wonPic(c,c>100?34:30)).join(''):ty.map((c,i)=>cb(c,i,U(`Lấy lại ${dv(c)} ${c} won`,`Take back the ${c} won ${de(c)}`))).join('')||(!wv.length&&wy.length?hint(U('Chạm đồng tiền của bé','Tap one of your coins')):'');
  $('#tvs').textContent=dir=='y'?sum(pv):sum(tv);$('#tys').textContent=dir=='v'?sum(py):sum(ty);
  $('#wv').className='ln'+(wv.length>12?' pile':'');$('#wy').className='yl'+(wy.length>12?' pile':'');
  $('#wv').innerHTML=wv.map((v,i)=>nb(v,i,U(`Đưa tờ ${v} nghìn vào máy`,`Put the ${v} thousand note in`))).join('')||hint(tv.length?U('Bé đưa hết vào máy rồi','All in the machine'):U('Bé chưa có tiền Việt','No dong here'));
  $('#wy').innerHTML=wy.map((c,i)=>cb(c,i,U(`Đưa ${dv(c)} ${c} won vào máy`,`Put the ${c} won ${de(c)} in`))).join('')||hint(ty.length?U('Bé đưa hết vào máy rồi','All in the machine'):U('Bé chưa có tiền won','No won yet'));
  $('#wvs').textContent=sum(wv);$('#wys').textContent=sum(wy);if(g)$('#dxg').classList.toggle('ok',J.won>=g.c);
  $$('#wv .xn').forEach(x=>x.onclick=()=>{if(ty.length)return mixed('y');const i=+x.dataset.i;
   if(J.won+WPK*(sum(tv)+wv[i])>WMAX){snd.no();shake($('#wyc'));return tell(MINA,L('Ví tiền won của bé đầy rồi, không đổi thêm được nữa. Bé mua quà trước nhé!','Your won purse is full, so we cannot change more. Buy a gift first!'))}
   tv.push(...wv.splice(i,1));snd.pop(tv.length);draw();count()});
  $$('#wy .yb').forEach(x=>x.onclick=()=>{if(tv.length)return mixed('v');ty.push(...wy.splice(+x.dataset.i,1));snd.pop(ty.length);draw();count()});
  $$('#tv .xn').forEach(x=>x.onclick=()=>{wv.push(...tv.splice(+x.dataset.i,1));wv.sort(desc);snd.back();draw();count()});
  $$('#ty .yb').forEach(x=>x.onclick=()=>{wy.push(...ty.splice(+x.dataset.i,1));wy.sort(desc);snd.back();draw();count()})};
 const glow=id=>{const c=$(id);c.classList.remove('got');void c.offsetWidth;c.classList.add('got')};
 // Nút đáy: đủ tiền won cho món quà bé đang muốn mua thì nút chính là Mua quà
 const foot=()=>{const enough=g&&!J.got[g.k]&&J.won>=g.c,none=!F.money&&!J.won;
  $('.foot').innerHTML=`<button class="big wt" id="bk">${g?U('Về quầy quà','Back to gifts'):U('Về','Back')}</button>`+(none?`<button class="big pk" id="dg">${U('Đi giao bánh','Go deliver')}${ic('go')}</button>`
   :`<button class="big ${enough?'wt':'pk'}" id="ok">${U('Đổi tiền','Change')}</button>${enough?`<button class="big pk" id="nx">${U('Mua quà','Buy the gift')}${ic('go')}</button>`:''}`);
  $('#bk').onclick=()=>{snd.pop(1);hush();back()};if(none)$('#dg').onclick=()=>{snd.pop(2);hush();giao()};else $('#ok').onclick=go;if(enough)$('#nx').onclick=()=>{snd.pop(2);hush();traMua(g)}};
 const go=()=>{const n=sum(tv),y=sum(ty);
  if(!n&&!y){snd.no();shake($('#dxm'));return tell(MINA,L('Máy chưa có tiền. Bé chạm vào tiền của bé để đưa vào máy trước nhé!','The machine is empty. Tap your money to put it in first!'))}
  let said;
  if(n){const got=WPK*n;F.money-=n;J.won+=got;wy=[...wy,...tv.flatMap(v2w)].sort(desc);tv=[];
   said=[`Xong rồi! ${kv(n)} đổi được ${wov(got)}. Bây giờ bé có ${wov(J.won)}.`,`Done! ${ke(n)} dong changed into ${woe(got)}. Now you have ${woe(J.won)}.`]}
  else{const got=y/WPK;J.won-=y;F.money+=got;wv=[...wv,...ty.flatMap(w2v)].sort(desc);ty=[];
   said=[`Xong rồi! ${wov(y)} đổi được ${kv(got)}. Bây giờ bé có ${kv(F.money)}.`,`Done! ${woe(y)} changed into ${ke(got)} dong. Now you have ${ke(F.money)} dong.`]}
  // một lần đổi sửa cả tiền của tiệm lẫn tiền won: hai phần lưu cùng mang một mốc giờ
  S.fin.at=S.trip.at=Date.now();Store.save();draw();glow(n?'#wyc':'#wvc');
  const enough=g&&!J.got[g.k]&&J.won>=g.c;
  if(g&&!J.got[g.k]){const[v,e]=g.u;said=enough?[`${said[0]} Đủ tiền mua ${v} rồi!`,`${said[1]} That is enough for the ${e}!`]:[`${said[0]} Còn thiếu ${wov(g.c-J.won)} nữa mới mua được ${v}.`,`${said[1]} You need ${woe(g.c-J.won)} more for the ${e}.`]}
  if(enough){snd.win();confetti()}else snd.good();
  tell(MINA,L(said[0],said[1]),1);foot()};
 draw();foot();fit(matchMedia('(max-width:560px)').matches?1:1.3);
 $('#rt').onclick=()=>{snd.pop(3);tell(MINA,L('Một tờ một nghìn đổi được một đồng một trăm won. Một đồng một trăm won cũng đổi lại được một tờ một nghìn.','A one thousand dong note changes into a one hundred won coin. A one hundred won coin changes back into a one thousand dong note.'))};
 const[v,e]=g?g.u:[];
 tell(MINA,!F.money&&!J.won?L('Bé chưa có tiền để đổi. Bé giao bánh cho Mina để nhận tiền won nhé!','You have no money to change yet. Deliver cupcakes to Mina to earn won!')
  :!F.money?L('Bé hết tiền Việt Nam rồi. Tiền won cũng đổi lại được: một đồng một trăm won đổi được một tờ một nghìn.','You have no Vietnamese money left. Won can be changed back too: a one hundred won coin changes into a one thousand dong note.')
  :g&&J.won<g.c?L(`Bé còn thiếu ${wov(g.c-J.won)} để mua ${v}. ${VI(RULE)} Bé chạm vào tờ tiền nhé!`,`You need ${woe(g.c-J.won)} more for the ${e}. ${EN(RULE)} Tap a note!`)
  :L(`Ở Hàn Quốc mua đồ bằng tiền won. ${VI(RULE)} Bé chạm vào tờ tiền để đưa vào máy nhé!`,`In Korea we pay with won. ${EN(RULE)} Tap a note to put it in the machine!`))}

/* Mua sắm: quầy quà Hàn Quốc. Bé chọn món, rồi chạm từng đồng tiền để trả vừa đúng giá. Trả thiếu hay trả dư thì Mina nhắc, bé lấy lại được. */
function mua(pick){
 cur=null;const J=KR();frame(1,0,han);$('.play').classList.add('trp','krl');let sel=pick?QUA.find(g=>g.k==pick):null;
 const draw=()=>{$('.stage').innerHTML=`<div class="ms"><div class="msg">${QUA.map(g=>`<button class="mg ${J.got[g.k]?'has':''}${sel==g?' on':''}" data-k="${g.k}" aria-label="${cap(U(g.u[0],g.u[1]))}, ${g.c} ${U('won','won')}${J.got[g.k]?U(', bé đã có',', you have it'):''}"><i>${ic(g.k)}</i><b>${cap(U(g.u[0],g.u[1]))}</b>${J.got[g.k]?`<em>${ic('ok')}${U('Đã có','Yours')}</em>`:wtag(g.c)}</button>`).join('')}</div>
<div class="card jpy"><h3>${U('Tiền won của bé','Your won')}</h3><div class="yl${wonSplit(J.won).length>10?' pile':''}">${wonHtml(J.won,36)}</div><p class="tot"><b>${J.won}</b> ${U('won','won')}</p></div></div>`;
  $$('.mg').forEach(x=>x.onclick=()=>choose_(QUA.find(g=>g.k==x.dataset.k),x));fit(1.3)};
 // Thiếu tiền won thì có hai cách: đổi tiền Việt ở máy đổi tiền (khi bé có tiền Việt), hoặc đi giao bánh
 const foot=()=>{const ok=sel&&!J.got[sel.k]&&J.won>=sel.c,need=sel&&!J.got[sel.k]&&J.won<sel.c,ex=need&&S.fin.money>0;
  $('.foot').innerHTML=`<button class="big wt" id="bk">${U('Về','Back')}</button>${ok?`<button class="big pk" id="by">${U('Mua món này','Buy this')}${ic('go')}</button>`:ex?`<button class="big pk" id="dx">${U('Đổi tiền','Change money')}</button><button class="big pk" id="dg">${U('Giao bánh','Deliver')}</button>`:need?`<button class="big pk" id="dg">${U('Đi giao bánh','Go deliver')}${ic('go')}</button>`:''}`;
  $('#bk').onclick=()=>{snd.pop(1);hush();han()};if(ok)$('#by').onclick=()=>{snd.pop(2);hush();traMua(sel)};if(need)$('#dg').onclick=()=>{snd.pop(2);hush();giao()};if(ex)$('#dx').onclick=()=>{snd.pop(2);hush();doi({gift:sel})}};
 const choose_=(g,el)=>{sel=g;draw();foot();const[v,e]=g.u;
  if(J.got[g.k]){snd.back();return tell(MINA,L(`Bé có ${v} rồi. ${g.say[0]}`,`You already have the ${e}. ${g.say[1]}`))}
  if(J.won<g.c){snd.no();shake($('.jpy'));return tell(MINA,L(`${cap(v)}, ${wov(g.c)}. ${J.won?`Bé có ${wov(J.won)}, còn thiếu ${wov(g.c-J.won)}`:'Bé chưa có tiền won'}. ${S.fin.money>0?'Bé đổi tiền ở máy đổi tiền, hoặc giao bánh cho Mina để có thêm tiền won nhé!':'Giao bánh cho Mina để có thêm tiền won nhé!'}`,`The ${e} is ${woe(g.c)}. ${J.won?`You have ${woe(J.won)}, so you need ${woe(g.c-J.won)} more`:'You have no won yet'}. ${S.fin.money>0?'Change money at the machine, or deliver cupcakes to earn more won!':'Deliver cupcakes to earn more won!'}`))}
  snd.pop(3);tell(MINA,L(`${cap(v)}, ${wov(g.c)}. ${g.say[0]}`,`The ${e} is ${woe(g.c)}. ${g.say[1]}`))};
 draw();foot();
 if(!sel)tell(MINA,QUA.every(g=>J.got[g.k])?L('Bé mua đủ bốn món quà rồi! Giỏi quá!','You have bought all four gifts! Well done!'):L('Đây là quầy quà Hàn Quốc. Bé chạm vào món bé thích để nghe kể nhé!','This is the Korean gift stall. Tap a gift you like to hear about it!'))}
// Trả tiền won vừa đúng giá: chạm đồng tiền trong ví để đưa, chạm đồng đã đưa để lấy lại
function traMua(g){
 const J=KR(),wl=wonSplit(J.won),gv=[],[v,e]=g.u,sum=()=>gv.reduce((x,y)=>x+y,0);let lock=false;
 frame(1,0,()=>mua(g.k));$('.play').classList.add('trp','krl');
 $('.stage').innerHTML=`<div class="mp"><div class="card mpi"><i>${ic(g.k)}</i><b>${cap(U(v,e))}</b>${wtag(g.c)}</div>
<div class="mpw"><div class="card mpg" id="gvc"><h3>${U('Bé trả','You pay')}</h3><div class="yl" id="gv"></div><p class="tot"><b id="gs">0</b> ${U('won','won')}</p></div><div class="card jpy"><h3>${U('Tiền won của bé','Your won')}</h3><div class="yl" id="wl"></div></div></div></div>`;
 const draw=()=>{$('#gv').innerHTML=gv.map((c,i)=>`<button class="yb" data-i="${i}" aria-label="${U(`Lấy lại ${dv(c)} ${c} won`,`Take back the ${c} won ${de(c)}`)}">${wonPic(c,c>100?48:44)}</button>`).join('')||`<span class="hintt">${U('Chạm đồng tiền để trả','Tap a coin to pay')}</span>`;
  $('#wl').innerHTML=wl.map((c,i)=>`<button class="yb" data-i="${i}" aria-label="${U(`Đưa ${dv(c)} ${c} won`,`Pay with the ${c} won ${de(c)}`)}">${wonPic(c,c>100?48:44)}</button>`).join('')||`<span class="hintt">${U('Bé đưa hết tiền rồi','All your coins are out')}</span>`;
  $('#gs').textContent=sum();
  $$('#wl button').forEach(x=>x.onclick=()=>{if(lock)return;gv.push(...wl.splice(+x.dataset.i,1));snd.pop(gv.length);draw();say(wnum(sum()),true)});
  $$('#gv button').forEach(x=>x.onclick=()=>{if(lock)return;wl.push(...gv.splice(+x.dataset.i,1));wl.sort((p,q)=>q-p);snd.back();draw();say(wnum(sum()),true)})};
 draw();fit(1.4);
 tell(MINA,L(`${cap(v)} giá ${wov(g.c)}. Bé chạm vào từng đồng tiền để trả cho vừa đủ ${wov(g.c)} nhé!`,`The ${e} costs ${woe(g.c)}. Tap your coins one by one to pay exactly ${woe(g.c)}!`));
 $('.foot').innerHTML=`<button class="big wt" id="bk">${U('Chọn món khác','Pick another')}</button><button class="big pk" id="ok">${U('Trả tiền','Pay')}${ic('go')}</button>`;
 $('#bk').onclick=()=>{snd.pop(1);hush();mua(g.k)};
 $('#ok').onclick=()=>{if(lock)return;const s=sum();
  if(s==g.c){lock=true;J.won-=g.c;J.got[g.k]=true;tripSave();snd.win();confetti();$('#gvc').classList.add('paid');
   tell(MINA,L(`Cam-sa-ham-ni-đa! Vừa đủ ${wov(g.c)}. ${cap(v)} là của bé rồi! ${J.won?`Bé còn ${wov(J.won)}.`:'Bé tiêu vừa hết tiền won.'}`,`Gamsahamnida! Exactly ${woe(g.c)}. The ${e} is yours! ${J.won?`You have ${woe(J.won)} left.`:'You have spent all your won.'}`),1);
   $('.foot').innerHTML=`<button class="big wt" id="mo">${U('Mua nữa','Buy more')}</button><button class="big pk" id="nx">${U('Xong','Done')}${ic('go')}</button>`;
   $('#mo').onclick=()=>{snd.pop(2);hush();mua()};$('#nx').onclick=()=>{snd.pop(2);hush();han()};return}
  snd.no();shake($('#gvc'));
  tell(MINA,!s?L('Bé chạm vào đồng tiền trong ví để trả nhé!','Tap a coin in your purse to pay!')
   :s<g.c?L(`Bé đưa ${wov(s)}, còn thiếu ${wov(g.c-s)} nữa mới đủ ${wov(g.c)}. Bé đưa thêm nhé!`,`You gave ${woe(s)}. We need ${woe(g.c-s)} more to make ${woe(g.c)}. Please add more!`)
   :L(`Bé đưa ${wov(s)}, dư ${wov(s-g.c)} rồi. ${cap(v)} giá ${wov(g.c)} thôi. Bé chạm vào đồng tiền đã đưa để lấy bớt lại nhé!`,`You gave ${woe(s)}, and that is ${woe(s-g.c)} too much. The ${e} costs ${woe(g.c)}. Tap a coin you gave to take it back!`))}}

// Đăng ký với game: vào màn Hàn Quốc, trường lưu S.trip.kr, mục ở Góc ba mẹ
nuoc('kr',{go:han,fresh,clean,pc});
})();
