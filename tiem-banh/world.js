// Những cảnh lớn dựng bằng 3D: ngôi làng ở trang chủ (tiệm bánh, nông trại, nhà của bé, chợ), bên trong tiệm, và cái cân.
// Mỗi hàm World.* trả về một cảnh V để đưa cho W3.show. Chỉ gọi khi W3.ok.
const World={};
{
const q={g:0,j:0},two=f=>{f(-1);f(1)};
const WD='#a66d37',WL='#df9e57',TIM='#84593b',PL='#fcecd0',PL2='#fffcf3',TH='#f5bd00',TH2='#dda100',ST1='#d7cab1',ST2='#e5dbc8',WARM='#ffebb8',SOIL='#956036',SOIL2='#b27c50';

/* Cây cỏ và đồ trang trí quanh làng */
function tree(B,x,z,s=1,k=0,fruit){B.g(x,0,z,{s,r:[0,B.rnd(0,360),0]},()=>{const[a,b]=[['#81c951','#a1db6b'],['#6fbc44','#90d25d'],['#b4d43a','#cee56a']][k%3];
 B.cyl(.15,.24,1.4,'#9a6d43',0,0,0,{n:6,c2:'#c69362'});
 for(const[r,x,y,z]of[[.95,0,2,0],[.7,.6,1.6,.2],[.64,-.52,1.65,-.2],[.55,.1,1.5,-.55]])B.ico(r,a,x,y,z,{d:1,noise:.09,c2:b,g:.14});
 if(fruit)for(let i=0;i<8;i++){const t=i*2.4,y=1.45+B.rnd(0,.95),r=Math.sqrt(.9-(y-2)*(y-2))+.03;B.ball(.09,fruit,Math.cos(t)*r,y,Math.sin(t)*r,{n:[6,5],...q})}})}
function bush(B,x,z,s=1,c='#81c951'){B.g(x,0,z,{s},()=>{B.ico(.5,c,0,.3,0,{d:1,noise:.1,c2:lt(c,.2),s:[1,.8,1]});B.ico(.36,c,.42,.22,.1,{d:1,noise:.1,c2:lt(c,.2),s:[1,.8,1]})})}
function bloom(B,x,z,c,h=.34){B.cyl(.018,.018,h,P.leafD,x,0,z,{n:4,...q});B.ball(.085,c,x,h,z,{n:[6,5],...q});B.ball(.04,'#ffdf73',x,h+.05,z+.03,{n:[5,4],...q})}
function rock(B,x,z,s=1){B.ico(.3*s,'#d4ccbc',x,.08*s,z,{s:[1.2,.6,1],noise:.12,c2:'#e3dccf'})}
function mush(B,x,z,s=1){B.g(x,0,z,{s},()=>{B.cyl(.05,.07,.16,'#fef4da',0,0,0,{n:6});B.ball(.15,P.red,0,.15,0,{t1:90,n:[8,4],s:[1,.8,1]});for(const[a,b]of[[.06,.05],[-.07,.02],[0,-.08]])B.ball(.025,'#ffffff',a,.25,b,{n:[5,4],...q})})}
function tuft(B,x,z){for(const[a,b,r]of[[0,0,0],[.07,.03,18],[-.06,.04,-16]])B.cone(.035,.2,'#90d25d',x+a,0,z+b,{n:4,r:[0,0,r],...q})}
// Hàng rào: cọc trắng nhọn đầu (vườn) hoặc cọc gỗ với hai thanh ngang (chuồng)
function fence(B,x0,z0,x1,z1,wood){const L=Math.hypot(x1-x0,z1-z0),n=Math.max(1,Math.round(L/(wood?1.05:.5))),a=Math.atan2(-(z1-z0),x1-x0)*57.3,c=wood?WL:'#fef4da';
 for(let i=0;i<=n;i++){const x=x0+(x1-x0)*i/n,z=z0+(z1-z0)*i/n;if(wood)B.cyl(.06,.07,.62,WD,x,0,z,{n:5});else{B.box(.1,.48,.06,c,x,0,z,{r:[0,a,0]});B.cone(.075,.1,c,x,.48,z,{n:4,r:[0,a+45,0]})}}
 for(const y of wood?[.22,.46]:[.13,.34])B.box(L,wood?.07:.055,.04,c,(x0+x1)/2,y,(z0+z1)/2,{r:[0,a,0]})}
const churn=(B,x,z,s=1)=>B.lathe([[0,0],[.2,0],[.22,.05],[.22,.42],[.13,.56],[.13,.64],[.17,.66],[0,.66]],'#d6dee1',x,0,z,{s,c2:'#f2f5f6',n:10});

/* Tiệm bánh: nhà mái tranh, tường trắng khung gỗ, cửa vòm xanh, tủ kính có mái hiên sọc */
function cottage(B,st,A){
 const W=6,D=4,H=2.45,y0=.28,zf=D/2,yr=y0+H,dr='#62aedc',dr2='#85c2e7';
 B.box(W+.5,y0,D+.5,ST1,0,0,0,{c2:ST2});
 B.box(W,H,D,PL,0,y0,0,{c2:PL2,g:.08});
 B.g(0,yr,0,{r:[0,90,0]},()=>{B.ext([[-1.95,0],[0,1.6],[1.95,0]],W,PL,0,0,0,{c2:PL2,g:.05});
  B.ext([[-2.8,-.14],[0,2.16],[2.8,-.14]],W+.5,TH2,0,0,0,{bev:.1,c2:TH,g:.22});
  B.ext([[-1.95,0],[0,1.6],[1.95,0]],W+.74,PL,0,0,0,{c2:PL2,g:.05})});
 B.cyl(.2,.2,W+.96,TH2,(W+.96)/2,yr+2.08,0,{r:[0,0,90],n:8});
 for(const z of[1.05,1.95])B.box(W+.68,.05,.1,TH2,0,yr-.1+(2.8-z)*.821,z,{r:[39.4,0,0],...q});
 // cửa sổ mái
 B.box(.9,.8,.9,PL,1.35,yr+.45,1.5,{c2:PL2});B.ext([[-.64,0],[0,.5],[.64,0]],1.35,TH2,1.35,yr+1.2,1.38,{bev:.05,c2:TH,g:.2});
 B.box(.5,.5,.04,WARM,1.35,yr+.62,1.96,{glow:true,...q});B.box(.56,.05,.05,PL2,1.35,yr+.84,1.98);B.box(.05,.5,.05,PL2,1.35,yr+.62,1.98);B.box(.62,.06,.08,TIM,1.35,yr+.57,1.97);
 // khung gỗ: mặt trước và đầu hồi bên phải
 for(const x of[-.55,W/2-.07])B.box(.14,H,.1,TIM,x,y0,zf+.02);
 B.box(3.55,.14,.1,TIM,1.225,yr-.14,zf+.02);B.box(3.55,.1,.08,TIM,1.225,y0+.56,zf+.02);
 for(const x of[.3,1.2,2.1])B.box(.1,.58,.08,TIM,x,y0,zf+.02);
 two(d=>{B.box(.1,H,.14,TIM,W/2+.02,y0,d*(zf-.07));B.box(.06,1.25,.09,TIM,W/2+.38,yr,d*.95,{r:[-d*38,0,0]})});
 B.box(.42,.14,D,TIM,W/2+.2,yr-.14,0);B.box(.06,1.5,.1,TIM,W/2+.38,yr,0);B.box(.08,.1,D,TIM,W/2+.02,y0+1.2,0);
 // cửa sổ bên hông có hai cánh chớp
 B.box(.06,.9,.8,WARM,W/2+.03,y0+1.32,-.05,{glow:true,...q});B.box(.08,.06,.84,PL2,W/2+.05,y0+1.74,-.05);B.box(.08,.9,.05,PL2,W/2+.05,y0+1.32,-.05);
 two(d=>B.box(.06,.92,.34,dr,W/2+.06,y0+1.31,-.05+d*.6,{c2:dr2}));
 // gian cửa nhô ra, mái nhỏ quay ra trước
 const bx=-1.75,bw=2.3,bd=.9,zb=zf+bd;
 B.box(bw+.3,y0,bd+.3,ST1,bx,0,zf+bd/2+.05,{c2:ST2});
 B.box(bw,H,bd,PL,bx,y0,zf+bd/2,{c2:PL2,g:.08});
 B.ext([[-1.52,-.1],[0,1.5],[1.52,-.1]],2.9,TH2,bx,yr,zb-1.25,{bev:.08,c2:TH,g:.22});
 B.cyl(.15,.15,3,TH2,bx,yr+1.47,zb+.3,{r:[-90,0,0],n:8});
 B.ext([[-1.15,0],[0,1.18],[1.15,0]],.1,PL,bx,yr,zb+.26,{c2:PL2,g:.04});
 B.box(bw+.06,.14,.4,TIM,bx,yr-.14,zb+.14);
 two(d=>{B.box(.14,H,.1,TIM,bx+d*(bw/2-.07),y0,zb+.02);B.box(.09,.78,.06,TIM,bx,yr-.02,zb+.33,{r:[0,0,-d*42]})});
 // huy hiệu trên đầu hồi là hình bé chọn khi đặt tên tiệm; chưa đặt thì là trái tim
 if(st.icon&&M[st.icon])B.use(M[st.icon],bx,yr+.2,zb+.42,{s:.72});else B.ext(SH.heart(.42),.06,'#ff94a8',bx,yr+.72,zb+.35,q);
 // cửa vòm
 const dz=zb+.03;
 B.box(1.08,1.36,.08,TIM,bx,y0,dz);B.cyl(.54,.54,.08,TIM,bx,y0+1.36,dz-.04,{arc:180,a0:90,r:[90,0,0],n:14});
 B.box(.9,1.36,.08,dr,bx,y0,dz+.03,{c2:dr2});B.cyl(.45,.45,.08,dr2,bx,y0+1.36,dz-.01,{arc:180,a0:90,r:[90,0,0],n:14});
 for(const x of[-.22,.22])B.box(.025,1.5,.02,'#4b9ac8',bx+x,y0,dz+.075,q);
 B.cyl(.15,.15,.03,WARM,bx,y0+1.38,dz+.06,{r:[90,0,0],n:12,glow:true,...q});B.tor(.15,.03,PL2,bx,y0+1.38,dz+.09,{n:[5,14],...q});
 B.ball(.06,P.brass,bx+.3,y0+.72,dz+.11,{n:[8,6]});
 B.box(1.5,.14,.56,ST2,bx,0,dz+.3);B.box(1.24,.14,.36,ST2,bx,.14,dz+.2);
 // bảng tên tiệm bằng gỗ treo trên cửa
 if(st.sign){B.box(1.96,.36,.06,TIM,bx,y0+1.97,zb+.06);B.box(1.86,.28,.05,'#fff0cd',bx,y0+2.01,zb+.085,q);B.txt(st.sign,bx,y0+2.15,zb+.115,{w:1.8,h:.26,ar:6.9,px:128,font:'700 84px Fraunces,"Baloo 2",serif',fg:'#5a3d2b'})}
 B.box(.05,.05,.3,TIM,bx+.92,y0+1.9,zb+.15);B.box(.16,.22,.16,'#ffdd97',bx+.92,y0+1.62,zb+.28,{glow:true,...q});B.cone(.14,.1,TIM,bx+.92,y0+1.84,zb+.28,{n:4,r:[0,45,0]});
 // tủ kính bày bánh, mái hiên sọc hồng kem
 const wx=1.2,wy=y0+.72,ww=2.6,wh=1.25;
 B.box(ww+.2,.12,.46,PL2,wx,wy-.12,zf+.2);B.box(ww,wh,.06,WARM,wx,wy,zf+.02,{glow:true,c2:'#fff7dc',g:0,j:0});
 two(d=>B.box(.12,wh+.1,.34,PL2,wx+d*ww/2,wy,zf+.16));B.box(ww+.24,.12,.4,PL2,wx,wy+wh,zf+.18);
 for(const x of[-.43,.43])B.box(.05,wh,.05,PL2,wx+x,wy,zf+.33);B.box(ww,.05,.05,PL2,wx,wy+wh*.74,zf+.33);
 for(let i=0;i<7;i++){const x=wx-1.26+i*.42,c=i%2?'#fff7e8':'#ff94a8';B.box(.42,.05,1,c,x,wy+wh+.44,zf+.48,{r:[24,0,0],...q});B.ball(.21,c,x,wy+wh+.22,zf+.93,{s:[1,.55,.25],n:[8,5],...q})}
 B.box(2.3,.2,.26,'#c28954',wx,wy-.38,zf+.38);
 for(let i=0;i<9;i++){const x=wx-1+i*.25;B.ball(.1,['#ff94a8','#ffd856','#fffcf3','#c1a4ff'][i%4],x,wy-.1+(i%2)*.05,zf+.42,{n:[6,5],...q});B.ball(.09,'#81c951',x+.12,wy-.17,zf+.36,{n:[5,4]})}
 for(let i=0;i<3;i++)A.cakes.push(B.pt(wx-.86+i*.86,wy,zf+.19));
 // hoa hồng leo ở góc nhà
 B.tube([[2.92,y0,zf+.1],[2.74,1.3,zf+.12],[2.95,2.1,zf+.12],[2.6,2.62,zf+.12]],.035,P.leafD);
 for(const[x,y,c]of[[2.9,.7,0],[2.74,1.2,1],[2.86,1.6,0],[2.94,2.05,1],[2.72,2.4,0],[2.58,2.62,1],[2.8,.95,0]]){B.ball(.1,'#81c951',x+.08,y,zf+.14,{n:[5,4]});if(c)B.ball(.09,'#ff88a0',x-.04,y+.06,zf+.2,{n:[6,5],...q})}
 // ống khói gạch: thêm lò thì thêm ống khói
 for(let i=0;i<st.ovens;i++){const x=2.15-i*.95,z=-.75;B.box(.62,2.1,.62,P.brick,x,yr+.35,z,{c2:'#f89e7c'});B.box(.76,.12,.76,ST1,x,yr+2.45,z);B.cyl(.14,.17,.22,'#d75b33',x,yr+2.57,z,{n:8});A.smoke.push(B.pt(x,yr+2.9,z))}
 for(const[x,z,r]of[[bx,dz+1,.42],[bx+.35,dz+1.85,.38],[bx+1,dz+2.55,.4],[bx+1.75,dz+3.1,.36]])B.cyl(r,r,.05,'#f2e2c0',x,0,z,{n:8,s:[1,1,.8]});
}
function bakeryZone(B,st,A){
 cottage(B,st,A);
 if(st.up.kho)B.use(M.kho,-4.75,0,-.7,{s:1.25,r:[0,14,0]});
 if(st.up.ban)B.use(M.ban,3.5,0,3.9,{s:.95,r:[0,-12,0]});
 // bột và đồ nông trại xếp trước cửa
 const sk=[[-3.5,0,3.3],[-4.15,0,3.05],[-3.75,0,2.6],[-4.35,0,2.45],[-3.85,.56,3.1],[-4,.56,2.6]];
 for(let i=0;i<Math.min(st.stock,6);i++)B.use(M.sack,...sk[i],{s:.66,r:[0,B.rnd(-40,40),0]});
 if(st.ex.egg)B.g(-2.9,0,3.85,()=>{B.cyl(.3,.24,.26,'#ebab5e',0,0,0,{n:10,flat:true,c2:'#fbbe67'});B.tor(.24,.025,WD,0,.3,0,{arc:180,n:[4,10]});for(const[x,z]of[[-.1,.05],[.12,-.04],[0,.14]])B.ball(.11,'#ffdeb6',x,.3,z,{s:[1,1.25,1],n:[8,6]})});
 if(st.ex.milk)churn(B,-4.8,3.45,1.05);
 if(st.ex.straw)B.g(-3.35,0,4.3,{r:[0,20,0]},()=>{B.box(.6,.22,.42,WL,0,0,0,{c2:'#f1ba77'});for(const[x,z]of[[-.16,-.08],[.02,.07],[.18,-.06],[-.02,-.1],[.14,.1]])B.ball(.09,P.red,x,.26,z,{s:[1,1.2,1],n:[6,5],...q})});
 if(st.ex.blue)B.g(-2.5,0,4.55,{r:[0,-16,0]},()=>{B.cyl(.3,.24,.22,'#ebab5e',0,0,0,{n:10,flat:true,c2:'#fbbe67'});for(const[x,z]of[[-.12,-.06],[.06,.09],[.15,-.08],[-.03,-.15],[0,.02],[-.15,.1]])B.ball(.075,P.berry,x,.25,z,{n:[6,5],c2:'#809bff',...q})});
 // bảng hiệu chữ A, vườn rau, hàng rào trắng
 B.g(.7,0,4.3,{r:[0,-14,0]},()=>{two(d=>B.box(.8,1.05,.05,WD,0,0,d*.2,{r:[d*-11,0,0]}));B.box(.66,.72,.02,'#41a079',0,.22,.262,{r:[-11,0,0],...q});B.g(0,.33,.3,{s:.3,r:[-11,0,0]},()=>CAKE3.cupcake(B,BASE[0],CREAM[0],()=>{}))});
 B.box(2,.1,1.5,SOIL,4.55,0,.4,{c2:SOIL2,t:.96});
 for(let i=0;i<6;i++){const x=4+(i%3)*.55,z=i<3?0:.75;if(i%3==2){B.cone(.06,.2,'#ffaf4c',x,.05,z,{n:6,r:[180,0,0]});for(const r of[-20,0,20])B.cone(.03,.24,'#81c951',x,.08,z,{n:4,r:[r,0,r],...q})}else{B.ball(.2,'#90d25d',x,.2,z,{s:[1,.8,1],n:[8,6],c2:'#b7e873'});B.ball(.13,'#c9f089',x,.28,z,{n:[6,5]})}}
 A.bunny=B.mx(4.05,0,1.75,{s:.85,r:[0,-70,0]});
 fence(B,1.7,5.1,5.7,4.1);fence(B,-5.9,3.3,-3.1,5);
 bush(B,-5.4,1.2,1.1);bush(B,5.6,2.6,.9,'#6fbc44');bush(B,2.3,3,.7);
 tree(B,-5.3,-3.1,1.15,1);tree(B,5.5,-3.3,1.3,0);
 for(const[x,z,c]of[[-.3,2.5,0],[.1,2.75,1],[-3.3,1.7,2],[-3.1,2.05,0],[3.3,2.6,1],[2.9,4.6,2],[-1.2,4.9,0],[5,3.2,1]])bloom(B,x,z,['#ff88a0','#ffd856','#fffcf3'][c]);
 mush(B,-5,2.4);mush(B,-4.75,2.6,.7);rock(B,5.9,.9);rock(B,-2.6,5.2,.7);
 for(let i=0;i<9;i++)tuft(B,B.rnd(-5.6,5.6),B.rnd(3.6,5.4));
 A.b=B.pt(...({wide:[.2,0,5.7],mid:[.2,0,5.6],tall:[1.1,0,3.7]})[st.lay]);A.bTop=B.pt(0,5.3,0);
}

/* Nông trại: cối xay gió, ruộng lúa, chuồng gà, bò sữa, luống dâu, bụi việt quất, vườn cà chua, cây chanh, ruộng mía. Khu nào lên mức thì khu đó tươi tốt hơn. */
function sails(B){for(let i=0;i<4;i++)B.g(0,0,0,{r:[0,0,i*90]},()=>{B.box(.07,2,.05,WD,0,0,0);B.box(.46,1.45,.03,'#fff7e3',.27,.45,0,{c2:PL2});for(const y of[.45,.93,1.41,1.9])B.box(.5,.04,.045,'#ce9a63',.27,y,0,q)});B.cyl(.13,.13,.12,WD,0,0,-.06,{r:[90,0,0],n:8})}
function farmZone(B,st,A){
 const lv=st.farm;
 B.g(-3.7,0,-2.7,{r:[0,18,0]},()=>{
  B.cyl(.78,1.2,3.1,'#faeccd',0,0,0,{n:8,flat:true,c2:PL2,g:.1,r:[0,22.5,0]});
  B.tor(1.03,.06,WD,0,1.25,0,{r:[90,0,0],n:[4,8]});B.cone(1.02,1.05,'#62aedc',0,3.1,0,{n:8,flat:true,c2:'#85c2e7',r:[0,22.5,0]});B.ball(.09,P.brass,0,4.18,0);
  B.box(.52,.85,.07,TIM,0,0,1.08,{r:[-7,0,0]});B.box(.3,.36,.05,WARM,0,1.72,.9,{r:[-7,0,0],glow:true,...q});
  B.cyl(.07,.07,.42,WD,0,2.75,.66,{r:[90,0,0],n:6});A.sails=B.mx(0,2.75,1.1);
  for(let i=0;i<2;i++)B.use(M.sack,1.25+i*.5,0,.8-i*.5,{s:.6,r:[0,i*50,0]})});
 // ruộng lúa: mức càng cao càng nhiều hàng chín vàng
 B.g(1.35,0,-2.75,()=>{B.box(5,.14,3,SOIL,0,0,0,{c2:SOIL2,t:.97});
  for(let r=0;r<4;r++)for(let i=0;i<9;i++){const x=-2.1+i*.525,z=-1.05+r*.7;B.g(x,.14,z,{r:[B.rnd(-7,7),0,B.rnd(-7,7)]},()=>{
   if(r<=lv.ruong){B.cyl(.02,.026,.62,'#dea700',0,0,0,{n:4,...q});B.ball(.085,'#f9c200',0,.72,0,{s:[.8,2,.8],n:[5,4],c2:'#ffdd6b'})}
   else two(d=>B.cone(.05,.2,'#81c951',d*.03,0,0,{n:4,r:[0,0,-d*26]}))})}
  B.g(-2.05,0,1.05,{r:[0,20,0]},()=>{B.cyl(.04,.04,1.3,WD,0,0,0,{n:5});B.box(1,.07,.07,WD,0,.92,0);B.box(.5,.5,.2,P.rose,0,.56,0,{t:.8});B.ball(.19,'#fce6af',0,1.34,0);B.cyl(.36,.36,.03,'#dea700',0,1.43,0,{n:10});B.cone(.22,.24,'#dea700',0,1.45,0,{n:8});two(d=>B.ball(.025,P.ink,d*.07,1.36,.175,{n:[5,4],...q}))})});
 for(const[x,z,r]of[[-1.5,-1.15,30],[-1.2,-.4,-20]])B.g(x,.42,z,{r:[0,r,0]},()=>{B.cyl(.42,.42,.7,'#fac200',.35,0,0,{r:[0,0,90],n:12,c2:'#ffd45b'});two(d=>B.tor(.3,.02,'#dea700',d*.351,0,0,{r:[0,90,0],n:[4,12],...q}))});
 // chuồng gà trên bốn cọc, có cầu thang và ổ trứng
 B.g(3.55,0,1.15,{r:[0,-18,0]},()=>{
  for(const[x,z]of[[-.6,-.45],[.6,-.45],[-.6,.45],[.6,.45]])B.cyl(.05,.05,.4,WD,x,0,z,{n:5});
  B.box(1.5,.95,1.15,'#fbd387',0,.4,0,{c2:'#ffe7b5'});B.g(0,1.35,0,{r:[0,90,0]},()=>B.ext([[-.78,0],[0,.62],[.78,0]],1.8,P.brick,0,0,0,{bev:.04,c2:'#fe9a78'}));
  B.cyl(.22,.22,.04,'#614532',0,.64,.56,{r:[90,0,0],n:10,...q});B.box(.44,.24,.04,'#614532',0,.4,.58,q);B.box(.4,.04,.92,'#ce9a63',0,.2,.99,{r:[24,0,0]});
  B.ball(.32,'#fac200',-1.25,0,.55,{s:[1,.4,1],t1:90,n:[10,4]});for(let i=0;i<lv.ga;i++)B.ball(.09,'#ffdeb6',-1.33+i*.13,.14,.55+(i%2)*.1,{s:[1,1.25,1],n:[8,6]})});
 [[2.3,2.75,-50],[4.7,2.9,-140],[3.3,3.55,-100],[2.85,.05,-20]].slice(0,1+lv.ga).forEach(([x,z,r])=>B.use(M.hen,x,0,z,{s:.72,r:[0,r,0]}));
 // bò sữa trong hàng rào gỗ
 B.g(-2.85,0,2,()=>{fence(B,-2.1,-1.4,2.1,-1.4,1);fence(B,-2.1,1.4,.9,1.4,1);fence(B,-2.1,-1.4,-2.1,1.4,1);fence(B,2.1,-1.4,2.1,1.4,1);
  B.use(M.cow,-.3,0,.05,{s:1.12,r:[0,-28,0]});if(lv.bo>2)B.use(M.cow,1.05,0,-.75,{s:.7,r:[0,205,0]});
  B.box(.9,.3,.4,WD,1.25,0,.75,{t:1.1});B.box(.78,.04,.3,'#8cdbf6',1.25,.28,.75,q);
  for(let i=0;i<lv.bo;i++)churn(B,-1.65+i*.5,.9)});
 // luống dâu
 B.g(.95,0,2.25,()=>{for(let r=0;r<3;r++){const z=-.7+r*.7;B.box(2.2,.12,.46,SOIL,0,0,z,{c2:SOIL2});
  for(let i=0;i<5;i++){const x=-.86+i*.43;B.ico(.17,'#6fbc44',x,.2,z,{d:1,noise:.12,s:[1.2,.8,1.2],c2:'#90d25d'});
   if(r<lv.dau)two(d=>B.ball(.06,P.red,x+d*.1,.17,z+.15,{s:[1,1.25,1],n:[5,4],...q}));else B.ball(.04,'#ffffff',x,.3,z+.1,{n:[5,4],...q})}}});
 // bụi việt quất: ba bụi trong luống gỗ, mức càng cao càng nhiều bụi sai quả
 B.g(.95,0,.1,()=>{B.box(2.5,.14,.95,SOIL,0,0,0,{c2:SOIL2,t:.96});for(const d of[-1,1])B.box(2.56,.2,.06,WL,0,0,d*.48);
  for(let i=0;i<3;i++){const x=-.82+i*.82;B.cyl(.03,.045,.34,'#9a6d43',x,.1,0,{n:5,...q});B.ico(.37,'#3da768',x,.56,0,{d:1,noise:.12,s:[1.08,.92,1.08],c2:'#78d088'});
   if(i<lv.viet)for(const[a,b,c]of[[-.2,.46,.27],[0,.64,.34],[.2,.48,.28],[-.08,.36,.3],[.13,.33,.27],[.02,.82,.2],[-.27,.68,.15],[.28,.7,.13]])B.ball(.058,P.berry,x+a,b,c,{n:[6,5],c2:'#809bff',...q});
   else for(const[a,b,c]of[[-.14,.54,.3],[.12,.68,.27],[0,.4,.31]])B.ball(.04,'#fff6fa',x+a,b,c,{n:[5,4],...q})}});
 // vườn cà chua: ba cây có cọc, mức càng cao càng nhiều cây chín đỏ
 B.g(-3.2,0,-.35,()=>{B.box(2.2,.14,1,SOIL,0,0,0,{c2:SOIL2,t:.96});for(const d of[-1,1])B.box(2.26,.2,.06,WL,0,0,d*.5);
  for(let i=0;i<3;i++){const x=-.72+i*.72,ripe=i<lv.cachua;B.cyl(.025,.03,1.1,WL,x+.17,.1,-.12,{n:5,...q});
   B.ico(.3,'#4fae3a',x,.5,0,{d:1,noise:.12,s:[1,1.05,1],c2:'#86d264'});B.ico(.21,'#5cba45',x+.04,.88,-.03,{d:1,noise:.12,c2:'#90d870'});
   for(const[a,b,c]of[[-.17,.44,.25],[.14,.6,.25],[-.02,.3,.29],[.2,.36,.2],[-.11,.8,.19]])B.ball(ripe?.085:.06,ripe?'#ff4a2e':'#a8dc6a',x+a,b,c,{n:[6,5],c2:ripe?'#ff7a5c':'#c5ea96',...q})}});
 // cây chanh, bên gốc có hai nồi sữa bò: sữa thêm chanh thì thành phô mai
 B.g(-5.3,0,-.5,()=>{B.cyl(.09,.13,.8,'#9a6d43',0,0,0,{n:6});B.ico(.64,'#3da768',0,1.2,0,{d:1,noise:.1,s:[1.1,.95,1.1],c2:'#78d088'});B.ico(.42,'#46b06f',.3,1.58,.08,{d:1,noise:.1,c2:'#80d490'});
  [[-.4,1.02,.44],[.12,.92,.58],[.5,1.22,.36],[-.12,1.46,.5],[.32,1.7,.34],[-.55,1.38,.2]].slice(0,2*lv.chanh).forEach(([x,y,z])=>B.ball(.09,'#c4e538',x,y,z,{s:[1.15,1,1],n:[6,5],c2:'#e4f58a',...q}));
  for(const[x,z]of[[-.28,.92],[.42,.82]])B.g(x,0,z,()=>{B.cyl(.21,.18,.24,'#b9c5d3',0,0,0,{n:10,c2:'#dfe7ea'});B.cyl(.18,.18,.02,'#ffffff',0,.23,0,{n:10,...q});two(d=>B.box(.07,.035,.05,'#8190a0',d*.23,.16,0,q))});
  if(lv.chanh>1)B.use(M.cheese,1,0,1.05,{s:.42,r:[0,-30,0]})});
 // ruộng mía: mức càng cao càng nhiều hàng mía tím đã già
 B.g(4.95,0,-.85,()=>{B.box(1.5,.14,1.9,SOIL,0,0,0,{c2:SOIL2,t:.96});
  for(let r=0;r<3;r++)for(let i=0;i<3;i++){const x=-.45+i*.45+B.rnd(-.05,.05),z=-.62+r*.62+B.rnd(-.05,.05),h=B.rnd(1.2,1.55),ripe=r<lv.mia;
   B.g(x,.14,z,{r:[B.rnd(-5,5),B.rnd(0,90),B.rnd(-5,5)]},()=>{B.cyl(.045,.055,h,ripe?'#9a63e6':'#8fcf58',0,0,0,{n:5,c2:ripe?'#b98cf0':'#b4e183',...q});
    for(let k=1;k<4;k++)B.cyl(.06,.06,.03,ripe?'#6a39b3':'#5fae2c',0,h*k/4,0,{n:5,...q});
    for(let k=0;k<4;k++)B.cone(.05,.5,'#6fbc44',0,h-.04,0,{n:3,r:[0,k*90+20,40],...q})})}});
 tree(B,5.35,-3.05,1,2);bush(B,5.4,3,.9);bush(B,-5.4,3.6,.8,'#6fbc44');
 fence(B,-1.2,-4.45,4.2,-4.45);
 for(const[x,z,c]of[[-5,1.2,1],[5.3,.4,0],[-.6,3.9,2],[2.6,4.3,1],[-4.6,-1.6,0]])bloom(B,x,z,['#ff88a0','#ffd856','#fffcf3'][c]);
 rock(B,-5.6,2.2,.8);mush(B,5.6,1.7,.8);for(let i=0;i<8;i++)tuft(B,B.rnd(-5.2,5.2),B.rnd(3.6,4.6));
 A.f=B.pt(0,0,st.lay=='tall'?4.5:5.3);A.fTop=B.pt(-3.7,4.5,-2.7);
 A.plot=[B.pt(1.35,0,-1.05),B.pt(3.75,0,3.85),B.pt(-2.85,0,3.6),B.pt(.95,0,3.45),B.pt(.95,0,.75),B.pt(-3.2,0,.3),B.pt(-5.3,0,.6),B.pt(4.95,0,.25)];
}

/* Cuốn sổ tiền đang mở: bìa hồng, hai trang giấy có dòng kẻ, một đồng xu đặt lên trang */
function ledger(B){B.box(1.3,.05,.86,'#fa4478',0,0,0);two(d=>{B.box(.6,.05,.78,PL2,d*.31,.04,0);for(let i=0;i<4;i++)B.box(.42,.012,.03,'#b2d2f3',d*.31,.092,-.24+i*.15,q)});B.box(.06,.02,.9,'#ff94a8',0,.092,.02,q);B.use(M.coin,.31,.1,.26,{s:.3})}

/* Nhà của bé: nhà nhỏ mái hồng, đầu hồi có ngôi sao, cửa xanh bạc hà; hũ tiền đứng trên bậu cửa sổ. Món bé mua về thì nằm trong nhà (World.nha). */
const RF='#ff6f8e',RF2='#ffa8b5',DR='#59cbab',DR2='#8de1c6';
function cabin(B,st,A){
 const W=3.5,D=2.7,H=2.05,y0=.22,cz=-1.35,zf=cz+D/2,yr=y0+H,zg=zf+.28;
 B.box(W+.4,y0,D+.4,ST1,0,0,cz,{c2:ST2});B.box(W,H,D,PL,0,y0,cz,{c2:PL2,g:.08});
 // mái dốc sang hai bên, đầu hồi quay ra trước như ngôi nhà trong tranh bé vẽ
 B.ext([[-W/2-.42,-.2],[0,1.58],[W/2+.42,-.2]],D+.36,RF,0,yr,cz,{bev:.08,c2:RF2,g:.2});
 B.ext([[-W/2,0],[0,1.24],[W/2,0]],D+.56,PL,0,yr,cz,{c2:PL2,g:.05});
 B.cyl(.15,.15,D+.66,RF,0,yr+1.54,cz-(D+.66)/2,{r:[90,0,0],n:8});
 B.box(W+.08,.13,.3,TIM,0,yr-.13,zf+.14);two(d=>B.box(.12,H,.1,TIM,d*(W/2-.06),y0,zf+.02));
 B.ext(SH.star(.36,.5,5),.06,'#ffd856',0,yr+.5,zg+.03,q);
 // cửa ra vào có ô kính tròn, hai bậc thềm
 const dx=-.9,dz=zf+.01;
 B.box(.92,1.4,.08,TIM,dx,y0,dz);B.box(.76,1.32,.08,DR,dx,y0,dz+.03,{c2:DR2});
 B.cyl(.15,.15,.03,WARM,dx,y0+.98,dz+.06,{r:[90,0,0],n:12,glow:true,...q});B.tor(.15,.03,PL2,dx,y0+.98,dz+.09,{n:[5,14],...q});
 B.ball(.055,P.brass,dx+.25,y0+.6,dz+.1,{n:[8,6]});
 B.box(1.25,.11,.52,ST2,dx,0,dz+.28);B.box(1.02,.11,.32,ST2,dx,.11,dz+.18);
 // ô cửa sổ lớn: bậu cửa rộng để bày hũ tiền, hai cánh chớp
 const wx=.7,wy=y0+.62,ww=1.3,wh=1.16;
 B.box(ww,wh,.06,WARM,wx,wy,zf+.02,{glow:true,c2:'#fff7dc',g:0,j:0});
 B.box(ww+.2,.1,.14,PL2,wx,wy+wh,zf+.07);two(d=>B.box(.1,wh+.04,.14,PL2,wx+d*(ww/2+.03),wy,zf+.07));
 two(d=>B.box(.3,wh,.06,DR,wx+d*(ww/2+.25),wy,zf+.04,{c2:DR2}));
 B.box(ww+.3,.1,.92,PL2,wx,wy-.1,zf+.46);two(d=>B.box(.1,.34,.6,TIM,wx+d*.55,wy-.44,zf+.3,{t:[1,.25]}));
 B.use(M.jar,wx,wy,zf+.46,{s:.82},st.money);
 if(st.money>0)B.use(M.coin,wx+.56,wy,zf+.72,{s:.32,r:[0,30,0]});
 A.jar=B.pt(wx,wy+1.25,zf+.46);
 // ống khói gạch
 B.box(.5,1.3,.5,P.brick,W/2-.8,yr+.3,cz-.35,{c2:'#f89e7c'});B.box(.62,.1,.62,ST1,W/2-.8,yr+1.6,cz-.35);A.smoke.push(B.pt(W/2-.8,yr+1.98,cz-.35));
}
function homeZone(B,st,A){
 const hx=-.55;
 tree(B,st.lay=='tall'?3.15:2.8,-1.9,1.4,0,'#ff4851');
 B.g(hx,0,0,()=>cabin(B,st,A));
 for(const[x,z,r]of[[hx-.9,1,.4],[hx-.7,1.8,.36],[hx-.2,2.55,.38],[hx+.5,3.2,.34]])B.cyl(r,r,.05,'#f2e2c0',x,0,z,{n:8,s:[1,1,.8]});
 // xích đu treo trên cành táo
 B.g(st.lay=='tall'?2.45:2.1,0,-.7,()=>{B.cyl(.06,.09,2,'#9a6d43',1.1,2.05,0,{r:[0,0,78],n:6});two(d=>B.cyl(.014,.014,1.72,TIM,d*.26,.62,0,{n:4,...q}));B.box(.7,.06,.28,'#ff94a8',0,.58,0)});
 // hòm thư có trái tim
 B.g(1.55,0,2.45,{r:[0,-18,0]},()=>{B.cyl(.05,.06,.82,WD,0,0,0,{n:5});B.box(.5,.32,.36,'#5fbdf2',0,.82,0,{c2:'#93cff7'});B.ext(SH.heart(.24),.03,'#fffcf3',0,.98,.19,q);B.box(.04,.26,.04,P.red,.27,.96,-.05);B.box(.04,.1,.16,P.red,.27,1.14,.01)});
 fence(B,-4,1.5,-2.3,3.4);fence(B,1.7,3.7,3.7,2.2);
 bush(B,-3.55,-.9,.85);bush(B,1.75,.55,.7,'#6fbc44');bush(B,-2.75,.5,.6);
 for(const[x,z,c]of[[.1,1.25,0],[.6,1.4,1],[1.15,1.2,2],[-3,2.6,1],[2.9,3.3,0],[-1.9,3.6,2],[3.5,.4,1],[-3.9,.4,0]])bloom(B,x,z,['#ff88a0','#ffd856','#fffcf3'][c]);
 mush(B,3.6,-.6,.9);rock(B,-3.7,-2,.8);for(let i=0;i<7;i++)tuft(B,B.rnd(-3.4,3.4),B.rnd(2.6,3.9));
 A.n=B.pt(0,0,4.3);
}

/* Chợ: sạp gỗ của cô Vịt, mái bạt sọc xanh kem. Trên sạp bày sáu món cô bán: bột, đường, bơ, men, phô mai, cà chua. */
const AW='#48c0e7',AW2='#86d5f0';
function stall(B,keeper=true){
 const W=2.5,D=1.05,H=.82,ph=2.1,n=7,sw=(W+.5)/n;
 // quầy gỗ ghép ván, mặt quầy dày
 B.box(W,H,D,WL,0,0,0,{c2:'#f1ba77'});B.box(W+.16,.08,D+.16,WD,0,H,0);
 for(const x of[-.84,-.42,0,.42,.84])B.box(.03,H-.08,.03,WD,x,.04,D/2+.004,q);
 // cột và mái bạt dốc về phía trước, mép bạt lượn sóng
 two(d=>{B.cyl(.045,.05,ph+.2,WD,d*(W/2-.03),0,D/2-.03,{n:6});B.cyl(.045,.05,ph+.55,WD,d*(W/2-.03),0,-D/2+.03,{n:6})});
 for(let i=0;i<n;i++){const x=-(W+.5)/2+sw*(i+.5),c=i%2?PL2:AW,c2=i%2?'#ffffff':AW2;
  B.g(x,ph+.42,0,{r:[19,0,0]},()=>B.box(sw,.05,D+.75,c,0,0,0,{c2}));
  B.cyl(sw/2,sw/2,.045,c,x,ph+.125,D/2+.36,{...q,arc:180,a0:-90,r:[90,0,0],n:10})}
 // bảng tên treo dưới mép bạt
 two(d=>B.cyl(.012,.012,.2,TIM,d*.34,ph-.06,D/2+.3,{n:4,...q}));
 B.box(.96,.36,.05,TIM,0,ph-.4,D/2+.3);B.box(.86,.27,.03,'#fff0cd',0,ph-.355,D/2+.33,q);
 B.txt(U('Chợ','Market'),0,ph-.22,D/2+.352,{w:.74,h:.25,ar:2.96,px:128,font:'700 84px Fraunces,"Baloo 2",serif',fg:'#5a3d2b'});
 // hàng bày trên quầy: bột, đường, bơ, men, phô mai, cà chua
 const y=H+.08;
 B.use(M.sack,-.98,y,.02,{s:.5,r:[0,24,0]});B.use(M.sugar,-.56,y,.2,{s:.36});B.use(M.butter,-.14,y,.24,{s:.36,r:[0,-12,0]});B.use(M.yeast,.26,y,.12,{s:.46,r:[0,-10,0]});
 B.use(M.cheese,.62,y,.22,{s:.4,r:[0,-24,0]});for(const[x,z]of[[.98,.26],[1.1,.06],[.9,.02]])B.use(M.tomato,x,y,z,{s:.24});
 // cô Vịt đứng sau quầy (trong làng nhìn từ trên xuống thì mái bạt che mất, nên ở đó cô đứng cạnh sạp)
 if(keeper)B.use(M.pal,.08,.58,-.72,{s:.92},7);
}
function marketZone(B,st,A){
 B.g(0,0,-.25,()=>stall(B,false));
 B.use(M.pal,1.95,0,.45,{s:.95,r:[0,-24,0]},7);
 B.use(M.sack,-1.85,0,.3,{s:.62,r:[0,25,0]});B.use(M.sack,-2.2,0,-.25,{s:.56,r:[0,-20,0]});
 // thùng gỗ đựng mấy hũ thuỷ tinh
 B.g(-1.75,0,1.05,{r:[0,18,0]},()=>{B.box(.62,.4,.5,WL,0,0,0,{c2:'#f1ba77'});for(const y of[.1,.26])B.box(.64,.03,.52,WD,0,y,0,q);for(const[x,z,c]of[[-.15,-.08,'#ffd856'],[.13,.06,'#fffdf7']]){B.cyl(.1,.1,.2,c,x,.4,z,{n:8});B.cyl(.075,.075,.05,TIM,x,.6,z,{n:8})}});
 for(const[x,z,r]of[[.1,1.05,.38],[-.5,1.75,.34]])B.cyl(r,r,.05,'#f2e2c0',x,0,z,{n:8,s:[1,1,.8]});
 for(const[x,z,c]of[[-1.35,1.15,0],[1.25,1.25,1],[.55,1.75,2],[-2.25,.85,1],[2.3,.95,0]])bloom(B,x,z,['#ff88a0','#ffd856','#fffcf3'][c]);
 for(let i=0;i<5;i++)tuft(B,B.rnd(-2.1,2.1),B.rnd(1,1.9));
}

// Một phần biết cử động: dựng riêng, đặt đúng chỗ bằng ma trận m
function part(scene,m,f,...a){const G=new THREE.Group();G.applyMatrix4(m);const k=W3.make(f,...a);G.add(k);scene.add(G);return k}
function cloud(B){for(const[x,y,z,r]of[[0,0,0,.9],[.95,-.1,.1,.7],[-.9,-.15,0,.62],[.3,.35,-.2,.6]])B.ico(r,'#ffffff',x,y,z,{d:1,flat:false,glow:true,s:[1,.72,1],...q})}

// Ngôi làng. st: những gì cần vẽ theo tiến độ của bé; lay: bố cục theo dáng màn hình (wide ngang, mid gần vuông, tall dọc)
// Hình nhỏ một khoảnh ruộng lúa chín, cạnh đó là túi bột (màn hết bột: ra nông trại gặt lúa)
function field(B){
 B.box(2.1,.16,1.7,SOIL,0,0,0,{c2:SOIL2,t:.97});
 for(let r=0;r<3;r++)for(let i=0;i<3;i++)B.g(-.72+i*.5,.16,-.52+r*.5,{r:[B.rnd(-6,6),0,B.rnd(-6,6)]},()=>{B.cyl(.045,.055,.95,'#dea700',0,0,0,{n:5,...q});B.ball(.17,'#f9c200',0,1.12,0,{s:[.8,2.1,.8],n:[6,5],c2:'#ffdd6b'})});
 B.use(M.sack,.72,.16,.42,{s:.9,r:[0,-24,0]});
}
World.cabin=cabin;World.stall=stall;World.field=field;
/* Sân bay nhỏ: đường băng, chiếc máy bay cánh quạt và ống gió. Từ đây bé bay tới các nước. */
function airZone(B){
 B.g(0,0,.15,{r:[0,16,0]},()=>{B.box(3.7,.05,1.15,'#d9cfbb',0,0,0,{c2:'#ece5d6',...q});for(const x of[-1.35,-.45,.45,1.35])B.box(.42,.06,.1,'#fffcf3',x,0,0,q)});
 B.use(M.plane,.2,.05,.2,{s:1.45,r:[0,30,0]});
 B.cyl(.04,.055,1.45,'#fef4da',1.55,0,-.95,{n:6});B.g(1.55,1.4,-.95,{r:[0,24,-14]},()=>{for(let i=0;i<4;i++)B.cyl(.13-i*.022,.155-i*.022,.2,i%2?'#ffffff':'#ff3d5c',.06+i*.2,0,0,{r:[0,0,-90],n:8,...q})});
 bush(B,-1.75,-.75,.5);bloom(B,-1.5,1,'#ffb7cf');bloom(B,1.75,.95,'#ffffff');bloom(B,.6,-1.05,'#ffd648')}
// Hạt giống màu của từng khu, đúng bằng lúc cả làng còn dựng trong một lượt: nhờ vậy ngôi làng của bé mới chơi không đổi một nét nào
World.zseed={wide:{f:2072510738,n:1945574905,m:711748968},mid:{f:814929496,n:1439996852,m:2069962084},tall:{f:631819298,n:424649682,m:1388578772}};
World.village=(st,lay)=>{const wide=lay=='wide',mid=lay=='mid';
 const T=THREE,scene=new T.Scene(),B=W3.kit(5),A={};
 const Z={wide:{b:[.3,-3.9,1],f:[-9.3,2.7,1],n:[8.5,3.7,1],m:[.6,5,.95],w:[14.2,1.2,.92]},mid:{b:[.3,-6.3,1],f:[-5.5,3.4,.9],n:[5.9,4.7,.95],m:[.5,6.9,.9],w:[-8,-8.4,.88]},tall:{b:[.2,-9.2,1],f:[0,-.5,.84],n:[-1,8.4,.95],m:[4.15,9.5,.8],w:[5.45,4.5,.7]}}[lay];
 const land=(x,z,rx,rz)=>B.cyl(1,.95,.8,'#c69c64',x,-.8,z,{n:40,s:[rx,1,rz],c2:'#a9e27c',g:0,j:0});
 const path=(pts)=>pts.forEach(([x,z,r=.5])=>B.cyl(r,r,.03,'#f2e2c0',x,0,z,{n:8,s:[1,1,.8],...q}));
 if(wide){land(.3,-3.9,6.9,5.7);land(-9.3,2.7,6.5,5.7);land(8.5,3.7,4.7,4.8);land(0,2.6,5.2,4.4);
  path([[-.4,2.7],[-1.3,3.5,.45],[-2.3,4.3,.5],[1,3.1,.45],[2.3,3.6,.5],[3.4,4.4,.45]])}
 else if(mid){land(.3,-6.3,6.9,5.7);land(-5.5,3.4,5.85,5.15);land(5.9,4.7,4.5,4.6);land(.6,1.3,3.6,3.1);land(.5,7,2.8,2.4);
  path([[.2,.2],[-.6,1.1,.45],[.7,1.9,.5],[1.7,2.7,.45],[-1.6,2,.45],[.9,3.6,.42],[.6,4.6,.45]])}
 else{land(.2,-9.2,6.6,5.4);land(0,-.5,6.5,5.8);land(-1,8.4,5.3,4.9);land(4.15,9.7,2.2,2.2);path([[-1.2,-3.9],[-.4,-4.6,.45],[2.6,4.3,.45],[2.9,5.1,.5]])}
 land(Z.w[0],Z.w[1],2.75*Z.w[2],2.3*Z.w[2]);B.g(Z.w[0],0,Z.w[1],{s:Z.w[2]},()=>airZone(B));
 scene.add(B.mesh());
 // Tiệm bánh, nông trại, nhà và chợ mỗi khu là một cụm lưới riêng. Tiến độ của bé đổi (thêm tiền, thêm bột, một khu vườn lên cấp…)
 // thì chỉ dựng lại khu có đổi. Trước đây đổi gì cũng dựng lại cả làng, nên mỗi lần quay về làng hay nông trại máy đứng hình một nhịp.
 // spy ghi lại khu đã đọc những gì của st (kể cả khi dò qua cả một nhóm), stale so những chỗ ấy với tiến độ mới.
 const spy=(o,seen,p='')=>new Proxy(o,{
  get(t,k){const v=t[k];if(typeof k!='string')return v;if(v&&typeof v=='object')return spy(v,seen,p+k+'.');if(typeof v!='function')seen[p+k]=v;return v},
  has(t,k){seen[p+'*']=JSON.stringify(t);return k in t},
  ownKeys(t){seen[p+'*']=JSON.stringify(t);return Reflect.ownKeys(t)}});
 const stale=(seen,st)=>{for(const q in seen){const ks=q.split('.'),last=ks.pop();let o=st;for(const k of ks)o=o?.[k];if(last=='*'?JSON.stringify(o)!==seen[q]:o?.[last]!==seen[q])return true}return false};
 const zf={b:bakeryZone,f:farmZone,n:homeZone,m:marketZone},seed={b:B.seed,...World.zseed[lay]},zn={};
 const build=(k,st)=>{const K=W3.kit(seed[k]),a={smoke:[],cakes:[]},seen={},old=zn[k];
  K.g(Z[k][0],0,Z[k][1],{s:Z[k][2],r:k=='m'?[0,wide?0:mid?-6:-12,0]:null},()=>zf[k](K,spy({...st,lay},seen),a));
  if(old){scene.remove(old.mesh);W3.free(old.mesh)}
  scene.add((zn[k]={mesh:K.mesh(),a,seen}).mesh)};
 // Điểm neo của cả làng (chỗ bày bánh, ống khói, cối xay, bạn thỏ…) gom từ các khu, theo đúng thứ tự dựng
 const gather=()=>{for(const q in A)delete A[q];for(const k in zn){const a=zn[k].a;for(const q in a)Array.isArray(a[q])?(A[q]=A[q]||[]).push(...a[q]):A[q]=a[q]}};
 for(const k in zf)build(k,st);gather();
 const L=W3.rig(scene,wide?17.5:17),c0=wide?[-1,0]:mid?[0,-1]:[0,-.5];L.s.position.set(c0[0]-9,15,c0[1]+8);L.s.target.position.set(c0[0],0,c0[1]);
 // bánh của bé bày trong tủ kính; bánh nào còn trên kệ thì giữ nguyên, chỉ nặn cái mới
 let cakes=[];
 const setCakes=list=>{const old=cakes;cakes=[];
  list.slice(0,3).forEach((c,i)=>{try{const at=A.cakes[i],key=JSON.stringify(c),j=old.findIndex(x=>x&&x.key==key);if(!at)return;let o;
    if(j<0){o=cake3(c);o.scale.setScalar(.5);scene.add(o)}else{o=old[j].o;old[j]=null}
    o.position.copy(at);cakes.push({key,o})}catch(e){}});
  for(const x of old)if(x){scene.remove(x.o);W3.free(x.o)}};
 setCakes(st.cakes);
 // những thứ biết động đậy: cánh cối xay, khói bếp, mây, bạn thỏ
 const sl=part(scene,A.sails,sails),bn=part(scene,A.bunny,M.bunny);
 const put=(k,m)=>{const G=k.parent;G.position.set(0,0,0);G.quaternion.identity();G.scale.set(1,1,1);G.applyMatrix4(m)};
 const pg=new T.IcosahedronGeometry(.22,1),pm=new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.82}),puffs=[];
 const setPuffs=()=>{puffs.forEach(o=>scene.remove(o));puffs.length=0;A.smoke.forEach((p,i)=>{for(let k=0;k<3;k++){const o=new T.Mesh(pg,pm);o.userData={p,ph:k/3+i*.17};scene.add(o);puffs.push(o)}})};
 setPuffs();
 const clouds=(wide?[[-15,6.5,-9,1.25],[13,7.6,-8.5,1],[3,9,-11,.8]]:mid?[[-10.5,6.6,-14,1.15],[10,8.2,-15,.9]]:[[-6.5,6.5,-15.5,1],[6.5,8,-16.5,.85]]).map(([x,y,z,s],i)=>{const o=W3.make(cloud);o.traverse(m=>m.castShadow=false);o.scale.setScalar(s);o.position.set(x,y,z);o.userData={x,ph:i*2};scene.add(o);return o});
 const fs=Z.f[2],hit=(id,w,h,d,p)=>W3.hit(id,w,h,d,p[0],0,p[1]);
 const zhits=[hit('b',9.5,5.6,7.5,[Z.b[0],Z.b[1]+.8]),hit('f',11.4*fs,3.4,9.4*fs,[Z.f[0],Z.f[1]]),hit('n',7.4,4.4,7,[Z.n[0],Z.n[1]]),hit('m',3.6*Z.m[2],3,2.6*Z.m[2],[Z.m[0],Z.m[1]]),hit('w',4.8*Z.w[2],2.2*Z.w[2],3.8*Z.w[2],[Z.w[0],Z.w[1]])];zhits.forEach(h=>scene.add(h));
 // từng khu của nông trại cũng chạm được: lúa, gà, bò, dâu, việt quất
 const fhits=[[1.35,-2.75,5,1.3,3],[3.55,1.3,2.6,1.9,2.7],[-2.85,2,4.2,1.5,2.8],[.95,2.25,2.3,.7,2],[.95,.1,2.6,1.1,1.05],[-3.2,-.35,2.3,1.2,1.1],[-5.3,-.2,1.5,2,1.7],[4.95,-.85,1.6,1.8,2]].map(([x,z,w,h,d],i)=>W3.hit('p'+i,w*fs,h*fs,d*fs,Z.f[0]+x*fs,0,Z.f[1]+z*fs));fhits.forEach(h=>scene.add(h));
 const V={scene,cam:new T.PerspectiveCamera(26,1,1,240),A,hits:zhits,zhits,fhits,staticShadow:true,
  view:wide?{x:.45,y:1.2,z:.2,hw:17.65,hh:8.1,yaw:8,pitch:35}:mid?{x:-.3,y:1.2,z:-.5,hw:11.6,hh:8,yaw:6,pitch:38}:{x:.1,y:1.3,z:-.6,hw:7.5,hh:11.6,yaw:6,pitch:44},
  home:null,
  zone:{b:{x:Z.b[0]-.2,y:1.9,z:Z.b[1]+1,hw:5.6,hh:3.7,yaw:14,pitch:21},f:{x:Z.f[0],y:.9,z:Z.f[1]+.2*fs,hw:6.5*fs,hh:4.6*fs,yaw:5,pitch:wide?36:mid?38:50},n:{x:Z.n[0]-.2,y:1.45,z:Z.n[1]-.1,hw:4.3,hh:3.3,yaw:-8,pitch:24},m:{x:Z.m[0],y:1.2,z:Z.m[1],hw:3.1*Z.m[2],hh:2.4*Z.m[2],yaw:-4,pitch:20},w:{x:Z.w[0],y:.7*Z.w[2],z:Z.w[1],hw:3.3*Z.w[2],hh:2.3*Z.w[2],yaw:-6,pitch:22}},
  tick(dt,t){sl.rotation.z-=dt*.7;
   for(const o of puffs){const u=(t*.2+o.userData.ph)%1,p=o.userData.p;o.position.set(p.x+Math.sin(u*5+o.userData.ph*9)*.16+u*.55,p.y+u*1.8,p.z);o.scale.setScalar(Math.max(.01,.45+u*1.1-(u>.75?(u-.75)*6.2:0)))}
   for(const o of clouds)o.position.x=o.userData.x+Math.sin(t*.07+o.userData.ph)*1.6;
   const h=(t*.6)%3;bn.position.y=h<.5?Math.sin(h*2*Math.PI)*.22:0},
  // Tiến độ của bé đổi: dựng lại đúng những khu có đọc tới chỗ vừa đổi, bày lại bánh trong tủ kính. Trả về số khu đã dựng lại.
  update(st){let n=0;for(const k in zn)if(stale(zn[k].seen,{...st,lay})){build(k,st);n++}
   if(n){gather();put(sl,A.sails);put(bn,A.bunny);setPuffs()}
   setCakes(st.cakes);V.tick(0,0);V.sh=1;return n}};
 V.home={...V.view};V.tick(0,0);return V};

