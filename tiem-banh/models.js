// Các món nặn 3D ít mặt. Mỗi món là một hàm nhận bộ dựng hình B, nặn quanh gốc toạ độ và đứng trên mặt y = 0.
// Chỉ gọi khi W3.ok. Màu lấy theo tranh màu nước kiểu sách thiếu nhi xưa.
const M={};
const P={ink:'#4a3526',cream:'#fef4da',white:'#fffcf3',flour:'#fffdf7',wood:'#df9e57',woodD:'#a66d37',woodL:'#f1ba77',egg:'#ffdeb6',butter:'#ffd856',butterL:'#ffeaa1',
 blue:'#5fbdf2',blueD:'#2f97dd',blueL:'#c0dcef',red:'#ff2a4d',redD:'#c70031',leaf:'#6bbf2e',leafD:'#3a9c15',berry:'#4f67fe',berryD:'#3245b9',cherry:'#e10039',
 gold:'#ffc500',goldD:'#d99c00',rose:'#ff88a0',roseD:'#fa4478',choco:'#83451f',chocoD:'#5c3118',lilac:'#c1a4ff',mint:'#82e7be',sack:'#fce6af',sackD:'#eac77b',
 pink:'#ffbfcc',brass:'#f1b100',brassD:'#c48700',stone:'#d7cbb4',stoneD:'#b4a991',soil:'#885530',soilD:'#6f4428',grass:'#9dd763',grassD:'#80c64b',thatch:'#f4ba00',thatchD:'#d69d00',brick:'#f4744d',brickD:'#cb4f2b',sky:'#d6ecf1'};
const q0={g:0,j:0};
// Hình phẳng để đùn thành khối
const SH={
 heart(s=1){const h=new THREE.Shape();h.moveTo(0,-.38*s);h.bezierCurveTo(-.52*s,-.02*s,-.44*s,.4*s,-.2*s,.4*s);h.bezierCurveTo(-.08*s,.4*s,0,.32*s,0,.2*s);h.bezierCurveTo(0,.32*s,.08*s,.4*s,.2*s,.4*s);h.bezierCurveTo(.44*s,.4*s,.52*s,-.02*s,0,-.38*s);return h},
 star:(r,q=.5,n=5)=>Array.from({length:n*2},(_,i)=>{const a=Math.PI*i/n+Math.PI/2,k=i%2?r*q:r;return[k*Math.cos(a),k*Math.sin(a)]}),
 leaf(l,w){const h=new THREE.Shape();h.moveTo(0,0);h.quadraticCurveTo(w,l*.45,0,l);h.quadraticCurveTo(-w,l*.45,0,0);return h},
 moon(){const h=new THREE.Shape(),d=Math.PI/180;h.absarc(0,0,.42,58*d,302*d,false);h.absarc(.17,0,.36,278.4*d,81.6*d,true);return h},
 wavy:(r,n=9,a=.1,ph=0)=>Array.from({length:n*4},(_,i)=>{const t=i/(n*4)*Math.PI*2,k=r*(1+a*Math.sin(t*n+ph));return[k*Math.cos(t),k*Math.sin(t)]}),
 circ:(r,n=16,a0=0,a1=360)=>Array.from({length:n+1},(_,i)=>{const t=(a0+(a1-a0)*i/n)*Math.PI/180;return[r*Math.cos(t),r*Math.sin(t)]}),
 rrect(w,h,r){const s=new THREE.Shape(),x=-w/2,y=-h/2;s.moveTo(x+r,y);s.lineTo(x+w-r,y);s.quadraticCurveTo(x+w,y,x+w,y+r);s.lineTo(x+w,y+h-r);s.quadraticCurveTo(x+w,y+h,x+w-r,y+h);s.lineTo(x+r,y+h);s.quadraticCurveTo(x,y+h,x,y+h-r);s.lineTo(x,y+r);s.quadraticCurveTo(x,y,x+r,y);return s}
};
// Khuôn mặt nhỏ nhìn về +z: mắt, miệng, má hồng. R là bán kính cong của bề mặt để mặt ôm theo. k: kiểu mặt.
function face3(B,x,y,z,s=1,k=0,o={}){const R=o.R?o.R/s:0,ink=o.ink||P.ink;
 B.g(x,y,z,{s,r:o.r},()=>{
  const at=(dx,dy,f)=>R?B.g(R*Math.sin(dx/R),dy,-R*(1-Math.cos(dx/R)),{r:[0,dx/R*180/Math.PI,0]},f):B.g(dx,dy,0,f);
  const e=d=>at(d*.25,0,()=>{B.ball(.085,ink,0,0,0,{...q0,s:[1,1.12,.55],n:[8,6]});B.ball(.03,'#ffffff',-.03,.035,.04,{...q0,n:[6,4]})}),
   arc=(d,up=1)=>at(d*.25,up?-.03:.03,()=>B.tor(.075,.025,ink,0,0,0,{...q0,arc:180,r:[0,0,up?0:180],n:[5,8]})),
   smile=()=>at(0,-.07,()=>B.tor(.1,.025,ink,0,0,0,{...q0,arc:180,r:[0,0,180],n:[5,10]})),
   open=()=>at(0,-.06,()=>B.cyl(.115,.115,.035,'#c70031',0,0,-.017,{...q0,arc:180,a0:-90,r:[90,0,0],n:10}));
  if(o.cheek!==false)for(const d of[-1,1])at(d*.43,-.1,()=>B.ball(.075,'#ff93a4',0,0,-.02,{...q0,s:[1,.7,.3],n:[8,6]}));
  [()=>{e(-1);e(1);smile()},()=>{arc(-1);arc(1);smile()},()=>{e(-1);arc(1);open()},()=>{e(-1);e(1);at(0,-.12,()=>B.ball(.06,'#c70031',0,0,0,{...q0,s:[.9,1.15,.4],n:[8,6]}))},
   ()=>{for(const d of[-1,1])at(d*.25,0,()=>B.ext(SH.heart(.22),.035,'#ff3f6b',0,0,0,q0));smile()},
   ()=>{e(-1);e(1);for(const d of[-1,1])at(d*.058,-.09,()=>B.tor(.058,.023,ink,0,0,0,{...q0,arc:180,r:[0,0,180],n:[5,8]}))}][k]()})}

/* Nguyên liệu */
M.egg=B=>{B.lathe([[0,0],[.2,.02],[.33,.12],[.4,.28],[.41,.42],[.35,.6],[.25,.76],[.12,.87],[0,.9]],'#ffd4a1',{c2:'#ffefdb',g:.1});face3(B,0,.36,.405,.82,0,{R:.41})};
M.flour=B=>{B.g(0,0,0,{r:[0,-28,0]},()=>{B.ball(.36,P.wood,0,.36,0,{t0:90,t1:90,s:[1,.72,1]});B.tor(.36,.028,P.woodD,0,.36,0,{r:[90,0,0],n:[5,18]});B.ball(.33,P.flour,0,.36,0,{s:[1,.62,1],c2:'#ffffff',g:.1});B.ball(.14,P.flour,-.06,.56,.02,{g:0});B.cyl(.05,.065,.62,P.wood,.3,.33,0,{r:[0,0,-74],c2:P.woodL})})};
M.cup=B=>{B.cyl(.4,.33,.62,P.blue,0,0,0,{n:18,c2:'#83c7f0'});B.tor(.4,.03,P.white,0,.62,0,{r:[90,0,0],n:[5,20]});B.ball(.37,P.flour,0,.62,0,{s:[1,.5,1],t1:90,c2:'#ffffff'});B.tor(.17,.045,P.blue,.44,.32,0,{arc:200,r:[0,0,-100],n:[6,12]});B.txt('10',0,.3,.385,{w:.44,fg:'#ffffff'})};
M.crate=B=>{B.cyl(.46,.36,.46,'#ebab5e',0,0,0,{n:12,flat:true,c2:'#fbbe67'});for(const y of[.12,.26,.4])B.tor(.375+y*.2,.022,P.woodD,0,y,0,{r:[90,0,0],n:[4,14],...q0});B.tor(.47,.04,P.woodD,0,.47,0,{r:[90,0,0],n:[5,16]});B.tor(.3,.035,P.woodD,0,.5,0,{arc:180,n:[5,12]});B.txt('10',0,.24,.47,{w:.36,fg:P.ink,bg:'#fffcf3',r:[12,0,0]})};
M.sugar=B=>B.g(0,0,0,{r:[0,24,0]},()=>{B.box(.58,.54,.58,'#eef4f8',{c2:'#ffffff',g:.05,t:.93});B.box(.3,.28,.3,'#f6fafc',.42,0,.2,{r:[0,30,0],t:.92,g:.04});for(let i=0;i<7;i++)B.ball(.022,'#ffffff',B.rnd(-.2,.2),.52,B.rnd(-.2,.2),{...q0,n:[5,4]})});
M.butter=B=>B.g(0,0,0,{r:[0,18,0]},()=>{B.box(.86,.34,.46,P.butter,{c2:P.butterL,t:.96});B.box(.1,.3,.44,P.butterL,.56,0,0,{r:[0,0,-24]})});
M.yeast=B=>B.g(0,0,0,{r:[0,-14,0]},()=>{B.box(.6,.74,.2,'#f2c26d',{c2:'#fed78d',t:.94});B.box(.64,.1,.07,'#deac60',0,.74,0);B.cyl(.2,.2,.025,'#fffcf3',0,.36,.1,{...q0,r:[90,0,0],n:14});B.ball(.12,'#ffbb38',0,.33,.125,{...q0,s:[1,.82,.35],n:[8,6]})});
M.milk=B=>{B.lathe([[0,0],[.24,0],[.27,.04],[.27,.5],[.22,.63],[.125,.74],[.125,.86],[.155,.88],[.155,.93],[0,.93]],'#eef3f4',{c2:'#ffffff',g:.06});B.cyl(.16,.16,.07,P.blue,0,.9,0,{n:14});B.cyl(.275,.275,.3,P.blueL,0,.1,0,{n:16,...q0});face3(B,0,.27,.277,.62,0,{R:.275,cheek:false})};
M.straw=B=>{B.lathe([[0,0],[.1,.04],[.25,.2],[.33,.42],[.32,.58],[.22,.7],[0,.73]],P.redD,{c2:'#ff5061',g:.05});for(let i=0;i<5;i++)B.g(0,.7,0,{r:[0,i*72,0]},()=>B.ext(SH.leaf(.26,.12),.035,P.leaf,0,.02,.04,{r:[-72,0,0],...q0}));B.cyl(.025,.03,.12,P.leafD,0,.7,0);
 [[-.6,.5],[.1,.55],[.75,.5],[-.3,.36],[.42,.35],[-.75,.3],[0,.2],[.9,.22],[-1.3,.45],[1.4,.4]].forEach(([a,y])=>{const r=y>.42?.32-(y-.42)*.3:.1+y*.55;B.ball(.024,'#ffde75',Math.sin(a)*r*1.02,y,Math.cos(a)*r*1.02,{...q0,n:[5,4],s:[1,1.4,1]})})};
