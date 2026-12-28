// Trung Quốc: bạn rồng con Long Long đón bé. Bốn việc như ở Nhật Bản: làm quen, giao bánh, đổi tiền, mua sắm.
// Nạp sau trip.js (dùng chung cờ, máy bay, máy đổi tiền, khung thẻ và các lớp CSS của phần Nhật Bản); phần CSS riêng ở trip-cn.css. Cả file nằm trong một hàm chạy ngay, chỉ đăng ký ra ngoài qua nuoc() và PALX.
// Chủ đề toán ở đây là "năm và mấy nữa": bàn tính có hạt trên là năm; mâm bánh hai hàng năm ô, xếp cho đủ mười; tờ năm tệ đi với mấy đồng một tệ.
// Tiền ở đây là tệ. Một tệ to hơn một nghìn đồng: gom đủ 4 nghìn mới đổi được 1 tệ, nên bé tập gom nhóm bốn.

(()=>{
const LONG='cn';let long3=()=>{};
// Bộ xếp hình bảy mảnh trên lưới 8 x 8 (trục y hướng xuống): hai tam giác to, một tam giác nhỏ, hình vuông, tam giác nhỏ, hình bình hành, tam giác vừa
const TG=[{p:[[0,0],[8,0],[4,4]],c:'#ff6b6b'},{p:[[0,0],[4,4],[0,8]],c:'#ffc933'},{p:[[8,0],[8,4],[6,2]],c:'#5fbdf2'},{p:[[6,2],[8,4],[6,6],[4,4]],c:'#78c552'},{p:[[4,4],[6,6],[2,6]],c:'#a66cf0'},{p:[[2,6],[6,6],[4,8],[0,8]],c:'#ff9f43'},{p:[[8,4],[8,8],[4,8]],c:'#f55f8a'}];
const tgPts=p=>p.map(q=>q.join(',')).join(' ');

/* Hình phẳng (dùng khi máy không vẽ được 3D) */
Object.assign(ITEM,{
 cn_pagoda:()=>`<rect x="-15" y="17" width="30" height="5" rx="1.500" fill="#d9c7a8"/><rect x="-6" y="4" width="12" height="13" fill="#fff1cf"/><rect x="-12" y="4" width="4" height="13" fill="#e8203f"/><rect x="8" y="4" width="4" height="13" fill="#c3102a"/><rect x="-2" y="8" width="4" height="9" rx="1" fill="#e8203f"/><path d="M-21 5Q-12 3-9-6H9Q12 3 21 5L17 7H-17Z" fill="#ffb81f"/><path d="M-17 7H17L21 5Q10 6 0 6T-21 5Z" fill="#e08a00"/><rect x="-6" y="-11" width="12" height="5" fill="#e8203f"/><path d="M-14-9Q-8-11-6-19H6Q8-11 14-9L11-7H-11Z" fill="#ffb81f"/><path d="M-11-7H11L14-9Q7-8 0-8T-14-9Z" fill="#e08a00"/><circle cy="-21" r="2.200" fill="#e8203f"/>`,
 cn_knot:()=>`<circle cy="-18" r="4" fill="none" stroke="#e8203f" stroke-width="2.500"/><circle cx="-12" cy="-4" r="4.500" fill="none" stroke="#e8203f" stroke-width="3"/><circle cx="12" cy="-4" r="4.500" fill="none" stroke="#e8203f" stroke-width="3"/><rect x="-8" y="-12" width="16" height="16" rx="2.500" transform="rotate(45 0 -4)" fill="#e8203f"/><path d="M-5.500-4H5.500M0-9.500V1.500M-3-7L3-1M3-7L-3-1" stroke="#c3102a" stroke-width="1.400" stroke-linecap="round"/><circle cy="9.500" r="2.800" fill="#ffc933"/><path d="M-3.500 12H3.500L5 23H-5Z" fill="#e8203f"/><path d="M-1.500 14V23M1.500 14V23" stroke="#c3102a" stroke-width="1"/>`,
 cn_rattle:()=>`<rect x="-2.500" y="4" width="5" height="19" rx="2.500" fill="#c98a4e"/><path d="M-14-7Q-21-4-19 2M14-7Q21-4 19 2" fill="none" stroke="#4a3526" stroke-width="1.300"/><circle cx="-19" cy="3" r="2.800" fill="#ffc933"/><circle cx="19" cy="3" r="2.800" fill="#ffc933"/><circle cy="-7" r="14" fill="#e8203f"/><circle cy="-7" r="10.500" fill="#fff4cf"/><g fill="#f55f8a"><circle cy="-11.500" r="2.600"/><circle cx="-4.300" cy="-8.400" r="2.600"/><circle cx="4.300" cy="-8.400" r="2.600"/><circle cx="-2.700" cy="-3.400" r="2.600"/><circle cx="2.700" cy="-3.400" r="2.600"/></g><circle cy="-7" r="2.200" fill="#ffc933"/>`,
 cn_lion:()=>`<circle cy="-20" r="3" fill="#35a34a"/><path d="M-20-1C-20-14-11-20 0-20S20-14 20-1 12 20 0 20-20 12-20-1Z" fill="#e8203f"/><path d="M-19-5C-17-15-9-20 0-20S17-15 19-5Q10-13 0-13T-19-5Z" fill="#ffc933"/><g fill="#fff"><circle cx="-14" cy="-13" r="3.500"/><circle cx="-7" cy="-16" r="3.500"/><circle cy="-17" r="3.500"/><circle cx="7" cy="-16" r="3.500"/><circle cx="14" cy="-13" r="3.500"/></g><circle cx="-8" cy="-2" r="6.500" fill="#fff"/><circle cx="8" cy="-2" r="6.500" fill="#fff"/><circle cx="-8" cy="-1.500" r="3.200" fill="#4a3526"/><circle cx="8" cy="-1.500" r="3.200" fill="#4a3526"/><circle cx="-9" cy="-2.800" r="1.100" fill="#fff"/><circle cx="7" cy="-2.800" r="1.100" fill="#fff"/><ellipse cy="6.500" rx="4.500" ry="3" fill="#35a34a"/><path d="M-12 10Q0 23 12 10Q0 15-12 10Z" fill="#fff"/>`,
 cn_panda:()=>`<ellipse cx="-11" cy="16" rx="5.500" ry="6" fill="#3b3038"/><ellipse cx="11" cy="16" rx="5.500" ry="6" fill="#3b3038"/><ellipse cy="12" rx="13" ry="10.500" fill="#fffaf2" stroke="#d9d2c4"/><ellipse cx="-13.500" cy="6" rx="4.500" ry="6.500" transform="rotate(28 -13.500 6)" fill="#3b3038"/><ellipse cx="13.500" cy="6" rx="4.500" ry="6.500" transform="rotate(-28 13.500 6)" fill="#3b3038"/><circle cx="-11" cy="-18" r="5" fill="#3b3038"/><circle cx="11" cy="-18" r="5" fill="#3b3038"/><ellipse cy="-8" rx="14.500" ry="12.500" fill="#fffaf2" stroke="#d9d2c4"/><ellipse cx="-6" cy="-8" rx="4" ry="5.200" transform="rotate(-22 -6 -8)" fill="#3b3038"/><ellipse cx="6" cy="-8" rx="4" ry="5.200" transform="rotate(22 6 -8)" fill="#3b3038"/><circle cx="-5.500" cy="-8.500" r="1.500" fill="#fff"/><circle cx="5.500" cy="-8.500" r="1.500" fill="#fff"/><ellipse cy="-2.800" rx="2.300" ry="1.600" fill="#3b3038"/><path d="M-2.600 0Q0 2.200 2.600 0" fill="none" stroke="#3b3038" stroke-width="1.300" stroke-linecap="round"/>`,
 cn_tangram:()=>`<rect x="-23" y="-23" width="46" height="46" rx="4" fill="#c98a4e"/><g transform="translate(-20 -20) scale(5)" stroke="#4a3526" stroke-width=".200" stroke-linejoin="round">${TG.map(({p,c})=>`<polygon points="${tgPts(p)}" fill="${c}"/>`).join('')}</g>`,
 cn_bun:()=>`<ellipse cy="15" rx="17" ry="4" fill="#4a352622"/><path d="M-18 8C-18-6-9-16 0-16S18-6 18 8Q18 16 0 16T-18 8Z" fill="#fffaf2" stroke="#d9c7a8" stroke-width="1.500"/><path d="M0-16Q-2-9-7-6M0-16Q2-9 7-6M0-16V-7" fill="none" stroke="#d9c7a8" stroke-width="1.600" stroke-linecap="round"/><circle cy="-15" r="2.200" fill="#ff8fa6"/>`
});

/* Mô hình 3D ít mặt */
const cnBamboo=(B,s=1)=>B.g(0,0,0,{s},()=>{for(const[x,z,h,t]of[[0,0,1.5,4],[.17,.06,1.15,-6],[-.16,-.05,1.3,7]])B.g(x,0,z,{r:[0,0,t]},()=>{for(let y=0;y<h-.01;y+=.3)B.cyl(.045,.052,.275,'#6cc24a',0,y,0,{n:6,c2:'#a6e07a'});
  for(const[a,yy]of[[38,h*.66],[-48,h*.84],[22,h]])B.g(0,yy,0,{r:[0,0,a]},()=>B.ball(.17,'#4fae3a',.17,0,0,{s:[1,.2,.42],n:[7,5]}))})});
const cnLantern=(B,s=1)=>B.g(0,0,0,{s},()=>{B.cyl(.012,.012,.16,'#4a3526',0,.34,0,{n:4});B.cyl(.09,.11,.05,'#ffc933',0,.3,0,{n:10});B.ball(.2,'#e8203f',0,.15,0,{s:[1,.8,1],n:[12,8],c2:'#ff5a66'});B.cyl(.11,.09,.05,'#ffc933',0,-.04,0,{n:10});B.cyl(.02,.035,.16,'#ffc933',0,-.2,0,{n:5})});
if(typeof M!='undefined'){
 const two=f=>{f(-1);f(1)};
 // Đình sáu cột đỏ, mái cong hai tầng
 M.cn_pagoda=B=>{const r='#e8203f',r2='#ff5a66',g='#ffb81f',g2='#ffd648',e='#e08a00';
  B.cyl(1,1.06,.12,'#d9c7a8',0,0,0,{n:6});B.cyl(.88,.92,.08,'#efe2c8',0,.12,0,{n:6});
  for(let i=0;i<6;i++){const a=i*60/57.3;B.cyl(.07,.08,.8,r,Math.sin(a)*.68,.2,Math.cos(a)*.68,{n:8,c2:r2})}
  B.cyl(.4,.4,.8,'#fff1cf',0,.2,0,{n:6});
  B.cyl(1.16,1.14,.05,e,0,.98,0,{n:6});B.lathe([[1.16,0],[.88,.06],[.62,.18],[.42,.36],[.32,.5]],g,0,1.03,0,{n:6,c2:g2});
  B.cyl(.3,.3,.26,r,0,1.5,0,{n:6,c2:r2});
  B.cyl(.78,.76,.04,e,0,1.74,0,{n:6});B.lathe([[.78,0],[.56,.06],[.36,.2],[.18,.42],[.06,.6],[0,.66]],g,0,1.78,0,{n:6,c2:g2});
  B.ball(.075,r,0,2.48,0,{n:[8,6]})};
 M.cn_pagoda.view={yaw:14,pitch:10};
 // Một khúc tường thành có vọng gác (chỉ có trong cảnh)
 M.cn_wall=B=>{const s='#d8c39a',s2='#eadbb8',d='#b89f76';
  B.box(2.7,.4,.3,s,0,0,0,{c2:s2});for(let i=0;i<10;i++)B.box(.15,.11,.32,d,-1.26+i*.28,.4,0,q0);
  B.box(.6,.84,.46,s,0,0,0,{c2:s2});B.box(.68,.07,.54,d,0,.84,0,q0);for(const x of[-.25,0,.25])for(const z of[-.2,.2])B.box(.13,.11,.13,d,x,.91,z,q0);
  B.box(.15,.2,.02,P.ink,0,.44,.235,q0)};
 // Dây kết đỏ: thân hình thoi đan ô, hai vòng bên, tua rua
 M.cn_knot=B=>{const r='#e8203f',r2='#ff5a66',k='#c3102a',g='#ffc933';
  B.tor(.1,.028,r,0,1.6,0,{n:[6,14]});for(const x of[-.53,.53])B.tor(.12,.04,r,x,1.05,0,{n:[6,14]});
  B.g(0,1.05,0,{r:[0,0,45]},()=>{B.box(.62,.62,.14,r,0,-.31,0,{c2:r2});for(const v of[-.155,0,.155]){B.box(.64,.035,.16,k,0,v-.0175,0,q0);B.box(.035,.64,.16,k,v,-.32,0,q0)}});
  B.ball(.085,g,0,.52,0,{n:[10,7]});B.cyl(.09,.15,.44,r,0,.02,0,{n:10,c2:r2});B.cyl(.095,.1,.06,g,0,.4,0,{n:10})};
 M.cn_knot.view={yaw:12,pitch:6};
 // Trống lắc: mặt trống quay ra trước, hai hạt vàng buộc dây hai bên
 M.cn_rattle=B=>{const r='#e8203f',g='#ffc933';
  B.cyl(.045,.055,.8,'#c98a4e',0,0,0,{n:8});
  B.g(0,1.1,0,{r:[90,0,0]},()=>{B.cyl(.46,.46,.26,r,0,-.13,0,{n:22,c2:'#ff5a66'});B.cyl(.39,.39,.28,'#fff4cf',0,-.14,0,{n:22,...q0});B.cyl(.1,.1,.3,g,0,-.15,0,{n:12,...q0});
   for(let i=0;i<5;i++){const a=i*72/57.3;B.cyl(.085,.085,.295,'#f55f8a',Math.sin(a)*.2,-.1475,Math.cos(a)*.2,{n:10,...q0})}});
  two(d=>{B.tube([[d*.46,1.1,0],[d*.62,1.04,0],[d*.68,.86,0]],.012,P.ink,{n:[6,4]});B.ball(.075,g,d*.68,.8,0,{n:[8,6]})})};
 M.cn_rattle.view={yaw:16,pitch:8};
 // Đầu lân: đỏ, trán vàng, mắt to, viền lông trắng
 M.cn_lion=B=>{const r='#e8203f',g='#ffc933',w='#ffffff',gr='#35a34a';
  B.ball(.56,r,0,.6,0,{s:[1.08,.95,.96],n:[16,11],c2:'#ff5a66'});
  B.ball(.42,g,0,.9,.1,{s:[1.15,.55,.95],n:[14,8]});
  B.cone(.09,.22,gr,0,1.12,.08,{n:8});B.ball(.07,g,0,1.36,.08,{n:[8,6]});
  for(let i=-3;i<=3;i++)B.ball(.085,w,i*.14,.9-Math.abs(i)*.035,.5-Math.abs(i)*.045,{n:[7,5]});
  two(d=>{B.ball(.17,w,d*.24,.62,.42,{n:[12,8],...q0});B.ball(.085,P.ink,d*.24,.62,.555,{n:[8,6],...q0});B.ball(.028,w,d*.21,.66,.625,{n:[6,4],...q0});
   B.ball(.13,w,d*.58,.94,-.02,{n:[8,6]});B.ball(.1,w,d*.62,.5,.1,{n:[8,6]})});
  B.ball(.11,gr,0,.42,.56,{s:[1.25,.8,.8],n:[10,7],...q0});
  B.ball(.3,w,0,.2,.34,{s:[1.45,.5,.8],n:[12,7]})};
 M.cn_lion.view={yaw:10,pitch:8};
 // Gấu trúc bông ngồi ôm cành tre
 M.cn_panda=B=>{const w='#fffaf2',k='#3b3038';
  B.ball(.42,w,0,.42,0,{s:[1,1,.9],n:[14,10],c2:'#ffffff'});
  two(d=>{B.ball(.17,k,d*.3,.14,.22,{s:[1,.8,1.3],n:[10,7]});B.ball(.15,k,d*.4,.52,.14,{s:[.8,1.3,.8],n:[10,7]});B.ball(.13,k,d*.3,1.36,-.02,{s:[1,1,.6],n:[10,7]})});
  B.ball(.4,w,0,1.02,.02,{s:[1.08,.94,.95],n:[16,11],c2:'#ffffff'});
  two(d=>{B.g(d*.16,1.04,.33,{r:[0,d*18,d*-24]},()=>B.ball(.1,k,0,0,0,{s:[.85,1.2,.45],n:[9,7],...q0}));B.ball(.03,'#ffffff',d*.15,1.06,.4,{n:[6,4],...q0})});
  B.ball(.05,k,0,.93,.395,{s:[1.2,.8,.6],n:[8,5],...q0});B.tor(.045,.013,k,0,.87,.38,{arc:180,r:[0,0,180],n:[4,8],...q0});
  B.g(.36,.3,.3,{r:[0,0,-18]},()=>{B.cyl(.022,.026,.56,'#6cc24a',0,0,0,{n:5});B.ball(.1,'#4fae3a',.1,.5,0,{s:[1.3,.28,.5],n:[7,5]});B.ball(.09,'#4fae3a',-.09,.4,0,{s:[1.3,.28,.5],n:[7,5]})})};
 M.cn_panda.view={yaw:10,pitch:10};
 // Bộ xếp hình bảy mảnh dựng nghiêng trên tấm gỗ
 M.cn_tangram=B=>B.g(0,.04,0,{r:[-12,0,0]},()=>{B.box(1.52,1.52,.06,'#c98a4e',0,0,-.07);TG.forEach(({p,c})=>B.ext(p.map(([x,y])=>[(x-4)*.172,(4-y)*.172+.76]),.07,c,0,0,0,{bev:.012}))});
 M.cn_tangram.view={yaw:-14,pitch:6};
 // Bánh bao trắng có nếp gấp, chấm hồng trên đỉnh
 M.cn_bun=B=>{B.lathe([[0,0],[.36,.02],[.46,.16],[.42,.36],[.27,.5],[.09,.58],[0,.6]],'#fff6e6',0,0,0,{n:14,c2:'#ffffff',g:.06});
  for(let i=0;i<6;i++)B.g(0,.6,0,{r:[0,i*60,0]},()=>B.tube([[0,0,.02],[0,-.05,.16],[0,-.16,.3]],.014,'#e6d3b3',{n:[5,4]}));B.ball(.045,'#ff8fa6',0,.61,0,{n:[7,5]})};
 M.cn_bun.view={yaw:0,pitch:26};
 // Bạn Long Long: rồng con xanh ngọc, mõm kem, sừng và râu vàng, bờm cam, vòng cổ đỏ có chuông
 long3=(B,mood=0)=>{const a='#4fc46a',a2='#9be58a',w='#fff3c4',gd='#ffc933',ink=P.ink;
  B.ball(.5,a,0,.5,0,{s:[1.07,.92,.97],n:[18,12],c2:a2,g:.07});
  two(d=>B.g(d*.22,.86,-.04,{r:[0,0,-d*14]},()=>{B.cyl(.03,.055,.34,gd,0,0,0,{n:6});B.g(0,.16,0,{r:[0,0,-d*52]},()=>B.cyl(.022,.035,.17,gd,0,0,0,{n:5}))}));
  for(const[x,y,z,s,t]of[[0,.93,.1,1,12],[-.1,.92,-.05,.85,-6],[.1,.92,-.05,.85,-6],[0,.86,-.26,.9,-40]])B.g(x,y,z,{r:[t,0,x*-90]},()=>B.cone(.085*s,.24*s,'#ff7a2f',0,0,0,{n:6,c2:'#ffb35c'}));
  two(d=>B.g(d*.5,.64,-.06,{r:[0,0,-d*62]},()=>B.ball(.13,a,0,.06,0,{s:[.55,1.1,.3],n:[8,6],c2:a2})));
  B.ball(.27,w,0,.37,.31,{s:[1.32,.8,.8],n:[14,9],g:.04});two(d=>B.ball(.026,ink,d*.085,.47,.5,{...q0,s:[1,1,.6],n:[6,4]}));
  two(d=>B.g(d*.21,.62,.42,{r:[0,d*22,0]},()=>{if(mood==1)B.tor(.07,.024,ink,0,-.02,.03,{...q0,arc:180,n:[5,8]});else{B.ball(.065,ink,0,0,0,{...q0,s:[1,1.12,.55],n:[8,6]});B.ball(.023,'#ffffff',-.02,.028,.032,{...q0,n:[6,4]});if(mood==2)B.g(0,.13,.02,{r:[0,0,-d*24]},()=>B.ball(.07,ink,0,0,0,{...q0,s:[1,.24,.3],n:[8,4]}))}}));
  two(d=>{B.g(d*.42,.44,.27,{r:[0,d*54,0]},()=>B.ball(.065,'#ff93a4',0,0,0,{...q0,s:[1,.7,.3],n:[8,6]}));B.tube([[d*.3,.36,.44],[d*.48,.38,.42],[d*.6,.5,.36],[d*.64,.64,.3]],.016,gd,{n:[8,5]})});
  if(mood==1){B.cyl(.085,.085,.03,'#c70031',0,.3,.515,{...q0,arc:180,a0:-90,r:[90,0,0],n:10});B.ball(.04,'#ff8fa6',0,.25,.53,{...q0,s:[1,.8,.4],n:[8,5]})}else B.tor(.06,.02,ink,0,mood==2?.24:.32,.52,{...q0,arc:180,r:[0,0,mood==2?0:180],n:[5,10]});
  B.tor(.4,.055,'#e8203f',0,.12,.02,{r:[90,0,0],n:[6,20],s:[1.04,.95,1]});B.ball(.075,gd,0,.1,.43,{n:[8,6]})};
}
const longSvg=(mood=0,c='')=>{const a='#4fc46a',d='#35a34a',w='#fff3c4',gd='#f3a71d',two=f=>f(-1)+f(1),eye=two(s=>mood==1?`<path d="M${60+s*20-6} 66Q${60+s*20} 57 ${60+s*20+6} 66" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`:`<circle cx="${60+s*20}" cy="64" r="5.500" fill="${INK}"/><circle cx="${60+s*20-1.5}" cy="62.500" r="1.800" fill="#fff"/>`);
 return`<svg viewBox="0 -6 120 126" class="${c}" aria-hidden="true">${two(s=>`<path d="M${60+s*19} 34L${60+s*27} 4M${60+s*24} 17L${60+s*37} 9" fill="none" stroke="${gd}" stroke-width="6" stroke-linecap="round"/>`)}<path d="M46 31L52 12 60 24 68 12 74 31Z" fill="#ff7a2f"/><path d="M60 28C90 28 106 48 106 72S90 114 60 114 14 96 14 72 30 28 60 28Z" fill="${a}"/><path d="M84 34C100 42 106 56 106 72 106 96 90 114 60 114 96 102 98 62 84 34Z" fill="${d}"/><ellipse cx="60" cy="88" rx="27" ry="19" fill="${w}"/>${eye}${mood==2?two(s=>`<path d="M${60+s*12} 51L${60+s*26} 56" stroke="${INK}" stroke-width="3.500" stroke-linecap="round"/>`):''}<ellipse cx="24" cy="80" rx="7" ry="5" fill="#ffa3ad" opacity=".92"/><ellipse cx="96" cy="80" rx="7" ry="5" fill="#ffa3ad" opacity=".92"/><circle cx="53" cy="80" r="2.400" fill="${INK}"/><circle cx="67" cy="80" r="2.400" fill="${INK}"/>${mood==1?`<path d="M50 89H70Q69 102 60 102T50 89Z" fill="#d10038"/>`:`<path d="M52 ${mood==2?97:90}Q60 ${mood==2?90:97} 68 ${mood==2?97:90}" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>`}${two(s=>`<path d="M${60+s*29} 88Q${60+s*46} 86 ${60+s*52} 70" fill="none" stroke="${gd}" stroke-width="3" stroke-linecap="round"/>`)}<path d="M24 102Q60 124 96 102L92 112Q60 128 28 112Z" fill="#e8203f"/><circle cx="60" cy="117" r="5" fill="#ffc933"/></svg>`};
PALX.cn={svg:longSvg,m3:long3,name:['Long Long','Long Long']};

// Cảnh Trung Quốc: đình mái cong, khúc tường thành trên đồi, khóm tre, dây đèn lồng đỏ
const cnScene=()=>(has3()&&pic3(W3.url('cnscene',()=>W3.make(B=>{B.cyl(3.1,3,.3,'#c69c64',0,-.3,0,{n:28,s:[1,1,.62],c2:'#a9e27c',g:0,j:0});
  B.ball(1,'#8fd46a',1.45,0,-1,{t0:0,t1:90,s:[1.4,.9,.55],n:[14,6],c2:'#b6e88e'});B.use(M.cn_wall,1.45,0,-.5,{s:.8,r:[0,6,0]});
  B.use(M.cn_pagoda,-.7,0,-.2,{s:.96,r:[0,8,0]});B.use(cnBamboo,-2.35,0,-.15,null,1.05);B.use(cnBamboo,-1.95,0,.5,null,.8);B.use(cnBamboo,2.55,0,.2,null,.9);
  B.cyl(.03,.035,1.25,'#a66d37',.7,0,.85,{n:6});B.cyl(.03,.035,1.25,'#a66d37',2.05,0,.7,{n:6});B.tube([[.7,1.22,.85],[1.375,1.04,.775],[2.05,1.22,.7]],.012,P.ink,{n:[8,4]});
  for(const[x,y,z]of[[1.04,.8,.81],[1.375,.74,.775],[1.71,.8,.74]])B.use(cnLantern,x,y,z,null,.62);
  for(const[x,z,c]of[[-1.3,1.45,'#f55f8a'],[-.4,1.6,'#ffd648'],[.2,1.55,'#ffffff'],[2.3,1.25,'#f55f8a']])B.ball(.06,c,x,.05,z,{n:[6,5]})}),{px:640,yaw:6,pitch:14,pad:.01,shadow:false}),'jpsc'))
 ||`<svg class="jpsc" viewBox="0 0 240 130" aria-hidden="true"><ellipse cx="120" cy="112" rx="116" ry="17" fill="#a9e27c"/><path d="M128 106Q178 40 236 106Z" fill="#8fd46a"/><path d="M146 92L164 78 184 71 204 78 224 93" fill="none" stroke="#d8c39a" stroke-width="9" stroke-linejoin="round"/><rect x="176" y="52" width="16" height="22" fill="#d8c39a"/><path d="M174 52H194V46H190V49H186V46H182V49H178V46H174Z" fill="#b89f76"/><g transform="translate(88 70) scale(2.300)">${ITEM.cn_pagoda()}</g>${[[20,52],[30,66],[40,58]].map(([x,y])=>`<path d="M${x} 118V${y}" stroke="#6cc24a" stroke-width="5" stroke-linecap="round"/><path d="M${x} ${y+16}H${x+1}M${x} ${y+34}H${x+1}" stroke="#4fae3a" stroke-width="6"/><ellipse cx="${x+9}" cy="${y+4}" rx="10" ry="3.500" transform="rotate(-24 ${x+9} ${y+4})" fill="#4fae3a"/>`).join('')}${[[160,100],[178,104],[196,100]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="7" ry="6" fill="#e8203f"/><rect x="${x-3}" y="${y-8}" width="6" height="3" fill="#ffc933"/><rect x="${x-3}" y="${y+5}" width="6" height="3" fill="#ffc933"/>`).join('')}<path d="M150 90Q178 98 206 90" fill="none" stroke="#4a3526" stroke-width="1.200"/></svg>`;

/* Trường lưu và tiền Trung Quốc */
const cnFresh=()=>({yuan:0,del:0,meet:0,got:{}}),CN=()=>S.trip.cn||(S.trip.cn=cnFresh());
const CNMAX=99;
const cnv=v=>`${ch(v)} tệ`,cne=v=>`${en(v)} yuan`,cnU=()=>U('tệ','yuan');
const cnTag=v=>`<span class="ytag" aria-label="${U(`Giá ${v} tệ`,`Price ${v} yuan`)}"><b>${v}</b> ${cnU()}</span>`;
// Tiền đồ chơi, không chép tiền thật: đồng 1 tệ màu bạc, tờ 5 tệ màu tím, tờ 10 tệ màu xanh
const cnCoin=(v,w=42)=>{const lab=U(`${v} tệ`,`${v} yuan`),tx_=(y,s,t,f='#4a3526')=>`<text y="${y}" text-anchor="middle" font-size="${s}" font-weight="800" fill="${f}" font-family="Baloo 2">${t}</text>`;
 if(v>=5){const[c,d]=v>5?['#bfe0ff','#2f7fe6']:['#e3d1ff','#8a5bd6'];return`<svg class="yc cnn" viewBox="-40 -22 80 44" style="width:${Math.round(w*1.5)}px" role="img" aria-label="${lab}"><rect x="-39" y="-21" width="78" height="42" rx="6" fill="${d}"/><rect x="-36.500" y="-18.500" width="73" height="37" rx="4" fill="${c}"/><circle cx="-21" r="11" fill="#fff" opacity=".8"/><g transform="translate(-21 0) scale(.420)">${ITEM.cn_pagoda()}</g><g transform="translate(11 0)">${tx_(4,22,v)}${tx_(14.500,9,cnU())}</g></svg>`}
 return`<svg class="yc" viewBox="-25 -25 50 50" style="width:${w}px" role="img" aria-label="${lab}"><circle r="24" fill="#8d99a6"/><circle r="21.500" fill="#eef3f7"/><circle r="16.500" fill="none" stroke="#b7c2cc" stroke-width="1.500"/>${tx_(5,20,1,'#c3102a')}${tx_(13,7.500,cnU())}</svg>`};
// Ví tệ bày sao cho món nào (6 tới 9 tệ) cũng trả được vừa đúng bằng "năm và mấy nữa": từ 5 tệ trở lên luôn có một tờ 5, từ 9 tệ trở lên luôn có ít nhất bốn đồng 1
const cnSplit=y=>{if(y<5)return Array(y).fill(1);const o=y%5==4?4:y<9?y-5:y%5+5,a=[5];let r=y-o-5;while(r>=10){a.push(10);r-=10}if(r)a.push(5);return[...a,...Array(o).fill(1)].sort((p,q)=>q-p)};
const cnCoins=(y,w)=>cnSplit(y).map(v=>cnCoin(v,w)).join('')||`<span class="hintt">${U('Bé chưa có tiền Trung Quốc','No yuan yet')}</span>`;
const CNG=[
 {k:'knot',c:6,u:['dây kết đỏ','lucky knot'],say:['Dây kết đỏ treo trong nhà để chúc cả nhà may mắn.','A red knot hangs at home to wish the family good luck.']},
 {k:'rattle',c:7,u:['trống lắc','rattle drum'],say:['Xoay qua xoay lại, hai hạt nhỏ gõ vào mặt trống kêu tùng tùng.','Twist it back and forth, and two little beads tap the drum.']},
 {k:'lion',c:8,u:['đầu lân','lion mask'],say:['Ngày Tết có múa lân rất vui. Đầu lân to, mắt tròn, lông nhiều màu.','At New Year there is a lion dance. The lion has a big head, round eyes and bright fur.']},
 {k:'panda',c:9,u:['gấu trúc bông','toy panda'],say:['Gấu trúc sống ở Trung Quốc. Món bạn ấy thích nhất là tre.','Pandas live in China. Their favourite food is bamboo.']}];
const CNTG={k:'tangram',u:['bộ xếp hình bảy mảnh','tangram set']};
// Thẻ chữ: chữ Hán, cách đọc (bản tiếng Việt ghi theo tiếng Việt), nghĩa
const cnWord=(a,py,ro,vi,e)=>`<div class="jw cnw"><b lang="zh-Hans">${a}</b><i>${LANG=='en'?py:ro}</i><small>${U(vi,e)}</small></div>`;
const cnFrame=(n,i,back)=>{cur=null;frame(n,i,back);$('.play').classList.add('trp','cnl')};
const cnGo=(id,f,p=2)=>{const e=$(id);if(e)e.onclick=()=>{snd.pop(p);hush();f()}};

/* Màn chính ở Trung Quốc */
function cnNha(mode){
 const J=CN(),all=[...CNG,CNTG];cnFrame(1,0,trip);
 // Viền sáng gợi ý: lần đầu thì làm quen; đủ tiền mua món rẻ nhất chưa có thì mua sắm; thiếu thì đổi tiền (khi có từ 4 nghìn) hoặc giao bánh
 const cheap=Math.min(...CNG.filter(g=>!J.got[g.k]).map(g=>g.c)),hint=J.meet<3&&!J.del?['jq']:J.yuan>=cheap?['jm']:S.fin.money>=CNR&&cheap<1e9?['jd','jg']:['jg'],hc=k=>hint.includes(k)?'hint':'';
 $('.stage').innerHTML=`<div class="jp"><div class="jpv">${cnScene()}<span class="jpn">${flag('cn')}<b>${U('Trung Quốc','China')}</b></span></div>