/* Cái cân đĩa bằng đồng. Gốc của đòn cân ở trục quay, gốc của đĩa ở móc treo; mặt đĩa thấp hơn móc 1.38. */
const BR='#f1b100',BR2='#ffd465',BRD='#c48700',PANY=-1.38,ARM=1.65,PIV=2.3;
function scBase(B,H=PIV){B.cyl(.9,1,.16,WD,0,0,0,{n:20,c2:WL});B.lathe([[0,.16],[.36,.16],[.3,.24],[.12,.34],[.09,H*.48],[.13,H*.52],[.09,H*.57],[.08,H-.1],[.14,H],[0,H+.06]],BR,{c2:BR2,n:12,g:.1})}
function scBeam(B,arm=ARM){B.box(arm*2,.1,.1,BR,0,-.05,0,{c2:BR2});B.cyl(.13,.13,.16,BRD,0,0,-.08,{r:[90,0,0],n:10});B.cone(.06,.5,BR,0,.05,0,{n:6});two(d=>B.ball(.08,BRD,d*arm,0,0,{n:[8,6]}))}
// Đĩa cân bán kính R, lòng phẳng để bày đồ; ba dây treo: hai dây chếch phía trước, một dây phía sau nên không che mặt bánh
function scPan(B,R=.82){for(let i=0;i<3;i++){const a=(i*120+30)/57.3;B.tube([[0,0,0],[Math.cos(a)*R*.94,PANY+.1,Math.sin(a)*R*.94]],.013,BRD,{n:[1,4],...q})}
 B.lathe([[0,PANY-.05],[R*.7,PANY-.05],[R*.93,PANY+.02],[R,PANY+.1],[R*.96,PANY+.115],[R*.9,PANY+.05],[R*.78,PANY],[0,PANY]],BR,{c2:BR2,n:20,g:.05})}