M.blue=B=>{B.ball(.42,P.berryD,0,.4,0,{s:[1,.93,1],c2:'#6c86ff',g:.05});B.g(.06,.72,.2,{r:[-58,0,0]},()=>B.ext(SH.star(.13,.55,5),.04,'#2c3b91',0,0,0,q0));B.ball(.07,'#aebcff',-.2,.52,.3,{...q0,s:[1,1,.5],n:[6,5]})};
M.cherry=B=>{B.ball(.36,P.cherry,0,.36,0,{c2:'#ff3256',g:.08});B.tube([[0,.68,0],[.03,.88,0],[.14,1.04,0],[.26,1.1,0]],.026,P.leafD);B.g(.26,1.1,0,{r:[0,0,-40]},()=>B.ext(SH.leaf(.24,.11),.03,P.leaf,0,0,0,q0));B.ball(.07,'#ffb7c2',-.17,.5,.26,{...q0,s:[1,1,.5],n:[6,5]})};
M.star=B=>B.g(0,.5,0,{r:[-8,0,0]},()=>{B.ext(SH.star(.5,.55,5),.2,P.gold,0,0,0,{bev:.05,c2:'#ffdb6d'});face3(B,0,-.02,.16,.62,0,{cheek:false})});
M.heart=B=>B.g(0,.46,0,{r:[-8,0,0]},()=>{B.ext(SH.heart(1.12),.2,P.roseD,0,0,0,{bev:.07,c2:'#ff9cb0'});B.ball(.06,'#ffd6dd',-.2,.2,.18,{...q0,s:[1.3,1,.4],n:[6,5]})});
M.choco=B=>B.g(0,0,0,{r:[0,22,0]},()=>{B.box(.78,.14,.78,P.chocoD);for(const x of[-1,1])for(const z of[-1,1])B.box(.32,.1,.32,P.choco,x*.19,.14,z*.19,{t:.82,c2:'#a15d2e'})});
M.candle=B=>{B.cyl(.11,.11,.72,'#8ed1fa',0,0,0,{n:12,c2:'#c2e2f8'});for(let i=0;i<4;i++)B.tor(.112,.022,'#ffffff',0,.1+i*.17,0,{r:[70,i*40,0],n:[4,12],...q0});B.cyl(.012,.012,.08,P.ink,0,.72,0,{n:5});B.lathe([[0,0],[.07,.05],[.075,.1],[.04,.2],[0,.27]],'#ffa83f',0,.77,0,{glow:true,c2:'#ffe89e',g:0,n:8})};
M.flower=(B,lay)=>B.g(0,lay?.02:.3,0,{r:[lay?0:52,0,0]},()=>{for(let i=0;i<5;i++)B.g(0,0,0,{r:[0,i*72,0]},()=>B.ball(.2,'#fffaf5',0,.02,.27,{s:[1,.34,1.15],c2:'#ffffff',g:.1}));B.ball(.16,P.gold,0,.06,0,{s:[1,.6,1]})});
M.mint=B=>{B.g(0,.02,0,{r:[-20,0,24]},()=>B.ext(SH.leaf(.86,.32),.05,P.leaf,0,0,0,{c2:'#8cd74e'}));B.g(.04,.02,.05,{r:[-28,0,-34]},()=>B.ext(SH.leaf(.74,.28),.05,P.leafD,0,0,0,{c2:P.leaf}))};
M.sprinkle=B=>{[[P.rose,-.3,-.14,30],[P.blue,.24,-.26,100],[P.gold,-.02,.08,-35],[P.leaf,.36,.14,10],[P.lilac,-.32,.32,75],['#ffb67e',.1,.4,-15]].forEach(([c,x,z,a],i)=>B.g(x,.09+i%2*.03,z,{r:[0,a,90]},()=>{B.cyl(.085,.085,.34,c,0,-.17,0,{n:8});B.ball(.085,c,0,.17,0,{n:[8,5]});B.ball(.085,c,0,-.17,0,{n:[8,5]})}))};
M.bow=B=>B.g(0,.34,0,()=>{for(const d of[-1,1]){B.cone(.3,.46,P.rose,d*.46,0,0,{r:[0,0,d*90],s:[1,1,.55],n:8,c2:'#ffa6b7'});B.box(.13,.34,.06,P.roseD,d*.1,-.34,0,{r:[0,0,d*18]})}B.ball(.12,P.roseD,0,0,0,{s:[1,1,.8]})});
M.crown=B=>{B.cyl(.4,.36,.26,P.gold,0,0,0,{n:16,c2:'#ffdb6d'});for(let i=0;i<8;i++)B.g(0,.24,0,{r:[0,i*45,0]},()=>B.cone(.13,.3,P.gold,0,0,.31,{n:4,s:[1,1,.5]}));for(let i=0;i<8;i++)B.g(0,0,0,{r:[0,i*45,0]},()=>{B.ball(.04,i%2?P.blue:P.red,0,.13,.385,{...q0,n:[6,5]});B.ball(.035,'#ffffff',0,.55,.31,{...q0,n:[6,4]})})};
M.ears=B=>{for(const d of[-1,1])B.g(d*.2,0,0,{r:[0,0,-d*10]},()=>{B.ball(.17,'#fffaf2',0,.48,0,{s:[1,2.8,.55],c2:'#ffffff',g:.06});B.ball(.09,P.pink,0,.48,.07,{s:[1,3.6,.4],...q0})})};
M.hat=B=>{B.cone(.36,.84,P.mint,0,0,0,{n:14,c2:'#aff0d5'});for(const[y,r]of[[.14,.3],[.36,.207],[.56,.12]])B.tor(r,.03,P.rose,0,y,0,{r:[90,0,0],n:[5,14],...q0});B.ball(.1,P.gold,0,.86,0)};
M.cloud=B=>{B.cyl(.035,.035,.6,P.cream,0,0,0,{n:6});for(const[x,y,z,r,c]of[[-.2,.66,0,.27,'#ffc1d5'],[.2,.64,.02,.29,'#ffacc7'],[0,.86,0,.28,'#ffd5e2'],[0,.58,.16,.22,'#ffc1d5'],[.03,.7,-.16,.24,'#ffacc7']])B.ico(r,c,x,y,z,{d:1,noise:.06,flat:false,g:.04})};
M.sack=B=>{B.lathe([[0,0],[.28,0],[.4,.07],[.44,.3],[.4,.52],[.26,.67],[.2,.72],[.26,.82],[.32,.9],[.3,.93],[0,.86]],P.sackD,{c2:'#feefcc',g:.04,n:12});B.tor(.215,.035,'#d07a43',0,.715,0,{r:[90,0,0],n:[5,12]});B.g(0,.34,.445,{r:[-4,0,0]},()=>{B.cyl(.012,.012,.26,P.goldD,0,-.13,0,{n:4});for(let i=0;i<3;i++)for(const d of[-1,1])B.ball(.05,P.gold,d*.05,-.04+i*.075,0,{...q0,s:[.7,1.2,.5],n:[6,5],r:[0,0,-d*30]});B.ball(.05,P.gold,0,.2,0,{...q0,s:[.7,1.3,.5],n:[6,5]})})};
M.melon=B=>{B.ball(.5,'#34af13',0,.48,0,{s:[1.08,.95,1],c2:'#6bd03e',g:.06,n:[16,10]});for(let i=0;i<5;i++)B.tor(.495,.035,'#008215',0,.48,0,{r:[0,i*36,0],s:[1,.95,1.08],n:[4,20],...q0})};
M.balloon=B=>{B.ball(.36,P.lilac,0,.82,0,{s:[1,1.2,1],c2:'#d6c4ff',g:.08});B.cone(.06,.09,P.lilac,0,.33,0,{r:[180,0,0],n:6});B.tube([[0,.3,0],[.04,.2,0],[-.03,.1,0],[.02,0,0]],.01,P.ink,{n:[8,4]});B.ball(.07,'#e9e0ff',-.16,.98,.24,{...q0,s:[1,1.5,.5],n:[6,5]})};
M.moon=B=>B.g(0,.46,0,{r:[-6,0,0]},()=>{B.ext(SH.moon(),.2,P.gold,0,0,0,{bev:.04,c2:'#ffdf73'});B.ball(.045,P.ink,-.2,.08,.15,{...q0,s:[1,1.1,.5],n:[6,5]});B.tor(.07,.02,P.ink,-.14,-.1,.15,{...q0,arc:150,r:[0,0,190],n:[4,8]})});
M.butter2=B=>B.g(0,.42,0,()=>{for(const d of[-1,1])B.g(0,0,0,{r:[0,d*28,0]},()=>{B.ext(SH.circ(.3,14),.05,d<0?P.lilac:'#ac88ff',d*.3,.14,0,{s:[1,1.15,1]});B.ext(SH.circ(.21,12),.05,d<0?'#d0beff':P.lilac,d*.22,-.22,0);B.ball(.06,'#ffffff',d*.3,.2,.04,{...q0,s:[1,1,.4],n:[6,5]})});B.ball(.07,P.ink,0,-.02,.02,{s:[.8,4.4,.8],n:[6,6]})});
M.chef=B=>{B.cyl(.32,.3,.3,'#f4f0e7',0,0,0,{n:14,c2:'#ffffff'});for(const[x,z]of[[-.2,0],[.2,0],[0,.14],[0,-.14]])B.ball(.27,'#fffdf8',x,.5,z,{c2:'#ffffff',g:.05});B.ball(.26,'#fffdf8',0,.62,0)};
M.wheat=B=>{B.cyl(.022,.03,.6,P.goldD,0,0,0,{n:5});for(let i=0;i<4;i++)for(const d of[-1,1])B.ball(.075,d<0?P.gold:'#f1b200',d*.075,.5+i*.115,0,{s:[.8,1.3,.8],r:[0,0,-d*28],n:[6,5],g:.05});B.ball(.07,P.gold,0,.98,0,{s:[.8,1.4,.8],n:[6,5]})};
M.sprout=B=>{B.ball(.36,P.soil,0,0,0,{s:[1,.36,1],t1:90,c2:'#b17b51'});B.cyl(.03,.035,.3,P.leafD,0,.1,0,{n:6});for(const d of[-1,1])B.g(0,.38,0,{r:[0,0,-d*58]},()=>B.ext(SH.leaf(.34,.15),.04,d<0?P.leaf:P.leafD,0,0,0,{c2:'#95de59'}))};
// Quả cân: mỗi cỡ một màu, có số ở mặt trước
// Một món trên đĩa cân: một muỗng bột là một ụ bột nhỏ, một viên đường, một miếng bơ. Hình gọn và giống hệt nhau để bé đếm được từng cái.
M.uflour=B=>{B.cyl(.2,.215,.03,'#f3c98b',0,0,0,{n:14,g:0});B.ball(.185,P.flour,0,.03,0,{s:[1,.78,1],t1:90,c2:'#ffffff',n:[12,6],g:.12})};
M.usugar=B=>B.g(0,0,0,{r:[0,20,0]},()=>B.box(.3,.27,.3,'#e3edf5',{c2:'#ffffff',g:.06,t:.93}));
M.ubutter=B=>B.g(0,0,0,{r:[0,-14,0]},()=>B.box(.38,.2,.27,P.butter,{c2:P.butterL,t:.95}));
// Tấm lót đĩa cân: nền hồng nhạt cho bột trắng, đường trắng, bơ vàng đều nổi rõ
// Món mặn: đứng là hình cho nút và cho đĩa cân; nằm (lay) là lát mỏng đặt lên pizza
M.tomato=(B,lay,c='#ff4a2e',c2='#ff7a5c',hl='#ffb3a1')=>{if(lay){B.cyl(.4,.4,.07,'#ff4a2e',0,0,0,{n:14,c2:'#ff6a4e'});B.cyl(.31,.31,.012,'#ff8f77',0,.07,0,{n:12,...q0});for(let i=0;i<5;i++)B.ball(.05,'#ffe3b8',Math.cos(i*1.257)*.17,.085,Math.sin(i*1.257)*.17,{s:[1,.4,1],n:[6,4],...q0});return}
 B.ball(.4,c,0,.36,0,{s:[1.08,.88,1.08],c2,g:.06});for(let i=0;i<5;i++)B.g(0,.7,0,{r:[0,i*72,0]},()=>B.ext(SH.leaf(.25,.1),.03,P.leaf,0,.01,.03,{r:[-78,0,0],...q0}));B.cyl(.03,.035,.13,P.leafD,0,.69,0,{n:5});B.ball(.07,hl,-.2,.5,.27,{...q0,s:[1,1,.5],n:[6,5]})};