<div class="jpw"><div class="jpa"><button class="jb ${hc('jq')}" id="jq"><i>${pal(LONG,1)}</i><b>${U('Làm quen','Say hello')}</b><small>${J.meet>=3?U('Đã quen Long Long','You know Long Long'):U('Chào bạn Long Long','Meet Long Long')}</small></button>
<button class="jb ${hc('jg')}" id="jg"><i>${cookie(1)}</i><b>${U('Giao bánh','Deliver')}</b><small>${U('Nhận tiền Trung Quốc','Earn yuan')}</small></button>
<button class="jb ${hc('jd')}" id="jd"><i>${ic('doi')}</i><b>${U('Đổi tiền','Change money')}</b><small>${U('Đổi ra tệ','Dong to yuan')}</small></button>
<button class="jb ${hc('jm')}" id="jm"><i>${ic('cn_knot')}</i><b>${U('Mua sắm','Shop')}</b><small>${U('Quà Trung Quốc','Chinese gifts')}</small></button></div>
<div class="jpr"><div class="card jpy"><h3>${U('Tiền Trung Quốc của bé','Your yuan')}</h3><div class="yl${cnSplit(J.yuan).length>7?' pile':''}">${cnCoins(J.yuan,34)}</div><p class="tot"><b>${J.yuan}</b> ${cnU()}</p></div>
<div class="card jpk"><h3>${U('Quà của bé','Your gifts')}</h3><div class="jgl">${all.map(g=>`<span class="gf ${J.got[g.k]?'':'e'}" role="img" aria-label="${cap(U(g.u[0],g.u[1]))}${J.got[g.k]?'':U(': chưa có',': not yet')}">${ic('cn_'+g.k)}</span>`).join('')}</div></div></div></div></div>`;
 $('.foot').innerHTML=`<button class="big wt" id="bk">${U('Bay về làng','Fly home')}</button>`;
 tell(LONG,mode==1?(!J.meet&&!J.del?L('Ni hảo! Xin chào bé! Mình là Long Long. Chào mừng bé tới Trung Quốc! Chạm vào Làm quen để chào nhau nhé!','Ni hao! Hello! I am Long Long. Welcome to China! Tap Say hello so we can meet!')
   :L('Ni hảo! Bé lại tới chơi rồi! Hôm nay mình giao bánh, đổi tiền hay mua sắm nào?','Ni hao! You are back! Shall we deliver cookies, change money, or go shopping today?'))
  :L('Bé muốn làm gì tiếp nào?','What would you like to do next?'),1,mode===true);fit(1.3);
 cnGo('#jq',()=>cnQuen(0));cnGo('#jg',()=>cnGiao());cnGo('#jd',()=>cnDoi());cnGo('#jm',()=>cnMua());cnGo('#bk',()=>home(),1)}

/* Làm quen: gật đầu chào, gạt bàn tính (hạt trên là năm), chọn mảnh vừa khít cho bộ xếp hình bảy mảnh */
function cnQuen(i=0){
 const J=CN();cnFrame(3,i,cnNha);const st=$('.stage'),ft=$('.foot');
 const next=()=>{snd.pop(2);hush();i<2?cnQuen(i+1):cnNha()},done=()=>{if(J.meet<i+1){J.meet=i+1;tripSave()}};
 const nx=(label=U('Tiếp','Next'))=>{ft.innerHTML=`<button class="big pk" id="nx">${label}${ic('go')}</button>`;$('#nx').onclick=next};
 if(i==0){
  st.innerHTML=`<div class="qh"><div class="qhh" id="hn">${pal(LONG,0)}</div>${cnWord('你好','ni hao','ni hảo','Xin chào','Hello')}</div>`;
  ft.innerHTML=`<button class="big" id="bow">${U('Gật đầu chào','Nod hello')}</button>`;
  tell(LONG,L('Ở Trung Quốc, gặp nhau thì mọi người mỉm cười, gật đầu và nói: Ni hảo! Bé chạm nút Gật đầu chào để chào Long Long nhé!','In China, people smile, nod and say: Ni hao! Tap Nod hello to greet me!'));fit(1.5);
  $('#bow').onclick=()=>{snd.good();const h=$('#hn');h.innerHTML=pal(LONG,1);h.classList.add('cnnod');done();tell(LONG,L('Ni hảo! Rất vui được gặp bé! Long Long cũng gật đầu chào bé nè!','Ni hao! Nice to meet you! Here is my nod back to you!'),1);nx()};
 }else if(i==1){
  // Bàn tính một cột: hạt trên là năm, bốn hạt dưới mỗi hạt là một. Lần đầu máy đọc số sau mỗi lần gạt; lần hai bé tự làm, bấm Xong mới biết.
  const asks=[any([6,7]),any([8,9])];let a=0,top=false,low=0,lock=false,shown=true;
  const val=()=>(top?5:0)+low;
  st.innerHTML=`<div class="cnq"><div class="cnqs"><div class="card cnk"><h3>${U('Long Long cần số','Long Long needs')}</h3><b id="tg"></b></div><div class="card cnk now"><h3>${U('Bàn tính đang chỉ','The abacus shows')}</h3><b id="nw">0</b></div></div>