const fc=(B,k=0)=>(x,y,z,s,o)=>face3(B,x,y,z,s,k,o);
// cân đứng yên để bày trong tiệm, giống bài cân: quả cân ở đĩa trái, mấy muỗng bột ở đĩa phải, bột còn hơi nhẹ
function scProp(B){const a=-7/57.3;scBase(B);B.g(0,PIV,0,{r:[0,0,7]},()=>scBeam(B));
 two(d=>B.g(d*ARM*Math.cos(a),PIV-d*ARM*Math.sin(a),0,()=>{scPan(B);if(d<0){B.use(M.weight,-.2,PANY,.05,{s:.55},5);B.use(M.weight,.24,PANY,.08,{s:.55},2)}else for(const[x,z]of[[-.25,.14],[.25,.14],[0,-.22]])B.use(M.uflour,x,PANY,z,{s:1.15})}))}

/* Bên trong tiệm: bảy góc bếp, mỗi góc là một trạm toán */
function cabinet(B,w=2.3,d=1.1,c='#b4e38c'){B.box(w-.1,.06,d-.1,'#8cab72',0,0,0);B.box(w,.82,d,c,0,.06,0,{c2:lt(c,.18)});B.box(w+.12,.09,d+.12,WL,0,.88,0,{c2:'#f1ba77'});
 for(const x of[-w/4,w/4]){B.box(w/2-.2,.56,.03,lt(c,.3),x,.2,d/2+.005,q);B.ball(.04,P.brass,x+(x<0?1:-1)*(w/4-.2),.5,d/2+.04,{n:[6,5]})}}