// Cà chua còn xanh (chưa chín) và quả chanh xanh
M.tomatoG=B=>M.tomato(B,0,'#8fd14f','#b9e588','#e2f6c8');
M.lime=B=>{B.ball(.38,'#b5dd2b',0,.34,0,{s:[1.16,.94,1],c2:'#d5ef6a',g:.05});B.ball(.07,'#8fbd18',-.45,.34,0,{n:[6,5]});B.ball(.06,'#e9f8a8',-.14,.5,.28,{...q0,s:[1,1,.5],n:[6,5]});
 B.cyl(.025,.03,.1,P.leafD,.1,.66,0,{n:5});B.g(.12,.72,0,{r:[0,35,0]},()=>B.ext(SH.leaf(.34,.15),.03,P.leaf,0,0,0,{r:[-72,0,0],...q0}))};
M.cheese=(B,lay)=>{if(lay){B.g(0,.03,0,{r:[-90,0,0]},()=>B.ext(SH.wavy(.36,5,.2),.05,'#ffe07a',0,0,0,{c2:'#fff0a8'}));return}
 B.g(0,0,0,{r:[0,-28,0]},()=>{B.ext([[-.46,0],[.46,0],[.46,.46]],.5,'#ffd23f',0,0,0,{c2:'#ffe680'});for(const[x,y,r]of[[.2,.14,.07],[-.08,.08,.05],[.34,.3,.045]])B.ball(r,'#eaa900',x,y,.25,{...q0,s:[1,1,.35],n:[7,5]})})};
M.sausage=(B,lay)=>{const f=()=>{B.cyl(.38,.38,.08,'#e8553d',0,0,0,{n:14,c2:'#f0705a'});for(const[x,z,r]of[[-.14,-.1,.06],[.1,.12,.05],[-.16,.16,.04],[.14,-.16,.04]])B.ball(r,'#ffb3a1',x,.08,z,{...q0,s:[1,.3,1],n:[6,4]})};lay?f():B.g(0,.4,0,{r:[62,0,0]},f)};
M.mushroom=(B,lay)=>{if(lay){B.g(0,.04,0,{r:[-90,0,0]},()=>{B.ext([[-.11,-.32],[.11,-.32],[.13,.02],[-.13,.02]],.07,'#fff2d9',0,0,0);B.ext(SH.circ(.42,8,180,0),.08,'#dba873',0,0,0,{c2:'#eec497'})});return}
 B.cyl(.13,.17,.38,'#fff2d9',0,0,0,{n:8,c2:'#ffffff'});B.cyl(.4,.4,.035,'#f6dfc0',0,.33,0,{n:12,...q0});B.ball(.42,'#dba873',0,.36,0,{t1:90,s:[1,.86,1],n:[12,6],c2:'#eec497'});for(const[x,y,z,r]of[[-.17,.61,.2,.05],[.15,.58,.22,.04],[.02,.69,.06,.045]])B.ball(r,'#fff2d9',x,y,z,{...q0,n:[6,5]})};