<div class="cnab" id="ab"><div class="cnu"><button class="cnbd" id="b5" aria-pressed="false" aria-label="${U('Hạt ở trên, là năm','Top bead, worth five')}"><b>5</b></button></div><i class="cnbar"></i><div class="cnlo">${rep(4,k=>`<button class="cnbd" data-k="${k+1}" style="--k:${k}" aria-pressed="false" aria-label="${U(`Hạt ở dưới thứ ${k+1}, là một`,`Lower bead ${k+1}, worth one`)}"><b>1</b></button>`)}</div></div></div>`;
  const draw=()=>{const b5=$('#b5');b5.classList.toggle('on',top);b5.setAttribute('aria-pressed',top);$$('.cnlo .cnbd').forEach(b=>{const on=+b.dataset.k<=low;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)});const n=$('#nw');n.classList.remove('eqd');n.textContent=shown?val():'?'};
  const speak=()=>{if(shown&&val())say(num(val()),true)};
  $('#b5').onclick=()=>{if(lock)return;top=!top;snd.pop(top?5:1);draw();speak()};
  $$('.cnlo .cnbd').forEach(b=>b.onclick=()=>{if(lock)return;const k=+b.dataset.k;low=low>=k?k-1:k;snd.pop(low+1);draw();speak()});
  const check=()=>{if(lock)return;const t=asks[a],s=val();shown=true;draw();
   if(s==t){lock=true;snd.good();if(a==1)done();const n=$('#nw');n.textContent=`5 + ${t-5} = ${t}`;n.classList.add('eqd');
    tell(LONG,L(`Đúng rồi! Năm với ${ch(t-5)} là ${ch(t)}.`,`That is right! Five and ${en(t-5)} make ${en(t)}.`),1);
    ft.innerHTML=`<button class="big pk" id="nx">${U('Tiếp','Next')}${ic('go')}</button>`;
    $('#nx').onclick=()=>{if(a<1){snd.pop(2);hush();a++;ask();tell(LONG,L(`Giỏi lắm! Bây giờ bé tự gạt cho bàn tính chỉ số ${ch(asks[1])} nhé! Gạt xong thì chạm nút Xong.`,`Well done! Now show ${en(asks[1])} on your own! Tap Done when you are ready.`))}else next()};return}
   snd.no();shake($('#ab'));
   tell(LONG,!s?L('Bàn tính chưa gạt hạt nào. Bé chạm vào hạt để gạt nhé!','No beads are moved yet. Tap a bead to move it!')
    :L(`Bàn tính đang chỉ số ${ch(s)}. Long Long cần số ${ch(t)}. Hạt ở trên là năm, thêm ${ch(t-5)} hạt ở dưới nữa là vừa đủ.`,`The abacus shows ${en(s)}. I need ${en(t)}. The top bead is five, and ${en(t-5)} more below ${t==6?'makes':'make'} it just right.`))};
  const ask=()=>{top=false;low=0;lock=false;shown=!a;$('#tg').textContent=asks[a];draw();ft.innerHTML=`<button class="big pk" id="ok">${U('Xong','Done')}${ic('go')}</button>`;$('#ok').onclick=check};
  ask();fit(1.5);
  tell(LONG,L(`Đây là bàn tính. Các bạn nhỏ Trung Quốc dùng nó để tập tính. Hạt ở trên là năm. Mỗi hạt ở dưới là một. Bé chạm vào hạt để gạt cho bàn tính chỉ số ${ch(asks[0])}, rồi chạm nút Xong nhé!`,`This is an abacus. Children in China use it to learn sums. The bead on top means five. Each bead below means one. Tap the beads to show ${en(asks[0])}, then tap Done!`));
 }else{
  // Bộ xếp hình còn thiếu hai mảnh. Chỗ trống thứ nhất (hình vuông): chọn theo hình. Chỗ trống thứ hai (tam giác): ba mảnh cùng hình, chọn theo cỡ.
  const tri=l=>[[l,0],[l,l],[0,l]];
  const gaps=[{i:3,opts:[{p:[[2,0],[4,2],[2,4],[0,2]],ok:1},{p:[[2,0],[2,4],[0,2]],why:['Mảnh này có ba cạnh, mà chỗ trống có bốn cạnh. Bé chọn mảnh khác nhé!','This piece has three sides, but the gap has four sides. Try another piece!']},{p:[[2,0],[6,0],[4,2],[0,2]],why:['Mảnh này dài và nghiêng, không vuông như chỗ trống. Bé chọn mảnh khác nhé!','This piece is long and slanted, not square like the gap. Try another piece!']}]},
   {i:6,opts:[{p:tri(4),ok:1},{p:tri(2.83),why:['Mảnh này nhỏ quá, đặt vào vẫn còn hở. Bé chọn mảnh to hơn nhé!','This piece is too small. It would leave a space. Try a bigger one!']},{p:tri(5.66),why:['Mảnh này to quá, không đặt vừa. Bé chọn mảnh nhỏ hơn nhé!','This piece is too big. It will not fit. Try a smaller one!']}]}];
  const miss=[3,6];let g=0,lock=false;
  // act: chỗ trống đang hỏi (viền vàng); fresh: mảnh vừa đặt vào (nảy lên một cái)
  const board=(act,fresh)=>`<svg viewBox="-.5 -.5 9 9" role="img" aria-label="${U('Hình vuông ghép từ bảy mảnh','A square made of seven pieces')}"><rect x="-.5" y="-.5" width="9" height="9" rx=".6" fill="#c98a4e"/><rect x="-.14" y="-.14" width="8.28" height="8.28" rx=".2" fill="#fff6dc"/>${TG.map(({p,c},k)=>miss.includes(k)?`<polygon class="${k==act?'act':''}" points="${tgPts(p)}" fill="${k==act?'#fff3b8':'#ffffff'}" stroke="${k==act?'#f3a71d':'#4a3526'}" stroke-width="${k==act?.16:.09}" stroke-dasharray=".3 .2" stroke-linejoin="round"/>`:`<polygon class="${k==fresh?'new':''}" points="${tgPts(p)}" fill="${c}" stroke="#4a3526" stroke-width=".09" stroke-linejoin="round"/>`).join('')}</svg>`;
  st.innerHTML=`<div class="cntg"><div class="cnbo" id="bd"></div><div class="cnop" id="op"></div></div>`;ft.innerHTML='';
  const show=()=>{const G=gaps[g],c=TG[G.i].c,os=mix(G.opts);lock=false;$('#bd').innerHTML=board(G.i,-1);
   $('#op').innerHTML=os.map((o,k)=>{const w=(Math.max(...o.p.map(q=>q[0]))+.6).toFixed(2),h=(Math.max(...o.p.map(q=>q[1]))+.6).toFixed(2);return`<button class="cnpc" data-k="${k}" aria-label="${U(`Mảnh ${k+1}`,`Piece ${k+1}`)}"><svg viewBox="-.3 -.3 ${w} ${h}" style="width:calc(${w}*var(--u))" aria-hidden="true"><polygon points="${tgPts(o.p)}" fill="${c}" stroke="#4a3526" stroke-width=".09" stroke-linejoin="round"/></svg></button>`}).join('');
   $$('.cnpc').forEach(b=>b.onclick=()=>{if(lock)return;const o=os[+b.dataset.k];
    if(!o.ok){snd.no();shake(b);b.classList.add('out');b.disabled=true;return tell(LONG,L(o.why[0],o.why[1]))}
    lock=true;snd.good();b.classList.add('yes');$$('.cnpc').forEach(x=>{if(x!=b)x.classList.add('out');x.disabled=true});miss.splice(miss.indexOf(G.i),1);$('#bd').innerHTML=board(-1,G.i);
    if(g<1){tell(LONG,L('Vừa khít! Mảnh vuông có bốn cạnh bằng nhau.','A perfect fit! The square piece has four equal sides.'),1);
     ft.innerHTML=`<button class="big pk" id="nx">${U('Tiếp','Next')}${ic('go')}</button>`;
     $('#nx').onclick=()=>{snd.pop(2);hush();g=1;ft.innerHTML='';show();fit(1.5);tell(LONG,L('Còn một chỗ trống hình tam giác. Ba mảnh này cùng hình, chỉ khác to nhỏ. Bé chọn mảnh to vừa đúng nhé!','One triangle gap is left. These three pieces have the same shape but different sizes. Pick the one that is just the right size!'))};return}
    // Quà được ghi ngay, để bé rời màn giữa chừng cũng không mất
    J.got.tangram=true;done();tripSave();
    setTimeout(()=>{if(!b.isConnected)return;st.innerHTML=`<div class="qcr"><i>${ic('cn_tangram')}</i></div>`;fit(1.5);snd.win();confetti();
     tell(LONG,L('Vừa khít! Đủ bảy mảnh rồi. Với bảy mảnh này, bé còn xếp được con mèo, cái thuyền và nhiều hình khác. Long Long tặng bé bộ xếp hình nè!','A perfect fit! All seven pieces are in. With these seven pieces you can also make a cat, a boat and many more shapes. This tangram set is for you!'),1);nx(U('Xong','Done'))},calmNow()?200:900)})};
  show();fit(1.5);
  tell(LONG,L('Đây là trò xếp hình bảy mảnh của Trung Quốc. Bảy mảnh ghép lại thành một hình vuông to, mà còn thiếu hai mảnh. Bé chọn mảnh đặt vừa khít chỗ trống đang sáng nhé!','This is a Chinese tangram. Seven pieces make one big square, but two pieces are missing. Pick the piece that fits the glowing gap exactly!'));
 }
}

/* Giao bánh cho bữa tiệc: mâm mười ô (hai hàng năm) đã có sẵn mấy cái bánh bao, bé xếp bánh quy cho đầy mâm. Đây là tách mười thành hai phần.
   Mỗi bánh quy Long Long trả một tệ. Một chuyến tốn một mẻ bột như mọi lần làm bánh. */
function cnGiao(){
 if(!Shop.ready())return hetBot(cnGiao,cnNha);
 const J=CN(),F=S.fin,nb=Shop.batch();
 // Chuyến đầu chỉ thiếu 2 hoặc 3 cái; hai chuyến sau thiếu 3 tới 5 cái; về sau thiếu 4 tới 8 cái
 const a=any(J.del<1?[8,7]:J.del<3?[7,6,5]:[6,5,4,3,2]),b=10-a,put=[];let lock=false;
 cnFrame(2,0,cnNha);
 $('.stage').innerHTML=`<div class="gb cng"><div class="gbl"><div class="card gbo cnor"><h3>${U('Long Long đã có','Long Long has')}</h3><div class="gor"><span class="gon"><b>${a}</b>${ic('cn_bun')}</span></div></div>