const TOPY=.97;
function bowl(B,x,z,r,c,fill){B.g(x,TOPY,z,()=>{B.lathe([[0,0],[r*.55,0],[r*.62,.04],[r,r*.6],[r*.94,r*.6],[r*.55,.08],[0,.08]],c,{c2:lt(c,.3),n:14});fill&&fill(r)})}
const STN=[
 B=>{cabinet(B);B.use(M.sack,-.68,TOPY,-.08,{s:.85,r:[0,18,0]});
  bowl(B,.42,.02,.52,'#fef4da',()=>{B.tor(.47,.03,'#5fbdf2',0,.2,0,{r:[90,0,0],n:[4,16],...q});B.ball(.47,P.flour,0,.3,0,{s:[1,.42,1],t1:90,c2:'#ffffff'});
   B.g(.16,.4,.12,{r:[0,30,-40]},()=>{B.cyl(.03,.035,.6,WL,0,0,0,{n:6});B.ball(.1,WL,0,-.04,0,{s:[1,.5,1.4],n:[6,5]})})})},
 B=>{cabinet(B);B.g(0,TOPY,0,{s:.56},()=>scProp(B))},
 B=>{cabinet(B);bowl(B,-.74,.08,.34,'#ff94a8',()=>{for(let i=0;i<5;i++)B.use(M.straw,Math.cos(i*1.26)*.14,.13+(i==4?.1:0),Math.sin(i*1.26)*.14*(i==4?0:1),{s:.24,r:[B.rnd(-25,25),i*70,B.rnd(-25,25)]})});
  bowl(B,-.02,.14,.3,'#5fbdf2',()=>{for(let i=0;i<6;i++)B.ball(.085,P.berryD,Math.cos(i*1.05)*.13*(i<5?1:0),.17+(i==5?.09:0),Math.sin(i*1.05)*.13,{n:[8,6],c2:'#6c86ff'})});
  bowl(B,.7,-.02,.46,'#fef4da',()=>B.tor(.41,.028,'#ff94a8',0,.2,0,{r:[90,0,0],n:[4,16],...q}))},
 (B,up)=>{cabinet(B);B.g(-.32,TOPY,0,()=>{B.cyl(.5,.4,.36,'#ebab5e',0,0,0,{n:12,flat:true,c2:'#fbbe67'});B.tor(.5,.04,WD,0,.37,0,{r:[90,0,0],n:[5,14]});B.tor(.44,.035,WD,0,.38,0,{arc:180,n:[5,14]});
   for(const[x,z]of[[-.2,.1],[.15,.12],[0,-.15],[.24,-.1],[-.22,-.14]])B.ball(.15,'#ffdeb6',x,.4,z,{s:[1,1.25,1],n:[8,6],c2:'#ffefdb'})});
  if(up.may)B.use(M.may,.68,TOPY,-.02,{s:.62,r:[0,-24,0]});else{B.use(M.egg,.6,TOPY,.16,{s:.42});B.ball(.14,'#ffd4a1',.92,TOPY+.13,-.14,{s:[1.25,1,1],n:[8,6]})}},
 B=>{B.cyl(1,1,.08,WL,0,.84,0,{n:20,c2:'#f1ba77'});B.cyl(.09,.12,.84,WD,0,0,0,{n:8});B.cyl(.45,.5,.06,WD,0,0,0,{n:12});
  B.g(-.12,.92,-.05,()=>{B.lathe([[0,0],[.26,0],[.28,.03],[.08,.07],[.07,.22],[.52,.28],[.54,.32],[0,.32]],'#fffcf3',{n:18,c2:'#ffffff'});
   B.cyl(.44,.44,.2,'#ffc465',0,.32,0,{n:20,c2:'#ffd185'});B.cyl(.4,.4,.04,'#ff9eb8',0,.52,0,{n:20,c2:'#ffbacc'});
   for(let i=0;i<3;i++)B.box(.86,.012,.025,'#fffcf3',0,.562,0,{r:[0,i*60,0],...q});
   for(let i=0;i<6;i++)B.ball(.06,P.red,Math.cos((i+.5)*1.047)*.27,.6,Math.sin((i+.5)*1.047)*.27,{s:[1,1.2,1],n:[6,5],...q})});
  B.cyl(.26,.2,.03,'#fffcf3',.62,.92,.36,{n:14});B.ext([[0,0],...SH.circ(.4,5,62,118)],.18,'#ffc465',.62,1.04,.5,{r:[-90,0,0],c2:'#ffd185'});B.ext([[0,0],...SH.circ(.36,5,64,116)],.04,'#ff9eb8',.62,1.15,.5,{r:[-90,0,0],...q});B.ball(.055,P.red,.62,1.2,.26,{n:[6,5],...q})},
 B=>{B.use(M.lo,-.3,0,0,{s:1.3});B.g(1,0,.15,()=>{B.box(.86,.72,.7,WL,0,0,0,{c2:'#f1ba77',t:1.04});for(const y of[.72,.44]){B.box(.84,.04,.62,'#9eb0c6',0,y+.0,0,{c2:'#b9c5d3'});if(y>.5)for(let i=0;i<6;i++)B.cyl(.11,.11,.05,'#ffc465',-.26+(i%3)*.26,y+.04,-.13+(i>2?.27:0),{n:10,c2:'#ffd185'})}})},
 B=>{two(d=>B.cyl(.04,.05,1.9,WD,d*.75,0,0,{r:[0,0,-d*7],n:5}));B.cyl(.04,.05,1.8,WD,0,0,-.45,{r:[15,0,0],n:5});
  B.g(0,.55,.06,{r:[-9,0,0]},()=>{B.box(1.84,1.24,.08,WL,0,0,0,{c2:'#f1ba77'});B.box(1.64,1.04,.03,'#41a079',0,.1,.045,q);B.box(1.84,.07,.2,WL,0,-.02,.1);
   B.cyl(.17,.17,.02,'#ff94a8',-.52,.76,.07,{r:[90,0,0],n:14,...q});B.box(.32,.32,.02,'#ffd856',-.08,.46,.07,q);B.ext([[-.19,-.16],[.19,-.16],[0,.18]],.02,'#93cff7',.34,.62,.07,q);
   B.txt('?',.6,.62,.075,{w:.5,fg:'#fffcf3'});B.use(M.crown,-.74,1.22,.0,{s:.34,r:[0,0,14]})})}
];
// Chỗ treo bảng tên của từng trạm, tính từ chân trạm: tủ thì treo ở mép mặt tủ, bàn tròn treo dưới mép bàn, lò và bảng đen thì đặt dưới chân
const STAG=[[0,1.1,.7],[0,1.1,.7],[0,1.1,.7],[0,1.1,.7],[0,1,1.24],[.3,0,.9],[0,0,.75]];
// lay: bố cục theo dáng màn hình. wide: 4 + 3 góc; mid: 3 + 2 + 2; tall: hai cột. up: món tiệm đã mua (có máy nhào bột thì máy đứng trên tủ bột)
World.room=(lay,up={})=>{
 const T=THREE,scene=new T.Scene(),B=W3.kit(9),A={st:[]},wide=lay=='wide',mid=lay=='mid';
 const P7={wide:[[-4.95,-2.5],[-1.65,-2.5],[1.65,-2.5],[4.95,-2.5],[-3.3,1.6],[0,1.6],[3.3,1.6]],
  mid:[[-3.5,-4.1],[0,-4.1],[3.5,-4.1],[-1.8,-.7],[1.8,-.7],[1.6,3.1],[-1.8,3.1]],
  tall:[[-1.95,-5.3],[1.95,-5.3],[-1.95,-1.9],[1.95,-1.9],[-2.05,1.5],[1.75,1.5],[-.2,5.4]]}[lay];
 const X=wide?7:mid?5.5:4,Z0=wide?-4:mid?-5.6:-7,Z1=wide?3:mid?5:7.5,cz=(Z0+Z1)/2,WA='#fef4da',SG='#b4e38c',hits=[];
 // sàn gạch ô cờ, tường ốp gỗ xanh, giấy dán tường sọc
 for(let i=0;i<2*X;i++)for(let j=0;j<Z1-Z0;j++)B.box(1,.12,1,(i+j)%2?'#fef4da':'#cce8b7',-X+.5+i,-.12,Z0+.5+j,{g:0,j:.012});
 B.box(2*X+.3,3.5,.3,WA,-.15,-.12,Z0-.15,{c2:PL2});B.box(.3,3.5,Z1-Z0,'#fcf1d7',-X-.15,-.12,cz,{c2:PL2});
 B.box(2*X,1.15,.06,SG,0,0,Z0+.03,{c2:lt(SG,.15)});B.box(2*X,.09,.12,PL2,0,1.15,Z0+.06);B.box(.06,1.15,Z1-Z0,SG,-X+.03,0,cz,{c2:lt(SG,.15)});B.box(.12,.09,Z1-Z0,PL2,-X+.06,1.15,cz);
 for(let x=-X+.5;x<X;x+=1)B.box(.14,2.1,.02,'#ffe8a9',x,1.26,Z0+.012,q);
 // cửa sổ có rèm hồng
 {const x=mid?1.75:0;B.box(1.9,1.25,.05,'#cceaf4',x,1.75,Z0+.03,{glow:true,c2:'#e7f3f6',g:0,j:0});B.box(2.1,.1,.2,PL2,x,1.66,Z0+.1);B.box(2.1,.1,.14,PL2,x,3,Z0+.07);two(d=>B.box(.1,1.3,.14,PL2,x+d*1,1.72,Z0+.07));B.box(.06,1.25,.06,PL2,x,1.75,Z0+.08);B.box(1.9,.06,.06,PL2,x,2.35,Z0+.08);
  two(d=>B.box(.42,1.3,.1,'#ff94a8',x+d*.86,1.72,Z0+.14,{t:[.8,1],c2:'#ffb4c0'}));B.box(2.3,.26,.14,'#ff94a8',x,2.92,Z0+.16,{c2:'#ffb4c0'});
  B.cyl(.14,.11,.2,P.brick,x+.5,1.76,Z0+.14,{n:8});B.ico(.2,'#81c951',x+.5,2.08,Z0+.14,{d:1,noise:.1})}
 // kệ lọ mứt và chảo đồng
 for(const sx of wide?[-4.2,4.2]:mid?[-3.9,4.25]:[-2.6,2.6]){B.box(1.9,.07,.36,WL,sx,2.1,Z0+.2);two(d=>B.box(.06,.2,.3,WD,sx+d*.8,1.9,Z0+.17));
  [['#ff94a8',-.65],['#ffd856',-.25],['#82e7be',.15],['#c1a4ff',.55]].forEach(([c,x],i)=>{B.cyl(.14,.14,.3+(i%2)*.08,c,sx+x,2.17,Z0+.2,{n:10,c2:lt(c,.25)});B.cyl(.15,.15,.05,PL2,sx+x,2.47+(i%2)*.08,Z0+.2,{n:10})})}
 if(lay!='tall')for(const[x,r]of wide?[[-2.1,.27],[2.1,.24],[2.75,.2]]:[[-2.3,.27],[-1.65,.21]]){B.cyl(r,r*.86,.07,'#eb9651',x,2.35,Z0+.04,{r:[90,0,0],n:14,c2:'#f8b06f'});B.box(.07,.42,.04,'#84593b',x,1.72,Z0+.05)}
 // thảm tròn
 const rz=wide?1.55:mid?1.4:5.2,rw=wide?5.4:mid?4.3:2.7,rd=mid?2.9:1.55;B.cyl(1,1,.02,'#ffb4c2',0,0,rz,{s:[rw,1,rd],n:28,...q});B.cyl(1,1,.02,'#fef4da',0,.012,rz,{s:[rw-.35,1,rd-.35],n:28,...q});
 P7.forEach(([x,z],i)=>{B.g(x,0,z,{s:1.2},()=>STN[i](B,up));const t=STAG[i];A.st.push(B.pt(x+t[0],t[1],z+t[2]));hits.push(W3.hit(i+1,2.9,2.3,1.9,x,0,z))});hits.forEach(h=>scene.add(h));
 scene.add(B.mesh());
 // nắng chiếu từ bên phải vào để bức tường trái được sáng
 const L=W3.rig(scene,9.5);L.s.position.set(7,14,cz+9);L.s.target.position.set(0,0,cz);
 return{scene,cam:new T.PerspectiveCamera(26,1,1,160),A,hits,staticShadow:true,still:true,
  view:wide?{x:0,y:1.05,z:-.55,hw:7.45,hh:4.1,yaw:0,pitch:40}:mid?{x:0,y:1,z:-.85,hw:5.9,hh:5.25,yaw:0,pitch:46}:{x:0,y:1,z:-.1,hw:4.4,hh:7.15,yaw:0,pitch:52}}};