M.corn=(B,lay)=>{if(lay){for(const[x,z]of[[0,0],[.16,.06],[-.14,.1],[.04,-.16],[-.1,-.1]])B.ball(.09,'#ffd23f',x,.05,z,{s:[1,.7,1.2],n:[6,5],c2:'#ffe680'});return}
 B.ball(.24,'#ffd23f',0,.52,0,{s:[1,1.9,1],n:[10,8],c2:'#ffe680',g:.06});for(const d of[-1,1])B.g(d*.1,.06,.06,{r:[14,0,-d*26]},()=>B.ext(SH.leaf(.62,.2),.03,P.leaf,0,0,0,{c2:'#8cd74e'}))};
// Cây mía: ba đốt tím, mỗi đốt cách nhau một vòng sẫm, lá xanh ở ngọn
M.cane=B=>{for(let i=0;i<3;i++){B.cyl(.12,.12,.3,'#a66cf0',0,i*.33,0,{n:8,c2:'#c29bf7'});B.cyl(.135,.135,.035,'#6a35b8',0,i*.33+.295,0,{n:8})}for(const[rx,rz]of[[0,-36],[0,36],[-30,0],[30,6]])B.g(0,.98,0,{r:[rx,0,rz]},()=>B.ext(SH.leaf(.55,.09),.02,P.leaf,0,0,0,q0))};
M.cane.view={yaw:14,pitch:10};
// Máy nhào bột: thân xanh, tô thép, móc nhào. Có máy thì bé không phải nhào tay. ph = 0, 1, 2: móc nhào quay thêm một phần ba vòng.
M.may=(B,ph=0)=>{const c='#3fc6e8',c2='#8adcf3',st='#dfe7ea',a=ph*120/57.3;
 B.box(1,.14,.66,c,0,0,0,{c2,t:.94});B.box(.26,.7,.34,c,-.34,.14,0,{c2});
 B.g(-.34,.8,0,{r:[0,0,-4]},()=>{B.box(.9,.28,.4,c,.3,0,0,{c2,t:.9});B.ball(.2,c,.74,.14,0,{s:[1,.7,1],n:[10,8],c2})});
 B.cyl(.07,.07,.1,st,.2,.7,0,{n:8});
 B.lathe([[0,0],[.2,0],[.24,.04],[.36,.36],[.33,.36],[.22,.08],[0,.08]],st,.2,.14,0,{c2:'#ffffff',n:14});
 B.ball(.27,'#ffde99',.2,.4,0,{s:[1,.62,1],n:[10,6],c2:'#fff0c4'});
 // phần quay: móc nhào và hai cục bột bám quanh móc
 B.g(.2,0,0,{r:[0,ph*120,0]},()=>{B.cyl(.026,.026,.2,'#9fb0c0',0,.52,0,{n:6});B.tor(.1,.026,'#9fb0c0',.02,.53,0,{arc:250,n:[5,12],r:[0,0,-125]});
  B.ball(.085,'#fff0c4',.15,.53,0,{s:[1,.7,1],n:[8,5]});B.ball(.06,'#ffd27a',-.13,.52,.06,{s:[1,.7,1],n:[8,5]})});
 B.ball(.055,P.red,-.34,.62,.19,{n:[8,6]});B.cyl(.05,.05,.03,'#fffcf3',-.34,.38,.17,{r:[90,0,0],n:10,...q0})};
M.may.view={yaw:-28,pitch:16};
// Cà chua và phô mai đặt lên đĩa cân
M.utomato=B=>B.g(0,0,0,{s:.52},()=>M.tomato(B));
M.ucheese=B=>B.g(0,0,0,{s:.5,r:[0,20,0]},()=>M.cheese(B));
M.liner=B=>B.cyl(1.1,1.1,.018,'#ffd3dc',0,0,0,{n:30,g:0});
M.weight=(B,v)=>{const[r,h,c]={1:[.2,.2,'#91e4be'],2:[.25,.28,'#ffc46c'],5:[.32,.38,'#c4a8ff']}[v];B.cyl(r*.86,r,h,c,0,0,0,{n:16,c2:c});B.cyl(r*.3,r*.42,h*.3,c,0,h,0,{n:10});B.ball(r*.36,c,0,h*1.42,0,{s:[1,.8,1]});B.txt(String(v),0,h*.5,r*.945,{w:r*1.42,fg:P.ink,bg:'#fffcf3',r:[-Math.atan(.14*r/h)*57.3,0,0]})};
M.w1=B=>M.weight(B,1);M.w2=B=>M.weight(B,2);M.w5=B=>M.weight(B,5);
M.coin=B=>{B.cyl(.3,.3,.07,P.goldD,0,0,0,{n:16});B.cyl(.25,.25,.02,P.gold,0,.07,0,{n:16,...q0});B.g(0,.09,0,{r:[-90,0,0]},()=>B.ext(SH.star(.14,.5),.02,'#ffe38b',0,0,0,q0))};

/* Bánh. Thân bánh nặn trước; món trang trí thả đúng chỗ bé chạm, bằng tia chiếu từ máy chụp. */
const lt=(h,k=.22)=>'#'+[1,3,5].map(i=>{const v=parseInt(h.slice(i,i+2),16);return Math.round(v+(255-v)*k).toString(16).padStart(2,'0')}).join('');
const CAKEFRAME={at:[0,.58,0],h:.8},CAKEVIEW={yaw:0,pitch:26,frame:CAKEFRAME};
const LAY={sprinkle:1,choco:1,flower:1,tomato:1,cheese:1,sausage:1,mushroom:1,corn:1};
const CAKE3={
 cupcake(B,b,c,F){B.cyl(.44,.31,.5,dk(b,.9),0,0,0,{n:14,flat:true,c2:b});
  for(const[r,y,k]of[[.5,.56,.5],[.4,.73,.52],[.28,.89,.56],[.15,1.01,.8]])B.ball(r,c,0,y,0,{s:[1,k,1],c2:lt(c),g:.06,n:[14,8]});
  F(0,.27,.385,.66,{R:.38,r:[14,0,0]});return[0,1.1,0]},
 cookie(B,b,c,F){B.g(0,.56,0,{r:[58,0,0]},()=>{B.cyl(.62,.6,.16,b,0,0,0,{n:22,c2:lt(b,.12)});B.g(0,.185,0,{r:[-90,0,0]},()=>{B.ext(SH.wavy(.45,7,.09),.05,c,0,0,0,{c2:lt(c)});face3(B,0,-.02,.04,.9,F.k)})});return[0,1.02,-.36]},
 donut(B,b,c,F){B.g(0,.52,0,{r:[54,0,0]},()=>{B.tor(.4,.22,b,0,0,0,{r:[90,0,0],n:[10,22],c2:lt(b,.14)});B.tor(.4,.235,c,0,.075,0,{r:[90,0,0],s:[1,1,.78],n:[10,22],c2:lt(c)});
   for(let i=0;i<7;i++){const a=i*51+B.rnd(0,20);B.ball(.07,c,Math.cos(a/57.3)*.615,.02,Math.sin(a/57.3)*.615,{s:[1,1.6+B.rnd(),1],n:[6,5],...q0})}
   B.g(0,.275,.41,{r:[-90,0,0]},()=>face3(B,0,0,0,.52,F.k,{cheek:false}))});return[0,.98,-.34]},
 cake(B,b,c,F){B.cyl(.74,.68,.05,'#f6f2ea',0,0,0,{n:24,c2:'#ffffff'});B.cyl(.56,.56,.4,b,0,.05,0,{n:22,c2:lt(b,.12)});B.cyl(.585,.585,.1,c,0,.4,0,{n:22,c2:lt(c)});
  for(let i=0;i<11;i++){const a=i*32.7/57.3;B.ball(.075,c,Math.sin(a)*.565,.4,Math.cos(a)*.565,{s:[1,1.3+(i*7%5)*.28,1],n:[6,5],...q0})}
  B.cyl(.38,.38,.32,b,0,.5,0,{n:20,c2:lt(b,.12)});B.cyl(.405,.405,.09,c,0,.76,0,{n:20,c2:lt(c)});
  for(let i=0;i<8;i++){const a=i*45/57.3+.3;B.ball(.065,c,Math.sin(a)*.385,.76,Math.cos(a)*.385,{s:[1,1.3+(i*5%4)*.3,1],n:[6,5],...q0})}
  F(0,.235,.565,.74,{R:.56});return[0,.86,0]},
 bread(B,b,c,F){B.box(1.04,.38,.7,dk(b,.9),0,0,0,{c2:b});B.cyl(.52,.52,.7,b,0,.38,-.35,{arc:180,a0:90,r:[90,0,0],n:18,c2:lt(b,.1),g:.05});
  B.cyl(.48,.48,.03,'#fff0d1',0,.38,.345,{arc:180,a0:90,r:[90,0,0],n:18,...q0});B.box(.96,.34,.03,'#fff0d1',0,.03,.36,q0);
  B.cyl(.545,.545,.6,c,0,.38,-.3,{arc:104,a0:128,r:[90,0,0],n:12,c2:lt(c),g:.04});for(let i=0;i<5;i++){const a=(-40+i*20)/57.3;B.ball(.07,c,Math.sin(a)*.53,.38+Math.cos(a)*.53,.3,{s:[1,1.4+(i*3%4)*.3,.8],n:[6,5],...q0})}
  F(0,.36,.385,.86);return[0,.9,0]},
 pizza(B,b,c,F){B.g(0,.57,0,{r:[58,0,0]},()=>{B.cyl(.64,.6,.1,dk(b,.94),0,0,0,{n:24,c2:b});B.tor(.6,.055,b,0,.1,0,{r:[90,0,0],n:[6,24],c2:lt(b,.14)});B.cyl(.56,.56,.03,'#ff4b2d',0,.09,0,{n:22,...q0});
   B.g(0,.125,0,{r:[-90,0,0]},()=>{B.ext(SH.wavy(.47,8,.08,1),.03,c,0,0,0,{c2:lt(c)});face3(B,0,-.02,.03,.86,F.k)})});return[0,1.04,-.37]},
 tart(B,b,c,F){B.cyl(.62,.52,.46,dk(b,.92),0,0,0,{n:16,flat:true,c2:b});B.tor(.61,.045,lt(b,.1),0,.455,0,{r:[90,0,0],n:[6,20]});B.cyl(.57,.57,.04,c,0,.45,0,{n:22,c2:lt(c)});
  for(let i=0;i<8;i++){const a=i*45/57.3;B.ball(.07,lt(c,.3),Math.sin(a)*.44,.5,Math.cos(a)*.44,{s:[1,.7,1],n:[6,5],...q0})}
  F(0,.24,.585,.76,{R:.57,r:[12,0,0]});return[0,.52,0]}
};
function cakeBody(o){const B=W3.kit(),F=(x,y,z,s,q)=>face3(B,x,y,z,s,o.face,q);F.k=o.face;const hat=CAKE3[o.t](B,baseCol(o),topCol(o),F);return{mesh:B.mesh(),hat}}
// Điểm trên bánh ứng với chỗ (x, y) trong khung ảnh 200 x 206 của bánh
function cakeSpot(body,x,y){const r=W3.frameRay(CAKEFRAME,(x-100)/103,1-(y+12)/103,0,26),h=r.intersectObject(body,true)[0];return h?{p:h.point,n:h.face.normal.clone().transformDirection(h.object.matrixWorld)}:null}
// Thả món k lên thân bánh (mesh) ở chỗ (x, y) của khung ảnh, dựng vào bộ K
function cakeTop(K,mesh,k,x,y){if(!M[k])return;let s=cakeSpot(mesh,x,y);
 // Chỗ chạm trượt ra ngoài bánh thì kéo dần về giữa bánh
 for(let i=1;!s&&i<=4;i++)s=cakeSpot(mesh,x+(100-x)*i/4,y+(90-y)*i/4);if(!s)return;
 if(LAY[k]){const T=THREE,e=new T.Euler().setFromQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),s.n),'YXZ');K.use(M[k],s.p.x,s.p.y,s.p.z,{s:.3,r:[e.x*57.3,e.y*57.3,e.z*57.3]},1)}
 else K.use(M[k],s.p.x+s.n.x*.03,s.p.y-.02,s.p.z+s.n.z*.03+.02,{s:.3})}