<div class="card gbt"><h3>${U('Khay bánh quy của tiệm','Our cookie tray')}</h3><div class="gtr" id="tray"></div><p class="gbf">${rep(nb,()=>ic('sack'))}<span>${U(`Làm từ ${nb} túi bột`,`Made from ${nb} ${nb>1?'bags':'bag'} of flour`)}</span></p></div></div>
<div class="card gbx cnm" id="gbx"><h3>${U('Mâm bánh mười ô','Party tray with ten spaces')}</h3><div class="jten" id="box"></div></div></div>`;
 const draw=()=>{$('#tray').innerHTML=rep(12,i=>put.includes(i)?'<span class="jck e"></span>':`<button class="jck" data-i="${i}" aria-label="${U('Xếp bánh quy vào mâm','Put a cookie on the party tray')}">${cookie(1)}</button>`);
  $('#box').innerHTML=rep(10,s=>s<a?`<span class="sl f bun" role="img" aria-label="${U('Bánh bao','Steamed bun')}">${ic('cn_bun')}</span>`:put[s-a]==null?'<span class="sl"></span>':`<button class="sl f" data-s="${s-a}" aria-label="${U('Lấy bánh quy ra khỏi mâm','Take the cookie off the party tray')}">${cookie(1)}</button>`);
  $$('#tray button').forEach(x=>x.onclick=()=>{if(lock)return;if(put.length>=b){snd.no();shake($('#gbx'));return tell(LONG,L('Mâm đầy mười ô rồi. Bé chạm nút Giao bánh nhé!','The tray is full with ten. Tap Deliver!'))}put.push(+x.dataset.i);snd.pop(put.length);draw();say(num(put.length),true)});
  $$('#box button').forEach(x=>x.onclick=()=>{if(lock)return;put.splice(+x.dataset.s,1);snd.back();draw();if(put.length)say(num(put.length),true)})};
 draw();
 tell(LONG,L(`Nhà Long Long mở tiệc, cần một mâm đầy mười cái bánh. Long Long đã có ${ch(a)} cái bánh bao rồi. Bé chạm vào bánh quy trong khay để xếp vào các ô còn trống nhé!`,`My family is having a party, and we need a full tray of ten treats. I already have ${E(a,'steamed bun')}. Tap the cookies on your tray to fill the empty spaces!`));fit(1.4);
 $('.foot').innerHTML=`<button class="big pk" id="ok">${U('Giao bánh','Deliver')}${ic('go')}</button>`;
 $('#ok').onclick=()=>{if(lock)return;const m=b-put.length;
  if(!m){lock=true;snd.good();hush();
   // Giao xong mới trừ bột: đồ mua trước thì dùng trước, như lúc bán bánh
   F.stock=Math.max(0,F.stock-nb);if(F.buy)F.buy.flour=Math.max(0,(F.buy.flour||0)-nb);Shop.touch();return cnTra(a,b)}
  snd.no();shake($('#gbx'));
  tell(LONG,!put.length?L('Mâm còn ô trống. Bé chạm vào bánh quy trong khay để xếp vào mâm nhé!','The tray still has empty spaces. Tap the cookies on your tray to put them in!')
   :L(`Mâm còn ${ch(m)} ô trống. Bé xếp thêm cho đầy mâm nhé!`,`There ${m==1?'is':'are'} still ${en(m)} empty ${m==1?'space':'spaces'}. Please fill the tray!`))}}
// Long Long trả tiền: mỗi bánh quy một tệ; từ năm cái thì có một tờ năm tệ, bé đếm tiếp từ năm. Bé chạm vào tiền để đếm rồi chọn tất cả mấy tệ.
function cnTra(a,b){
 const J=CN(),got=Math.min(CNMAX-J.yuan,b),money=b>=5?[5,...Array(b-5).fill(1)]:Array(b).fill(1),cum=money.map((_,i)=>money.slice(0,i+1).reduce((x,y)=>x+y,0));cnFrame(2,1,cnNha);
 // Bánh đã giao thì tiền vào ví ngay, để bé rời màn giữa chừng cũng không mất
 J.yuan+=got;J.del++;tripSave();let paid=false;
 $('.stage').innerHTML=`<div class="gp"><div class="gph"><div class="gpf">${pal(LONG,1)}</div>${cnWord('谢谢','xie xie','xiê xiê','Cảm ơn','Thank you')}</div>