/* Bên trong nhà của bé. Bé đứng trong nhà nhìn ra phía cửa: bức tường trước mặt có cửa ra vào và ô cửa sổ, hũ tiền đứng trên cái tủ ngay dưới cửa sổ
   (đứng ngoài làng nhìn vào cũng thấy hũ tiền ở chỗ ấy). Năm chỗ chạm được: giường ngủ, tủ hũ tiền, góc học, góc đồ chơi, bàn ăn.
   Món nào cũng quay mặt ra phía bé, gốc toạ độ ở giữa chân món đó. */
const HB='#ff94a8',HB2='#ffb4c0',BLK='#b99cff',BLK2='#d3beff';
// Giường: đầu giường tựa vào tường, chân giường quay ra phía bé
function nhaBed(B){
 B.box(1.7,.24,2.74,WL,0,.2,0,{c2:'#f1ba77'});for(const x of[-.72,.72])for(const z of[-1.24,1.24])B.cyl(.07,.06,.2,WD,x,0,z,{n:6});
 // đầu giường bo tròn có trái tim, chân giường thấp
 B.box(1.84,.9,.16,HB,0,.2,-1.42,{c2:HB2});B.cyl(.92,.92,.16,HB,0,1.1,-1.5,{r:[90,0,0],s:[1,1,.46],n:22,c2:HB2});B.ext(SH.heart(.56),.03,'#fffcf3',0,1.02,-1.33,q);
 B.box(1.84,.42,.14,HB,0,.2,1.4,{c2:HB2});
 // nệm trắng, gối, chăn tím thêu sao vàng, mép chăn gấp trắng
 B.box(1.56,.2,2.6,'#fffcf3',0,.44,0,{c2:'#ffffff'});B.ball(.3,'#ffffff',0,.72,-.88,{s:[1.7,.42,1],n:[12,8],c2:'#fff3df'});
 B.box(1.66,.14,1.62,BLK,0,.6,.5,{c2:BLK2});B.box(1.66,.15,.26,'#fffcf3',0,.6,-.42);
 for(const[x,z,s,r]of[[-.42,.3,.17,10],[.4,.72,.2,-14],[.3,.05,.12,30],[-.3,.98,.12,-6]])B.ext(SH.star(s,.5,5),.02,'#ffd856',x,.745,z,{r:[-90,0,r],...q});
 // đôi dép đi trong nhà
 for(const d of[-1,1])B.g(1.2+d*.16,0,.86,{r:[0,d*8-16,0]},()=>{B.ball(.12,'#59cbab',0,.04,0,{s:[1,.4,1.7],n:[8,6]});B.ball(.11,'#8de1c6',0,.1,-.08,{s:[1.05,.5,.9],n:[8,6]})});
}
// Bé đang ngủ: đầu trên gối, mắt nhắm, chăn phồng lên. Chỉ hiện trong lúc bé ngủ.
function nhaSleeper(B){
 B.ball(.25,'#6b4226',0,.9,-.93,{s:[1,.92,.8],n:[12,9]});B.ball(.24,'#ffdeb6',0,.9,-.84,{n:[14,10],c2:'#ffe9cc'});
 face3(B,0,1.104,-.713,.5,1,{r:[-58,0,0],R:.24});
 B.ball(.5,BLK,0,.7,.42,{s:[1.1,.52,1.75],n:[14,9],c2:BLK2});
}
// Tủ hũ tiền: tủ hồng hai cánh, trên có hũ tiền (chưa mở tiệm thì là chú heo đất) và cuốn sổ
function nhaTien(B,st){
 B.box(1.7,.06,.72,'#d9607c',0,0,0);B.box(1.8,.82,.82,HB,0,.06,0,{c2:HB2});B.box(1.92,.09,.94,'#fffcf3',0,.88,0);
 for(const x of[-.45,.45]){B.box(.7,.56,.03,'#ffc9d3',x,.2,.415,q);B.ball(.045,P.brass,x+(x<0?.24:-.24),.5,.45,{n:[6,5]})}
 if(st.m<0)B.use(M.heo,-.36,TOPY,.02,{s:.74,r:[0,-55,0]});else B.use(M.jar,-.42,TOPY,0,{s:.78},st.m);
 B.g(.44,TOPY,.08,{s:.56,r:[0,-10,0]},()=>ledger(B));
}
// Góc học: bàn màu bạc hà có tấm ghim giấy, đèn bàn, ống bút, cuốn vở mở, ghế đẩu dưới gầm bàn
function nhaHoc(B,st){
 const C='#59cbab',C2='#8de1c6';
 B.box(2.1,.09,1,C,0,.76,0,{c2:C2});for(const x of[-.95,.95])for(const z of[-.4,.4])B.box(.1,.76,.1,WL,x,0,z);
 B.box(.74,.3,.92,C,.6,.46,0,{c2:C2});B.ball(.045,P.brass,.6,.6,.48,{n:[6,5]});
 B.box(2.1,.95,.08,WL,0,.85,-.46,{c2:'#f1ba77'});B.box(1.9,.74,.03,'#fff3d6',0,.96,-.41,q);
 // tờ giấy ghi số, tranh trái tim, ngôi sao dán
 B.box(.7,.42,.02,'#ffffff',-.5,1.12,-.385,q);B.txt('1 2 3',-.5,1.33,-.37,{w:.62,h:.28,ar:2.2,px:128,font:'800 88px "Baloo 2",sans-serif',fg:'#2f97dd'});
 B.box(.44,.44,.02,'#ffe9a8',.28,1.1,-.385,{...q,r:[0,0,-5]});B.ext(SH.heart(.3),.02,P.roseD,.3,1.33,-.37,{...q,r:[0,0,-5]});
 B.ext(SH.star(.14,.5,5),.02,'#ffc500',.02,1.5,-.38,q);
 // đèn bàn vàng
 B.g(-.82,.85,-.12,()=>{B.cyl(.14,.16,.04,'#ffd856',0,0,0,{n:12});B.cyl(.022,.022,.4,'#d99c00',0,.04,0,{n:6});B.cone(.2,.22,'#ffd856',0,.38,0,{n:12,c2:'#ffeaa1'});B.ball(.07,'#fff7c2',0,.4,0,{n:[8,6],glow:true})});
 // ống bút chì màu
 B.g(.86,.85,-.14,()=>{B.cyl(.1,.09,.2,'#5fbdf2',0,0,0,{n:10,c2:'#93cff7'});[['#ff2a4d',-.04,-12],['#ffc500',.03,8],['#6bbf2e',0,-2]].forEach(([c,x,r])=>B.g(x,.1,0,{r:[0,0,r]},()=>{B.cyl(.022,.022,.28,c,0,0,0,{n:6});B.cone(.022,.05,'#f1ba77',0,.28,0,{n:6})}))});
 // cuốn vở đang mở; có sách trang trí thì là cuốn sách bìa xanh có hình trái tim
 B.g(.02,.85,.14,{r:[0,8,0]},()=>{B.box(.9,.03,.6,st.up.sach?'#5fbdf2':'#ffb347',0,0,0);for(const d of[-1,1]){B.box(.4,.03,.54,'#fffcf3',d*.21,.03,0,{r:[0,0,d*-4]});
   if(st.up.sach&&d<0)B.ext(SH.heart(.22),.01,P.roseD,-.21,.072,0,{r:[-90,0,0],...q});else for(const z of[-.14,0,.14])B.box(.28,.006,.03,st.up.sach?P.lilac:'#b2d2f3',d*.21,.066,z,q)}});
 // học lớp làm bánh rồi thì có mũ đầu bếp trên bàn và giấy khen trên tấm ghim
 if(st.up.khoa){B.use(M.chef,.62,.85,.24,{s:.5});B.box(.4,.3,.02,'#fffcf3',.76,1.3,-.385,q);B.ext(SH.star(.09,.5,5),.02,'#ffc500',.76,1.45,-.37,q)}
 B.g(-.34,0,.3,()=>{B.cyl(.3,.3,.09,'#ffd856',0,.42,0,{n:14,c2:'#ffeaa1'});for(let i=0;i<3;i++)B.cyl(.035,.04,.42,WD,Math.cos(i*2.1)*.2,0,Math.sin(i*2.1)*.2,{n:5})});
}
// Góc đồ chơi: thảm xốp bốn màu, rương đồ chơi, quả bóng, mấy khối gỗ; gấu bông, xe, robot bé mua về thì nằm ở đây
function nhaChoi(B,st){
 [['#8fd6f7',-1,-1],['#ffd856',1,-1],[HB,-1,1],['#82e7be',1,1]].forEach(([c,a,b])=>B.box(1.04,.05,.84,c,a*.52,0,b*.42,{c2:lt(c,.2)}));
 B.g(-.5,.05,-.4,()=>{B.box(1.06,.5,.68,'#5fbdf2',0,0,0,{c2:'#93cff7'});B.box(.94,.04,.56,'#2f97dd',0,.47,0,q);B.ext(SH.star(.17,.5,5),.02,'#ffd856',0,.25,.345,q);
  B.ball(.2,'#c1a4ff',-.22,.62,.02,{n:[10,8]});B.box(.24,.24,.24,'#ffd856',.2,.5,-.06,{r:[0,25,0]});B.cone(.15,.28,'#6bbf2e',.3,.5,.16,{n:4,r:[0,45,0]})});
 B.ball(.24,'#ff5a7a',.9,.29,.42,{n:[12,9],c2:'#ff8fa5'});B.tor(.242,.03,'#fffcf3',.9,.29,.42,{r:[90,0,0],n:[5,16],...q});
 B.box(.3,.3,.3,'#ffd856',.12,.05,.06,{r:[0,18,0]});B.box(.3,.3,.3,'#82e7be',.46,.05,.1,{r:[0,-10,0]});B.box(.3,.3,.3,HB,.28,.35,.08,{r:[0,32,0]});B.ext([[-.17,0],[.17,0],[0,.24]],.3,P.lilac,.28,.65,.08,{r:[0,32,0]});
 if(st.up.gau)B.use(M.gau,-.66,.05,.44,{s:.8,r:[0,14,0]});
 if(st.up.robot)B.use(M.robot,.72,.05,-.44,{s:.8,r:[0,-12,0]});
 if(st.up.xe)B.use(M.xe,.1,.05,.6,{s:.5,r:[0,-24,0]});
}
// Bàn ăn tròn trải khăn, hai ghế đẩu; trên bàn có tô cơm, ly sữa, đĩa trái cây
function nhaAn(B){
 B.cyl(.46,.52,.06,WD,0,0,0,{n:12});B.cyl(.09,.12,.74,WD,0,0,0,{n:8});B.cyl(.84,.84,.07,WL,0,.74,0,{n:24,c2:'#f1ba77'});
 B.cyl(.72,.72,.02,'#fffcf3',0,.81,0,{n:24,...q});B.cyl(.6,.6,.02,HB,0,.818,0,{n:24,...q});B.cyl(.5,.5,.02,'#fffcf3',0,.826,0,{n:24,...q});
 for(const d of[-1,1])B.g(d*1.22,0,.18,()=>{B.cyl(.28,.28,.09,d<0?'#5fbdf2':'#ffd856',0,.44,0,{n:14,c2:d<0?'#93cff7':'#ffeaa1'});for(let i=0;i<3;i++)B.cyl(.035,.04,.44,WD,Math.cos(i*2.1+.5)*.19,0,Math.sin(i*2.1+.5)*.19,{n:5})});
 B.use(M.com,-.2,.845,.08,{s:.48});
 B.g(.36,.845,.22,()=>{B.cyl(.085,.07,.2,'#dff1f8',0,0,0,{n:10,c2:'#ffffff'});B.cyl(.075,.075,.02,'#ffffff',0,.17,0,{n:10,...q})});
 B.g(.3,.845,-.28,()=>{B.cyl(.2,.14,.03,'#fffcf3',0,0,0,{n:14});B.ball(.1,'#ff5a4a',-.05,.11,0,{n:[8,6]});B.ball(.09,'#ffc500',.08,.1,.04,{n:[8,6]})});
 B.g(-.52,.85,.36,{r:[0,30,0]},()=>{B.box(.03,.012,.24,'#c9d3da',0,0,0);B.ball(.045,'#c9d3da',0,.008,-.15,{s:[1,.3,1.4],n:[6,5]})});
}
// Chỗ treo nhãn của từng món, tính từ chân món: mép trước của giường, tủ, bàn; góc đồ chơi thì đặt dưới sàn phía trước
const NTAG={ngu:[0,.62,1.47],tien:[0,.97,.47],hoc:[.2,.85,.5],choi:[0,0,.9],an:[0,.81,.84]},NTOP={choi:[0,1.3,-.3]};
const NHIT={ngu:[1.9,1.5,2.9],tien:[2,2.2,1],hoc:[2.3,1.9,1.2],choi:[2.3,1.3,1.8],an:[3,1.4,1.9]};
const NDRAW={ngu:nhaBed,tien:nhaTien,hoc:nhaHoc,choi:nhaChoi,an:nhaAn};
// lay: bố cục theo dáng màn hình. st: {m: số tiền trong hũ (-1: chưa mở tiệm, còn heo đất), up: món bé đã mua}
World.nha=(lay,st)=>{
 const T=THREE,scene=new T.Scene(),B=W3.kit(21),A={sp:{}},hits=[];
 const G={wide:{X:6.5,Z0:-3.7,Z1:2.2,ngu:-4.9,win:-1.6,cua:1.1,hoc:[4.3,-3.08],choi:[2.7,1],an:[-2,.9],rug:[-2,.95,2.3,1.5],top:{choi:1},cay:[5.9,.1]},
  mid:{X:4.8,Z0:-5,Z1:4.2,ngu:-3.4,win:-.3,cua:2.6,hoc:[2.3,-.5],choi:[-2.3,.2],an:[0,2.75],rug:[0,2.8,2.3,1.35],top:{},cay:[4.1,-4.4]},
  tall:{X:3.45,Z0:-6.2,Z1:3.8,ngu:-2.4,win:-.25,cua:2.2,hoc:[1.6,-1.3],choi:[-1.75,-.7],an:[0,2.35],rug:[0,2.4,2.3,1.45],top:{},cay:[2.75,.75]}}[lay];
 const{X,Z0,Z1}=G,cz=(Z0+Z1)/2,WA='#c9ecff',WA2='#e6f7ff',pos={ngu:[G.ngu,Z0+1.5],tien:[G.win,Z0+.49],hoc:G.hoc,choi:G.choi,an:G.an};
 // sàn gỗ lát ván dọc, tường xanh da trời chấm bi trắng, chân tường trắng
 {const n=Math.round(2*X),w=2*X/n;for(let i=0;i<n;i++)B.box(w,.12,Z1-Z0,i%2?'#f7cf96':'#f0bf82',-X+w*(i+.5),-.12,cz,{g:0,j:.03})}
 B.box(2*X+.3,3.5,.3,WA,-.15,-.12,Z0-.15,{c2:WA2});B.box(.3,3.5,Z1-Z0,'#bfe6fb',-X-.15,-.12,cz,{c2:WA2});
 B.box(2*X,.2,.06,PL2,0,0,Z0+.03);B.box(.06,.2,Z1-Z0,PL2,-X+.03,0,cz);
 for(let j=0;j<4;j++)for(let x=-X+.6+(j%2)*.55;x<X-.2;x+=1.1)B.cyl(.07,.07,.012,'#ffffff',x,.75+j*.62,Z0+.004,{r:[90,0,0],n:8,...q});
 // dây cờ nhiều màu
 B.box(2*X,.03,.02,'#fffcf3',0,3.14,Z0+.04,q);for(let x=-X+.4,i=0;x<X-.2;x+=.64,i++)B.ext([[-.2,0],[.2,0],[0,-.36]],.02,['#ff94a8','#ffd856','#82e7be','#8fd6f7','#c1a4ff'][i%5],x,3.13,Z0+.05,q);
 // cửa sổ rèm vàng (hũ tiền đứng ngay bên dưới)
 {const x=G.win;B.box(1.9,1.3,.05,'#bfe9fb',x,1.4,Z0+.03,{glow:true,c2:'#eaf8fe',g:0,j:0});
  B.box(2.1,.1,.24,PL2,x,1.31,Z0+.12);B.box(2.1,.1,.14,PL2,x,2.7,Z0+.07);two(d=>B.box(.1,1.34,.14,PL2,x+d*1,1.38,Z0+.07));B.box(.06,1.3,.06,PL2,x,1.4,Z0+.08);B.box(1.9,.06,.06,PL2,x,2.02,Z0+.08);
  two(d=>B.box(.44,1.38,.1,'#ffd856',x+d*.9,1.36,Z0+.15,{t:[.78,1],c2:'#ffeaa1'}));B.box(2.4,.26,.14,'#ffd856',x,2.64,Z0+.17,{c2:'#ffeaa1'})}
 // cửa ra vào màu bạc hà có ô kính tròn, thảm chùi chân
 {const x=G.cua;B.box(1.16,2.16,.1,TIM,x,0,Z0+.03);B.box(.98,2.06,.1,DR,x,0,Z0+.06,{c2:DR2});
  B.cyl(.2,.2,.03,'#bfe9fb',x,1.5,Z0+.11,{r:[90,0,0],n:14,...q});B.tor(.2,.035,PL2,x,1.5,Z0+.13,{n:[5,16],...q});B.ball(.06,P.brass,x-.34,1,Z0+.15,{n:[8,6]});
  B.box(1.2,.04,.62,'#ffb347',x,0,Z0+.55,{c2:'#ffc978'});B.ext(SH.heart(.3),.01,'#fffcf3',x,.045,Z0+.55,{r:[-90,0,0],...q});
  hits.push(W3.hit('cua',1.3,2.2,.9,x,0,Z0+.4))}
 // tranh treo phía trên đầu giường
 {const x=G.ngu;B.box(.9,.7,.05,'#ffd856',x,2.02,Z0+.04);B.box(.74,.54,.02,'#fffcf3',x,2.1,Z0+.07,q);B.ext(SH.heart(.34),.02,P.roseD,x,2.37,Z0+.085,q)}
 // thảm tròn dưới bàn ăn
 {const[x,z,w,d]=G.rug;B.cyl(1,1,.02,'#8fd6f7',x,0,z,{s:[w,1,d],n:30,...q});B.cyl(1,1,.02,'#fff6dc',x,.012,z,{s:[w-.3,1,d-.3],n:30,...q})}
 // chậu cây ở góc
 B.g(G.cay[0],0,G.cay[1],()=>{B.cyl(.3,.22,.42,'#ff94a8',0,0,0,{n:10,c2:HB2});B.ico(.42,'#6fbc44',0,.78,0,{d:1,noise:.1,c2:'#a1db6b'});B.ico(.28,'#81c951',.22,1.05,.05,{d:1,noise:.1,c2:'#a1db6b'})});
 // tag: chỗ treo nhãn của từng món; món nào có trong G.top thì nhãn nằm phía trên món đó (A.up), còn lại nhãn treo xuống từ mép trước
 const tag={};for(const k in pos){const[x,z]=pos[k],t=G.top[k]?NTOP[k]:NTAG[k],h=NHIT[k];B.g(x,0,z,()=>NDRAW[k](B,st));tag[k]=[t[1],z+t[2]];A.sp[k]=B.pt(x+t[0],t[1],z+t[2]);hits.push(W3.hit(k,h[0],h[1],h[2],x,0,z))}
 A.up=G.top;
 A.zz=B.pt(G.ngu+.3,1.35,Z0+.75);A.bed=B.pt(G.ngu,.6,Z0+1.5);
 hits.forEach(h=>scene.add(h));scene.add(B.mesh());
 // bé đang ngủ và trời đêm ngoài cửa sổ: chỉ hiện trong lúc bé ngủ
 const sl=W3.make(nhaSleeper);sl.position.set(G.ngu,0,Z0+1.5);
 const np=W3.make(B=>{const x=G.win;B.box(1.9,1.3,.02,'#27306e',x,1.4,Z0+.065,{glow:true,c2:'#3d4eaa',g:0,j:0});B.g(x+.47,2.36,Z0+.082,{s:.55},()=>B.ext(SH.moon(),.02,'#ffe27a',0,0,0,{glow:true,...q}));
  for(const[a,b,s]of[[-.5,2.42,.07],[-.7,1.75,.05],[-.25,1.62,.06],[.3,1.7,.05],[.72,1.8,.04],[-.2,2.28,.04]])B.ext(SH.star(s,.5,5),.01,'#fff3b0',x+a,b,Z0+.08,{glow:true,...q})});
 sl.visible=np.visible=false;scene.add(sl,np);
 const LT=W3.rig(scene,9.5);LT.s.position.set(7,14,cz+9);LT.s.target.position.set(0,0,cz);
 // Chọn điểm ngắm và khoảng nhìn sao cho đỉnh tường, mép sàn phía trước và mọi nhãn đều lọt vào khung. Máy quay phối cảnh nên vật ở gần trông to hơn: tính lặp vài lần.
 const p=lay=='wide'?40:lay=='mid'?46:52,sn=Math.sin(p/57.2958),cs=Math.cos(p/57.2958),tn=Math.tan(13/57.2958);let zt=cz,hh=4;
 for(let i=0;i<10;i++){const d=hh/tn,pj=(y,z)=>((z-zt)*sn-(y-1)*cs)*d/(d-(z-zt)*cs-(y-1)*sn),a=pj(3.38,Z0),b=Math.max(pj(0,Z1)+.1,...Object.keys(tag).map(k=>pj(...tag[k])+(G.top[k]?0:1)));zt+=(a+b)/2/sn;hh=(b-a)/2+.06}
 const V={scene,cam:new T.PerspectiveCamera(26,1,1,160),A,hits,staticShadow:true,still:true,lay,
  view:{x:0,y:1,z:zt,hw:X+.35,hh,yaw:0,pitch:p},
  // tắt đèn đi ngủ, sáng dậy bật lại
  night(on){sl.visible=np.visible=!!on;LT.h.intensity=on?.36:.64;LT.s.intensity=on?.1:.58;LT.h.color.setHex(on?0x8ea4ff:0xfff7ea);LT.h.groundColor.setHex(on?0x49589e:0xb9c2a6);W3.reshadow();V.drawn=0}};
 return V};