const cakeHat=(K,o,hat)=>{if(o.hat&&M[o.hat])K.use(M[o.hat],hat[0],hat[1]-.02,hat[2],{s:.46})};
function cake3(o){const G=new THREE.Group(),{mesh,hat}=cakeBody(o);G.add(mesh);mesh.updateMatrixWorld(true);
 const K=W3.kit();for(const[k,x,y]of o.tops||[])cakeTop(K,mesh,k,x,y);
 cakeHat(K,o,hat);G.add(K.mesh());return G}
// Cái bánh bé đang trang trí. Thân bánh nặn một lần, mỗi món trang trí là một cụm lưới riêng: bé đặt thêm hay bỏ bớt một món thì không phải nặn lại cả bánh.
// Hạt giống màu nối từ món trước sang món sau rồi sang phụ kiện, nên bánh ra y hệt cake3 nặn một lượt. sync() đưa bánh về đúng với o hiện giờ.
function cakeLive(o){const G=new THREE.Group(),s0=W3.kit().seed,drop=m=>{G.remove(m);W3.free(m)};let key='',body,hat,tops=[],hatM=null,hatId='';
 const kit=()=>W3.kit(tops.length?tops[tops.length-1].seed:s0);
 return{G,sync(){const bk=[o.t,o.f,o.c,o.face].join(),list=o.tops||[];
  // thân bánh đổi (vị, màu kem, khuôn mặt) thì nặn lại hết
  if(bk!=key){[...G.children].forEach(drop);tops=[];hatM=null;hatId='';key=bk;const b=cakeBody(o);body=b.mesh;hat=b.hat;G.add(body);body.updateMatrixWorld(true)}
  let i=0;while(i<tops.length&&i<list.length&&tops[i].id==list[i].join())i++;
  const ch=i<tops.length||i<list.length||hatId!=(o.hat||'');
  while(tops.length>i)drop(tops.pop().m);
  for(;i<list.length;i++){const K=kit();cakeTop(K,body,...list[i]);const m=K.mesh();G.add(m);tops.push({m,seed:K.seed,id:list[i].join()})}
  if(ch){if(hatM)drop(hatM);const K=kit();cakeHat(K,o,hat);G.add(hatM=K.mesh());hatId=o.hat||''}
  return G}}}
const cakeHit=(o,x,y)=>{const b=cakeBody(o);b.mesh.updateMatrixWorld(true);const s=cakeSpot(b.mesh,x,y);W3.free(b.mesh);return!!s};