<div class="card gpc"><h3>${U('Mỗi bánh quy 1 tệ','1 yuan for each cookie')}</h3><div class="jten cnt10" role="img" aria-label="${U(`Mâm có ${a} bánh bao và ${b} bánh quy`,`The tray holds ${a} buns and ${b} cookies`)}">${rep(10,s=>`<span class="sl f${s<a?' bun':''}">${s<a?ic('cn_bun'):cookie(1)}</span>`)}</div>
<div class="cnmy">${money.map((v,i)=>`<button class="yb${v>1?' nb':''}" data-i="${i}" aria-label="${v>1?U('Tờ 5 tệ','5 yuan note'):U(`Đồng 1 tệ thứ ${i+(b>=5?0:1)}`,`1 yuan coin number ${i+(b>=5?0:1)}`)}">${cnCoin(v,40)}</button>`).join('')}</div></div></div>`;
 const ms=$$('.cnmy .yb'),mark=j=>ms.forEach((e,i)=>e.classList.toggle('lit',i<=j));
 ms.forEach((e,j)=>e.onclick=()=>{snd.pop(j);mark(j);say(num(cum[j]),true)});
 const count=async()=>{for(let j=0;j<ms.length;j++){if(!ms[j].isConnected||paid)return;mark(j);snd.pop(j);say(num(cum[j]),true);await wait(1000)}};
 tell(LONG,b>=5?L('Xiê xiê! Cảm ơn bé! Mâm đầy mười cái rồi. Mỗi cái bánh quy Long Long trả một tệ. Năm cái thì trả bằng một tờ năm tệ. Bé chạm vào tiền để đếm, rồi chọn xem tất cả là mấy tệ nhé!','Xie xie! Thank you! The tray is full with ten. I pay one yuan for each cookie. Five cookies get one five yuan note. Tap the money to count it, then pick how many yuan that makes!')
  :L('Xiê xiê! Cảm ơn bé! Mâm đầy mười cái rồi. Mỗi cái bánh quy Long Long trả một tệ. Bé chạm vào tiền để đếm, rồi chọn xem tất cả là mấy tệ nhé!','Xie xie! Thank you! The tray is full with ten. I pay one yuan for each cookie. Tap the money to count it, then pick how many yuan that makes!'),1);fit(1.4);
 const lo=any([b-2,b-1,b].filter(v=>v>=1)),ft=$('.foot');
 ft.innerHTML=`<div class="opts">${[lo,lo+1,lo+2].map(v=>`<button class="opt yo" data-v="${v}">${v}<small>${cnU()}</small></button>`).join('')}</div>`;
 $$('.yo').forEach(o=>o.onclick=()=>{if(paid)return;
  if(+o.dataset.v!=b){o.classList.add('out');snd.no();tell(LONG,L('Chưa đúng rồi. Mình cùng đếm tiền nhé!','Not quite. Let us count the money together!'));return setTimeout(count,calmNow()?300:2600)}
  o.classList.add('yes');paid=true;mark(ms.length-1);snd.good();confetti();
  tell(LONG,L(`Đúng rồi! ${cap(ch(b))} cái bánh quy là ${cnv(b)}. ${cap(ch(a))} với ${ch(b)} là mười. Bé có ${cnv(J.yuan)} rồi!`,`That is right! ${cap(E(b,'cookie'))} make ${cne(b)}. ${cap(en(a))} and ${en(b)} make ten. You have ${cne(J.yuan)} now!`),1);
  $('.gpc').insertAdjacentHTML('beforeend',`<div class="eq">${a} + ${b} = 10</div>`);fit(1.4);ft.innerHTML=`<button class="big wt" id="mo">${U('Giao nữa','Deliver again')}</button><button class="big pk" id="nx">${U('Xong','Done')}${ic('go')}</button>`;
  cnGo('#mo',()=>cnGiao());cnGo('#nx',()=>cnNha())})}

/* Đổi tiền: gom đủ 4 nghìn đồng đổi được 1 tệ, đổi ngược lại cũng vậy, không mất gì.
   Tỷ giá làm tròn cho bé dễ đếm (ngoài đời một tệ khoảng 3,9 nghìn: cnPc có ghi). Máy có bốn ô đèn: mỗi nghìn sáng một ô, sáng đủ bốn ô thì ra một đồng 1 tệ. */
const CNR=4;
// Ví tiền Việt ở máy: dưới 8 nghìn thì toàn tờ 1 nghìn; nhiều hơn thì luôn có bốn tới bảy tờ 1 nghìn để bé tự gom đủ bốn
const cnVnd=m=>{const o=m<8?m:m%4+4;return[...split(m-o),...Array(o).fill(1)]};
// Đổi ngược: đồng 1 tệ ra bốn tờ 1 nghìn, tờ 5 tệ ra một tờ 20 nghìn, tờ 10 tệ ra hai tờ 20 nghìn
const cn2v=c=>c>=10?[20,20]:c>=5?[20]:[1,1,1,1];
function cnDoi(o={}){
 const J=CN(),F=S.fin,g=o.gift||null,back=()=>g?cnMua(g.k):cnNha(),sum=a=>a.reduce((x,y)=>x+y,0),desc=(p,q)=>q-p;
 cnFrame(1,0,back);
 let wv=cnVnd(F.money),wy=cnSplit(J.yuan),tv=[],ty=[];
 const RULE=L('Bốn tờ một nghìn đổi được một đồng một tệ.','Four one thousand dong notes change into a one yuan coin.');
 $('.stage').innerHTML=`<div class="dx cnx"><div class="dxm" id="dxm"><div class="dxh"><button class="dxs" id="rt" aria-label="${U('Bảng đổi tiền: bốn nghìn đổi được một tệ','Rate board: four thousand dong changes into one yuan')}"><span class="cn4">${rep(4,()=>note(1,54))}</span>${AR2}${cnCoin(1,40)}</button>${g?`<span class="dxg" id="dxg" role="img" aria-label="${cap(U(g.u[0],g.u[1]))}, ${g.c} ${cnU()}"><i>${ic('cn_'+g.k)}</i>${cnTag(g.c)}</span>`:''}</div>