/* Cái cân sống: đòn cân nghiêng theo hai bên nặng nhẹ, đĩa luôn treo thẳng. narrow: màn hình hẹp thì đòn cân ngắn lại cho mọi thứ to hơn */
World.scale=narrow=>{
 // cân thấp, đĩa rộng: quả cân và bánh được vẽ to cho bé dễ nhìn
 const T=THREE,scene=new T.Scene(),L=W3.rig(scene,4.2),H=2,arm=narrow?1.47:1.9,R=1.25;L.s.position.set(-4,9,6);
 scene.add(W3.make(B=>{scBase(B,H);B.cyl(1,1,.12,WL,0,-.12,0,{n:36,c2:'#f1ba77',s:[arm+R+.15,1,1.3]});B.cyl(1,1,.02,'#fef4da',0,0,0,{n:24,s:[1.32,1,1.12],...q});B.cyl(1,1,.02,'#ffc5cf',0,.004,0,{n:24,s:[1.2,1,1],...q})}));
 const beam=W3.make(scBeam,arm),pans=[-1,1].map(()=>W3.make(scPan,R));beam.position.y=H;scene.add(beam,...pans);
 let ang=0,vel=0,tgt=0;
 const lay=()=>{beam.rotation.z=-ang;pans.forEach((p,i)=>{const d=i?1:-1;p.position.set(d*arm*Math.cos(ang),H-d*arm*Math.sin(ang),0)})};
 const V={scene,temp:true,cam:new T.PerspectiveCamera(24,1,.5,80),pans,panY:PANY,R,view:{x:0,y:1.1,z:0,hw:arm+R+.3,hh:1.8,yaw:0,pitch:20},
  // bên phải nặng hơn thì đĩa phải chìm xuống
  set(wl,wr,now){tgt=Math.max(-13,Math.min(13,(wr-wl)*(Math.abs(wr-wl)>3?3:4)))/57.3;if(now||W3.calm()){ang=tgt;vel=0;lay()}else V.busy=true},
  tick(dt){if(!V.busy)return;vel+=(42*(tgt-ang)-5.4*vel)*dt;ang+=vel*dt;if(Math.abs(tgt-ang)<2e-4&&Math.abs(vel)<2e-3){ang=tgt;vel=0;V.busy=false}lay()},
  // bày đồ lên đĩa: 0 là đĩa trái, 1 là đĩa phải
  put(side,objs){const p=pans[side];p.children.filter(o=>o.userData.item).forEach(o=>{p.remove(o);W3.free(o)});objs.forEach(o=>{o.userData.item=1;o.position.y+=PANY;p.add(o)})}};
 lay();return V};
}