/* Các bạn thú: chỉ nặn cái đầu. mood 1 là đang cười tít, mood 2 là đang buồn (lông mày chếch, miệng mếu). */
const PAL3=[['#fcf3ea','#ffbac8'],['#dd9056','#ffc889'],['#ffb15c','#fff1dc'],['#78dd43','#caf5af'],['#ff863d','#fff1e0'],['#fbf8f2','#3d3338'],['#ffbac9','#ff97b0'],['#ffdb4e','#ffa62e'],['#ffdcc6','#fffdf8']];
// Số 9 là bạn Hana ở Nhật Bản: dựng như bạn mèo, lông trắng có đốm cam và đốm nâu, cổ đeo vòng đỏ có chuông vàng
M.pal=(B,i,mood=0)=>{if(PALX[i])return PALX[i].m3(B,mood);const hana=i==9,[a,b]=hana?['#fffaf2','#ffdfe5']:PAL3[i],ink=P.ink,two=f=>{f(-1);f(1)};if(hana)i=2;
 B.ball(.5,a,0,.5,0,{s:[1.07,.92,.97],n:[18,12],c2:lt(a,.2),g:.07});
 if(i==0)two(d=>B.g(d*.2,.86,-.02,{r:[0,0,-d*9]},()=>{B.ball(.13,a,0,.36,0,{s:[1,3,.55],n:[10,8]});B.ball(.07,b,0,.36,.055,{s:[1,3.9,.4],n:[8,8],...q0})}));
 if(i==1||i==5)two(d=>{B.ball(.17,i==5?b:a,d*.4,.88,-.03,{n:[10,8]});if(i==1)B.ball(.1,b,d*.4,.88,.07,{s:[1,1,.5],n:[8,6],...q0})});
 if(i==2||i==4)two(d=>B.g(d*.3,.8,-.02,{r:[0,0,-d*16]},()=>{B.cone(i==4?.2:.18,i==4?.44:.32,a,0,0,0,{n:8,s:[1,1,.6]});B.cone(i==4?.12:.1,i==4?.3:.2,i==4?'#5d3828':b,0,.03,.05,{n:8,s:[1,1,.5],...q0})}));
 if(i==6)two(d=>B.g(d*.33,.82,0,{r:[18,0,-d*36]},()=>B.cone(.17,.26,b,0,0,0,{n:6,s:[1,1,.5]})));
 if(i==7)for(const[x,r]of[[-.06,-22],[.02,0],[.1,24]])B.g(x,.92,0,{r:[0,0,-r]},()=>B.ball(.05,b,0,.09,0,{s:[1,2.6,.8],n:[6,5]}));
 // Cừu: hai tai cụp, lông trắng xoăn phủ đỉnh đầu, hai bên và sau gáy, một chỏm trên trán
 if(i==8){two(d=>B.g(d*.5,.5,.02,{r:[0,0,-d*24]},()=>{B.ball(.15,a,d*.08,0,0,{s:[1.35,.5,.62],n:[10,6]});B.ball(.09,'#ff9fb4',d*.09,-.005,.06,{s:[1.3,.45,.4],n:[8,5],...q0})}));
  for(const[x,y,z,r]of[[0,1,-.02,.2],[-.24,.93,.02,.19],[.24,.93,.02,.19],[-.42,.78,-.02,.17],[.42,.78,-.02,.17],[-.13,.9,.24,.15],[.13,.9,.24,.15],[0,.84,.34,.13],[0,.9,-.3,.2],[-.3,.74,-.3,.2],[.3,.74,-.3,.2],[0,.6,-.42,.22]])B.ball(r,b,x,y,z,{n:[8,6],c2:'#ffffff',g:.05})}
 const ey=i==3?.9:.56,ex=i==3?.25:.2,ez=i==3?.21:.445;
 if(i==3)two(d=>{B.ball(.17,a,d*ex,.88,.02,{n:[10,8]});B.ball(.115,'#ffffff',d*ex,.9,.1,{n:[10,8],...q0})});
 if(i==5)two(d=>B.g(d*.2,.55,.4,{r:[-6,d*24,d*22]},()=>B.ball(.13,b,0,0,0,{s:[1,1.25,.45],n:[10,8],...q0})));
 const pc=i==5?'#ffffff':ink;
 two(d=>B.g(d*ex,ey,ez+(i==5?.05:0),{r:[0,d*(i==3?8:22),0]},()=>{if(mood==1)B.tor(.07,.024,pc,0,-.02,.03,{...q0,arc:180,n:[5,8]});else{B.ball(.062,pc,0,0,0,{...q0,s:[1,1.12,.55],n:[8,6]});B.ball(.022,i==5?ink:'#ffffff',-.02,.026,.03,{...q0,n:[6,4]});
   if(mood==2)B.g(0,i==3?.15:.13,.02,{r:[0,0,-d*24]},()=>B.ball(.07,pc,0,0,0,{...q0,s:[1,.24,.3],n:[8,4]}))}}));
 two(d=>B.g(d*.36,.4,.33,{r:[0,d*48,0]},()=>B.ball(.07,'#ff93a4',0,0,0,{...q0,s:[1,.7,.3],n:[8,6]})));
 if([1,2,4].includes(i))B.ball(.2,b,0,.37,.38,{s:[i==4?1.25:1.1,.78,.6],n:[12,8],g:.04});
 const my=i==6?.26:.3,mz=i==6?.47:[1,2,4].includes(i)?.5:.475;
 if(i==6){B.cyl(.14,.15,.09,b,0,.42,.44,{r:[90,0,0],n:12,s:[1,1,.8]});two(d=>B.ball(.025,ink,d*.05,.42,.54,{...q0,n:[6,4]}))}
 else if(i==7)B.ball(.17,b,0,.4,.46,{s:[1.25,mood==1?.6:.42,.9],n:[10,6],c2:lt(b)});
 else if(i!=3)B.ball(.048,i==0||i==8?'#ff899e':ink,0,.44,i==0?.49:[1,2,4].includes(i)?.52:.49,{...q0,s:[1.2,.85,.6],n:[8,6]});
 if(hana){B.ball(.2,'#ffa64d',-.3,.78,.14,{s:[1.1,.8,.9],n:[10,8],c2:'#ffc078'});B.ball(.15,'#5d4a44',.36,.76,.04,{s:[1,.85,.9],n:[10,8]});B.tor(.4,.05,'#e8203f',0,.13,.02,{r:[90,0,0],n:[6,20],s:[1.04,.95,1]});B.ball(.085,'#ffc500',0,.11,.41,{n:[10,8],c2:'#ffe27a'})}
 if(i!=7){if(mood==1)B.cyl(.085,.085,.03,'#c70031',0,my+.04,mz,{...q0,arc:180,a0:-90,r:[90,0,0],n:10});else if(mood==2)B.tor(i==3?.11:.065,.022,ink,0,my-.03,mz-.005,{...q0,arc:i==3?150:180,r:[0,0,i==3?15:0],n:[5,10]});else B.tor(i==3?.13:.07,.022,ink,0,my+.05,mz-.005,{...q0,arc:i==3?150:180,r:[0,0,i==3?195:180],n:[5,10]})}
};
M.pal.view={yaw:6,pitch:14,shadow:false,pad:.03};
for(const k of['egg','milk','star','moon'])M[k].view={yaw:7};

/* Con vật nguyên con, quay mặt về +x */
M.hen=B=>{const w='#fcf5ea',w2='#f4e7ce',or='#ffa62e';
 B.ball(.3,w,0,.4,0,{s:[1.15,1,.95],c2:'#ffffff',g:.08});B.ball(.19,w,.3,.7,0,{c2:'#ffffff',g:.04});
 for(const a of[30,48,66])B.cone(.1,.34,w2,-.3,.44,0,{r:[0,0,a],s:[1,1,.4],n:5});
 for(const[x,y]of[[.24,.89],[.31,.91],[.38,.88]])B.ball(.055,P.red,x,y,0,{n:[6,5]});
 B.cone(.055,.15,or,.46,.68,0,{r:[0,0,-90],n:5});B.ball(.04,P.red,.42,.58,0,{s:[1,1.5,1],n:[6,5]});
 for(const d of[-1,1]){B.ball(.03,P.ink,.4,.74,d*.14,{...q0,n:[6,5]});B.ball(.17,w2,-.02,.42,d*.25,{s:[1.2,.8,.4],n:[8,6]});B.cyl(.018,.018,.16,or,.04,0,d*.1,{n:5});B.box(.13,.025,.08,or,.07,0,d*.1)}};
M.cow=B=>{const w='#fbf6ee',br='#9c5d36',pk='#ffbac8';
 B.ball(.4,w,0,.66,0,{s:[1.45,.95,.95],n:[14,10],c2:'#ffffff',g:.1});
 for(const[x,y,z,r]of[[-.2,.86,.22,.2],[.15,.74,-.31,.17],[-.38,.64,-.27,.16],[.1,.9,.1,.12],[.2,.6,.33,.12]])B.ball(r,br,x,y,z,{s:[1,.8,.7],n:[8,6],...q0});
 B.ball(.27,w,.64,.92,0,{s:[1.05,1,.98],n:[12,10],c2:'#ffffff',g:.05});B.ball(.18,pk,.83,.82,0,{s:[.8,.75,1.12],n:[10,8]});B.ball(.1,br,.6,1.06,.12,{s:[1,.6,1],n:[6,5],...q0});
 for(const d of[-1,1]){B.ball(.025,P.ink,.955,.84,d*.07,{...q0,n:[6,4]});B.ball(.038,P.ink,.83,1,d*.15,{...q0,n:[6,5]});B.cone(.045,.15,'#f7dba1',.6,1.12,d*.15,{r:[0,0,d*0],n:5});B.ball(.085,d>0?br:w,.54,1.02,d*.27,{s:[.6,.85,1.4],n:[6,5]})}
 for(const[x,z]of[[-.36,-.2],[-.36,.2],[.34,-.2],[.34,.2]]){B.cyl(.08,.07,.4,w,x,0,z,{n:8});B.cyl(.075,.075,.09,'#614532',x,0,z,{n:8,...q0})}
 B.ball(.13,pk,-.12,.33,0,{s:[1.2,.8,1],n:[8,6]});B.tube([[-.56,.76,0],[-.7,.64,0],[-.73,.4,0]],.02,w);B.ball(.05,br,-.73,.36,0,{n:[6,5]})};
M.bunny=B=>{const w='#f9eddc',w2='#f2d8b1';
 B.ball(.26,w,0,.27,0,{s:[1.2,1,1],c2:'#fffaf2',g:.08});B.ball(.18,w,.26,.5,0,{c2:'#fffaf2'});B.ball(.09,'#ffffff',-.3,.26,0,{n:[6,5]});
 for(const d of[-1,1]){B.ball(.06,w,.24,.78,d*.07,{s:[.8,3,.5],r:[0,0,10],n:[6,6]});B.ball(.03,P.pink,.265,.78,d*.085,{s:[.6,3.6,.4],r:[0,0,10],n:[6,5],...q0});B.ball(.022,P.ink,.38,.54,d*.1,{...q0,n:[6,4]});B.ball(.09,w2,.14,.06,d*.16,{s:[1.5,.6,.9],n:[6,5]})}
 B.ball(.025,'#ff899e',.435,.48,0,{...q0,n:[6,4]})};

/* Những món trong sổ tiền: mua được thì hiện ra ngoài làng */
M.heo=B=>{const p='#ffacbd',p2='#ff86a0';B.ball(.4,p,0,.46,0,{s:[1.25,1,1],n:[14,10],c2:lt(p),g:.08});B.cyl(.13,.14,.1,p2,.5,.44,0,{r:[0,0,-90],n:10});
 for(const d of[-1,1]){B.ball(.022,P.ink,.61,.46,d*.05,{...q0,n:[6,4]});B.ball(.035,P.ink,.38,.62,d*.2,{...q0,n:[6,5]});B.cone(.1,.16,p2,.2,.8,d*.2,{r:[d*20,0,-20],s:[1,1,.5],n:5});for(const x of[-.25,.25])B.cyl(.085,.075,.14,p2,x,0,d*.2,{n:8})}
 B.box(.24,.02,.05,P.ink,-.04,.855,0,q0);B.tor(.07,.02,p2,-.52,.5,0,{arc:300,n:[5,10]})};