<div class="cnl4" id="l4" role="img"></div>
<div class="dxr"><div class="dxt" id="tvc"><h3 id="tvh"></h3><div class="ln" id="tv"></div><p class="tot"><b id="tvs">0</b> ${U('nghìn','thousand')}</p></div><i class="dxa" id="dxa">${DXA}</i>
<div class="dxt" id="tyc"><h3 id="tyh"></h3><div class="yl" id="ty"></div><p class="tot"><b id="tys">0</b> ${cnU()}</p></div></div></div>
<div class="card dxv" id="wvc"><h3>${U('Tiền Việt của bé','Your dong')}</h3><div class="ln" id="wv"></div><p class="tot"><b id="wvs">0</b> ${U('nghìn','thousand')}</p></div>
<div class="card dxy" id="wyc"><h3>${U('Tiền Trung Quốc của bé','Your yuan')}</h3><div class="yl" id="wy"></div><p class="tot"><b id="wys">0</b> ${cnU()}</p></div></div>`;
 const nb=(v,i,l)=>`<button class="xn" data-i="${i}" aria-label="${l}">${note(v,54)}</button>`,cb=(c,i,l)=>`<button class="yb${c>1?' nb':''}" data-i="${i}" aria-label="${l}">${cnCoin(c,38)}</button>`,hint=t=>`<span class="hintt">${t}</span>`;
 const outP=()=>{const q=Math.floor(sum(tv)/CNR);return q<=10?Array(q).fill(1):cnSplit(q)};
 const count=()=>{const n=sum(tv),y=sum(ty),q=Math.floor(n/CNR);if(n)say(n%CNR?num(n):L(`${kv(n)}, ${cnv(q)}`,`${ke(n)}, ${cne(q)}`),true);else if(y)say(L(`${cnv(y)}, ${kv(y*CNR)}`,`${cne(y)}, ${ke(y*CNR)}`),true)};
 const mixed=k=>{snd.no();shake($('#dxm'));tell(LONG,k=='v'?L('Máy đổi từng loại tiền một. Bé bấm Đổi tiền trước, rồi mới đưa tiền Trung Quốc vào nhé!','The machine changes one kind of money at a time. Press Change first, then put your yuan in!')
  :L('Máy đổi từng loại tiền một. Bé bấm Đổi tiền trước, rồi mới đưa tiền Việt Nam vào nhé!','The machine changes one kind of money at a time. Press Change first, then put your Vietnamese money in!'))};
 const draw=()=>{const dir=tv.length?'v':ty.length?'y':'',pv=ty.flatMap(cn2v).sort(desc),py=outP(),n=sum(tv),r=n%CNR,lit=r||(n?CNR:0),IN=U('Bé đưa vào','You put in'),OUT=U('Máy đổi ra','You get');
  $('#l4').innerHTML=rep(CNR,i=>`<i class="${i<lit?lit==CNR?'on full':'on':''}">${i+1}</i>`)+`<em class="${lit==CNR?'full':''}">${cnCoin(1,32)}</em>`;$('#l4').setAttribute('aria-label',U(`Đã gom ${lit} trong 4 nghìn`,`${lit} of 4 thousand collected`));$('#l4').classList.toggle('off',dir=='y');
  $('#tvc').className='dxt'+(dir=='v'?' in':dir=='y'?' out':'');$('#tyc').className='dxt'+(dir=='y'?' in':dir=='v'&&py.length?' out':'');$('#dxa').className='dxa '+(dir=='v'&&!py.length?'':dir);
  $('#tvh').textContent=dir=='y'?OUT:dir=='v'?IN:U('Tiền Việt','Dong');$('#tyh').textContent=dir=='v'?OUT:dir=='y'?IN:U('Tiền Trung Quốc','Yuan');
  $('#tv').className='ln'+(dir=='y'&&pv.length>6?' pile':'');$('#ty').className='yl'+(dir=='v'&&py.length>6?' pile':'');$('#wvc').classList.remove('got');$('#wyc').classList.remove('got');
  $('#tv').innerHTML=dir=='y'?pv.map(v=>note(v,38)).join(''):tv.map((v,i)=>nb(v,i,U(`Lấy lại tờ ${v} nghìn`,`Take back the ${v} thousand note`))).join('')||(wv.length?hint(U('Chạm tờ tiền của bé','Tap one of your notes')):'');
  $('#ty').innerHTML=dir=='v'?py.map(c=>cnCoin(c,32)).join('')||hint(U(`Còn thiếu ${CNR-r} nghìn`,`${CNR-r} thousand more`)):ty.map((c,i)=>cb(c,i,U(`Lấy lại ${c} tệ`,`Take back ${c} yuan`))).join('')||(!wv.length&&wy.length?hint(U('Chạm tiền Trung Quốc của bé','Tap your yuan')):'');
  $('#tvs').textContent=dir=='y'?sum(pv):n;$('#tys').textContent=dir=='v'?sum(py):sum(ty);
  $('#wv').className='ln'+(wv.length>12?' pile':'');$('#wy').className='yl'+(wy.length>7?' pile':'');
  $('#wv').innerHTML=wv.map((v,i)=>nb(v,i,U(`Đưa tờ ${v} nghìn vào máy`,`Put the ${v} thousand note in`))).join('')||hint(tv.length?U('Bé đưa hết vào máy rồi','All in the machine'):U('Bé chưa có tiền Việt','No dong here'));
  $('#wy').innerHTML=wy.map((c,i)=>cb(c,i,U(`Đưa ${c} tệ vào máy`,`Put ${c} yuan in`))).join('')||hint(ty.length?U('Bé đưa hết vào máy rồi','All in the machine'):U('Bé chưa có tiền Trung Quốc','No yuan yet'));
  $('#wvs').textContent=sum(wv);$('#wys').textContent=sum(wy);if(g)$('#dxg').classList.toggle('ok',J.yuan>=g.c);
  $$('#wv .xn').forEach(x=>x.onclick=()=>{if(ty.length)return mixed('y');const i=+x.dataset.i;
   if(J.yuan+Math.floor((sum(tv)+wv[i])/CNR)>CNMAX){snd.no();shake($('#wyc'));return tell(LONG,L('Ví tiền Trung Quốc của bé đầy rồi, không đổi thêm được nữa. Bé mua quà trước nhé!','Your yuan purse is full, so we cannot change more. Buy a gift first!'))}
   tv.push(...wv.splice(i,1));sum(tv)%CNR?snd.pop(sum(tv)%CNR):snd.ding();draw();count()});
  $$('#wy .yb').forEach(x=>x.onclick=()=>{if(tv.length)return mixed('v');ty.push(...wy.splice(+x.dataset.i,1));snd.pop(ty.length);draw();count()});
  $$('#tv .xn').forEach(x=>x.onclick=()=>{wv.push(...tv.splice(+x.dataset.i,1));wv.sort(desc);snd.back();draw();count()});
  $$('#ty .yb').forEach(x=>x.onclick=()=>{wy.push(...ty.splice(+x.dataset.i,1));wy.sort(desc);snd.back();draw();count()})};
 const glow=id=>{const c=$(id);c.classList.remove('got');void c.offsetWidth;c.classList.add('got')};
 const foot=()=>{const enough=g&&!J.got[g.k]&&J.yuan>=g.c,none=F.money<CNR&&!J.yuan;
  $('.foot').innerHTML=`<button class="big wt" id="bk">${g?U('Về quầy quà','Back to gifts'):U('Về','Back')}</button>`+(none?`<button class="big pk" id="dg">${U('Đi giao bánh','Go deliver')}${ic('go')}</button>`
   :`<button class="big ${enough?'wt':'pk'}" id="ok">${U('Đổi tiền','Change')}</button>${enough?`<button class="big pk" id="nx">${U('Mua quà','Buy the gift')}${ic('go')}</button>`:''}`);
  cnGo('#bk',back,1);cnGo('#dg',()=>cnGiao());if(!none)$('#ok').onclick=go;cnGo('#nx',()=>cnTraMua(g))};
 const go=()=>{const n=sum(tv),y=sum(ty),r=n%CNR;
  if(!n&&!y){snd.no();shake($('#dxm'));return tell(LONG,L('Máy chưa có tiền. Bé chạm vào tiền của bé để đưa vào máy trước nhé!','The machine is empty. Tap your money to put it in first!'))}
  // Lẻ thì máy chưa đổi: chỉ cho bé thấy thiếu mấy nghìn, hoặc phải lấy bớt mấy nghìn
  if(r){snd.no();shake($('#l4'));const more=sum(wv)>=CNR-r;return tell(LONG,n<CNR?(more?L(`Trong máy mới có ${kv(n)}. Đủ bốn nghìn mới đổi được một tệ. Bé đưa thêm ${kv(CNR-r)} nữa nhé!`,`There is only ${ke(n)} in the machine. It takes four thousand to make one yuan. Put in ${ke(CNR-r)} more!`)
    :L('Bé chưa có đủ bốn nghìn để đổi một tệ. Bé giao bánh cho Long Long để nhận tiền Trung Quốc nhé!','You do not have four thousand to make one yuan yet. Deliver cookies to earn yuan!'))
   :more?L(`Trong máy có ${kv(n)}, còn lẻ ${kv(r)}. Bé đưa thêm ${kv(CNR-r)} cho đủ bốn, hoặc lấy bớt ${kv(r)} ra nhé!`,`There is ${ke(n)} in the machine, with ${ke(r)} left over. Put in ${ke(CNR-r)} more to make four, or take ${ke(r)} out!`)
   :L(`Trong máy có ${kv(n)}, còn lẻ ${kv(r)}. Bé lấy bớt ${kv(r)} ra nhé!`,`There is ${ke(n)} in the machine, with ${ke(r)} left over. Please take ${ke(r)} out!`))}
  let said;
  if(n){const got=n/CNR;wy=[...wy,...outP()].sort(desc);F.money-=n;J.yuan+=got;tv=[];
   said=[`Xong rồi! ${kv(n)} đổi được ${cnv(got)}. Bây giờ bé có ${cnv(J.yuan)}.`,`Done! ${ke(n)} dong changed into ${cne(got)}. Now you have ${cne(J.yuan)}.`]}
  else{const got=y*CNR;J.yuan-=y;F.money+=got;wv=[...wv,...ty.flatMap(cn2v)].sort(desc);ty=[];
   said=[`Xong rồi! ${cnv(y)} đổi được ${kv(got)}. Bây giờ bé có ${kv(F.money)}.`,`Done! ${cne(y)} changed into ${ke(got)} dong. Now you have ${ke(F.money)} dong.`]}
  // một lần đổi sửa cả tiền của tiệm lẫn tiền Trung Quốc: hai phần lưu cùng mang một mốc giờ
  S.fin.at=S.trip.at=Date.now();Store.save();draw();glow(n?'#wyc':'#wvc');
  const enough=g&&!J.got[g.k]&&J.yuan>=g.c;
  if(g&&!J.got[g.k]){const[v,e]=g.u;said=enough?[`${said[0]} Đủ tiền mua ${v} rồi!`,`${said[1]} That is enough for the ${e}!`]:[`${said[0]} Còn thiếu ${cnv(g.c-J.yuan)} nữa mới mua được ${v}.`,`${said[1]} You need ${en(g.c-J.yuan)} more for the ${e}.`]}
  if(enough){snd.win();confetti()}else snd.good();
  tell(LONG,L(said[0],said[1]),1);foot()};
 draw();foot();fit(matchMedia('(max-width:560px)').matches?1:1.3);
 $('#rt').onclick=()=>{snd.pop(3);tell(LONG,L(`${VI(RULE)} Một đồng một tệ cũng đổi lại được bốn nghìn.`,`${EN(RULE)} A one yuan coin changes back into four thousand dong.`))};
 const[v,e]=g?g.u:[];
 tell(LONG,F.money<CNR&&!J.yuan?L('Đủ bốn nghìn mới đổi được một tệ, mà bé chưa có đủ. Bé giao bánh cho Long Long để nhận tiền Trung Quốc nhé!','It takes four thousand dong to make one yuan, and you do not have that yet. Deliver cookies to earn yuan!')
  :F.money<CNR?L('Tiền Việt Nam của bé chưa đủ bốn nghìn. Tiền Trung Quốc cũng đổi lại được: một đồng một tệ đổi được bốn nghìn.','You have less than four thousand dong. Yuan can be changed back too: a one yuan coin changes into four thousand dong.')
  :g&&J.yuan<g.c?L(`Bé còn thiếu ${cnv(g.c-J.yuan)} để mua ${v}. ${VI(RULE)} Bé chạm vào tờ tiền nhé!`,`You need ${en(g.c-J.yuan)} more for the ${e}. ${EN(RULE)} Tap a note!`)
  :L(`Ở Trung Quốc, người ta mua đồ bằng đồng tệ. ${VI(RULE)} Bé chạm vào tờ tiền để gom cho đủ bốn nhé!`,`In China, people pay with yuan. ${EN(RULE)} Tap your notes to make a group of four!`))}

/* Mua sắm: quầy quà Trung Quốc. Món nào cũng giá "năm và mấy nữa": bé trả vừa đúng bằng tờ 5 tệ và các đồng 1 tệ */
function cnMua(pick){
 const J=CN();cnFrame(1,0,cnNha);let sel=pick?CNG.find(g=>g.k==pick):null;
 const draw=()=>{$('.stage').innerHTML=`<div class="ms"><div class="msg">${CNG.map(g=>`<button class="mg ${J.got[g.k]?'has':''}${sel==g?' on':''}" data-k="${g.k}" aria-label="${cap(U(g.u[0],g.u[1]))}, ${g.c} ${cnU()}${J.got[g.k]?U(', bé đã có',', you have it'):''}"><i>${ic('cn_'+g.k)}</i><b>${cap(U(g.u[0],g.u[1]))}</b>${J.got[g.k]?`<em>${ic('ok')}${U('Đã có','Yours')}</em>`:cnTag(g.c)}</button>`).join('')}</div>
