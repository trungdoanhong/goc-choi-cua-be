// Nước Anh: bạn chó corgi Poppy đón bé. Bốn việc như ở Nhật Bản: làm quen, giao bánh, đổi tiền, mua sắm.
// Nạp sau trip.js (dùng chung cờ, máy bay, máy đổi tiền, khung thẻ và các lớp CSS của phần Nhật Bản); phần CSS riêng ở trip-uk.css. Cả file nằm trong một hàm chạy ngay (khối { } trần vẫn để hàm tràn ra toàn cục), chỉ đăng ký ra ngoài qua nuoc() và PALX.
// Tiền ở đây là bảng Anh. Khác với tiền yên, một bảng to hơn một nghìn đồng: gom đủ 5 nghìn mới đổi được 1 bảng, nên bé tập gom nhóm năm.

(()=>{
const POPPY='gb';let poppy3=()=>{};
/* Hình phẳng (dùng khi máy không vẽ được 3D) */
Object.assign(ITEM,{
 gb_bigben:()=>`<rect x="-9" y="-6" width="18" height="28" fill="#f0c274"/><rect x="3" y="-6" width="6" height="28" fill="#d99f4a"/><path d="M-4 0V20M1 0V20" stroke="#d99f4a" stroke-width="1.500"/><rect x="-11" y="-13" width="22" height="15" rx="1.500" fill="#f7d596"/><circle cy="-5.500" r="6" fill="#fff" stroke="#4a3526" stroke-width="1.500"/><path d="M0-5.500V-9.500M0-5.500L2.800-4" stroke="#4a3526" stroke-width="1.400" stroke-linecap="round"/><path d="M-11-13L0-23 11-13Z" fill="#3f9c8c"/><path d="M0-23L11-13H4Z" fill="#2c7a6d"/><circle cy="-23" r="1.500" fill="#ffc500"/><rect x="-12" y="19" width="24" height="4" rx="1" fill="#c98f3e"/>`,
 gb_bus2:()=>`<rect x="-21" y="-17" width="42" height="33" rx="5" fill="#f0263c"/><path d="M14-17H16A5 5 0 0121-12V16H14Z" fill="#c3102a"/><g fill="#c9ecff"><rect x="-17" y="-13" width="8" height="8" rx="1.500"/><rect x="-7" y="-13" width="8" height="8" rx="1.500"/><rect x="3" y="-13" width="8" height="8" rx="1.500"/><rect x="-17" y="1" width="8" height="8" rx="1.500"/><rect x="-7" y="1" width="8" height="8" rx="1.500"/></g><rect x="3" y="1" width="8" height="15" rx="1.500" fill="#ffe9a8"/><rect x="-21" y="-3" width="42" height="2.500" fill="#ffd648"/><circle cx="-11" cy="17" r="5" fill="#4a3526"/><circle cx="-11" cy="17" r="2" fill="#e7eef3"/><circle cx="13" cy="17" r="5" fill="#4a3526"/><circle cx="13" cy="17" r="2" fill="#e7eef3"/>`,
 gb_brolly:()=>`<path d="M0-10V15A5 5 0 01-10 15" fill="none" stroke="#a66d37" stroke-width="3.500" stroke-linecap="round"/><path d="M0-22V-17" stroke="#4a3526" stroke-width="3" stroke-linecap="round"/><path d="M-22 3C-22-11-12-19 0-19S22-11 22 3Q16.500-2 11 3 5.500-2 0 3-5.500-2-11 3-16.500-2-22 3Z" fill="#2f7fe6"/><path d="M-11 3C-11-8-6-16 0-19 6-16 11-8 11 3 5.500-2 0 3 0 3S-5.500-2-11 3Z" fill="#fff"/><path d="M-4 1C-4-9-2-15 0-19 2-15 4-9 4 1Q2 1 0 3-2 1-4 1Z" fill="#f0263c"/>`,
 gb_teapot:()=>`<path d="M13-3C22-9 22 13 11 11" fill="none" stroke="#2f97dd" stroke-width="4"/><path d="M-13 9C-19 7-18-5-23-7L-18-10C-12-8-14 0-9 1Z" fill="#5fbdf2"/><ellipse cy="5" rx="15" ry="13" fill="#5fbdf2"/><path d="M5-7.500C13-5 15 1 15 5 15 13 9 18 0 18 8 14 11 3 5-7.500Z" fill="#2f97dd"/><path d="M-9-6Q0-14 9-6 0-2-9-6Z" fill="#fff"/><circle cy="-13" r="3" fill="#f55f8a"/><g fill="#f55f8a"><circle cx="-4" cy="3" r="2.600"/><circle cy="0" r="2.600"/><circle cx="4" cy="3" r="2.600"/><circle cx="-2.500" cy="7.500" r="2.600"/><circle cx="2.500" cy="7.500" r="2.600"/></g><circle cy="4.500" r="2.300" fill="#ffd648"/><rect x="-8" y="17" width="16" height="4" rx="2" fill="#2f97dd"/>`,
 gb_guard:()=>`<rect x="-8" y="13" width="7" height="8" rx="1.500" fill="#33405e"/><rect x="1" y="13" width="7" height="8" rx="1.500" fill="#33405e"/><path d="M-10 0H10L11 14H-11Z" fill="#f0263c"/><path d="M4 0H10L11 14H4Z" fill="#c3102a"/><rect x="-11" y="8" width="22" height="3" fill="#fff"/><g fill="#ffd648"><circle cy="3" r="1.300"/><circle cy="6" r="1.300"/><circle cy="13" r="1.300"/></g><rect x="-8" y="-9" width="16" height="11" rx="5" fill="#ffe0bf"/><path d="M-11-5C-12-18-7-24 0-24S12-18 11-5Q0-10-11-5Z" fill="#3b3038"/><circle cx="-3.200" cy="-3.500" r="1.300" fill="#4a3526"/><circle cx="3.200" cy="-3.500" r="1.300" fill="#4a3526"/><path d="M-2.500-.8Q0 1.200 2.500-.8" fill="none" stroke="#4a3526" stroke-width="1.300" stroke-linecap="round"/>`,
 gb_pcrown:()=>`<path d="M-20 14V-6L-13-14-7-6 0-16 7-6 13-14 20-6V14Q0 20-20 14Z" fill="#a66cf0"/><path d="M7-6L13-14 20-6V14Q14 16 7 16.800Z" fill="#8246dc"/><path d="M-20 7Q0 13 20 7V14Q0 20-20 14Z" fill="#ffd648"/><g fill="#fff"><circle cx="-11" cy="1" r="2.200"/><circle cy="2.500" r="2.200"/><circle cx="11" cy="1" r="2.200"/></g>`
});

/* Mô hình 3D ít mặt */
if(typeof M!='undefined'){
 const two=f=>{f(-1);f(1)};
 // Tháp đồng hồ ở Luân Đôn, bốn mặt có đồng hồ
 M.gb_bigben=B=>{const w='#f3c983',w2='#fbe2b0';
  B.box(.74,.14,.74,'#cf9a4c',0,0,0);B.box(.6,1.7,.6,w,0,.14,0,{c2:w2});
  for(const r of[0,90,180,270])B.g(0,0,0,{r:[0,r,0]},()=>{for(const x of[-.2,0,.2])B.box(.05,1.45,.03,'#dba65a',x,.24,.3,q0)});
  B.box(.74,.08,.74,'#cf9a4c',0,1.82,0);B.box(.7,.66,.7,w,0,1.9,0,{c2:w2});
  for(const r of[0,90,180,270])B.g(0,2.23,0,{r:[0,r,0]},()=>{B.cyl(.29,.29,.03,'#4a3526',0,0,.35,{r:[90,0,0],n:18,...q0});B.cyl(.25,.25,.03,'#ffffff',0,0,.362,{r:[90,0,0],n:18,...q0});
   B.box(.035,.2,.02,'#4a3526',0,0,.4,q0);B.g(0,0,.4,{r:[0,0,-90]},()=>B.box(.045,.14,.02,'#4a3526',0,0,0,q0))});
  B.box(.82,.08,.82,'#cf9a4c',0,2.56,0);B.cone(.56,.72,'#3f9c8c',0,2.64,0,{n:4,r:[0,45,0],c2:'#6cc9b6'});B.cyl(.02,.02,.2,P.gold,0,3.32,0,{n:5});B.ball(.055,P.gold,0,3.54,0,{n:[8,6]})};
 M.gb_bigben.view={yaw:20,pitch:8};
 // Xe buýt hai tầng màu đỏ, đầu xe quay về +x
 M.gb_bus2=B=>{const r='#f0263c',r2='#ff5a66',gl='#c9ecff';B.g(0,.16,0,()=>{B.box(1.5,1.12,.66,r,0,0,0,{c2:r2});B.box(1.42,.06,.58,'#ffffff',0,1.12,0);B.box(1.53,.07,.69,'#ffd648',0,.55,0,q0);
  two(d=>{for(let i=0;i<4;i++)B.box(.26,.28,.02,gl,-.51+i*.34,.73,d*.335,q0);for(let i=0;i<3;i++)B.box(.26,.28,.02,gl,-.51+i*.34,.17,d*.335,q0);B.box(.22,.44,.02,'#ffe9a8',.51,.04,d*.335,q0);
   B.ball(.05,'#fff3b8',.76,.14,d*.22,{n:[6,5],...q0});for(const x of[-.46,.44]){B.cyl(.17,.17,.08,P.ink,x,-.02,d*.3+(d<0?-.06:-.02),{r:[90,0,0],n:12});B.cyl(.08,.08,.02,'#e7eef3',x,-.02,d*.38-(d<0?.02:0),{r:[90,0,0],n:10,...q0})}});
  B.box(.02,.3,.54,gl,.755,.73,0,q0);B.box(.02,.26,.54,gl,.755,.24,0,q0)})};
 M.gb_bus2.view={yaw:28,pitch:14};
 // Buồng điện thoại đỏ (chỉ có trong cảnh)
 M.gb_telbox=B=>{const r='#e8203f';B.box(.56,.08,.56,'#c3102a',0,0,0);B.box(.5,1.1,.5,r,0,.08,0,{c2:'#ff5a66'});for(const a of[0,90,180,270])B.g(0,0,0,{r:[0,a,0]},()=>{for(let i=0;i<3;i++)two(d=>B.box(.15,.22,.02,'#dff4ff',d*.095,.22+i*.27,.25,q0));B.box(.36,.09,.02,'#fffcf3',0,1.05,.252,q0)});B.box(.58,.08,.58,r,0,1.18,0);B.ball(.3,r,0,1.24,0,{s:[1,.35,1],n:[12,6],c2:'#ff5a66'})};
 // Ô đang mở, ba màu cờ Anh
 M.gb_brolly=B=>B.g(0,.06,0,{r:[0,0,-14]},()=>{for(let i=0;i<8;i++){const a0=i*45/57.3,a1=(i+1)*45/57.3,c=['#2f7fe6','#ffffff','#f0263c','#ffffff'][i%4];B.cyl(.03,.72,.36,c,0,.84,0,{n:2,a0:i*45,arc:45,open:true,flat:true,c2:c,g:.06});B.cyl(.72,.66,.05,c,0,.79,0,{n:2,a0:i*45,arc:45,open:true,flat:true,...q0});}
  B.cone(.72,.34,'#cfe3fa',0,.8,0,{n:8,r:[0,0,0],s:[.96,1,.96],...q0});B.cyl(.03,.03,1.06,'#a66d37',0,.14,0,{n:6});B.tor(.1,.03,'#a66d37',-.1,.14,0,{arc:180,r:[0,0,180],n:[6,10]});B.cyl(.02,.025,.12,P.ink,0,1.18,0,{n:5})});
 M.gb_brolly.view={yaw:12,pitch:14};
 // Ấm trà sứ xanh, bông hoa hồng ở thân ấm
 M.gb_teapot=B=>{const c='#5fbdf2',c2='#a4dcfa',d='#2f97dd';B.cyl(.24,.28,.07,d,0,0,0,{n:14});B.ball(.46,c,0,.46,0,{s:[1,.88,1],n:[16,10],c2});
  B.tube([[.38,.34,0],[.58,.42,0],[.64,.62,0],[.8,.76,0]],.075,c,{n:[8,7],c2});B.tor(.2,.045,d,-.5,.48,0,{n:[6,16],s:[1,1.15,1]});B.ball(.3,'#fffcf3',0,.78,0,{s:[1,.42,1],n:[14,8]});B.ball(.075,'#f55f8a',0,.94,0,{n:[8,6]});
  for(let i=0;i<5;i++){const a=i*72/57.3;B.ball(.06,'#f55f8a',Math.sin(a)*.09,.47+Math.cos(a)*.09,.45,{s:[1,1,.35],n:[7,5],...q0})}B.ball(.05,'#ffd648',0,.47,.47,{s:[1,1,.4],n:[7,5],...q0});two(k=>B.g(k*.21,.4,.41,{r:[0,k*26,k*-30]},()=>B.ball(.06,'#78c552',0,0,0,{s:[1.4,.6,.3],n:[7,5],...q0})))};
 M.gb_teapot.view={yaw:-14,pitch:14};
 // Chú lính gác đồ chơi: áo đỏ, mũ lông đen cao
 M.gb_guard=B=>{two(d=>{B.cyl(.11,.11,.34,'#33405e',d*.14,.04,0,{n:8});B.ball(.13,P.ink,d*.14,.06,.05,{s:[1,.5,1.3],n:[8,5]});B.g(d*.33,.76,0,{r:[0,0,d*10]},()=>{B.cyl(.08,.09,.36,'#f0263c',0,-.36,0,{n:8});B.ball(.085,'#ffffff',0,-.4,0,{n:[7,5]})})});
  B.cyl(.24,.3,.46,'#f0263c',0,.36,0,{n:12,c2:'#ff5a66'});B.cyl(.292,.298,.07,'#ffffff',0,.44,0,{n:12,...q0});for(const y of[.58,.68,.78])B.ball(.028,'#ffc500',0,y,.265,{n:[6,4],...q0});
  B.ball(.25,'#ffe3c2',0,1.02,0,{n:[12,8],c2:'#fff1e0'});B.ball(.29,'#3b3038',0,1.32,-.03,{s:[1,1.12,1],n:[12,9],c2:'#5d4c56'});B.tor(.235,.016,'#ffc500',0,1.04,.02,{arc:180,r:[0,0,180],n:[4,14],...q0});
  two(d=>{B.ball(.028,P.ink,d*.09,1.02,.235,{n:[6,5],...q0});B.ball(.04,'#ff93a4',d*.15,.95,.2,{s:[1,.7,.3],n:[6,5],...q0})});B.tor(.045,.013,P.ink,0,.95,.24,{arc:180,r:[0,0,180],n:[4,8],...q0})};
 M.gb_guard.view={yaw:10,pitch:8};
 // Vương miện giấy tím
 M.gb_pcrown=B=>B.g(0,0,0,{r:[6,0,0]},()=>{B.cyl(.5,.5,.36,'#a66cf0',0,.04,0,{n:20,open:true,c2:'#c39bff'});B.cyl(.485,.485,.36,'#8246dc',0,.04,0,{n:20,s:[-1,1,1],open:true});
  for(let i=0;i<8;i++)B.g(0,.4,0,{r:[0,i*45,0]},()=>{B.ext([[-.19,-.02],[.19,-.02],[0,.3]],.03,'#a66cf0',0,0,.47,{c2:'#c39bff'});B.ball(.045,'#ffd648',0,.31,.47,{n:[7,5],...q0});B.ball(.04,'#ffffff',0,-.08,.5,{s:[1,1,.4],n:[7,5],...q0})});B.cyl(.512,.512,.1,'#ffd648',0,.04,0,{n:20,open:true,...q0})});
 M.gb_pcrown.view={yaw:10,pitch:20};
 // Bạn Poppy: chó corgi lông cam, trán và mõm trắng, tai to dựng, khăn xanh ở cổ
 poppy3=(B,mood=0)=>{const a='#f59a45',a2='#ffc182',w='#fffaf2',ink=P.ink;
  B.ball(.5,a,0,.5,0,{s:[1.07,.92,.97],n:[18,12],c2:a2,g:.07});
  two(d=>B.g(d*.31,.78,-.02,{r:[0,0,-d*18]},()=>{B.lathe([[0,-.06],[.2,-.02],[.22,.12],[.18,.28],[.1,.42],[.04,.475],[0,.485]],a,0,0,0,{s:[1,1,.5],n:12,c2:a2});B.lathe([[0,0],[.12,.02],[.135,.12],[.1,.25],[.04,.35],[0,.365]],'#ffb9b4',0,.02,.06,{s:[1,1,.45],n:10,...q0})}));
  B.ball(.13,w,0,.74,.345,{s:[.75,1.6,.55],n:[10,8],...q0});B.ball(.24,w,0,.36,.33,{s:[1.35,.8,.75],n:[14,9],g:.04});
  two(d=>B.g(d*.21,.57,.44,{r:[0,d*22,0]},()=>{if(mood==1)B.tor(.07,.024,ink,0,-.02,.03,{...q0,arc:180,n:[5,8]});else{B.ball(.062,ink,0,0,0,{...q0,s:[1,1.12,.55],n:[8,6]});B.ball(.022,'#ffffff',-.02,.026,.03,{...q0,n:[6,4]});if(mood==2)B.g(0,.13,.02,{r:[0,0,-d*24]},()=>B.ball(.07,ink,0,0,0,{...q0,s:[1,.24,.3],n:[8,4]}))}}));
  two(d=>B.g(d*.4,.4,.3,{r:[0,d*52,0]},()=>B.ball(.07,'#ff93a4',0,0,0,{...q0,s:[1,.7,.3],n:[8,6]})));B.ball(.062,ink,0,.45,.51,{...q0,s:[1.25,.85,.6],n:[8,6]});
  if(mood==1){B.cyl(.09,.09,.03,'#c70031',0,.34,.495,{...q0,arc:180,a0:-90,r:[90,0,0],n:10});B.ball(.045,'#ff8fa6',0,.285,.52,{...q0,s:[1,.8,.4],n:[8,5]})}else B.tor(.07,.022,ink,0,mood==2?.27:.36,.5,{...q0,arc:180,r:[0,0,mood==2?0:180],n:[5,10]});
  B.tor(.4,.055,'#2f7fe6',0,.12,.02,{r:[90,0,0],n:[6,20],s:[1.04,.95,1]});B.g(.14,.12,.4,{r:[0,14,-14]},()=>{B.ext([[-.1,.03],[.1,.03],[.07,-.2],[-.07,-.2]],.04,'#2f7fe6',0,0,0,{c2:'#6fb0ff'});B.box(.17,.03,.05,'#ffffff',0,-.13,0,q0);B.box(.15,.03,.05,'#f0263c',0,-.18,0,q0)})};
}
const poppySvg=(mood=0,c='')=>{const a='#f59a45',d='#dd8130',w='#fffaf2',two=f=>f(-1)+f(1),eye=two(s=>mood==1?`<path d="M${60+s*20-6} 72Q${60+s*20} 63 ${60+s*20+6} 72" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`:`<circle cx="${60+s*20}" cy="70" r="5" fill="${INK}"/><circle cx="${60+s*20-1.5}" cy="68.500" r="1.800" fill="#fff"/>`);
 return`<svg viewBox="0 -6 120 126" class="${c}" aria-hidden="true">${two(s=>`<path d="M${60+s*10} 40C${60+s*18} 8 ${60+s*36}-4 ${60+s*41} 6 ${60+s*47} 22 ${60+s*45} 44 ${60+s*42} 58Z" fill="${a}"/><path d="M${60+s*22} 38C${60+s*26} 20 ${60+s*34} 10 ${60+s*37} 16 ${60+s*40} 28 ${60+s*38} 42 ${60+s*36} 50Z" fill="#ffc9c2"/>`)}<path d="M60 32C92 32 106 52 106 76S90 116 60 116 14 100 14 76 28 32 60 32Z" fill="${a}"/><path d="M84 38C100 46 106 60 106 76 106 100 90 116 60 116 96 104 98 66 84 38Z" fill="${d}"/><path d="M60 33C67 33 67 56 68 70 84 74 90 84 84 96 78 107 68 108 60 108S42 107 36 96C30 84 36 74 52 70 53 56 53 33 60 33Z" fill="${w}"/>${eye}${mood==2?two(s=>`<path d="M${60+s*12} 57L${60+s*26} 62" stroke="${INK}" stroke-width="3.500" stroke-linecap="round"/>`):''}<ellipse cx="27" cy="86" rx="7" ry="5" fill="#ff93a4" opacity=".7"/><ellipse cx="93" cy="86" rx="7" ry="5" fill="#ff93a4" opacity=".7"/><ellipse cx="60" cy="80" rx="7" ry="5" fill="${INK}"/>${mood==1?`<path d="M51 89H69Q68 101 60 101T51 89Z" fill="#d10038"/>`:`<path d="M53 ${mood==2?96:89}Q60 ${mood==2?89:95} 67 ${mood==2?96:89}" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>`}<path d="M24 104Q60 126 96 104L92 114Q60 130 28 114Z" fill="#2f7fe6"/></svg>`};
PALX.gb={svg:poppySvg,m3:poppy3,name:['Poppy','Poppy']};

// Cảnh nước Anh: tháp đồng hồ, xe buýt hai tầng, buồng điện thoại đỏ
const ukTree=(B,s=1)=>B.g(0,0,0,{s},()=>{B.cyl(.08,.12,.6,'#8a5a3c',0,0,0,{n:6});for(const[r,x,y,z,c]of[[.48,0,1,0,'#78c552'],[.34,.34,.82,.1,'#9bdc6c'],[.32,-.34,.86,-.05,'#5fb53a']])B.ico(r,c,x,y,z,{d:1,noise:.1,g:.16})});
const ukScene=()=>(has3()&&pic3(W3.url('ukscene',()=>W3.make(B=>{B.cyl(3.1,3,.3,'#c69c64',0,-.3,0,{n:28,s:[1,1,.62],c2:'#a9e27c',g:0,j:0});B.box(5.3,.03,.8,'#b9c4cf',.05,0,.72,q0);for(let i=0;i<6;i++)B.box(.4,.01,.06,'#ffffff',-2.1+i*.85,.03,.72,q0);
  B.use(M.gb_bigben,-1.15,0,-.45,{s:.92,r:[0,12,0]});B.use(M.gb_bus2,.72,.03,.68,{s:1.15});B.use(M.gb_telbox,2.05,0,-.35,{s:.95,r:[0,-12,0]});B.use(ukTree,-2.3,0,-.1,null,1);B.use(ukTree,1.15,0,-.95,null,1.15);B.use(ukTree,.1,0,-1.1,null,.9);
  for(const[x,z,c]of[[-1.6,1.4,'#f55f8a'],[-1.2,1.55,'#ffffff'],[1.5,1.45,'#ffd648'],[.3,1.6,'#f55f8a']])B.ball(.06,c,x,.05,z,{n:[6,5]})}),{px:640,yaw:6,pitch:14,pad:.01,shadow:false}),'jpsc'))
 ||`<svg class="jpsc" viewBox="0 0 240 130" aria-hidden="true"><ellipse cx="120" cy="112" rx="116" ry="17" fill="#a9e27c"/><rect x="14" y="106" width="212" height="13" rx="6" fill="#b9c4cf"/><g transform="translate(68 64) scale(2.200)">${ITEM.gb_bigben()}</g><g transform="translate(150 84) scale(1.700)">${ITEM.gb_bus2()}</g>${[[24,90,18],[212,88,20]].map(([x,y,r])=>`<rect x="${x-3}" y="${y}" width="6" height="22" rx="2" fill="#8a5a3c"/><circle cx="${x}" cy="${y-6}" r="${r}" fill="#78c552"/><circle cx="${x-r*.6}" cy="${y+3}" r="${r*.6}" fill="#9bdc6c"/>`).join('')}</svg>`;

/* Trường lưu và tiền bảng */
const ukFresh=()=>({pound:0,del:0,meet:0,got:{}}),UK=()=>S.trip.gb||(S.trip.gb=ukFresh());
const UKMAX=99;
const ukv=v=>`${ch(v)} bảng`,uke=v=>E(v,'pound');
const ukTag=v=>`<span class="ytag" aria-label="${U(`Giá ${v} bảng`,`Price £${v}`)}">${LANG=='en'?`<b>£${v}</b>`:`<b>${v}</b> bảng`}</span>`,ukUnit=()=>U('bảng','pounds'),ukSum=v=>(LANG=='en'?'£':'')+v,ukU=()=>LANG=='en'?'':'bảng';
// Tiền đồ chơi, không chép tiền thật: đồng 1 bảng mười hai cạnh, đồng 2 bảng tròn và to hơn, tờ 5 và 10 bảng
const ukCoin=(v,w=42)=>{const lab=U(`${v} bảng`,`${v} ${v>1?'pounds':'pound'}`),tx_=(y,s,t)=>`<text y="${y}" text-anchor="middle" font-size="${s}" font-weight="800" fill="#4a3526" font-family="Baloo 2">${t}</text>`;
 if(v>=5){const[c,d]=v>5?['#ffc48a','#d9772b']:['#a8ecd9','#1f9c86'];return`<svg class="yc" viewBox="-40 -22 80 44" style="width:${Math.round(w*1.5)}px" role="img" aria-label="${lab}"><rect x="-39" y="-21" width="78" height="42" rx="6" fill="${d}"/><rect x="-36.500" y="-18.500" width="73" height="37" rx="4" fill="${c}"/><circle cx="-21" r="10" fill="#fff" opacity=".75"/><g transform="translate(-21 0) scale(.42)">${ITEM.gb_bigben()}</g><g transform="translate(11 0)">${tx_(4,22,v)}${tx_(14.500,9,U('bảng','pounds'))}</g></svg>`}
 const p=Array.from({length:12},(_,i)=>{const a=(i+.5)*Math.PI/6;return[Math.cos(a),Math.sin(a)]}),poly=(r,f)=>v==1?`<polygon points="${p.map(([x,y])=>`${(x*r).toFixed(1)},${(y*r).toFixed(1)}`).join(' ')}" fill="${f}" stroke="${f}" stroke-width="1" stroke-linejoin="round"/>`:`<circle r="${r}" fill="${f}"/>`;
 return`<svg class="yc" viewBox="-25 -25 50 50" style="width:${v>1?Math.round(w*1.16):w}px" role="img" aria-label="${lab}">${poly(24,'#c98a12')}${poly(21.5,'#ffcf4a')}<circle r="15.500" fill="${v>1?'#e2eaf0':'#fff4cf'}" stroke="#c98a12" stroke-width="1"/>${tx_(5,20,v)}${tx_(12.500,7,v>1?U('bảng','pounds'):U('bảng','pound'))}</svg>`};
// Ví bảng bày sao cho món nào (2 tới 5 bảng) cũng trả được vừa đúng: từ 5 bảng trở lên luôn có một đồng 2 và ba đồng 1
const ukSplit=y=>{if(y<5)return Array(y).fill(1);const a=[];let r=y-5;for(const v of[10,5,2,1])while(r>=v){a.push(v);r-=v}return[...a,2,1,1,1].sort((p,q)=>q-p)};
const ukCoins=(y,w)=>ukSplit(y).map(v=>ukCoin(v,w)).join('')||`<span class="hintt">${U('Bé chưa có tiền bảng','No pounds yet')}</span>`;
const UKG=[
 {k:'brolly',c:2,u:['cái ô','umbrella'],say:['Nước Anh hay mưa, nên ra đường nhiều bạn mang theo ô.','It often rains in Britain, so many people carry an umbrella.']},
 {k:'teapot',c:3,u:['ấm trà','teapot'],say:['Buổi chiều, người Anh thích uống trà và ăn bánh.','In the afternoon, people in Britain like to have tea and cakes.']},
 {k:'bus2',c:4,u:['xe buýt hai tầng','double-decker bus'],say:['Xe buýt ở Luân Đôn màu đỏ và có hai tầng. Ngồi tầng trên nhìn được rất xa.','Buses in London are red and have two floors. You can see far from the top!']},
 {k:'guard',c:5,u:['chú lính gác','toy guard'],say:['Lính gác cung điện ở Anh mặc áo đỏ, đội mũ lông đen thật cao.','Palace guards in Britain wear red coats and very tall, furry black hats.']}];
const UKCROWN={k:'pcrown',u:['vương miện giấy','paper crown']};
const ukWord=(a,ro,vi,e)=>`<div class="jw ukw"><b lang="en">${a}</b>${LANG=='en'?'':`<i>${ro}</i>`}<small>${U(vi,e)}</small></div>`;
const ukFrame=(n,i,back)=>{cur=null;frame(n,i,back);$('.play').classList.add('trp','ukl')};
const ukGo=(id,f,p=2)=>{const e=$(id);if(e)e.onclick=()=>{snd.pop(p);hush();f()}};

/* Màn chính ở nước Anh */
function ukNha(mode){
 const J=UK(),all=[...UKG,UKCROWN];ukFrame(1,0,trip);
 // Viền sáng gợi ý: lần đầu thì làm quen; đủ tiền mua món rẻ nhất chưa có thì mua sắm; thiếu thì đổi tiền (khi có từ 5 nghìn) hoặc giao bánh
 const cheap=Math.min(...UKG.filter(g=>!J.got[g.k]).map(g=>g.c)),hint=J.meet<3&&!J.del?['jq']:J.pound>=cheap?['jm']:S.fin.money>=UKR&&cheap<1e9?['jd','jg']:['jg'],hc=k=>hint.includes(k)?'hint':'';
 $('.stage').innerHTML=`<div class="jp"><div class="jpv">${ukScene()}<span class="jpn">${flag('gb')}<b>${U('Nước Anh','Britain')}</b></span></div>
<div class="jpw"><div class="jpa"><button class="jb ${hc('jq')}" id="jq"><i>${pal(POPPY,1)}</i><b>${U('Làm quen','Say hello')}</b><small>${J.meet>=3?U('Đã quen Poppy','You know Poppy'):U('Chào bạn Poppy','Meet Poppy')}</small></button>
<button class="jb ${hc('jg')}" id="jg"><i>${cookie(1)}</i><b>${U('Giao bánh','Deliver')}</b><small>${U('Nhận tiền bảng','Earn pounds')}</small></button>
<button class="jb ${hc('jd')}" id="jd"><i>${ic('doi')}</i><b>${U('Đổi tiền','Change money')}</b><small>${U('Đổi ra tiền bảng','Dong to pounds')}</small></button>
<button class="jb ${hc('jm')}" id="jm"><i>${ic('gb_teapot')}</i><b>${U('Mua sắm','Shop')}</b><small>${U('Quà nước Anh','British gifts')}</small></button></div>
<div class="jpr"><div class="card jpy"><h3>${U('Tiền bảng của bé','Your pounds')}</h3><div class="yl${ukSplit(J.pound).length>7?' pile':''}">${ukCoins(J.pound,34)}</div><p class="tot"><b>${ukSum(J.pound)}</b> ${ukU()}</p></div>
<div class="card jpk"><h3>${U('Quà của bé','Your gifts')}</h3><div class="jgl">${all.map(g=>`<span class="gf ${J.got[g.k]?'':'e'}" role="img" aria-label="${cap(U(g.u[0],g.u[1]))}${J.got[g.k]?'':U(': chưa có',': not yet')}">${ic('gb_'+g.k)}</span>`).join('')}</div></div></div></div></div>`;
 $('.foot').innerHTML=`<button class="big wt" id="bk">${U('Bay về làng','Fly home')}</button>`;
 tell(POPPY,mode==1?(!J.meet&&!J.del?L('Hê-lô! Xin chào bé! Mình là Poppy. Chào mừng bé tới nước Anh! Chạm vào Làm quen để chào nhau nhé!','Hello! I am Poppy. Welcome to Britain! Tap Say hello so we can meet!')
   :L('Hê-lô! Bé lại tới chơi rồi! Hôm nay mình giao bánh, đổi tiền hay mua sắm nào?','Hello! You are back! Shall we deliver cookies, change money, or go shopping today?'))
  :L('Bé muốn làm gì tiếp nào?','What would you like to do next?'),1,mode===true);fit(1.3);
 ukGo('#jq',()=>ukQuen(0));ukGo('#jg',()=>ukGiao());ukGo('#jd',()=>ukDoi());ukGo('#jm',()=>ukMua());ukGo('#bk',()=>home(),1)}

/* Làm quen: bắt tay, nghe chuông tháp đồng hồ rồi chọn giờ, cắt bánh mì kẹp thành bốn phần bằng nhau */
// Mặt đồng hồ: kim dài chỉ số 12, kim ngắn chỉ giờ h
const ukClock=h=>{const at=(n,r)=>[r*Math.sin(n*Math.PI/6),-r*Math.cos(n*Math.PI/6)],[x,y]=at(h,20);
 return`<svg viewBox="-52 -52 104 104" aria-hidden="true"><circle r="50" fill="#d99f4a"/><circle r="44" fill="#fff"/>${rep(12,i=>{const[a,b]=at(i+1,35.500);return`<text x="${a.toFixed(1)}" y="${(b+5).toFixed(1)}" text-anchor="middle" font-size="14" font-weight="800" fill="#4a3526" font-family="Baloo 2">${i+1}</text>`})}<path d="M0 0V-26" stroke="#2f7fe6" stroke-width="4" stroke-linecap="round"/><path d="M0 0L${x.toFixed(1)} ${y.toFixed(1)}" stroke="#f0263c" stroke-width="7" stroke-linecap="round"/><circle r="5" fill="#4a3526"/></svg>`};
const ukBell=`<svg viewBox="-24 -24 48 48" aria-hidden="true"><circle cy="15" r="5" fill="#a86f08"/><path d="M-18 13C-12 8-14-16 0-16S12 8 18 13Z" fill="#ffcf4a" stroke="#c98a12" stroke-width="2.500" stroke-linejoin="round"/><circle cy="-18" r="3.500" fill="#c98a12"/></svg>`;
// Giờ đọc bằng tiếng Anh, viết theo cách đọc cho bé
const UKH=['','oan','tu','thri','pho','phai'];
const ukBong=()=>{tone(330,0,1);tone(165,0,1.2)};
// Các cách cắt bánh: mỗi cách là danh sách bốn miếng (đa giác trong ô 100 x 100)
const ukCut={
 plus:(x,y)=>[[0,0,x,0,x,y,0,y],[x,0,100,0,100,y,x,y],[x,y,100,y,100,100,x,100],[0,y,x,y,x,100,0,100]],
 diag:(x,y)=>[[0,0,100,0,x,y],[100,0,100,100,x,y],[100,100,0,100,x,y],[0,100,0,0,x,y]],
 bars:(a,b,c)=>[[0,a],[a,b],[b,c],[c,100]].map(([p,q])=>[p,0,q,0,q,100,p,100])};
function ukQuen(i=0){
 const J=UK();ukFrame(3,i,ukNha);const st=$('.stage'),ft=$('.foot');
 const next=()=>{snd.pop(2);hush();i<2?ukQuen(i+1):ukNha()},done=()=>{if(J.meet<i+1){J.meet=i+1;tripSave()}};
 const nx=(label=U('Tiếp','Next'))=>{ft.innerHTML=`<button class="big pk" id="nx">${label}${ic('go')}</button>`;$('#nx').onclick=next};
 if(i==0){
  st.innerHTML=`<div class="qh"><div class="qhh" id="hn">${pal(POPPY,0)}</div>${ukWord('Hello!','hê-lô','Xin chào','Nice to meet you')}</div>`;
  ft.innerHTML=`<button class="big" id="bow">${U('Bắt tay','Shake hands')}</button>`;
  tell(POPPY,L('Ở Anh, lần đầu gặp nhau, mọi người hay bắt tay và nói: Hê-lô! Bé chạm nút Bắt tay để chào Poppy nhé!','In Britain, people often shake hands when they first meet and say: Hello! Tap Shake hands to greet me!'));fit(1.5);
  $('#bow').onclick=()=>{snd.good();const h=$('#hn');h.innerHTML=pal(POPPY,1);h.classList.add('ukhi');done();tell(POPPY,L('Hê-lô! Rất vui được gặp bé! Poppy bắt tay bé bằng cái chân nhỏ xíu nè!','Hello! Nice to meet you! Here is my little paw to shake!'),1);nx()};
 }else if(i==1){
  // Sương che mặt đồng hồ trên tháp, nên bé đếm tiếng chuông để biết mấy giờ. Mỗi tiếng chuông hiện một cái chuông, máy tắt tiếng vẫn đếm được.
  const asks=mix([2,3,4,5]).slice(0,2);let a=0,lock=true,opts=[];
  st.innerHTML=`<div class="ukt"><div class="ukb" id="tw">${ic('gb_bigben')}<i class="fog a"></i><i class="fog b"></i><i class="tc" id="tc"></i></div><div class="ukr"><div class="card ukbl" id="bl"></div><div class="ukc" id="cs"></div></div></div>`;
  const bells=n=>$('#bl').innerHTML=n?rep(n,()=>`<i>${ukBell}</i>`):`<span class="hintt">${U('Tiếng chuông hiện ở đây','The bells show up here')}</span>`;
  // loud: đếm thành tiếng theo từng hồi chuông (chỉ sau khi bé chọn nhầm)
  const ring=async loud=>{lock=true;const n=asks[a],tw=$('#tw');$$('.ukk').forEach(c=>c.disabled=true);const b=$('#rg');if(b)b.disabled=true;bells(0);await wait(250);
   for(let k=1;k<=n;k++){if(!tw.isConnected)return false;bells(k);ukBong();tw.classList.remove('ring');void tw.offsetWidth;tw.classList.add('ring');if(loud)say(num(k),true);await wait(loud?1100:950)}
   if(!tw.isConnected)return false;lock=false;$$('.ukk').forEach(c=>c.disabled=c.classList.contains('out'));const r=$('#rg');if(r)r.disabled=false;return true};
  const foot=l=>{ft.innerHTML=`<button class="big" id="rg">${l}</button>`;$('#rg').onclick=async()=>{hush();if(await ring())tell(POPPY,L('Chuông kêu mấy tiếng thì là mấy giờ. Bé tìm đồng hồ có kim ngắn màu đỏ chỉ vào số đó nhé!','The number of bongs tells the hour. Find the clock whose short red hand points to that number!'));const r=$('#rg');if(r)r.textContent=U('Nghe lại','Listen again')}};
  const ask=()=>{const n=asks[a];lock=true;$('#tw').classList.remove('clear');opts=mix([n,...mix([1,2,3,4,5,6].filter(x=>x!=n&&Math.abs(x-n)<3)).slice(0,2)]);bells(0);
   $('#cs').innerHTML=opts.map(h=>`<button class="ukk" data-h="${h}" disabled aria-label="${U(`Đồng hồ chỉ ${ch(h)} giờ`,`The clock shows ${en(h)} o’clock`)}">${ukClock(h)}</button>`).join('');
   foot(U('Nghe chuông','Ring the bell'));fit(1.5);
   $$('.ukk').forEach(c=>c.onclick=async()=>{if(lock)return;const h=+c.dataset.h;
    if(h!=n){lock=true;snd.no();shake(c);c.classList.add('out');c.disabled=true;$('#rg').disabled=true;tell(POPPY,L(`Đồng hồ này chỉ ${ch(h)} giờ. Mình nghe lại và cùng đếm tiếng chuông nhé!`,`This clock shows ${en(h)} o’clock. Let us listen again and count the bongs together!`));
     await wait(calmNow()?300:VWAIT());if(c.isConnected&&asks[a]==n){hush();await ring(true)}return}
    lock=true;snd.good();$('#tc').innerHTML=ukClock(n);$('#tw').classList.add('clear');c.classList.add('yes');$$('.ukk').forEach(x=>{if(x!=c)x.classList.add('out');x.disabled=true});if(a==1)done();
    tell(POPPY,L(`Đúng rồi! ${cap(ch(n))} tiếng chuông là ${ch(n)} giờ. Tiếng Anh đọc là: ${UKH[n]} ô-clóc!`,`That is right! ${cap(en(n))} bongs means it is ${en(n)} o’clock!`),1);
    ft.innerHTML=`<button class="big pk" id="nx">${U('Tiếp','Next')}${ic('go')}</button>`;$('#nx').onclick=()=>{if(a<1){snd.pop(2);hush();a++;ask();tell(POPPY,L('Tháp đồng hồ sắp gọi giờ nữa rồi. Bé chạm nút Nghe chuông nhé!','The clock tower will chime again. Tap Ring the bell!'))}else next()}})};
  ask();
  tell(POPPY,L('Ở Luân Đôn có tháp đồng hồ rất cao, tới giờ thì chuông kêu boong boong. Hôm nay sương che mất đồng hồ rồi. Bé chạm nút Nghe chuông và đếm xem mấy giờ nhé!','London has a very tall clock tower, and its bell goes bong, bong on the hour. Today the fog hides the clock. Tap Ring the bell and count to find the time!'));
 }else{
  // Tiệc trà có bốn bạn: chỉ một cách cắt chia bánh thành bốn phần bằng nhau
  const good=any([['plus',50,50],['diag',50,50],['bars',25,50,75]]),bad=mix([['plus',30,34],['diag',50,24],['bars',12,30,60],['plus',68,50]]).slice(0,2),opts=mix([[good,1],...bad.map(b=>[b,0])]);
  const sand=([t,...p])=>`<svg viewBox="-9 -9 118 118" aria-hidden="true"><rect x="-6" y="-2" width="114" height="110" rx="11" fill="#4a352622"/><rect x="-7" y="-7" width="114" height="114" rx="11" fill="#d08e48"/><g stroke="#4a3526" stroke-width="3" stroke-linejoin="round">${ukCut[t](...p).map((q,k)=>`<polygon points="${q.join(' ')}" fill="${['#fff1cf','#d9f2b8','#ffd9e4','#cfeafc'][k]}"/>`).join('')}</g></svg>`;
  st.innerHTML=`<div class="uks"><div class="ukf">${[POPPY,0,1,4].map(p=>`<span>${pal(p,0)}</span>`).join('')}</div><div class="jqo">${opts.map(([c],k)=>`<button class="qpp" data-k="${k}" aria-label="${U('Bánh mì kẹp','Sandwich')} ${k+1}">${sand(c)}</button>`).join('')}</div></div>`;ft.innerHTML='';
  tell(POPPY,L('Tới giờ tiệc trà rồi! Có bốn bạn cùng ăn một cái bánh mì kẹp. Bé chọn cái cắt thành bốn phần bằng nhau nhé!','Time for a tea party! Four friends will share one sandwich. Pick the one that is cut into four equal parts!'));fit(1.5);
  let lock=false;$$('.qpp').forEach(b=>b.onclick=()=>{if(lock)return;const[,ok]=opts[+b.dataset.k];
   if(!ok){snd.no();shake(b);b.classList.add('out');return tell(POPPY,L('Cái này có miếng to, có miếng nhỏ. Bạn nhận miếng nhỏ sẽ buồn đó. Bé tìm cái có bốn miếng bằng nhau nhé!','This one has big pieces and small pieces. A friend with a small piece would be sad. Find the one with four equal pieces!'))}
   lock=true;snd.good();b.classList.add('yes');$$('.qpp').forEach(x=>x!=b&&x.classList.add('out'));
   // Quà được ghi ngay, để bé rời màn giữa chừng cũng không mất
   J.got.pcrown=true;done();tripSave();
   setTimeout(()=>{if(!b.isConnected)return;st.innerHTML=`<div class="qcr"><i>${ic('gb_pcrown')}</i></div>`;fit(1.5);snd.win();confetti();
    tell(POPPY,L('Đúng rồi! Bốn miếng bằng nhau, bạn nào cũng vui. Ở Anh, ăn tiệc Giáng sinh thì cả nhà đội vương miện giấy. Poppy tặng bé một cái nè!','That is right! Four equal pieces, and everyone is happy. At Christmas dinner in Britain, families wear paper crowns. This one is for you!'),1);nx(U('Xong','Done'))},calmNow()?200:900)});
 }
}
// Chờ câu nhắc đọc xong một đoạn rồi mới gióng chuông lại; tắt tiếng thì không phải chờ lâu
const VWAIT=()=>Voice.on?LANG=='both'?7500:4200:900;

/* Giao bánh cho tiệc trà: mấy đĩa, mỗi đĩa bằng nhau mấy cái (bước đầu của phép nhân). Mỗi đĩa Poppy trả một bảng. Một chuyến tốn một mẻ bột như mọi lần làm bánh. */
function ukGiao(){
 if(!Shop.ready())return hetBot(ukGiao,ukNha);
 const J=UK(),F=S.fin,nb=Shop.batch();
 const[p,k]=any(J.del<1?[[2,2],[2,3]]:J.del<3?[[2,3],[2,4],[3,2],[3,3]]:[[2,5],[3,3],[3,4],[4,2],[4,3]]);
 const pl=Array.from({length:p},()=>[]),used=new Set;let on=0,lock=false;
 ukFrame(2,0,ukNha);
 $('.stage').innerHTML=`<div class="gb ukg"><div class="gbl"><div class="card gbo ukor"><h3>${U('Poppy đặt','Poppy’s order')}</h3><div class="gor"><span class="gon"><b>${p}</b>${U('đĩa','plates')}</span><span class="gon"><b>${k}</b>${cookie(1)}<small>${U('mỗi đĩa','on each')}</small></span></div></div>
<div class="card gbt"><h3>${U('Khay bánh quy của tiệm','Our cookie tray')}</h3><div class="gtr" id="tray"></div><p class="gbf">${rep(nb,()=>ic('sack'))}<span>${U(`Làm từ ${nb} túi bột`,`Made from ${nb} ${nb>1?'bags':'bag'} of flour`)}</span></p></div></div>
<div class="ukps n${p}" id="ps"></div></div>`;
 const draw=()=>{$('#tray').innerHTML=rep(12,i=>used.has(i)?'<span class="jck e"></span>':`<button class="jck" data-i="${i}" aria-label="${U(`Đặt bánh lên đĩa ${on+1}`,`Put a cookie on plate ${on+1}`)}">${cookie(1)}</button>`);
  $('#ps').innerHTML=pl.map((a,j)=>`<div class="ukp ${j==on?'on':''}" data-p="${j}"><button class="ukpn" data-p="${j}" aria-pressed="${j==on}" aria-label="${U(`Chọn đĩa ${j+1}`,`Choose plate ${j+1}`)}">${U('Đĩa','Plate')} ${j+1}</button><div class="ukd">${a.map(i=>`<button class="jck" data-i="${i}" aria-label="${U(`Lấy bánh ra khỏi đĩa ${j+1}`,`Take a cookie off plate ${j+1}`)}">${cookie(1)}</button>`).join('')}</div></div>`).join('');
  $$('#tray button').forEach(x=>x.onclick=()=>{if(lock)return;if(pl[on].length>=6){snd.no();shake($$('.ukp')[on]);return tell(POPPY,L('Đĩa này đầy rồi. Bé chạm vào đĩa khác nhé!','This plate is full. Tap another plate!'))}
   const i=+x.dataset.i;used.add(i);pl[on].push(i);snd.pop(pl[on].length);draw();say(num(pl[on].length),true)});
  // Chạm vào đĩa để chọn đĩa; chạm vào bánh trên đĩa thì lấy bánh ra
  $$('.ukp').forEach(d=>d.onclick=e=>{if(lock)return;const j=+d.dataset.p,c=e.target.closest('.jck');on=j;if(c){const i=+c.dataset.i;pl[j].splice(pl[j].indexOf(i),1);used.delete(i);snd.back();draw();say(num(pl[j].length),true)}else{snd.pop(j);draw()}})};
 draw();
 tell(POPPY,L(`Poppy mở tiệc trà, cần ${ch(p)} đĩa bánh, mỗi đĩa ${ch(k)} cái. Bé chạm vào một đĩa, rồi chạm vào bánh trong khay để đặt lên đĩa đó nhé!`,`I am having a tea party! I need ${en(p)} plates with ${E(k,'cookie')} on each. Tap a plate, then tap the cookies on the tray to put them on it!`));fit(1.4);
 $('.foot').innerHTML=`<button class="big pk" id="ok">${U('Giao bánh','Deliver')}${ic('go')}</button>`;
 $('#ok').onclick=()=>{if(lock)return;const j=pl.findIndex(a=>a.length!=k);
  if(j<0){lock=true;snd.good();hush();
   F.stock=Math.max(0,F.stock-nb);if(F.buy)F.buy.flour=Math.max(0,(F.buy.flour||0)-nb);Shop.touch();return ukTra(p,k)}
  const m=pl[j].length;on=j;draw();snd.no();shake($$('.ukp')[j]);
  tell(POPPY,!used.size?L('Các đĩa còn trống. Bé chạm vào bánh trong khay để đặt lên đĩa nhé!','The plates are empty. Tap the cookies on the tray to put them on a plate!')
   :m<k?L(`Đĩa số ${ch(j+1)} ${m?`mới có ${ch(m)} cái`:'chưa có cái nào'}. Mỗi đĩa phải có ${ch(k)} cái bằng nhau. Bé đặt thêm nhé!`,`Plate ${en(j+1)} has ${m?`only ${en(m)}`:'none yet'}. Every plate needs the same number, ${en(k)}. Please add more!`)
   :L(`Đĩa số ${ch(j+1)} có ${ch(m)} cái, nhiều quá rồi. Mỗi đĩa chỉ ${ch(k)} cái thôi. Bé chạm vào bánh trên đĩa để lấy bớt nhé!`,`Plate ${en(j+1)} has ${en(m)}, and that is too many. Each plate needs ${en(k)}. Tap a cookie on the plate to take it off!`))}}
// Bé đếm gộp từng đĩa để biết tất cả mấy cái bánh, rồi nhận mỗi đĩa một bảng
function ukTra(p,k){
 const J=UK(),ans=p*k,got=Math.min(UKMAX-J.pound,p);ukFrame(2,1,ukNha);
 // Bánh đã giao thì tiền vào ví ngay, để bé rời màn giữa chừng cũng không mất
 J.pound+=got;J.del++;tripSave();let paid=false;
 $('.stage').innerHTML=`<div class="gp"><div class="gph"><div class="gpf">${pal(POPPY,1)}</div>${ukWord('Thank you!','thanh kiu','Cảm ơn','You are so kind')}</div>
<div class="card gpc"><h3>${U(`${p} đĩa, mỗi đĩa ${k} cái`,`${p} plates, ${k} on each`)}</h3><div class="ukn">${rep(p,j=>`<button class="ukq" data-j="${j}" aria-label="${U(`Đĩa ${j+1}`,`Plate ${j+1}`)}"><span class="ukd">${rep(k,()=>`<i>${cookie(1)}</i>`)}</span><b>${k*(j+1)}</b></button>`)}</div></div></div>`;
 const ps=$$('.ukq'),mark=j=>ps.forEach((e,i)=>e.classList.toggle('lit',i<=j));
 ps.forEach((e,j)=>e.onclick=()=>{snd.pop(j);mark(j);say(num(k*(j+1)),true)});
 const count=async()=>{for(let j=0;j<p;j++){if(!ps[j].isConnected||paid)return;mark(j);snd.pop(j);say(num(k*(j+1)),true);await wait(1000)}};
 tell(POPPY,L(`Thanh kiu! Cảm ơn bé! ${cap(ch(p))} đĩa, mỗi đĩa ${ch(k)} cái. Bé chạm vào từng đĩa để đếm gộp, rồi chọn xem tất cả có mấy cái bánh nhé!`,`Thank you! ${cap(en(p))} plates with ${en(k)} on each. Tap each plate to count them up, then pick how many cookies there are in all!`),1);fit(1.4);
 const lo=any([ans-2,ans-1,ans].filter(v=>v>=2)),ft=$('.foot');
 ft.innerHTML=`<div class="opts">${[lo,lo+1,lo+2].map(v=>`<button class="opt yo" data-v="${v}">${v}<small>${U('cái','cookies')}</small></button>`).join('')}</div>`;
 $$('.yo').forEach(o=>o.onclick=()=>{if(paid)return;
  if(+o.dataset.v!=ans){o.classList.add('out');snd.no();tell(POPPY,L('Chưa đúng rồi. Mình cùng đếm gộp từng đĩa nhé!','Not quite. Let us count up plate by plate!'));return setTimeout(count,calmNow()?300:2600)}
  o.classList.add('yes');paid=true;mark(p-1);snd.good();confetti();
  tell(POPPY,L(`Đúng rồi! Tất cả có ${ch(ans)} cái bánh. Mỗi đĩa Poppy trả một bảng, ${ch(p)} đĩa là ${ukv(p)}. Bé có ${ukv(J.pound)} rồi!`,`That is right! There are ${E(ans,'cookie')} in all. I pay one pound for each plate, so ${en(p)} plates make ${uke(p)}. You have ${uke(J.pound)} now!`),1);
  ps.forEach(e=>e.insertAdjacentHTML('beforeend',`<span class="ukpay">${ukCoin(1,38)}</span>`));
  $('.gpc').insertAdjacentHTML('beforeend',`<div class="eq">${Array(p).fill(k).join(' + ')} = ${ans}</div>`);fit(1.4);ft.innerHTML=`<button class="big wt" id="mo">${U('Giao nữa','Deliver again')}</button><button class="big pk" id="nx">${U('Xong','Done')}${ic('go')}</button>`;
  ukGo('#mo',()=>ukGiao());ukGo('#nx',()=>ukNha())})}

/* Đổi tiền: gom đủ 5 nghìn đồng đổi được 1 bảng, đổi ngược lại cũng vậy, không mất gì.
   Tỷ giá làm tròn cho bé dễ đếm (ngoài đời khác nhiều: ukParents có ghi). Máy có năm ô đèn: mỗi nghìn sáng một ô, sáng đủ năm ô thì ra một đồng 1 bảng. */
const UKR=5;
// Ví tiền Việt ở máy: dưới 10 nghìn thì toàn tờ 1 nghìn; nhiều hơn thì luôn có năm tới chín tờ 1 nghìn để bé tự gom đủ năm
const ukVnd=m=>{const o=m<10?m:m%5+5;return[...split(m-o),...Array(o).fill(1)]};
const uk2v=c=>c>=10?Array(c/10).fill(50):Array(c).fill(5);
function ukDoi(o={}){
 const J=UK(),F=S.fin,g=o.gift||null,back=()=>g?ukMua(g.k):ukNha(),sum=a=>a.reduce((x,y)=>x+y,0),desc=(p,q)=>q-p;
 ukFrame(1,0,back);
 let wv=ukVnd(F.money),wy=ukSplit(J.pound),tv=[],ty=[];
 const RULE=L('Năm tờ một nghìn đổi được một đồng một bảng.','Five one thousand dong notes change into a one pound coin.');
 $('.stage').innerHTML=`<div class="dx ukx"><div class="dxm" id="dxm"><div class="dxh"><button class="dxs" id="rt" aria-label="${U('Bảng đổi tiền: năm nghìn đổi được một bảng','Rate board: five thousand dong changes into one pound')}"><span class="uk5">${rep(5,()=>note(1,54))}</span>${AR2}${ukCoin(1,40)}</button>${g?`<span class="dxg" id="dxg" role="img" aria-label="${cap(U(g.u[0],g.u[1]))}, ${g.c} ${ukUnit()}"><i>${ic('gb_'+g.k)}</i>${ukTag(g.c)}</span>`:''}</div>
<div class="ukl5" id="l5" role="img"></div>
<div class="dxr"><div class="dxt" id="tvc"><h3 id="tvh"></h3><div class="ln" id="tv"></div><p class="tot"><b id="tvs">0</b> ${U('nghìn','thousand')}</p></div><i class="dxa" id="dxa">${DXA}</i>
<div class="dxt" id="tyc"><h3 id="tyh"></h3><div class="yl" id="ty"></div><p class="tot"><b id="tys">0</b> ${ukU()}</p></div></div></div>
<div class="card dxv" id="wvc"><h3>${U('Tiền Việt của bé','Your dong')}</h3><div class="ln" id="wv"></div><p class="tot"><b id="wvs">0</b> ${U('nghìn','thousand')}</p></div>
<div class="card dxy" id="wyc"><h3>${U('Tiền bảng của bé','Your pounds')}</h3><div class="yl" id="wy"></div><p class="tot"><b id="wys">0</b> ${ukU()}</p></div></div>`;
 const nb=(v,i,l)=>`<button class="xn" data-i="${i}" aria-label="${l}">${note(v,54)}</button>`,cb=(c,i,l)=>`<button class="yb" data-i="${i}" aria-label="${l}">${ukCoin(c,38)}</button>`,hint=t=>`<span class="hintt">${t}</span>`;
 const outP=()=>{const q=Math.floor(sum(tv)/UKR);return q<=10?Array(q).fill(1):ukSplit(q)};
 const count=()=>{const n=sum(tv),y=sum(ty),q=Math.floor(n/UKR);if(n)say(n%UKR?num(n):L(`${kv(n)}, ${ukv(q)}`,`${ke(n)}, ${uke(q)}`),true);else if(y)say(L(`${ukv(y)}, ${kv(y*UKR)}`,`${uke(y)}, ${ke(y*UKR)}`),true)};
 const mixed=k=>{snd.no();shake($('#dxm'));tell(POPPY,k=='v'?L('Máy đổi từng loại tiền một. Bé bấm Đổi tiền trước, rồi mới đưa tiền bảng vào nhé!','The machine changes one kind of money at a time. Press Change first, then put your pounds in!')
  :L('Máy đổi từng loại tiền một. Bé bấm Đổi tiền trước, rồi mới đưa tiền Việt Nam vào nhé!','The machine changes one kind of money at a time. Press Change first, then put your Vietnamese money in!'))};
 const draw=()=>{const dir=tv.length?'v':ty.length?'y':'',pv=ty.flatMap(uk2v).sort(desc),py=outP(),n=sum(tv),r=n%UKR,lit=r||(n?UKR:0),IN=U('Bé đưa vào','You put in'),OUT=U('Máy đổi ra','You get');
  $('#l5').innerHTML=rep(UKR,i=>`<i class="${i<lit?lit==UKR?'on full':'on':''}">${i+1}</i>`)+`<em class="${lit==UKR?'full':''}">${ukCoin(1,32)}</em>`;$('#l5').setAttribute('aria-label',U(`Đã gom ${lit} trong 5 nghìn`,`${lit} of 5 thousand collected`));$('#l5').classList.toggle('off',dir=='y');
  $('#tvc').className='dxt'+(dir=='v'?' in':dir=='y'?' out':'');$('#tyc').className='dxt'+(dir=='y'?' in':dir=='v'&&py.length?' out':'');$('#dxa').className='dxa '+(dir=='v'&&!py.length?'':dir);
  $('#tvh').textContent=dir=='y'?OUT:dir=='v'?IN:U('Tiền Việt','Dong');$('#tyh').textContent=dir=='v'?OUT:dir=='y'?IN:U('Tiền bảng','Pounds');
  $('#tv').className='ln'+(dir=='y'&&pv.length>6?' pile':'');$('#ty').className='yl'+(dir=='v'&&py.length>6?' pile':'');$('#wvc').classList.remove('got');$('#wyc').classList.remove('got');
  $('#tv').innerHTML=dir=='y'?pv.map(v=>note(v,38)).join(''):tv.map((v,i)=>nb(v,i,U(`Lấy lại tờ ${v} nghìn`,`Take back the ${v} thousand note`))).join('')||(wv.length?hint(U('Chạm tờ tiền của bé','Tap one of your notes')):'');
  $('#ty').innerHTML=dir=='v'?py.map(c=>ukCoin(c,32)).join('')||hint(U(`Còn thiếu ${UKR-r} nghìn`,`${UKR-r} thousand more`)):ty.map((c,i)=>cb(c,i,U(`Lấy lại ${c} bảng`,`Take back ${c>1?c+' pounds':'1 pound'}`))).join('')||(!wv.length&&wy.length?hint(U('Chạm đồng tiền của bé','Tap one of your coins')):'');
  $('#tvs').textContent=dir=='y'?sum(pv):n;$('#tys').textContent=ukSum(dir=='v'?sum(py):sum(ty));
  $('#wv').className='ln'+(wv.length>12?' pile':'');$('#wy').className='yl'+(wy.length>9?' pile':'');
  $('#wv').innerHTML=wv.map((v,i)=>nb(v,i,U(`Đưa tờ ${v} nghìn vào máy`,`Put the ${v} thousand note in`))).join('')||hint(tv.length?U('Bé đưa hết vào máy rồi','All in the machine'):U('Bé chưa có tiền Việt','No dong here'));
  $('#wy').innerHTML=wy.map((c,i)=>cb(c,i,U(`Đưa ${c} bảng vào máy`,`Put ${c>1?c+' pounds':'1 pound'} in`))).join('')||hint(ty.length?U('Bé đưa hết vào máy rồi','All in the machine'):U('Bé chưa có tiền bảng','No pounds yet'));
  $('#wvs').textContent=sum(wv);$('#wys').textContent=ukSum(sum(wy));if(g)$('#dxg').classList.toggle('ok',J.pound>=g.c);
  $$('#wv .xn').forEach(x=>x.onclick=()=>{if(ty.length)return mixed('y');const i=+x.dataset.i;
   if(J.pound+Math.floor((sum(tv)+wv[i])/UKR)>UKMAX){snd.no();shake($('#wyc'));return tell(POPPY,L('Ví tiền bảng của bé đầy rồi, không đổi thêm được nữa. Bé mua quà trước nhé!','Your pound purse is full, so we cannot change more. Buy a gift first!'))}
   tv.push(...wv.splice(i,1));sum(tv)%UKR?snd.pop(sum(tv)%UKR):snd.ding();draw();count()});
  $$('#wy .yb').forEach(x=>x.onclick=()=>{if(tv.length)return mixed('v');ty.push(...wy.splice(+x.dataset.i,1));snd.pop(ty.length);draw();count()});
  $$('#tv .xn').forEach(x=>x.onclick=()=>{wv.push(...tv.splice(+x.dataset.i,1));wv.sort(desc);snd.back();draw();count()});
  $$('#ty .yb').forEach(x=>x.onclick=()=>{wy.push(...ty.splice(+x.dataset.i,1));wy.sort(desc);snd.back();draw();count()})};
 const glow=id=>{const c=$(id);c.classList.remove('got');void c.offsetWidth;c.classList.add('got')};
 const foot=()=>{const enough=g&&!J.got[g.k]&&J.pound>=g.c,none=F.money<UKR&&!J.pound;
  $('.foot').innerHTML=`<button class="big wt" id="bk">${g?U('Về quầy quà','Back to gifts'):U('Về','Back')}</button>`+(none?`<button class="big pk" id="dg">${U('Đi giao bánh','Go deliver')}${ic('go')}</button>`
   :`<button class="big ${enough?'wt':'pk'}" id="ok">${U('Đổi tiền','Change')}</button>${enough?`<button class="big pk" id="nx">${U('Mua quà','Buy the gift')}${ic('go')}</button>`:''}`);
  ukGo('#bk',back,1);ukGo('#dg',()=>ukGiao());if(!none)$('#ok').onclick=go;ukGo('#nx',()=>ukTraMua(g))};
 const go=()=>{const n=sum(tv),y=sum(ty),r=n%UKR;
  if(!n&&!y){snd.no();shake($('#dxm'));return tell(POPPY,L('Máy chưa có tiền. Bé chạm vào tiền của bé để đưa vào máy trước nhé!','The machine is empty. Tap your money to put it in first!'))}
  // Lẻ thì máy chưa đổi: chỉ cho bé thấy thiếu mấy nghìn, hoặc phải lấy bớt mấy nghìn
  if(r){snd.no();shake($('#l5'));const more=sum(wv)>=UKR-r;return tell(POPPY,n<UKR?(more?L(`Trong máy mới có ${kv(n)}. Đủ năm nghìn mới đổi được một bảng. Bé đưa thêm ${kv(UKR-r)} nữa nhé!`,`There is only ${ke(n)} in the machine. It takes five thousand to make one pound. Put in ${ke(UKR-r)} more!`)
    :L('Bé chưa có đủ năm nghìn để đổi một bảng. Bé giao bánh cho Poppy để nhận tiền bảng nhé!','You do not have five thousand to make one pound yet. Deliver cookies to earn pounds!'))
   :more?L(`Trong máy có ${kv(n)}, còn lẻ ${kv(r)}. Bé đưa thêm ${kv(UKR-r)} cho đủ năm, hoặc lấy bớt ${kv(r)} ra nhé!`,`There is ${ke(n)} in the machine, with ${ke(r)} left over. Put in ${ke(UKR-r)} more to make five, or take ${ke(r)} out!`)
   :L(`Trong máy có ${kv(n)}, còn lẻ ${kv(r)}. Bé lấy bớt ${kv(r)} ra nhé!`,`There is ${ke(n)} in the machine, with ${ke(r)} left over. Please take ${ke(r)} out!`))}
  let said;
  if(n){const got=n/UKR;wy=[...wy,...outP()].sort(desc);F.money-=n;J.pound+=got;tv=[];
   said=[`Xong rồi! ${kv(n)} đổi được ${ukv(got)}. Bây giờ bé có ${ukv(J.pound)}.`,`Done! ${ke(n)} dong changed into ${uke(got)}. Now you have ${uke(J.pound)}.`]}
  else{const got=y*UKR;J.pound-=y;F.money+=got;wv=[...wv,...ty.flatMap(uk2v)].sort(desc);ty=[];
   said=[`Xong rồi! ${ukv(y)} đổi được ${kv(got)}. Bây giờ bé có ${kv(F.money)}.`,`Done! ${uke(y)} changed into ${ke(got)} dong. Now you have ${ke(F.money)} dong.`]}
  // một lần đổi sửa cả tiền của tiệm lẫn tiền bảng: hai phần lưu cùng mang một mốc giờ
  S.fin.at=S.trip.at=Date.now();Store.save();draw();glow(n?'#wyc':'#wvc');
  const enough=g&&!J.got[g.k]&&J.pound>=g.c;
  if(g&&!J.got[g.k]){const[v,e]=g.u;said=enough?[`${said[0]} Đủ tiền mua ${v} rồi!`,`${said[1]} That is enough for the ${e}!`]:[`${said[0]} Còn thiếu ${ukv(g.c-J.pound)} nữa mới mua được ${v}.`,`${said[1]} You need ${en(g.c-J.pound)} more for the ${e}.`]}
  if(enough){snd.win();confetti()}else snd.good();
  tell(POPPY,L(said[0],said[1]),1);foot()};
 draw();foot();fit(matchMedia('(max-width:560px)').matches?1:1.3);
 $('#rt').onclick=()=>{snd.pop(3);tell(POPPY,L(`${VI(RULE)} Một đồng một bảng cũng đổi lại được năm nghìn.`,`${EN(RULE)} A one pound coin changes back into five thousand dong.`))};
 const[v,e]=g?g.u:[];
 tell(POPPY,F.money<UKR&&!J.pound?L('Đủ năm nghìn mới đổi được một bảng, mà bé chưa có đủ. Bé giao bánh cho Poppy để nhận tiền bảng nhé!','It takes five thousand dong to make one pound, and you do not have that yet. Deliver cookies to earn pounds!')
  :F.money<UKR?L('Tiền Việt Nam của bé chưa đủ năm nghìn. Tiền bảng cũng đổi lại được: một đồng một bảng đổi được năm nghìn.','You have less than five thousand dong. Pounds can be changed back too: a one pound coin changes into five thousand dong.')
  :g&&J.pound<g.c?L(`Bé còn thiếu ${ukv(g.c-J.pound)} để mua ${v}. ${VI(RULE)} Bé chạm vào tờ tiền nhé!`,`You need ${en(g.c-J.pound)} more for the ${e}. ${EN(RULE)} Tap a note!`)
  :L(`Ở Anh mua đồ bằng tiền bảng. ${VI(RULE)} Bé chạm vào tờ tiền để gom cho đủ năm nhé!`,`In Britain we pay with pounds. ${EN(RULE)} Tap your notes to make a group of five!`))}

/* Mua sắm: quầy quà nước Anh. Bé trả vừa đúng giá bằng đồng 1 bảng, 2 bảng */
function ukMua(pick){
 const J=UK();ukFrame(1,0,ukNha);let sel=pick?UKG.find(g=>g.k==pick):null;
 const draw=()=>{$('.stage').innerHTML=`<div class="ms"><div class="msg">${UKG.map(g=>`<button class="mg ${J.got[g.k]?'has':''}${sel==g?' on':''}" data-k="${g.k}" aria-label="${cap(U(g.u[0],g.u[1]))}, ${g.c} ${ukUnit()}${J.got[g.k]?U(', bé đã có',', you have it'):''}"><i>${ic('gb_'+g.k)}</i><b>${cap(U(g.u[0],g.u[1]))}</b>${J.got[g.k]?`<em>${ic('ok')}${U('Đã có','Yours')}</em>`:ukTag(g.c)}</button>`).join('')}</div>
<div class="card jpy"><h3>${U('Tiền bảng của bé','Your pounds')}</h3><div class="yl${ukSplit(J.pound).length>8?' pile':''}">${ukCoins(J.pound,38)}</div><p class="tot"><b>${ukSum(J.pound)}</b> ${ukU()}</p></div></div>`;
  $$('.mg').forEach(x=>x.onclick=()=>choose_(UKG.find(g=>g.k==x.dataset.k)));fit(1.3)};
 const foot=()=>{const ok=sel&&!J.got[sel.k]&&J.pound>=sel.c,need=sel&&!J.got[sel.k]&&J.pound<sel.c,ex=need&&S.fin.money>=UKR;
  $('.foot').innerHTML=`<button class="big wt" id="bk">${U('Về','Back')}</button>${ok?`<button class="big pk" id="by">${U('Mua món này','Buy this')}${ic('go')}</button>`:ex?`<button class="big pk" id="dx">${U('Đổi tiền','Change money')}</button><button class="big pk" id="dg">${U('Giao bánh','Deliver')}</button>`:need?`<button class="big pk" id="dg">${U('Đi giao bánh','Go deliver')}${ic('go')}</button>`:''}`;
  ukGo('#bk',()=>ukNha(),1);ukGo('#by',()=>ukTraMua(sel));ukGo('#dg',()=>ukGiao());ukGo('#dx',()=>ukDoi({gift:sel}))};
 const choose_=g=>{sel=g;draw();foot();const[v,e]=g.u,ex=S.fin.money>=UKR;
  if(J.got[g.k]){snd.back();return tell(POPPY,L(`Bé có ${v} rồi. ${g.say[0]}`,`You already have the ${e}. ${g.say[1]}`))}
  if(J.pound<g.c){snd.no();shake($('.jpy'));return tell(POPPY,L(`${cap(v)}, ${ukv(g.c)}. ${J.pound?`Bé có ${ukv(J.pound)}, còn thiếu ${ukv(g.c-J.pound)}`:'Bé chưa có tiền bảng'}. ${ex?'Bé đổi tiền ở máy đổi tiền, hoặc giao bánh cho Poppy để có thêm tiền bảng nhé!':'Giao bánh cho Poppy để có thêm tiền bảng nhé!'}`,`The ${e} is ${uke(g.c)}. ${J.pound?`You have ${uke(J.pound)}, so you need ${en(g.c-J.pound)} more`:'You have no pounds yet'}. ${ex?'Change money at the machine, or deliver cookies to earn more pounds!':'Deliver cookies to earn more pounds!'}`))}
  snd.pop(3);tell(POPPY,L(`${cap(v)}, ${ukv(g.c)}. ${g.say[0]}`,`The ${e} is ${uke(g.c)}. ${g.say[1]}`))};
 draw();foot();
 if(!sel)tell(POPPY,UKG.every(g=>J.got[g.k])?L('Bé mua đủ bốn món quà rồi! Giỏi quá!','You have bought all four gifts! Well done!'):L('Đây là quầy quà nước Anh. Bé chạm vào món bé thích để nghe kể nhé!','This is the British gift stall. Tap a gift you like to hear about it!'))}
function ukTraMua(g){
 const J=UK(),wl=ukSplit(J.pound),gv=[],[v,e]=g.u,sum=()=>gv.reduce((x,y)=>x+y,0);let lock=false;
 ukFrame(1,0,()=>ukMua(g.k));
 $('.stage').innerHTML=`<div class="mp"><div class="card mpi"><i>${ic('gb_'+g.k)}</i><b>${cap(U(v,e))}</b>${ukTag(g.c)}</div>
<div class="mpw"><div class="card mpg" id="gvc"><h3>${U('Bé trả','You pay')}</h3><div class="yl" id="gv"></div><p class="tot"><b id="gs">0</b> ${ukU()}</p></div><div class="card jpy"><h3>${U('Tiền bảng của bé','Your pounds')}</h3><div class="yl" id="wl"></div></div></div></div>`;
 const draw=()=>{const b=(c,i,l)=>`<button class="yb" data-i="${i}" aria-label="${l}">${ukCoin(c,44)}</button>`;
  $('#gv').innerHTML=gv.map((c,i)=>b(c,i,U(`Lấy lại ${c} bảng`,`Take back ${c>1?c+' pounds':'1 pound'}`))).join('')||`<span class="hintt">${U('Chạm đồng tiền để trả','Tap a coin to pay')}</span>`;
  $('#wl').innerHTML=wl.map((c,i)=>b(c,i,U(`Đưa ${c} bảng`,`Pay ${c>1?c+' pounds':'1 pound'}`))).join('')||`<span class="hintt">${U('Bé đưa hết tiền rồi','All your coins are out')}</span>`;
  $('#gs').textContent=ukSum(sum());
  $$('#wl button').forEach(x=>x.onclick=()=>{if(lock)return;gv.push(...wl.splice(+x.dataset.i,1));snd.pop(gv.length);draw();say(num(sum()),true)});
  $$('#gv button').forEach(x=>x.onclick=()=>{if(lock)return;wl.push(...gv.splice(+x.dataset.i,1));wl.sort((p,q)=>q-p);snd.back();draw();say(num(sum()),true)})};
 draw();fit(1.4);
 tell(POPPY,L(`${cap(v)} giá ${ukv(g.c)}. Bé chạm vào từng đồng tiền để trả cho vừa đủ ${ukv(g.c)} nhé!`,`The ${e} costs ${uke(g.c)}. Tap your coins one by one to pay exactly ${uke(g.c)}!`));
 $('.foot').innerHTML=`<button class="big wt" id="bk">${U('Chọn món khác','Pick another')}</button><button class="big pk" id="ok">${U('Trả tiền','Pay')}${ic('go')}</button>`;
 ukGo('#bk',()=>ukMua(g.k),1);
 $('#ok').onclick=()=>{if(lock)return;const s=sum();
  if(s==g.c){lock=true;J.pound-=g.c;J.got[g.k]=true;tripSave();snd.win();confetti();$('#gvc').classList.add('paid');
   tell(POPPY,L(`Thanh kiu! Vừa đủ ${ukv(g.c)}. ${cap(v)} là của bé rồi! ${J.pound?`Bé còn ${ukv(J.pound)}.`:'Bé tiêu vừa hết tiền bảng.'}`,`Thank you! Exactly ${uke(g.c)}. The ${e} is yours! ${J.pound?`You have ${uke(J.pound)} left.`:'You have spent all your pounds.'}`),1);
   $('.foot').innerHTML=`<button class="big wt" id="mo">${U('Mua nữa','Buy more')}</button><button class="big pk" id="nx">${U('Xong','Done')}${ic('go')}</button>`;
   ukGo('#mo',()=>ukMua());ukGo('#nx',()=>ukNha());return}
  snd.no();shake($('#gvc'));
  tell(POPPY,!s?L('Bé chạm vào đồng tiền trong ví để trả nhé!','Tap a coin in your purse to pay!')
   :s<g.c?L(`Bé đưa ${ukv(s)}, còn thiếu ${ukv(g.c-s)} nữa mới đủ ${ukv(g.c)}. Bé đưa thêm nhé!`,`You gave ${uke(s)}. We need ${en(g.c-s)} more to make ${uke(g.c)}. Please add more!`)
   :L(`Bé đưa ${ukv(s)}, dư ${ukv(s-g.c)} rồi. ${cap(v)} giá ${ukv(g.c)} thôi. Bé chạm vào đồng tiền đã đưa để lấy bớt lại nhé!`,`You gave ${uke(s)}, and that is ${en(s-g.c)} too much. The ${e} costs ${uke(g.c)}. Tap a coin you gave to take it back!`))}}

/* Đăng ký với sân bay: đường vào, bản lưu trống, lọc bản lưu, đoạn cho Góc ba mẹ */
const ukClean=j=>{const n=v=>Math.max(0,Math.floor(+v)||0),o=j&&typeof j=='object'?j:{};return{pound:Math.min(UKMAX,n(o.pound)),del:Math.min(999,n(o.del)),meet:Math.min(3,n(o.meet)),got:Object.fromEntries([...UKG,UKCROWN].filter(g=>o.got?.[g.k]===true).map(g=>[g.k,true]))}};
const ukPc=()=>[U('Nước Anh','Britain'),U(`${UK().del} chuyến giao`,`${UK().del} ${UK().del==1?'delivery':'deliveries'}`),U('Bạn chó corgi Poppy đón bé. Làm quen: bé bắt tay, đếm tiếng chuông của tháp đồng hồ rồi chọn đồng hồ chỉ đúng giờ, và chọn cái bánh mì kẹp cắt thành bốn phần bằng nhau. Giao bánh: bé bày mấy đĩa, mỗi đĩa số bánh bằng nhau, rồi đếm gộp từng đĩa để biết tất cả mấy cái; đây là bước đầu của phép nhân. Mỗi đĩa được trả một bảng. Đổi tiền: gom đủ năm nghìn đồng thì đổi được một bảng, còn lẻ thì máy chỉ cho bé thấy thiếu mấy nghìn; đổi ngược lại cũng được, không mất gì. Mua sắm: bé trả vừa đúng giá bằng đồng một bảng và hai bảng. Tỷ giá trong game làm tròn và nhỏ hơn ngoài đời rất nhiều để bé đếm được: ngoài đời, cuối năm 2026, một bảng khoảng ba mươi ba nghìn đồng.','A corgi called Poppy welcomes your child. Say hello: they shake hands, count the bongs of the clock tower and pick the clock showing that hour, then pick the sandwich cut into four equal parts. Deliver: your child fills a few plates with the same number of cookies, then counts up plate by plate to find how many in all, a first step towards multiplication. Each plate earns one pound. Change money: every group of five thousand dong makes one pound, and with some left over the machine shows how many thousand are missing; pounds can be changed back and nothing is lost. Shop: your child pays the exact price with one pound and two pound coins. The rate in the game is rounded and far smaller than the real one so a child can count it: at the end of 2026 one pound was about 33,000 dong.')];
nuoc('gb',{go:ukNha,fresh:ukFresh,clean:ukClean,pc:ukPc});
})();