M.com=B=>{B.lathe([[0,0],[.26,0],[.3,.05],[.5,.4],[.52,.44],[.46,.44],[.26,.08],[0,.08]],P.blue,{c2:'#97cef1',n:18});B.ball(.47,'#fffdf7',0,.42,0,{s:[1,.5,1],t1:90,n:[14,6]});
 B.ball(.14,'#ffaf4c',-.14,.6,.14,{s:[1,.6,1],n:[8,6]});B.g(.16,.58,.02,{r:[-50,30,0]},()=>B.ext(SH.leaf(.34,.14),.04,P.leaf,0,0,0,q0));B.ball(.09,P.red,.02,.6,-.18,{n:[8,6]})};
M.congvien=B=>{const w=P.wood;for(const d of[-1,1]){B.cyl(.04,.05,1.25,w,d*.55,0,.22,{r:[-11,0,0],n:6});B.cyl(.04,.05,1.25,w,d*.55,0,-.22,{r:[11,0,0],n:6})}B.cyl(.045,.045,1.3,P.woodD,-.65,1.2,0,{r:[0,0,-90],n:6});
 for(const d of[-1,1])B.cyl(.012,.012,.82,P.ink,d*.2,.36,0,{n:4,...q0});B.box(.52,.05,.2,P.rose,0,.33,0);B.ball(.3,P.leaf,.9,.75,-.3,{n:[8,6],flat:true});B.cyl(.06,.07,.5,P.woodD,.9,0,-.3,{n:6})};
M.keo=B=>B.g(0,0,0,{r:[0,0,-6]},()=>{B.cyl(.03,.03,.6,P.cream,0,0,0,{n:6});B.cyl(.4,.4,.14,'#ff9eb8',0,.9,-.07,{r:[90,0,0],n:20,c2:'#ffbacc'});B.tor(.27,.035,'#ffffff',0,.9,.08,{n:[4,18],arc:300,...q0});B.tor(.13,.035,'#ffffff',0,.9,.08,{n:[4,12],arc:280,r:[0,0,120],...q0})});
M.qua=B=>{B.box(.86,.56,.86,P.mint,0,0,0,{c2:'#acf0d3'});B.box(.94,.16,.94,'#5ad7a9',0,.56,0);B.box(.16,.74,.96,P.rose,0,0,0,q0);B.box(.96,.74,.16,P.rose,0,0,0,q0);
 for(const d of[-1,1])B.tor(.13,.045,P.roseD,d*.14,.84,0,{r:[0,0,d*30],n:[5,10],s:[1,1.3,1]});B.ball(.07,P.roseD,0,.76,0,{n:[6,5]})};
M.ngu=B=>{B.box(1.3,.2,.8,P.wood,0,.14,0);for(const[x,z]of[[-.6,-.34],[-.6,.34],[.6,-.34],[.6,.34]])B.cyl(.05,.05,.16,P.woodD,x,0,z,{n:6});B.box(.1,.7,.84,P.woodD,-.66,.1,0);B.box(.1,.42,.84,P.woodD,.66,.1,0);
 B.box(1.22,.12,.76,'#fffcf3',0,.34,0);B.box(.82,.14,.8,P.lilac,.2,.4,0,{c2:'#d3beff'});B.ball(.17,'#ffffff',-.42,.5,0,{s:[1,.5,1.6],n:[8,6]});B.ball(.14,'#ffdeb6',-.38,.62,0,{n:[8,6]});
 B.txt('z',-.2,1.0,0,{w:.3,fg:P.blueD});B.txt('z',.08,1.24,0,{w:.4,fg:P.blueD})};
M.sach=B=>B.g(0,.1,0,{r:[-62,0,0]},()=>{for(const d of[-1,1]){B.box(.6,.84,.06,P.blue,d*.31,0,-.03,{r:[0,d*-10,0]});B.box(.54,.78,.06,'#fffcf3',d*.3,.03,.02,{r:[0,d*-10,0]})}
 B.ext(SH.heart(.42),.03,P.rose,-.3,.46,.1,{r:[0,10,0],...q0});for(const y of[.26,.42,.58])B.box(.34,.035,.02,P.lilac,.3,y,.1,{r:[0,-10,0],...q0})});
M.khoa=B=>{for(const d of[-1,1])B.cyl(.035,.045,1.3,P.woodD,d*.5,0,.0,{r:[d*0,0,d*-8],n:5});B.cyl(.035,.045,1.2,P.woodD,0,0,-.3,{r:[14,0,0],n:5});
 B.box(1.26,.86,.07,P.wood,0,.44,.05,{r:[-8,0,0]});B.box(1.1,.7,.03,'#41a079',0,.52,.1,{r:[-8,0,0],...q0});
 B.g(0,.62,.14,{s:.36,r:[-8,0,0]},()=>{B.cyl(.44,.31,.5,'#ffc980',0,0,0,{n:10,flat:true});for(const[r,y]of[[.5,.56],[.38,.76],[.22,.94]])B.ball(r,P.pink,0,y,0,{s:[1,.5,1],n:[10,6]})})};
M.gau=B=>{const a='#db8e56',b='#fdc683';B.ball(.34,a,0,.36,0,{s:[1,1.05,.9],c2:lt(a,.12)});B.ball(.2,b,0,.34,.2,{s:[1,1.1,.6],n:[10,8]});B.ball(.3,a,0,.86,0,{c2:lt(a,.14)});B.ball(.13,b,0,.8,.24,{s:[1.2,.9,.6],n:[8,6]});B.ball(.04,P.ink,0,.84,.31,{...q0,n:[6,5]});
 for(const d of[-1,1]){B.ball(.11,a,d*.24,1.1,0,{n:[8,6]});B.ball(.035,P.ink,d*.12,.92,.26,{...q0,n:[6,5]});B.ball(.13,a,d*.36,.44,.08,{s:[.8,1.3,.8],r:[0,0,d*30],n:[8,6]});B.ball(.14,a,d*.2,.1,.2,{s:[.9,.7,1.3],n:[8,6]})}
 for(const d of[-1,1])B.cone(.09,.16,P.rose,d*.14,.6,.26,{r:[0,0,d*90],s:[1,1,.5],n:5});B.ball(.045,P.roseD,0,.6,.27,{n:[6,5]})};
M.xe=B=>{B.box(1.3,.3,.62,P.red,0,.16,0,{c2:'#ff6f7d',t:[.96,.9]});B.box(.66,.26,.54,P.blueL,-.06,.46,0,{t:[.72,.86],c2:'#e4eff6'});B.box(.7,.05,.56,P.red,-.06,.7,0,{t:[.9,.9]});
 for(const x of[-.4,.4])for(const d of[-1,1]){B.cyl(.17,.17,.12,'#4b3a33',x,.17,d*.3-.06,{r:[90,0,0],n:12});B.cyl(.08,.08,.02,'#fffcf3',x,.17,d*.37,{r:[90,0,0],n:8,...q0})}
 for(const d of[-1,1])B.ball(.06,P.gold,.65,.34,d*.2,{n:[6,5],glow:true})};
M.robot=B=>{B.cyl(.012,.012,.18,P.stoneD,0,1.12,0,{n:4});B.ball(.06,P.red,0,1.32,0,{n:[6,5]});B.box(.62,.42,.5,P.mint,0,.72,0,{c2:'#b3f2d7',t:.94});B.box(.5,.42,.4,P.blue,0,.24,0,{c2:'#8fcdf2'});
 for(const d of[-1,1]){B.ball(.06,P.ink,d*.14,.94,.25,{...q0,s:[1,1,.5],n:[8,6]});B.cyl(.05,.05,.3,P.stoneD,d*.33,.3,0,{n:6});B.box(.16,.2,.24,P.stoneD,d*.14,0,0)}
 B.box(.2,.03,.02,P.ink,0,.8,.25,q0);B.ball(.08,P.gold,0,.45,.2,{s:[1,1,.5],n:[8,6]})};
M.kho=B=>{B.box(1.3,.9,1,P.wood,0,0,0,{c2:P.woodL});for(const x of[-.44,-.22,0,.22,.44])B.box(.02,.9,.02,P.woodD,x,0,.5,q0);B.ext([[-.8,0],[0,.5],[.8,0]],1.2,P.brick,0,.9,0,{c2:'#fe946e'});B.box(.5,.64,.04,'#614532',0,0,.5,q0);
 B.use(M.sack,-.16,0,.62,{s:.42});B.use(M.sack,.2,0,.68,{s:.42,r:[0,40,0]})};