<div class="card jpy"><h3>${U('Tiền Trung Quốc của bé','Your yuan')}</h3><div class="yl${cnSplit(J.yuan).length>7?' pile':''}">${cnCoins(J.yuan,38)}</div><p class="tot"><b>${J.yuan}</b> ${cnU()}</p></div></div>`;
  $$('.mg').forEach(x=>x.onclick=()=>choose_(CNG.find(g=>g.k==x.dataset.k)));fit(1.3)};
 const foot=()=>{const ok=sel&&!J.got[sel.k]&&J.yuan>=sel.c,need=sel&&!J.got[sel.k]&&J.yuan<sel.c,ex=need&&S.fin.money>=CNR;
  $('.foot').innerHTML=`<button class="big wt" id="bk">${U('Về','Back')}</button>${ok?`<button class="big pk" id="by">${U('Mua món này','Buy this')}${ic('go')}</button>`:ex?`<button class="big pk" id="dx">${U('Đổi tiền','Change money')}</button><button class="big pk" id="dg">${U('Giao bánh','Deliver')}</button>`:need?`<button class="big pk" id="dg">${U('Đi giao bánh','Go deliver')}${ic('go')}</button>`:''}`;
  cnGo('#bk',()=>cnNha(),1);cnGo('#by',()=>cnTraMua(sel));cnGo('#dg',()=>cnGiao());cnGo('#dx',()=>cnDoi({gift:sel}))};
 const choose_=g=>{sel=g;draw();foot();const[v,e]=g.u,ex=S.fin.money>=CNR;
  if(J.got[g.k]){snd.back();return tell(LONG,L(`Bé có ${v} rồi. ${g.say[0]}`,`You already have the ${e}. ${g.say[1]}`))}
  if(J.yuan<g.c){snd.no();shake($('.jpy'));return tell(LONG,L(`${cap(v)}, ${cnv(g.c)}. ${J.yuan?`Bé có ${cnv(J.yuan)}, còn thiếu ${cnv(g.c-J.yuan)}`:'Bé chưa có tiền Trung Quốc'}. ${ex?'Bé đổi tiền ở máy đổi tiền, hoặc giao bánh cho Long Long để có thêm tiền nhé!':'Giao bánh cho Long Long để có thêm tiền nhé!'}`,`The ${e} is ${cne(g.c)}. ${J.yuan?`You have ${cne(J.yuan)}, so you need ${en(g.c-J.yuan)} more`:'You have no yuan yet'}. ${ex?'Change money at the machine, or deliver cookies to earn more yuan!':'Deliver cookies to earn more yuan!'}`))}
  snd.pop(3);tell(LONG,L(`${cap(v)}, ${cnv(g.c)}. ${g.say[0]}`,`The ${e} is ${cne(g.c)}. ${g.say[1]}`))};
 draw();foot();
 if(!sel)tell(LONG,CNG.every(g=>J.got[g.k])?L('Bé mua đủ bốn món quà rồi! Giỏi quá!','You have bought all four gifts! Well done!'):L('Đây là quầy quà Trung Quốc. Bé chạm vào món bé thích để nghe kể nhé!','This is the Chinese gift stall. Tap a gift you like to hear about it!'))}
function cnTraMua(g){
 const J=CN(),wl=cnSplit(J.yuan),gv=[],[v,e]=g.u,sum=()=>gv.reduce((x,y)=>x+y,0);let lock=false;
 cnFrame(1,0,()=>cnMua(g.k));
 $('.stage').innerHTML=`<div class="mp"><div class="card mpi"><i>${ic('cn_'+g.k)}</i><b>${cap(U(v,e))}</b>${cnTag(g.c)}</div>