// ấm đun nước bằng đồng
const kettle=(B,x,y,z,s=1)=>B.g(x,y,z,{s},()=>{B.ball(.2,'#eb9651',0,.15,0,{s:[1,.8,1],c2:'#f8b06f',n:[10,7]});B.cyl(.07,.09,.05,'#d48342',0,.29,0,{n:8});B.ball(.035,P.ink,0,.36,0,{n:[6,5]});B.cone(.05,.2,'#eb9651',.2,.15,0,{r:[0,0,-60],n:6});B.tor(.13,.018,P.ink,0,.3,0,{arc:180,n:[4,10]})});
M.lo=(B,n)=>{B.box(1.2,1.05,.9,'#ff758f',0,.1,0,{c2:'#ff9dac'});for(const[x,z]of[[-.5,-.35],[.5,-.35],[-.5,.35],[.5,.35]])B.cyl(.06,.05,.1,P.ink,x,0,z,{n:6});B.box(1.26,.08,.96,'#fffcf3',0,1.15,0);
 B.box(.86,.56,.05,'#633725',0,.26,.45,q0);B.box(.7,.4,.03,'#ffa83f',0,.34,.48,{glow:true,c2:'#ffd67e',g:0});for(const x of[-.34,-.12])B.cyl(.07,.07,.05,'#fffcf3',x,.98,.45,{r:[90,0,0],n:10});B.box(1.26,.3,.08,'#fffcf3',0,1.23,-.44);kettle(B,.3,1.23,-.02,.95);
 if(n)B.txt(String(n),.4,1.0,.46,{w:.42,fg:P.ink,bg:'#fffcf3'})};
M.ban=B=>{B.cyl(.56,.56,.07,P.wood,0,.62,0,{n:18,c2:P.woodL});B.cyl(.05,.07,.62,P.woodD,0,0,0,{n:6});B.cyl(.26,.3,.04,P.woodD,0,0,0,{n:10});
 for(const d of[-1,1]){B.cyl(.22,.22,.05,P.blue,d*.86,.4,0,{n:12});for(const[x,z]of[[-.14,-.14],[.14,-.14],[-.14,.14],[.14,.14]])B.cyl(.02,.02,.4,P.blueD,d*.86+x,0,z,{n:4});B.box(.05,.4,.36,P.blue,d*1.06,.44,0)}
 B.g(0,.69,0,{s:.3},()=>{B.cyl(.44,.31,.5,'#ffc980',0,0,0,{n:10,flat:true});for(const[r,y]of[[.5,.56],[.38,.76],[.22,.94]])B.ball(r,P.pink,0,y,0,{s:[1,.5,1],n:[10,6]})})};
for(const k of['hen','cow','bunny','heo','xe'])M[k].view={yaw:38,pitch:20};

/* Hũ tiền: n đồng xu nằm trong hũ thuỷ tinh */
M.jar=(B,n=0)=>{const gl='#77ddfc',pk='#ff94a8',WALL=[[.5,.03],[.53,.18],[.53,.84],[.47,.97],[.37,1.05],[.37,1.15]];
 B.cyl(.5,.5,.06,'#85cee5',0,0,0,{n:20,c2:'#c0e6f4'});
 // lòng hũ: mặt trong phía xa tô màu sáng (vẽ ngược chiều để chỉ thấy từ bên trong), nên trên nền nào cái hũ cũng hiện rõ cả thân
 B.lathe(WALL.map(p=>[p[0]-.012,p[1]]).reverse(),'#cbeaf6',{glow:true,n:20,c2:'#f1fafc',g:0,j:0});
 const m=Math.min(n,45);for(let i=0;i<m;i++){const L=Math.floor(i/5),a=(i%5)*72+L*37,r=i%5==4&&L%2?.05:.27;B.g(Math.cos(a/57.3)*r,.07+L*.075+B.rnd(0,.02),Math.sin(a/57.3)*r,{r:[B.rnd(-14,14),B.rnd(0,360),B.rnd(-14,14)]},()=>{B.cyl(.15,.15,.05,i%3?P.gold:'#ffda69',0,0,0,{n:10,c2:'#ffdf73'})})}
 B.lathe(WALL,gl,{glass:true,n:20,g:0,j:0});
 // vành miệng dày, dây nơ hồng ở cổ và hai vệt sáng trên kính: nhìn xa vẫn ra dáng cái hũ
 B.tor(.38,.05,'#f6fbfd',0,1.16,0,{r:[90,0,0],n:[6,20],...q0});
 B.tor(.385,.03,pk,0,1.04,0,{r:[90,0,0],n:[5,18],...q0});
 for(const d of[-1,1])B.ball(.1,pk,d*.11,1.04,.42,{s:[1.15,.8,.45],n:[8,6],r:[0,0,d*-18]});B.ball(.055,'#d9406f',0,1.04,.44,{n:[6,5]});
 B.box(.07,.42,.012,'#ffffff',-.345,.3,.405,{glow:true,r:[0,-40,0]});B.box(.07,.09,.012,'#ffffff',-.345,.78,.405,{glow:true,r:[0,-40,0]});
 B.g(0,.5,.535,()=>{B.ext(SH.rrect(.46,.32,.06),.02,'#fffcf3',0,0,0,q0);B.ext(SH.heart(.2),.02,P.rose,0,0,.015,q0)})};
M.jar.view={yaw:10,pitch:16};

/* Ảnh chụp cho các màn chơi. Hàm nào cũng trả về thẻ <img>, hoặc chuỗi rỗng nếu món đó chưa có hình 3D. */
/* Lò nướng nhìn thẳng mặt: on là lò đang đỏ lửa. Bánh được đặt vào ô kính khi chụp. */
M.oven=(B,on)=>{const d='#ff758f';
 for(const[x,z]of[[-.72,-.4],[.72,-.4],[-.72,.4],[.72,.4]])B.cyl(.07,.06,.14,P.ink,x,0,z,{n:6});
 B.box(1.74,1.5,1.1,d,0,.12,0,{c2:'#ff9dac'});B.box(1.84,.1,1.2,'#fffcf3',0,1.62,0);
 B.box(1.36,.98,.06,'#ec4e70',0,.24,.56,{c2:'#fb6a86'});B.box(1.1,.72,.04,on?'#ffa83f':'#72422d',0,.36,.578,{glow:true,c2:on?'#ffe6a4':'#905e43',g:0,j:0});
 B.box(1.1,.04,.05,'#633725',0,.36,.6,q0);B.box(1.2,.07,.1,'#fffcf3',0,1.26,.62);
 for(const x of[-.56,-.3,-.04])B.cyl(.085,.085,.06,'#fffcf3',x,1.47,.55,{r:[90,0,0],n:10});
 B.ball(.065,on?'#ffa83f':'#82e7be',.58,1.47,.57,{glow:true,n:[8,6],...q0});
 B.box(1.84,.4,.1,'#fffcf3',0,1.72,-.55);B.box(1.9,.06,.24,'#fce9be',0,2.12,-.5);kettle(B,.48,1.72,0,1.25);
 B.cyl(.21,.19,.2,'#5fbdf2',-.5,1.72,-.02,{n:12,c2:'#93cff7'});B.cyl(.22,.22,.03,'#2f97dd',-.5,1.92,-.02,{n:12});B.ball(.04,P.ink,-.5,1.96,-.02,{n:[6,5]})};
const NOPIC={weight:1,pal:1,jar:1,oven:1};
const pic3=(u,c,alt='')=>u?`<img class="i3 ${c||''}" src="${u}" alt="${alt}" draggable="false"${alt?'':' aria-hidden="true"'}>`:'';
const cakeKey=o=>[o.t,o.f,o.c,o.face,o.hat||'',(o.tops||[]).map(t=>t.join(',')).join(';')].join('|');
const SPR={
 ic(n,c){const f=M[n];return f&&!NOPIC[n]?pic3(W3.url('i'+n,()=>W3.make(f),{px:160,...f.view}),c):''},
 // Ảnh bánh cỡ thường (bánh trên kệ, bánh bé hay làm) thì máy giữ lại cho lần mở sau; ảnh cỡ lớn chỉ dùng một lần nên không giữ
 cake(o,c,px=256){return CAKE3[o.t]?pic3(W3.tmp(px+'c'+cakeKey(o),()=>cake3(o),{px,...CAKEVIEW},px<=256),'ck3 '+c):''},
 pal(i,mood,c){const x=PALX[i];if(x&&!x.m3)return'';return pic3(W3.url('p'+i+mood,()=>W3.make(M.pal,i,mood),{px:200,...M.pal.view,...(x&&x.view)}),c)},
 // Món trong sổ tiền: lo2, lo3 có số trên lò
 up(k,c){const n=k.replace(/\d/,''),f=M[n];return f?pic3(W3.url('u'+k,()=>W3.make(f,+k[2]||0),{px:176,...f.view}),c):''},
 jar(n,c,px=256){return pic3(W3.url('j'+Math.min(n,45)+px,()=>W3.make(M.jar,n),{px,...M.jar.view}),c)},
 w(v,c){return pic3(W3.url('w'+v,()=>W3.make(M.weight,v),{px:128}),c)},
 cakeUrl(o,px=512){return W3.tmp(px+'c'+cakeKey(o),()=>cake3(o),{px,...CAKEVIEW})},
 // lò nướng có cái bánh o bên trong
 oven(o,on,c){return pic3(W3.tmp('o'+on+cakeKey(o),()=>{const G=new THREE.Group(),k=cake3(o);k.scale.setScalar(.5);k.position.set(0,.4,.64);G.add(W3.make(M.oven,on),k);return G},{px:420,yaw:0,pitch:9,shadow:false,pad:.02}),c)}
};