<div class="mpw"><div class="card mpg" id="gvc"><h3>${U('Bé trả','You pay')}</h3><div class="yl" id="gv"></div><p class="tot"><b id="gs">0</b> ${cnU()}</p></div><div class="card jpy"><h3>${U('Tiền Trung Quốc của bé','Your yuan')}</h3><div class="yl" id="wl"></div></div></div></div>`;
 const draw=()=>{const b=(c,i,l)=>`<button class="yb${c>1?' nb':''}" data-i="${i}" aria-label="${l}">${cnCoin(c,42)}</button>`;
  $('#gv').innerHTML=gv.map((c,i)=>b(c,i,U(`Lấy lại ${c} tệ`,`Take back ${c} yuan`))).join('')||`<span class="hintt">${U('Chạm tiền để trả','Tap your money to pay')}</span>`;
  $('#wl').innerHTML=wl.map((c,i)=>b(c,i,U(`Đưa ${c} tệ`,`Pay ${c} yuan`))).join('')||`<span class="hintt">${U('Bé đưa hết tiền rồi','All your money is out')}</span>`;
  $('#gs').textContent=sum();
  $$('#wl button').forEach(x=>x.onclick=()=>{if(lock)return;gv.push(...wl.splice(+x.dataset.i,1));snd.pop(gv.length);draw();say(num(sum()),true)});
  $$('#gv button').forEach(x=>x.onclick=()=>{if(lock)return;wl.push(...gv.splice(+x.dataset.i,1));wl.sort((p,q)=>q-p);snd.back();draw();if(sum())say(num(sum()),true)})};
 draw();fit(1.4);
 tell(LONG,L(`${cap(v)} giá ${cnv(g.c)}. Bé chạm vào tờ năm tệ và các đồng một tệ để trả cho vừa đủ ${cnv(g.c)} nhé!`,`The ${e} costs ${cne(g.c)}. Tap the five yuan note and the one yuan coins to pay exactly ${cne(g.c)}!`));
 $('.foot').innerHTML=`<button class="big wt" id="bk">${U('Chọn món khác','Pick another')}</button><button class="big pk" id="ok">${U('Trả tiền','Pay')}${ic('go')}</button>`;
 cnGo('#bk',()=>cnMua(g.k),1);
 $('#ok').onclick=()=>{if(lock)return;const s=sum();
  if(s==g.c){lock=true;const five=gv.includes(5)&&gv.length==g.c-4;J.yuan-=g.c;J.got[g.k]=true;tripSave();snd.win();confetti();$('#gvc').classList.add('paid');
   tell(LONG,L(`Xiê xiê! Vừa đủ ${cnv(g.c)}${five?`: năm với ${ch(g.c-5)} là ${ch(g.c)}`:''}. ${cap(v)} là của bé rồi! ${J.yuan?`Bé còn ${cnv(J.yuan)}.`:'Bé tiêu vừa hết tiền Trung Quốc.'}`,`Xie xie! Exactly ${cne(g.c)}${five?`: five and ${en(g.c-5)} make ${en(g.c)}`:''}. The ${e} is yours! ${J.yuan?`You have ${cne(J.yuan)} left.`:'You have spent all your yuan.'}`),1);
   $('.foot').innerHTML=`<button class="big wt" id="mo">${U('Mua nữa','Buy more')}</button><button class="big pk" id="nx">${U('Xong','Done')}${ic('go')}</button>`;
   cnGo('#mo',()=>cnMua());cnGo('#nx',()=>cnNha());return}
  snd.no();shake($('#gvc'));
  tell(LONG,!s?L('Bé chạm vào tiền trong ví để trả nhé!','Tap the money in your purse to pay!')
   :s<g.c?L(`Bé đưa ${cnv(s)}, còn thiếu ${cnv(g.c-s)} nữa mới đủ ${cnv(g.c)}. Bé đưa thêm nhé!`,`You gave ${cne(s)}. We need ${en(g.c-s)} more to make ${cne(g.c)}. Please add more!`)
   :L(`Bé đưa ${cnv(s)}, dư ${cnv(s-g.c)} rồi. ${cap(v)} giá ${cnv(g.c)} thôi. Bé chạm vào tiền đã đưa để lấy bớt lại nhé!`,`You gave ${cne(s)}, and that is ${en(s-g.c)} too much. The ${e} costs ${cne(g.c)}. Tap the money you gave to take it back!`))}}

/* Đăng ký với sân bay: đường vào, bản lưu trống, lọc bản lưu, đoạn cho Góc ba mẹ */
const cnClean=j=>{const n=v=>Math.max(0,Math.floor(+v)||0),o=j&&typeof j=='object'?j:{};return{yuan:Math.min(CNMAX,n(o.yuan)),del:Math.min(999,n(o.del)),meet:Math.min(3,n(o.meet)),got:Object.fromEntries([...CNG,CNTG].filter(g=>o.got?.[g.k]===true).map(g=>[g.k,true]))}};
const cnPc=()=>[U('Trung Quốc','China'),U(`${CN().del} chuyến giao`,`${CN().del} ${CN().del==1?'delivery':'deliveries'}`),U('Bạn rồng con Long Long đón bé. Làm quen: bé gật đầu chào, gạt bàn tính để tạo các số từ sáu tới chín (hạt trên là năm, mỗi hạt dưới là một), rồi chọn mảnh vừa khít để ghép xong bộ xếp hình bảy mảnh. Giao bánh: mâm có mười ô, Long Long đã có sẵn mấy cái bánh bao, bé xếp thêm bánh quy cho đầy mâm; đây là cách tách số mười thành hai phần. Mỗi bánh quy được trả một tệ; từ năm cái thì có một tờ năm tệ để bé đếm tiếp từ năm. Đổi tiền: gom đủ bốn nghìn đồng thì đổi được một tệ, còn lẻ thì máy chỉ cho bé thấy thiếu mấy nghìn; đổi ngược lại cũng được, không mất gì. Mua sắm: món nào cũng giá năm và mấy nữa, bé trả vừa đúng bằng tờ năm tệ và các đồng một tệ. Tỷ giá trong game làm tròn cho bé dễ đếm: ngoài đời, cuối tháng 12 năm 2026, một nhân dân tệ khoảng 3.900 đồng.','A little dragon called Long Long welcomes your child. Say hello: they nod hello, move abacus beads to show the numbers six to nine (the top bead is five, each lower bead is one), then pick the piece that fits to finish a tangram. Deliver: a tray has ten spaces and Long Long already has some steamed buns; your child fills the rest with cookies, which is splitting ten into two parts. Each cookie earns one yuan; from five cookies there is a five yuan note, so your child counts on from five. Change money: every group of four thousand dong makes one yuan, and with some left over the machine shows how many thousand are missing; yuan can be changed back and nothing is lost. Shop: every price is five and a few more, paid exactly with a five yuan note and one yuan coins. The rate in the game is rounded so a child can count it: at the end of December 2026 one yuan was about 3,900 dong.')];
nuoc('cn',{go:cnNha,fresh:cnFresh,clean:cnClean,pc:cnPc});
})();
