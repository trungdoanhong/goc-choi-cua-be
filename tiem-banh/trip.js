// Đi các nước: từ sân bay trong làng, bé bay tới nước bạn để giao bánh, mua sắm và làm quen. Nước đầu tiên là Nhật Bản; các nước khác hiện sẵn, mở dần sau.
// Tiền ở nước bạn là tiền của nước đó (tiền yên): bé nhận được khi giao bánh, hoặc đổi tiền nghìn đồng ở máy đổi tiền (doi), rồi tiêu ngay tại đó. Tiền yên còn dư đổi lại được thành tiền nghìn đồng.

/* Hình phẳng (dùng khi máy không vẽ được 3D) */
Object.assign(ITEM,{
 plane:()=>`<path d="M-21 3C-21-4-12-8 2-8H12C18-8 22-4 22 1S18 9 12 9H-8C-15 9-21 8-21 3Z" fill="#ff3d5c"/><path d="M-21 3C-21 8-15 9-8 9H12C18 9 22 6 22 1 16 5 4 5-21 3Z" fill="#d9143a"/><path d="M-22-14L-13-14-8-5-19-4Z" fill="#ff3d5c"/><path d="M-6 2L8 2 2 17-8 17Z" fill="#fff4d6"/><path d="M-6 2L8 2 6 7-7 7Z" fill="#ffd856"/><path d="M4-8H12C16-8 19-6 21-3H4Z" fill="#bfe6fb"/><circle cx="-4" cy="-2" r="2.6" fill="#bfe6fb"/><circle cx="-12" cy="-1" r="2.6" fill="#bfe6fb"/><rect x="21" y="-11" width="3" height="24" rx="1.5" fill="#a66d37"/><circle cx="22.5" cy="1" r="3" fill="#ffc500"/>`,
 torii:()=>`<rect x="-15" y="-9" width="5" height="30" rx="1.5" fill="#f03a3a"/><rect x="10" y="-9" width="5" height="30" rx="1.5" fill="#f03a3a"/><rect x="-18" y="-4" width="36" height="4.5" rx="1" fill="#f03a3a"/><path d="M-23-18Q0-12 23-18L21-11Q0-7-21-11Z" fill="#d42020"/><path d="M-23-18Q0-12 23-18L22.500-15.500Q0-10-22.500-15.500Z" fill="#4a3526"/><rect x="-16" y="17" width="7" height="4" rx="1" fill="#4a3526"/><rect x="9" y="17" width="7" height="4" rx="1" fill="#4a3526"/>`,
 fan:()=>`<path d="M0 12L-20-8A28 28 0 0120-8Z" fill="#ff86a6"/><path d="M0 12L-20-8A28 28 0 01-10.700-13.900Z" fill="#ffb3c6"/><path d="M0 12L10.700-13.900A28 28 0 0120-8Z" fill="#ffb3c6"/><path d="M0 12L-10.700-13.900M0 12L0-16M0 12L10.700-13.900" stroke="#fff" stroke-width="1.5"/><circle cx="-8" cy="-7" r="2.4" fill="#fff"/><circle cx="7" cy="-9" r="2.4" fill="#fff"/><circle cx="0" cy="-2" r="2" fill="#fff"/><path d="M-2.500 10L0 21 2.500 10Z" fill="#a66d37"/><circle cy="12" r="2.600" fill="#4a3526"/>`,
 lantern:()=>`<path d="M0-22V-16" stroke="#4a3526" stroke-width="2" stroke-linecap="round"/><rect x="-8" y="-17" width="16" height="5" rx="1.5" fill="#4a3526"/><ellipse cy="1" rx="15" ry="14" fill="#ff4242"/><path d="M6-11.800C12-8 15-4 15 1S12 10 6 13.800C9 9 10 5 10 1S9-7 6-11.800Z" fill="#d42020"/><path d="M-14-3H14M-15 2H15M-13.500 7H13.500" stroke="#ff8a7a" stroke-width="1.5"/><rect x="-8" y="14" width="16" height="4.500" rx="1.5" fill="#4a3526"/><path d="M0 18.500V23" stroke="#ffc500" stroke-width="3" stroke-linecap="round"/>`,
 koi:()=>`<path d="M-20 22V-21" stroke="#a66d37" stroke-width="3" stroke-linecap="round"/><circle cx="-20" cy="-21" r="2.600" fill="#ffc500"/><path d="M-18-17H4C10-17 14-13 21-17 18-12 18-8 21-3 14-7 10-3 4-3H-18Z" fill="#4aa8ff"/><path d="M-10-17A7 7 0 01-10-3M-3-17A7 7 0 01-3-3M4-17A7 7 0 014-3" fill="none" stroke="#bfe0ff" stroke-width="1.5"/><circle cx="-14" cy="-12" r="2.600" fill="#fff"/><circle cx="-14" cy="-12" r="1.200" fill="#4a3526"/><path d="M-18 2H1C6 2 9 5 15 2 13 6 13 9 15 13 9 10 6 13 1 13H-18Z" fill="#ff5a6e"/><path d="M-11 2A6 6 0 01-11 13M-5 2A6 6 0 01-5 13" fill="none" stroke="#ffc0c8" stroke-width="1.5"/><circle cx="-14.500" cy="6" r="2.300" fill="#fff"/><circle cx="-14.500" cy="6" r="1.100" fill="#4a3526"/>`,
 kokeshi:()=>`<path d="M-9 0C-11 8-11 16-8 22H8C11 16 11 8 9 0Z" fill="#ff5a6e"/><path d="M3 0H9C11 8 11 16 8 22H3C6 15 6 7 3 0Z" fill="#e03a52"/><circle cx="-3" cy="10" r="2.600" fill="#fff"/><circle cx="3" cy="15" r="2.200" fill="#ffd856"/><circle cy="-10" r="12" fill="#ffe3c2"/><path d="M-12-10A12 12 0 0112-10C8-15 3-16 0-12-3-16-8-15-12-10Z" fill="#4a3526"/><circle cx="-4.500" cy="-8" r="1.300" fill="#4a3526"/><circle cx="4.500" cy="-8" r="1.300" fill="#4a3526"/><circle cx="-7" cy="-4.500" r="2" fill="#ff93a4" opacity=".7"/><circle cx="7" cy="-4.500" r="2" fill="#ff93a4" opacity=".7"/><path d="M-2-4Q0-2 2-4" fill="none" stroke="#d10038" stroke-width="1.500" stroke-linecap="round"/>`,
 crane:()=>`<path d="M-2 6L-20-13-6-3Z" fill="#ffd0dc"/><path d="M-2 6L20-15 6-2Z" fill="#ff9eb8"/><path d="M-12 14L-2 6 6-2 14 4 4 16Z" fill="#ffb3c6"/><path d="M-12 14L-23 10-10 8Z" fill="#ff86a6"/><path d="M14 4L17-8 22-6 16-4Z" fill="#ff86a6"/><path d="M-2 6L4 16" stroke="#fff" stroke-width="1.200"/>`,
 mochi:()=>`<ellipse cy="15" rx="17" ry="4" fill="#4a352622"/><path d="M-17 6C-17-6-9-13 0-13S17-6 17 6C17 13 10 16 0 16S-17 13-17 6Z" fill="#ffc7d6"/><path d="M6-11.500C13-8 17-2 17 6 17 13 10 16 0 16 9 12 11 0 6-11.500Z" fill="#ffa3bb"/><ellipse cx="-6" cy="-5" rx="4" ry="2.500" fill="#fff" opacity=".8" transform="rotate(-25 -6 -5)"/><path d="M-12 12Q0 20 12 12 8 20 0 20T-12 12Z" fill="#7fc24a"/>`,
 doi:()=>`<rect x="-15" y="-17" width="30" height="39" rx="5" fill="#19b3a6"/><path d="M7-17H10A5 5 0 0115-12V17A5 5 0 0110 22H7Z" fill="#0f958b"/><rect x="-18" y="-22" width="36" height="8" rx="4" fill="#ffc933"/><rect x="-11" y="-11" width="22" height="13" rx="3" fill="#eafcff"/><path d="M-6-7.5H4M1-10.5L4.5-7.5 1-4.5" fill="none" stroke="#ff7a2f" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M6-1.5H-4M-1-4.5L-4.5-1.5-1 1.5" fill="none" stroke="#2b73ea" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/><rect x="-11" y="6" width="13" height="3" rx="1.5" fill="#0b5f5a"/><rect x="-9" y="7.5" width="9" height="8" rx="1" fill="#c9ee7a" stroke="#7da81b" stroke-width="1"/><rect x="3.5" y="13" width="10" height="3" rx="1.5" fill="#0b5f5a"/><circle cx="8.5" cy="9" r="4.2" fill="#e09a52" stroke="#b86f2c" stroke-width="1.2"/>`
});
// Lá cờ các nước, khung 60x40. Vẽ đơn giản nhưng đúng màu, đúng bố cục.
const stars5=(cx,cy,r,rot=0)=>`<polygon points="${Array.from({length:10},(_,i)=>{const a=Math.PI*i/5-Math.PI/2+rot,k=i%2?r*.382:r;return(cx+k*Math.cos(a)).toFixed(2)+','+(cy+k*Math.sin(a)).toFixed(2)}).join(' ')}" fill="#ffde00"/>`;
const FLAG={
 jp:()=>`<rect width="60" height="40" fill="#fff"/><circle cx="30" cy="20" r="12" fill="#e8203f"/>`,
 cn:()=>`<rect width="60" height="40" fill="#ee1c25"/>${stars5(10,10,6)}${[[20,4,.4],[24,8,.9],[24,14,.2],[20,18,.6]].map(([x,y,r])=>stars5(x,y,2,Math.atan2(10-y,10-x)+Math.PI/2)).join('')}`,
 kr:()=>{const bar=(x,y,a,rows)=>`<g transform="translate(${x} ${y}) rotate(${a})">${rows.map((b,i)=>b?`<rect x="-5" y="${-3.600+i*2.700}" width="4.300" height="1.800"/><rect x=".700" y="${-3.600+i*2.700}" width="4.300" height="1.800"/>`:`<rect x="-5" y="${-3.600+i*2.700}" width="10" height="1.800"/>`).join('')}</g>`;
  return`<rect width="60" height="40" fill="#fff"/><g transform="rotate(33.690 30 20)"><path d="M20 20A10 10 0 0140 20Z" fill="#cd2e3a"/><path d="M20 20A10 10 0 0040 20Z" fill="#0047a0"/><circle cx="25" cy="20" r="5" fill="#cd2e3a"/><circle cx="35" cy="20" r="5" fill="#0047a0"/></g><g fill="#1c1c1c">${bar(13.500,9,-56.310,[0,0,0])}${bar(46.500,9,56.310,[1,0,1])}${bar(13.500,31,56.310,[0,1,0])}${bar(46.500,31,-56.310,[1,1,1])}</g>`},
 gb:()=>`<clipPath id="fgb"><rect width="60" height="40"/></clipPath><clipPath id="fgq"><path d="M30 20H60V40ZM30 20V40H0ZM30 20H0V0ZM30 20V0H60Z"/></clipPath><g clip-path="url(#fgb)"><rect width="60" height="40" fill="#012169"/><path d="M0 0L60 40M60 0L0 40" stroke="#fff" stroke-width="8"/><path d="M0 0L60 40M60 0L0 40" stroke="#c8102e" stroke-width="5.300" clip-path="url(#fgq)"/><path d="M30 0V40M0 20H60" stroke="#fff" stroke-width="13.300"/><path d="M30 0V40M0 20H60" stroke="#c8102e" stroke-width="8"/></g>`,
 fr:()=>`<rect width="20" height="40" fill="#0055a4"/><rect x="20" width="20" height="40" fill="#fff"/><rect x="40" width="20" height="40" fill="#ef4135"/>`
};
const flag=(k,c='')=>`<svg class="flg ${c}" viewBox="0 0 60 40" aria-hidden="true"><clipPath id="fgr"><rect width="60" height="40" rx="4"/></clipPath><g clip-path="url(#fgr)">${FLAG[k]()}</g><rect x=".750" y=".750" width="58.500" height="38.500" rx="3.500" fill="none" stroke="#4a3526" stroke-width="1.500"/></svg>`;
// Đồng tiền yên đồ chơi: 10 yên màu đồng, 50 yên màu bạc có lỗ ở giữa, 100 yên màu bạc. Vẽ kiểu đồ chơi, không chép đồng tiền thật.
const YC={10:['#e09a52','#b86f2c','#fff1dc'],50:['#d9e2ea','#9fb0bf','#4a3526'],100:['#eef3f7','#a9b8c6','#4a3526']};
const yenCoin=(v,w=46)=>{const[c,d,t]=YC[v];return`<svg class="yc" viewBox="-25 -25 50 50" style="width:${w}px" role="img" aria-label="${U(`${v} yên`,`${v} yen`)}"><circle r="24" fill="${d}"/><circle r="21" fill="${c}"/><circle r="17" fill="none" stroke="${d}" stroke-width="1.200" stroke-dasharray="2 2.500"/>${v==50?`<circle r="5" fill="var(--paper,#fffaf0)" stroke="${d}" stroke-width="1.500"/><text y="-7.500" text-anchor="middle" font-size="10" font-weight="800" fill="${t}" font-family="Baloo 2">50</text><text y="15" text-anchor="middle" font-size="7.500" font-weight="800" fill="${t}" font-family="Baloo 2">${U('yên','yen')}</text>`:`<text y="${v>99?3:4}" text-anchor="middle" font-size="${v>99?15:18}" font-weight="800" fill="${t}" font-family="Baloo 2">${v}</text><text y="13.500" text-anchor="middle" font-size="7" font-weight="800" fill="${t}" font-family="Baloo 2">${U('yên','yen')}</text>`}</svg>`};

/* Mô hình 3D ít mặt */
if(typeof M!='undefined'){
 const two=f=>{f(-1);f(1)};
 // Máy bay cánh quạt nhỏ, mũi quay về phía +x
 M.plane=B=>B.g(0,.16,0,()=>{
  B.ball(.34,'#ff3d5c',0,.34,0,{s:[2.05,1,1],n:[16,10],c2:'#ff8196',g:.1});
  B.ball(.2,'#bfe6fb',.3,.56,0,{s:[1.5,.8,1],n:[10,8],c2:'#eaf7ff'});
  two(d=>{for(const x of[-.28,.02])B.ball(.07,'#bfe6fb',x,.42,d*.315,{s:[1,1,.35],n:[8,6],...q0})});
  B.box(.52,.07,2,'#fff4d6',.1,.2,0,{c2:'#ffffff'});two(d=>B.box(.52,.075,.3,'#ffd856',.1,.198,d*.86));
  B.box(.3,.05,.78,'#fff4d6',-.62,.4,0,{c2:'#ffffff'});
  B.g(-.6,.42,0,()=>B.ext([[-.16,0],[.2,0],[.02,.4],[-.16,.4]],.06,'#ff3d5c',0,0,0,{c2:'#ff8196'}));
  B.ball(.13,'#ffc500',.68,.34,0,{s:[1.3,1,1],n:[10,8]});
  for(const a of[20,110])B.g(.8,.34,0,{r:[a,0,0]},()=>B.box(.035,.78,.1,'#a66d37',0,-.39,0,q0));
  two(d=>{B.cyl(.025,.025,.2,P.ink,.22,-.02,d*.32,{n:5});B.cyl(.1,.1,.06,P.ink,.22,-.06,d*.32+.03*d-.03,{r:[90,0,0],n:10})});
  B.cyl(.06,.06,.05,P.ink,-.6,-.1,-.025,{r:[90,0,0],n:8});B.cyl(.02,.02,.16,P.ink,-.6,-.06,0,{n:5})});
 M.plane.view={yaw:-24,pitch:16};
 // Cổng đỏ torii
 M.torii=B=>{const r='#f03a3a',r2='#ff6a5c';two(d=>{B.cyl(.085,.1,1.5,r,d*.62,0,0,{n:8,c2:r2});B.cyl(.14,.15,.12,P.ink,d*.62,0,0,{n:8})});
  B.box(1.5,.1,.12,r,0,1.04,0,{c2:r2});B.box(1.86,.11,.18,r,0,1.42,0,{c2:r2});B.box(2,.08,.24,P.ink,0,1.53,0);B.box(.12,.28,.1,r,0,1.14,0)};
 M.torii.view={yaw:22,pitch:10};
 // Cây hoa anh đào
 M.sakura=(B,s=1)=>B.g(0,0,0,{s},()=>{B.cyl(.1,.16,1,'#8a5a3c',0,0,0,{n:6,c2:'#b07a55'});B.cyl(.05,.07,.5,'#8a5a3c',.14,.6,0,{n:5,r:[0,0,-38]});
  for(const[r,x,y,z,c]of[[.62,0,1.5,0,'#ffb7cf'],[.46,.48,1.24,.12,'#ffc9da'],[.44,-.46,1.28,-.1,'#ff9fc0'],[.38,.1,1.2,.42,'#ffd3e2'],[.36,-.06,1.86,-.1,'#ffc9da']])B.ico(r,c,x,y,z,{d:1,noise:.1,c2:'#fff0f5',g:.16})});
 // Núi Phú Sĩ: đỉnh phủ tuyết
 M.fuji=B=>{B.cone(2.2,1.9,'#6f9fe8',0,0,0,{n:9,c2:'#9cc0f5',g:.2});B.cone(.82,.72,'#ffffff',0,1.2,0,{n:9});for(let i=0;i<9;i++){const a=i*40/57.3;B.cone(.2,.34,'#ffffff',Math.cos(a)*.66,1,Math.sin(a)*.66,{n:4,r:[180,0,0],...q0})}};
 // Quạt giấy xoè
 M.fan=B=>B.g(0,.5,0,{r:[-10,0,0]},()=>{for(let i=0;i<7;i++){const a=(i-3)*19;B.g(0,0,i*.004,{r:[0,0,-a]},()=>{B.ext([[-.02,.12],[.02,.12],[.15,.86],[-.15,.86]],.02,i%2?'#ffb3c6':'#ff86a6',0,0,0,q0);B.box(.03,.5,.02,'#a66d37',0,-.3,-.01,q0)})}
  B.cyl(.05,.05,.06,P.ink,0,-.03,0,{r:[90,0,0],n:8});for(const[x,y]of[[-.3,.5],[.26,.56],[0,.66],[-.5,.3],[.5,.34]])B.ball(.05,'#ffffff',x,y,.03,{s:[1,1,.3],n:[6,5],...q0})});
 M.fan.view={yaw:4,pitch:8};
 // Đèn lồng giấy đỏ
 M.lantern=B=>{B.cyl(.012,.012,.2,P.ink,0,1.16,0,{n:4});B.cyl(.2,.2,.1,P.ink,0,1.06,0,{n:12});B.ball(.46,'#ff4242',0,.62,0,{s:[1,.98,1],n:[14,10],c2:'#ff8a6a',g:.12});
  for(const y of[.4,.62,.84])B.tor(Math.sqrt(.2116-(y-.62)*(y-.62))+.004,.014,'#d42020',0,y,0,{r:[90,0,0],n:[4,16],...q0});
  B.cyl(.2,.2,.1,P.ink,0,.1,0,{n:12});B.cyl(.03,.02,.14,'#ffc500',0,-.04,0,{n:6})};
 // Cờ cá chép: hai con cá vải bay trên cột
 M.koi=B=>{B.cyl(.03,.04,1.7,'#a66d37',-.6,0,0,{n:6});B.ball(.07,'#ffc500',-.6,1.74,0,{n:[8,6]});
  const fish=(y,c,c2,s)=>B.g(-.56,y,0,{s,r:[0,0,-6]},()=>{B.cyl(.11,.2,.95,c,.02,0,0,{r:[0,0,-90],n:10,c2});B.cone(.2,.26,c,1.05,0,0,{r:[0,0,90],n:4,s:[1,1,.3]});
   two(d=>{B.ball(.05,'#ffffff',.14,.07,d*.16,{n:[6,5],...q0});B.ball(.025,P.ink,.15,.07,d*.2,{n:[5,4],...q0})});for(const x of[.36,.56,.76])B.tor(.2-x*.09,.012,'#ffffff',x,0,0,{r:[0,90,0],n:[4,12],...q0})});
  fish(1.42,'#4aa8ff','#9bd0ff',1);fish(.94,'#ff5a6e','#ffa3ae',.82)};
 M.koi.view={yaw:8,pitch:8};
 // Búp bê gỗ kokeshi: đầu tròn, thân trụ, không có tay chân
 M.kokeshi=B=>{B.lathe([[0,0],[.26,0],[.3,.05],[.3,.5],[.24,.66],[.16,.72],[0,.72]],'#ff5a6e',{c2:'#ff8f9c',n:14});for(const y of[.14,.56])B.tor(.3-(y>.5?.03:0),.018,'#ffd856',0,y,0,{r:[90,0,0],n:[4,16],...q0});
  for(const[x,y]of[[-.08,.36],[.1,.28],[0,.42]])B.ball(.05,'#ffffff',x,y,.29,{s:[1,1,.3],n:[6,5],...q0});
  B.ball(.36,'#ffe3c2',0,1.02,0,{n:[14,10],c2:'#fff1e0'});B.ball(.37,P.ink,0,1.06,-.03,{n:[14,8],t1:80});B.ball(.1,'#ff5a6e',0,1.42,0,{n:[8,6]});
  two(d=>{B.ball(.035,P.ink,d*.12,1,.335,{n:[6,5],...q0});B.ball(.05,'#ff93a4',d*.2,.92,.3,{s:[1,.7,.3],n:[6,5],...q0})});B.tor(.045,.014,'#d10038',0,.92,.34,{arc:180,r:[0,0,180],n:[4,8],...q0})};
 M.kokeshi.view={yaw:10,pitch:10};
 // Hạc giấy
 M.crane=B=>B.g(0,.3,0,()=>{const c='#ffb3c6',c2='#ff86a6',c3='#ffd0dc';
  B.ext([[-.34,0],[.3,0],[0,.26]],.2,c,0,0,0,{r:[0,0,0]});
  two(d=>B.g(0,.1,d*.08,{r:[d*-58,0,0]},()=>B.ext([[-.26,0],[.22,0],[.04,.86]],.02,d<0?c3:c,0,0,0,q0)));
  B.g(.26,.04,0,{r:[0,0,-38]},()=>B.ext([[-.06,0],[.06,0],[0,.6]],.05,c2,0,0,0,q0));B.g(.6,.5,0,{r:[0,0,-118]},()=>B.ext([[-.04,0],[.04,0],[0,.24]],.04,c2,0,0,0,q0));
  B.g(-.3,.04,0,{r:[0,0,52]},()=>B.ext([[-.07,0],[.07,0],[0,.58]],.04,c2,0,0,0,q0))});
 M.crane.view={yaw:-18,pitch:14};
 // Bánh mochi trên lá
 M.mochi=B=>{B.g(0,.01,0,{r:[-90,0,0]},()=>B.ext(SH.leaf(1.1,.5),.03,'#7fc24a',0,-.55,0,{c2:'#a5dc6f'}));B.ball(.4,'#ffc7d6',0,.3,0,{s:[1,.78,1],n:[14,10],c2:'#fff0f4',g:.14})};
 // Máy đổi tiền: thân xanh ngọc, mái vàng, màn hình có hai mũi tên ngược chiều, khe nhận tờ tiền và khay đồng tiền
 M.doi=B=>{const t='#19b3a6',d='#0b5f5a';
  B.box(1.3,.1,.88,d,0,0,0,q0);B.box(1.2,1.12,.8,t,0,.08,0,{c2:'#63dccd'});B.box(1.4,.2,1,'#ffc933',0,1.2,0,{c2:'#ffe07a'});
  B.box(.94,.44,.04,'#eafcff',0,.68,.405,q0);
  B.box(.42,.085,.03,'#ff7a2f',-.08,.93,.43,q0);B.cone(.12,.19,'#ff7a2f',.13,.9725,.43,{r:[0,0,-90],n:3,s:[1,1,.3],...q0});
  B.box(.42,.085,.03,'#2b73ea',.08,.75,.43,q0);B.cone(.12,.19,'#2b73ea',-.13,.7925,.43,{r:[0,0,90],n:3,s:[1,1,.3],...q0});
  B.box(.52,.07,.05,d,-.24,.5,.405,q0);B.g(-.24,.52,.42,{r:[62,0,0]},()=>B.box(.44,.34,.02,'#c9ee7a',0,0,0,q0));
  B.box(.44,.07,.34,d,.3,.16,.46,q0);B.cyl(.15,.15,.045,'#e09a52',.3,.23,.54,{n:12,...q0})};
 M.doi.view={yaw:-18,pitch:12};
}

/* Bạn Hana: bạn mèo trắng ở Nhật Bản, cổ đeo vòng đỏ có chuông vàng. Số 9 trong pal() là Hana; Hana không nằm trong PALS nên không lẫn vào các bạn khách của tiệm. */
const HANA=9;
// Cảnh Nhật Bản: cổng đỏ, cây anh đào, núi Phú Sĩ. Có 3D thì chụp từ mô hình, không thì vẽ phẳng.
const jpScene=()=>(has3()&&pic3(W3.url('jpscene',()=>W3.make(B=>{B.cyl(3.1,3,.3,'#c69c64',0,-.3,0,{n:28,s:[1,1,.62],c2:'#a9e27c',g:0,j:0});B.use(M.fuji,-.95,0,-.7,{s:.92});B.use(M.torii,1.05,0,.6,{s:.98,r:[0,-10,0]});B.use(M.sakura,-2.3,0,.75,null,.8);B.use(M.sakura,2.35,0,-.2,null,.9);
  for(const[x,z]of[[1.02,1.28],[1.12,1.6]])B.cyl(.2,.2,.03,'#f2e2c0',x,0,z,{n:8,s:[1,1,.7],...q0});B.use(M.lantern,.05,0,1.15,{s:.4});for(const[x,z,c]of[[-1.1,1.3,'#ffb7cf'],[-.7,1.55,'#ffffff'],[1.9,1.25,'#ffb7cf'],[-2.5,1.1,'#ffffff']])B.ball(.05,c,x,.05,z,{n:[6,5]})}),{px:640,yaw:6,pitch:15,pad:.01,shadow:false}),'jpsc'))
 ||`<svg class="jpsc" viewBox="0 0 240 130" aria-hidden="true"><ellipse cx="120" cy="112" rx="116" ry="17" fill="#a9e27c"/><path d="M40 108L104 30Q112 22 120 30L184 108Z" fill="#7fa9ec"/><path d="M88 50L104 30Q112 22 120 30L136 50 128 44 120 52 112 44 104 52 96 44Z" fill="#fff"/><g transform="translate(128 86) scale(1.5)">${ITEM.torii()}</g><g transform="translate(38 88)"><rect x="-3" y="0" width="6" height="26" rx="2" fill="#8a5a3c"/><circle cx="0" cy="-8" r="20" fill="#ffb7cf"/><circle cx="-14" cy="2" r="12" fill="#ff9fc0"/><circle cx="14" cy="0" r="13" fill="#ffc9da"/></g><g transform="translate(206 92)"><rect x="-2.500" y="0" width="5" height="22" rx="2" fill="#8a5a3c"/><circle cx="0" cy="-6" r="16" fill="#ffc9da"/><circle cx="-11" cy="2" r="10" fill="#ffb7cf"/><circle cx="11" cy="1" r="10" fill="#ff9fc0"/></g></svg>`;

/* Trường lưu và tiền yên */
const JP=()=>S.trip.jp,tripSave=()=>{S.trip.at=Date.now();Store.save()};
// Số tiền yên luôn tròn chục; từ một trăm trở lên vẫn viết bằng chữ để phụ đề và giọng đọc giống nhau
const yw=v=>v<100?ch(v):`${ch(Math.floor(v/100))} trăm${v%100?' '+ch(v%100):''}`,ywe=v=>v<100?en(v):`${en(Math.floor(v/100))} hundred${v%100?' and '+en(v%100):''}`;
const yv=v=>`${yw(v)} yên`,ye=v=>`${ywe(v)} yen`,ynum=v=>L(yw(v),ywe(v));
const ytag=v=>`<span class="ytag" aria-label="${U(`Giá ${v} yên`,`Price ${v} yen`)}"><b>${v}</b> ${U('yên','yen')}</span>`;
// Ví yên bày thành các đồng 10, 50, 100 sao cho món nào (giá tới 100 yên) bé cũng trả được vừa đúng: dưới 100 yên thì toàn đồng 10; từ 100 yên thì luôn có ít nhất năm đồng 10 và một đồng 50
const yenSplit=y=>{const a=[];if(y<100){for(let i=0;i<y/10;i++)a.push(10);return a}
 const t=(y/10-5)%5+5,r=y-10*t,f=r%100==50?1:2;for(let i=0;i<(r-50*f)/100;i++)a.push(100);for(let i=0;i<f;i++)a.push(50);for(let i=0;i<t;i++)a.push(10);return a};
const coinsHtml=(y,w=40)=>yenSplit(y).map(v=>yenCoin(v,v>10?w+4:w)).join('')||`<span class="hintt">${U('Bé chưa có tiền yên','No yen yet')}</span>`;
// Quà ở Nhật: bốn món mua bằng tiền yên, con hạc giấy là quà bạn Hana tặng khi làm quen
const GIFTS=[
 {k:'fan',c:20,u:['quạt giấy','paper fan'],say:['Mùa hè ở Nhật, các bạn cầm quạt giấy đi lễ hội.','In summer, children in Japan carry paper fans to festivals.']},
 {k:'lantern',c:40,u:['đèn lồng giấy','paper lantern'],say:['Tối lễ hội, đường phố ở Nhật treo đèn lồng giấy sáng rực.','On festival nights, streets in Japan glow with paper lanterns.']},
 {k:'koi',c:50,u:['cờ cá chép','carp streamer'],say:['Ngày Thiếu nhi ở Nhật, nhiều nhà treo cờ cá chép, mong các bé lớn khoẻ.','On Children’s Day in Japan, families fly carp streamers and wish their children grow strong.']},
 {k:'kokeshi',c:80,u:['búp bê gỗ','wooden doll'],say:['Búp bê gỗ của Nhật có đầu tròn, thân tròn, không có tay chân.','This Japanese wooden doll has a round head and a round body, with no arms or legs.']}];
const CRANE={k:'crane',u:['hạc giấy','paper crane']};
// Thẻ chữ Nhật: chữ Nhật, cách đọc, nghĩa
const jpWord=(jp,ro,vi,e)=>`<div class="jw"><b lang="ja">${jp}</b><i>${ro}</i><small>${U(vi,e)}</small></div>`;
// Chữ số một, hai, ba của Nhật là một gạch, hai gạch, ba gạch: vẽ bằng nét để máy nào cũng hiện đúng
const KANJI=[[[8,25,34]],[[13,15,24],[7,35,36]],[[10,11,30],[14,25,22],[6,39,38]]];
const kanji=n=>`<svg viewBox="0 0 50 50" aria-hidden="true">${KANJI[n-1].map(([x,y,w])=>`<rect x="${x}" y="${y-3}" width="${w}" height="6" rx="3" fill="#4a3526"/>`).join('')}</svg>`;
const JNUM=[['ichi','i-chi'],['ni','ni'],['san','san']];
const cookie=(k,px=128)=>cake(mini('cookie',k),'',px);
const calmNow=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;

/* Sân bay: bé chọn nước muốn tới. Nhật Bản nằm ngay trong file này; nước khác mở khi file của nước đó đã đăng ký bằng nuoc() (store.js), chưa có thì hiện chữ "Sắp mở".
   Phần tử thứ tư là tên dùng trong câu nói khi tên trần nghe cụt ("nước Anh"). */
const LANDS=[['jp','Nhật Bản','Japan'],['cn','Trung Quốc','China'],['kr','Hàn Quốc','Korea'],['gb','Anh','Britain','nước Anh'],['fr','Pháp','France','nước Pháp']];
const landGo=k=>k=='jp'?nhat:NUOC[k]&&NUOC[k].go,landNew=k=>{const j=S.trip[k];return!(j&&(j.meet||j.del))};
// Giọng thu sẵn (rec.js): gói tiếng của các nước chỉ tải dần khi bé ra sân bay; bé đã từng đi các nước thì những lần mở game sau cũng tải, sau các gói khác
// Giọng thu sẵn của phần đi các nước chia theo nhóm (xem rec.js): x là phần chung, mỗi nước một nhóm. Nước bé đã từng tới thì tải dần sau các gói khác;
// bé mở sân bay thì tải phần chung ngay, bé bay tới nước nào thì tải nhóm của nước đó trước tiên.
try{Rec.trav=()=>{const g=LANDS.map(x=>x[0]).filter(k=>!landNew(k));return g.length||S.trip.at>0?['x',...g]:g}}catch{}
const farOn=k=>{try{Rec.want(k?['x',k]:['x'])}catch{}};
function trip(quiet){
 if(!S.fin.begun)return opening(()=>trip(),U('Ra sân bay','To the airport'));
 farOn();cur=null;frame(1,0,home);$('.play').classList.add('trp');
 // Viền sáng gợi ý nước đã mở mà bé chưa ghé; ghé hết rồi thì gợi ý Nhật Bản như trước
 const glow=(LANDS.find(([k])=>landGo(k)&&landNew(k))||LANDS[0])[0];
 $('.stage').innerHTML=`<div class="tr"><div class="trpl" aria-hidden="true">${ic('plane')}</div><div class="trl">${LANDS.map(([k,v,e])=>`<button class="jtc ${landGo(k)?k==glow?'hint':'':'soon'}" data-k="${k}">${flag(k)}<span class="jtn"><b>${U(v,e)}</b><small>${landGo(k)?U('Bay tới đây','Fly here'):U('Sắp mở','Opening soon')}</small></span></button>`).join('')}</div></div>`;
 $('.foot').innerHTML='';
 tell(1,L('Máy bay sẵn sàng rồi! Bé muốn bay tới nước nào?','The plane is ready! Which country shall we fly to?'),0,quiet===true);fit(1.4);
 $$('.jtc').forEach(b=>b.onclick=()=>{const[k,v,e]=LANDS.find(x=>x[0]==b.dataset.k);
  if(!landGo(k)){snd.back();shake(b);return tell(1,L(`Đường bay tới nước ${v} sắp mở. Bây giờ mình bay tới Nhật Bản trước nhé!`,`Flights to ${e} are opening soon. For now, let us fly to Japan!`))}
  snd.pop(2);bay(k)})}
// Máy bay bay qua mây rồi hạ cánh ở nước bé chọn
function bay(k='jp'){
 const[,v,e,sv]=LANDS.find(x=>x[0]==k);
 farOn(k);hush();frame(1,0,trip);$('.play').classList.add('trp');
 $('.stage').innerHTML=`<div class="fly"><i class="cl a"></i><i class="cl b"></i><i class="cl c"></i><div class="flp">${ic('plane')}</div><div class="flf">${flag(k)}</div></div>`;$('.foot').innerHTML='';
 tell(1,L(`Bay tới ${sv||v} nào!`,`Off we fly to ${e}!`),1);snd.ding();
 const el=$('.fly');setTimeout(()=>{if($('.fly')===el)landGo(k)(1)},calmNow()?700:2100)}

/* Nhật Bản: bạn Hana đón bé. Bốn việc: làm quen, giao bánh, đổi tiền, mua sắm. */
function nhat(mode){
 cur=null;const J=JP(),all=[...GIFTS,CRANE];frame(1,0,trip);$('.play').classList.add('trp','jpl');
 // Viền sáng gợi ý việc nên làm: lần đầu thì làm quen; đủ yên mua món rẻ nhất thì mua sắm; thiếu yên thì có hai cách, đổi tiền (khi bé có tiền Việt) hoặc giao bánh
 const cheap=Math.min(...GIFTS.filter(g=>!J.got[g.k]).map(g=>g.c)),hint=J.meet<3&&!J.del?['jq']:J.yen>=cheap?['jm']:S.fin.money&&cheap<1e9?['jd','jg']:['jg'],hc=k=>hint.includes(k)?'hint':'';
 $('.stage').innerHTML=`<div class="jp"><div class="jpv">${jpScene()}<span class="jpn">${flag('jp')}<b>${U('Nhật Bản','Japan')}</b></span></div>
<div class="jpw"><div class="jpa"><button class="jb ${hc('jq')}" id="jq"><i>${pal(HANA,1)}</i><b>${U('Làm quen','Say hello')}</b><small>${J.meet>=3?U('Đã quen Hana','You know Hana'):U('Chào bạn Hana','Meet Hana')}</small></button>
<button class="jb ${hc('jg')}" id="jg"><i>${cookie(1)}</i><b>${U('Giao bánh','Deliver')}</b><small>${U('Nhận tiền yên','Earn yen')}</small></button>
<button class="jb ${hc('jd')}" id="jd"><i>${ic('doi')}</i><b>${U('Đổi tiền','Change money')}</b><small>${U('Đổi ra tiền yên','Dong into yen')}</small></button>
<button class="jb ${hc('jm')}" id="jm"><i>${ic('lantern')}</i><b>${U('Mua sắm','Shop')}</b><small>${U('Quà Nhật Bản','Gifts from Japan')}</small></button></div>
<div class="jpr"><div class="card jpy"><h3>${U('Tiền yên của bé','Your yen')}</h3><div class="yl${yenSplit(J.yen).length>8?' pile':''}">${coinsHtml(J.yen,34)}</div><p class="tot"><b>${J.yen}</b> ${U('yên','yen')}</p></div>
<div class="card jpk"><h3>${U('Quà của bé','Your gifts')}</h3><div class="jgl">${all.map(g=>`<span class="gf ${J.got[g.k]?'':'e'}" role="img" aria-label="${cap(U(g.u[0],g.u[1]))}${J.got[g.k]?'':U(': chưa có',': not yet')}">${ic(g.k)}</span>`).join('')}</div></div></div></div></div>`;
 $('.foot').innerHTML=`<button class="big wt" id="bk">${U('Bay về làng','Fly home')}</button>`;
 tell(HANA,mode==1?(!J.meet&&!J.del?L('Côn-ni-chi-oa! Xin chào bé! Mình là Hana. Chào mừng bé tới Nhật Bản! Chạm vào Làm quen để chào nhau nhé!','Konnichiwa! Hello! I am Hana. Welcome to Japan! Tap Say hello so we can meet!')
   :L('Côn-ni-chi-oa! Bé lại tới chơi rồi! Hôm nay mình giao bánh, đổi tiền hay mua sắm nào?','Konnichiwa! You are back! Shall we deliver cookies, change money, or go shopping today?'))
  :L('Bé muốn làm gì tiếp nào?','What would you like to do next?'),1,mode===true);fit(1.3);
 $('#jq').onclick=()=>{snd.pop(2);hush();quen(0)};$('#jg').onclick=()=>{snd.pop(2);hush();giao()};$('#jd').onclick=()=>{snd.pop(2);hush();doi()};$('#jm').onclick=()=>{snd.pop(2);hush();mua()};
 $('#bk').onclick=()=>{snd.pop(1);hush();home()}}

/* Đổi tiền: ở Nhật Bản tiêu tiền yên, nên có máy đổi tiền. Một tờ 1 nghìn đồng đổi được một đồng 10 yên, đổi ngược lại cũng vậy, không mất gì.
   Tỷ giá này làm tròn cho bé dễ đếm (ngoài đời khác, và đổi mỗi ngày: Góc ba mẹ có ghi). Bé chạm tờ tiền hay đồng tiền của mình để đưa vào máy, chạm lại để lấy ra;
   máy hiện sẵn tiền sẽ đổi ra, và chỉ khi bé bấm nút Đổi tiền thì mới đổi. Cột trái của màn là tiền Việt, cột phải là tiền yên. */
const YPK=10;   // một nghìn đồng đổi được mười yên
// Một tờ tiền đổi ra những đồng yên nào (tờ nhỏ ra toàn đồng 10 yên để bé đếm cách mười), một đồng yên đổi ra tờ tiền nào
const v2y=v=>v<10?Array(v).fill(10):Array(v/10).fill(100),y2v=c=>[c/YPK];
// Ví tiền Việt ở máy đổi tiền: tới 7 nghìn thì toàn tờ 1 nghìn; nhiều hơn thì vẫn bày ba tới bảy tờ 1 nghìn để bé đổi từng tờ và đếm theo, phần còn lại là tờ lớn
const exSplit=m=>{const o=m<8?m:(m-3)%5+3;return[...split(m-o),...Array(o).fill(1)]};
const AR2=`<svg class="ar" viewBox="0 0 44 30" aria-hidden="true"><path d="M6 9H34M27 3L35 9 27 15" fill="none" stroke="#ff7a2f" stroke-width="4.500" stroke-linecap="round" stroke-linejoin="round"/><path d="M38 21H10M17 15L9 21 17 27" fill="none" stroke="#2b73ea" stroke-width="4.500" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const DXA=`<svg viewBox="0 0 30 44" aria-hidden="true"><g class="n" fill="none" stroke="#fff" stroke-width="4.500" stroke-linecap="round" stroke-linejoin="round" opacity=".6"><path d="M4 14H24M18 8L25 14 18 20"/><path d="M26 30H6M12 24L5 30 12 36"/></g><path class="r" d="M4 22H23M14 11L26 22 14 33" fill="none" stroke="#ffe07a" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><path class="l" d="M26 22H7M16 11L4 22 16 33" fill="none" stroke="#ffe07a" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
function doi(o={}){
 cur=null;const J=JP(),F=S.fin,g=o.gift||null,back=()=>g?mua(g.k):nhat(),sum=a=>a.reduce((x,y)=>x+y,0),desc=(p,q)=>q-p;
 frame(1,0,back);$('.play').classList.add('trp','jpl');
 // wv, wy: tiền Việt và tiền yên còn trong ví; tv, ty: tiền bé đã đưa vào máy (mỗi lần máy chỉ nhận một loại)
 let wv=exSplit(F.money),wy=yenSplit(J.yen),tv=[],ty=[];
 const RULE=L('Một tờ một nghìn đổi được một đồng mười yên.','A one thousand dong note changes into a ten yen coin.');
 $('.stage').innerHTML=`<div class="dx"><div class="dxm" id="dxm"><div class="dxh"><button class="dxs" id="rt" aria-label="${U('Bảng đổi tiền: một tờ một nghìn đổi được một đồng mười yên','Rate board: a one thousand dong note changes into a ten yen coin')}">${note(1,62)}${AR2}${yenCoin(10,40)}</button>${g?`<span class="dxg" id="dxg" role="img" aria-label="${cap(U(g.u[0],g.u[1]))}, ${g.c} ${U('yên','yen')}"><i>${ic(g.k)}</i>${ytag(g.c)}</span>`:''}</div>
<div class="dxr"><div class="dxt" id="tvc"><h3 id="tvh"></h3><div class="ln" id="tv"></div><p class="tot"><b id="tvs">0</b> ${U('nghìn','thousand')}</p></div><i class="dxa" id="dxa">${DXA}</i>
<div class="dxt" id="tyc"><h3 id="tyh"></h3><div class="yl" id="ty"></div><p class="tot"><b id="tys">0</b> ${U('yên','yen')}</p></div></div></div>
<div class="card dxv" id="wvc"><h3>${U('Tiền Việt của bé','Your dong')}</h3><div class="ln" id="wv"></div><p class="tot"><b id="wvs">0</b> ${U('nghìn','thousand')}</p></div>
<div class="card dxy" id="wyc"><h3>${U('Tiền yên của bé','Your yen')}</h3><div class="yl" id="wy"></div><p class="tot"><b id="wys">0</b> ${U('yên','yen')}</p></div></div>`;
 const nb=(v,i,l)=>`<button class="xn" data-i="${i}" aria-label="${l}">${note(v,54)}</button>`,cb=(c,i,l)=>`<button class="yb" data-i="${i}" aria-label="${l}">${yenCoin(c,c>10?44:40)}</button>`,hint=t=>`<span class="hintt">${t}</span>`;
 // Lúc bé chạm: đọc số tiền đang nằm trong máy và số tiền máy sẽ đổi ra, để bé nghe được hai số đi cùng nhau
 const count=()=>{const n=sum(tv),y=sum(ty);if(n)say(L(`${kv(n)}, ${yv(YPK*n)}`,`${ke(n)}, ${ye(YPK*n)}`),true);else if(y)say(L(`${yv(y)}, ${kv(y/YPK)}`,`${ye(y)}, ${ke(y/YPK)}`),true)};
 const mixed=k=>{snd.no();shake($('#dxm'));tell(HANA,k=='v'?L('Máy đổi từng loại tiền một. Bé bấm Đổi tiền trước, rồi mới đưa tiền yên vào nhé!','The machine changes one kind of money at a time. Press Change first, then put your yen in!')
  :L('Máy đổi từng loại tiền một. Bé bấm Đổi tiền trước, rồi mới đưa tiền Việt Nam vào nhé!','The machine changes one kind of money at a time. Press Change first, then put your Vietnamese money in!'))};
 const draw=()=>{const dir=tv.length?'v':ty.length?'y':'',pv=ty.flatMap(y2v),py=tv.flatMap(v2y),IN=U('Bé đưa vào','You put in'),OUT=U('Máy đổi ra','You get');
  $('#tvc').className='dxt'+(dir=='v'?' in':dir=='y'?' out':'');$('#tyc').className='dxt'+(dir=='y'?' in':dir=='v'?' out':'');$('#dxa').className='dxa '+dir;
  $('#tvh').textContent=dir=='y'?OUT:dir=='v'?IN:U('Tiền Việt','Dong');$('#tyh').textContent=dir=='v'?OUT:dir=='y'?IN:U('Tiền yên','Yen');
  $('#tv').className='ln'+(dir=='y'&&pv.length>9?' pile':'');$('#ty').className='yl'+(dir=='v'&&py.length>9?' pile':'');$('#wvc').classList.remove('got');$('#wyc').classList.remove('got');
  $('#tv').innerHTML=dir=='y'?pv.map(v=>note(v,38)).join(''):tv.map((v,i)=>nb(v,i,U(`Lấy lại tờ ${v} nghìn`,`Take back the ${v} thousand note`))).join('')||(wv.length?hint(U('Chạm tờ tiền của bé','Tap one of your notes')):'');
  $('#ty').innerHTML=dir=='v'?py.map(c=>yenCoin(c,c>10?34:30)).join(''):ty.map((c,i)=>cb(c,i,U(`Lấy lại đồng ${c} yên`,`Take back the ${c} yen coin`))).join('')||(!wv.length&&wy.length?hint(U('Chạm đồng tiền của bé','Tap one of your coins')):'');
  $('#tvs').textContent=dir=='y'?sum(pv):sum(tv);$('#tys').textContent=dir=='v'?sum(py):sum(ty);
  $('#wv').className='ln'+(wv.length>12?' pile':'');$('#wy').className='yl'+(wy.length>12?' pile':'');
  $('#wv').innerHTML=wv.map((v,i)=>nb(v,i,U(`Đưa tờ ${v} nghìn vào máy`,`Put the ${v} thousand note in`))).join('')||hint(tv.length?U('Bé đưa hết vào máy rồi','All in the machine'):U('Bé chưa có tiền Việt','No dong here'));
  $('#wy').innerHTML=wy.map((c,i)=>cb(c,i,U(`Đưa đồng ${c} yên vào máy`,`Put the ${c} yen coin in`))).join('')||hint(ty.length?U('Bé đưa hết vào máy rồi','All in the machine'):U('Bé chưa có tiền yên','No yen yet'));
  $('#wvs').textContent=sum(wv);$('#wys').textContent=sum(wy);if(g)$('#dxg').classList.toggle('ok',J.yen>=g.c);
  $$('#wv .xn').forEach(x=>x.onclick=()=>{if(ty.length)return mixed('y');const i=+x.dataset.i;
   if(J.yen+YPK*(sum(tv)+wv[i])>990){snd.no();shake($('#wyc'));return tell(HANA,L('Ví tiền yên của bé đầy rồi, không đổi thêm được nữa. Bé mua quà trước nhé!','Your yen purse is full, so we cannot change more. Buy a gift first!'))}
   tv.push(...wv.splice(i,1));snd.pop(tv.length);draw();count()});
  $$('#wy .yb').forEach(x=>x.onclick=()=>{if(tv.length)return mixed('v');ty.push(...wy.splice(+x.dataset.i,1));snd.pop(ty.length);draw();count()});
  $$('#tv .xn').forEach(x=>x.onclick=()=>{wv.push(...tv.splice(+x.dataset.i,1));wv.sort(desc);snd.back();draw();count()});
  $$('#ty .yb').forEach(x=>x.onclick=()=>{wy.push(...ty.splice(+x.dataset.i,1));wy.sort(desc);snd.back();draw();count()})};
 const glow=id=>{const c=$(id);c.classList.remove('got');void c.offsetWidth;c.classList.add('got')};
 // Nút đáy: đủ tiền yên cho món quà bé đang muốn mua thì nút chính là Mua quà
 const foot=()=>{const enough=g&&!J.got[g.k]&&J.yen>=g.c,none=!F.money&&!J.yen;
  $('.foot').innerHTML=`<button class="big wt" id="bk">${g?U('Về quầy quà','Back to gifts'):U('Về','Back')}</button>`+(none?`<button class="big pk" id="dg">${U('Đi giao bánh','Go deliver')}${ic('go')}</button>`
   :`<button class="big ${enough?'wt':'pk'}" id="ok">${U('Đổi tiền','Change')}</button>${enough?`<button class="big pk" id="nx">${U('Mua quà','Buy the gift')}${ic('go')}</button>`:''}`);
  $('#bk').onclick=()=>{snd.pop(1);hush();back()};if(none)$('#dg').onclick=()=>{snd.pop(2);hush();giao()};else $('#ok').onclick=go;if(enough)$('#nx').onclick=()=>{snd.pop(2);hush();traMua(g)}};
 const go=()=>{const n=sum(tv),y=sum(ty);
  if(!n&&!y){snd.no();shake($('#dxm'));return tell(HANA,L('Máy chưa có tiền. Bé chạm vào tiền của bé để đưa vào máy trước nhé!','The machine is empty. Tap your money to put it in first!'))}
  let said;
  if(n){const got=YPK*n;F.money-=n;J.yen+=got;wy=[...wy,...tv.flatMap(v2y)].sort(desc);tv=[];
   said=[`Xong rồi! ${kv(n)} đổi được ${yv(got)}. Bây giờ bé có ${yv(J.yen)}.`,`Done! ${ke(n)} dong changed into ${ye(got)}. Now you have ${ye(J.yen)}.`]}
  else{const got=y/YPK;J.yen-=y;F.money+=got;wv=[...wv,...ty.flatMap(y2v)].sort(desc);ty=[];
   said=[`Xong rồi! ${yv(y)} đổi được ${kv(got)}. Bây giờ bé có ${kv(F.money)}.`,`Done! ${ye(y)} changed into ${ke(got)} dong. Now you have ${ke(F.money)} dong.`]}
  // một lần đổi sửa cả tiền của tiệm lẫn tiền yên: hai phần lưu cùng mang một mốc giờ
  S.fin.at=S.trip.at=Date.now();Store.save();draw();glow(n?'#wyc':'#wvc');
  const enough=g&&!J.got[g.k]&&J.yen>=g.c;
  if(g&&!J.got[g.k]){const[v,e]=g.u;said=enough?[`${said[0]} Đủ tiền mua ${v} rồi!`,`${said[1]} That is enough for the ${e}!`]:[`${said[0]} Còn thiếu ${yv(g.c-J.yen)} nữa mới mua được ${v}.`,`${said[1]} You need ${ye(g.c-J.yen)} more for the ${e}.`]}
  if(enough){snd.win();confetti()}else snd.good();
  tell(HANA,L(said[0],said[1]),1);foot()};
 draw();foot();fit(matchMedia('(max-width:560px)').matches?1:1.3);
 $('#rt').onclick=()=>{snd.pop(3);tell(HANA,L('Một tờ một nghìn đổi được một đồng mười yên. Một đồng mười yên cũng đổi lại được một tờ một nghìn.','A one thousand dong note changes into a ten yen coin. A ten yen coin changes back into a one thousand dong note.'))};
 const[v,e]=g?g.u:[];
 tell(HANA,!F.money&&!J.yen?L('Bé chưa có tiền để đổi. Bé giao bánh cho Hana để nhận tiền yên nhé!','You have no money to change yet. Deliver cookies to Hana to earn yen!')
  :!F.money?L('Bé hết tiền Việt Nam rồi. Tiền yên cũng đổi lại được: một đồng mười yên đổi được một tờ một nghìn.','You have no Vietnamese money left. Yen can be changed back too: a ten yen coin changes into a one thousand dong note.')
  :g&&J.yen<g.c?L(`Bé còn thiếu ${yv(g.c-J.yen)} để mua ${v}. ${VI(RULE)} Bé chạm vào tờ tiền nhé!`,`You need ${ye(g.c-J.yen)} more for the ${e}. ${EN(RULE)} Tap a note!`)
  :L(`Ở Nhật Bản mua đồ bằng tiền yên. ${VI(RULE)} Bé chạm vào tờ tiền để đưa vào máy nhé!`,`In Japan we pay with yen. ${EN(RULE)} Tap a note to put it in the machine!`))}

/* Làm quen: cúi chào, đếm một hai ba bằng tiếng Nhật, gấp đôi tờ giấy để gấp hạc */
function quen(i=0){
 cur=null;const J=JP();frame(3,i,nhat);$('.play').classList.add('trp','jpl');const st=$('.stage'),ft=$('.foot');
 const next=()=>{snd.pop(2);hush();i<2?quen(i+1):nhat()},done=()=>{if(J.meet<i+1){J.meet=i+1;tripSave()}};
 const nx=(label=U('Tiếp','Next'))=>{ft.innerHTML=`<button class="big pk" id="nx">${label}${ic('go')}</button>`;$('#nx').onclick=next};
 if(i==0){
  st.innerHTML=`<div class="qh"><div class="qhh" id="hn">${pal(HANA,0)}</div>${jpWord('こんにちは','Konnichiwa','Xin chào','Hello')}</div>`;
  ft.innerHTML=`<button class="big" id="bow">${U('Cúi chào','Bow')}</button>`;
  tell(HANA,L('Ở Nhật Bản, gặp nhau thì mọi người cúi chào và nói: Côn-ni-chi-oa! Bé chạm nút Cúi chào để chào Hana nhé!','In Japan, people bow when they meet and say: Konnichiwa! Tap the Bow button to greet Hana!'));fit(1.5);
  $('#bow').onclick=()=>{snd.good();const h=$('#hn');h.innerHTML=pal(HANA,1);h.classList.add('bow');done();tell(HANA,L('Côn-ni-chi-oa! Bé chào đúng kiểu Nhật rồi đó. Hana cũng cúi chào bé nè!','Konnichiwa! That is just how we greet in Japan. I am bowing back to you!'),1);nx()};
 }else if(i==1){
  // Ba thẻ số: một gạch, hai gạch, ba gạch. Hana xin bánh mochi bằng số tiếng Nhật, bé đặt lên đĩa cho đủ.
  const asks=mix([1,2,3]).slice(0,2),on=[];let a=-1,lock=true;
  st.innerHTML=`<div class="qd"><div class="jqn">${JNUM.map((n,k)=>`<button class="qc" data-n="${k+1}" aria-label="${U(`Thẻ ${n[1]}`,`The ${n[0]} card`)}">${kanji(k+1)}<i>${n[0]}</i></button>`).join('')}</div>
<div class="jqp" id="qp" hidden><div class="card qpl"><h3>${U('Đĩa của Hana','Hana’s plate')}</h3><div class="jdish" id="pl"></div></div><div class="card qtr"><h3>${U('Bánh mochi','Mochi')}</h3><div class="jdish" id="tr2"></div></div></div></div>`;
  const card=n=>$(`.qc[data-n="${n}"]`),glow=n=>{$$('.qc').forEach(c=>c.classList.remove("lit"));const c=card(n);if(c){void c.offsetWidth;c.classList.add("lit")}};
  const sayN=n=>L(`${cap(JNUM[n-1][1])} là ${ch(n)}.`,`${cap(JNUM[n-1][0])} is ${en(n)}.`);
  $$('.qc').forEach(c=>c.onclick=()=>{const n=+c.dataset.n;snd.pop(n);glow(n);say(sayN(n))});
  const draw=()=>{$('#pl').innerHTML=on.map(k=>`<button class="jmo" data-k="${k}" aria-label="${U('Lấy bánh ra khỏi đĩa','Take the mochi off the plate')}">${ic('mochi')}</button>`).join('')||`<span class="hintt">${U('Đĩa đang trống','The plate is empty')}</span>`;
   $('#tr2').innerHTML=rep(5,k=>on.includes(k)?'<span class="jmo e"></span>':`<button class="jmo" data-k="${k}" aria-label="${U('Đặt bánh lên đĩa','Put the mochi on the plate')}">${ic('mochi')}</button>`);
   $$('#tr2 button').forEach(b=>b.onclick=()=>{if(lock)return;on.push(+b.dataset.k);snd.pop(on.length);draw();say(num(on.length),true)});
   $$('#pl button').forEach(b=>b.onclick=()=>{if(lock)return;on.splice(on.indexOf(+b.dataset.k),1);snd.back();draw();say(num(on.length),true)})};
  const ask=()=>{a++;on.length=0;lock=false;const t=asks[a],[ro,vi]=JNUM[t-1];$('#qp').hidden=false;draw();fit(1.4);
   tell(HANA,L(`Hana xin ${vi} cái bánh mochi. Bé chạm vào bánh để đặt lên đĩa nhé!`,`May I have ${ro} mochi, please? Tap the mochi to put them on my plate!`));
   ft.innerHTML=`<button class="big" id="ok">${ic('ok')}${U('Mời Hana','Here you are')}</button>`;
   $('#ok').onclick=()=>{if(lock)return;const n=on.length;
    if(n==t){lock=true;snd.good();glow(t);if(a==1)done();tell(HANA,L(`A-ri-ga-tô! Cảm ơn bé! ${cap(vi)} là ${ch(t)}, đúng rồi!`,`Arigato! Thank you! ${cap(ro)} is ${en(t)}, that is right!`),1);
     ft.innerHTML=`<button class="big pk" id="nx">${U('Tiếp','Next')}${ic('go')}</button>`;$('#nx').onclick=()=>a<1?(snd.pop(2),ask()):next();return}
    snd.no();glow(t);shake($('.qpl'));
    tell(HANA,!n?L('Đĩa còn trống. Bé chạm vào bánh mochi để đặt lên đĩa nhé!','The plate is empty. Tap the mochi to put them on the plate!')
     :n<t?L(`Trên đĩa mới có ${ch(n)} cái. Bé đếm số gạch trên thẻ ${vi} rồi đặt thêm nhé!`,`There ${n==1?'is':'are'} only ${en(n)} on the plate. Count the strokes on the ${ro} card, then add more!`)
     :L(`Trên đĩa có ${ch(n)} cái, nhiều quá rồi. Bé đếm số gạch trên thẻ ${vi}, rồi chạm vào bánh trên đĩa để lấy bớt nhé!`,`There are ${en(n)} on the plate, and that is too many. Count the strokes on the ${ro} card, then tap a mochi on the plate to take it back!`))}};
  tell(HANA,L('Người Nhật đếm một, hai, ba là: i-chi, ni, san. Chữ số của Nhật dễ lắm: một gạch là một, hai gạch là hai, ba gạch là ba. Bé chạm vào từng thẻ để nghe nhé!','In Japan we count one, two, three like this: ichi, ni, san. The numbers are easy to read: one stroke is one, two strokes are two, three strokes are three. Tap each card to hear it!'));fit(1.5);
  ft.innerHTML=`<button class="big pk" id="nx">${U('Tiếp','Next')}${ic('go')}</button>`;$('#nx').onclick=()=>{snd.pop(2);ask()};
 }else{
  // Gấp hạc giấy: trước hết gấp đôi tờ giấy. Chỉ một nếp gấp chia tờ giấy thành hai nửa bằng nhau.
  // v: nếp chạy từ cạnh trên xuống cạnh dưới [x trên, x dưới]; h: từ cạnh trái sang cạnh phải [y trái, y phải]
  const good=any([['v',50,50],['h',50,50],['v',0,100]]),opts=mix([[good,1],...mix([['v',28,28],['h',72,72],['v',10,46],['h',56,88]]).slice(0,2).map(l=>[l,0])]);
  const paper=([t,p,q])=>{const A=t=='v'?`0,0 ${p},0 ${q},100 0,100`:`0,0 100,0 100,${q} 0,${p}`,Bp=t=='v'?`${p},0 100,0 100,100 ${q},100`:`0,${p} 100,${q} 100,100 0,100`,ln=t=='v'?[p,0,q,100]:[0,p,100,q];
   return`<svg viewBox="-6 -6 112 112" aria-hidden="true"><rect x="-2" y="2" width="104" height="104" rx="5" fill="#4a352622"/><polygon points="${A}" fill="#ffd9e4"/><polygon points="${Bp}" fill="#bfe6fb"/><rect width="100" height="100" rx="2" fill="none" stroke="#4a3526" stroke-width="3"/><path d="M${ln[0]} ${ln[1]}L${ln[2]} ${ln[3]}" stroke="#4a3526" stroke-width="3" stroke-dasharray="7 6" stroke-linecap="round"/></svg>`};
  st.innerHTML=`<div class="jqo">${opts.map(([l],k)=>`<button class="qpp" data-k="${k}" aria-label="${U('Tờ giấy','Paper')} ${k+1}">${paper(l)}</button>`).join('')}</div>`;ft.innerHTML='';
  tell(HANA,L('Mình gấp hạc giấy nhé! Trước hết phải gấp đôi tờ giấy, hai nửa bằng nhau. Bé chọn tờ có nếp gấp chia đôi đúng nhé!','Let us fold a paper crane! First we fold the paper in half, into two equal halves. Pick the paper whose fold line makes two equal halves!'));fit(1.5);
  let lock=false;$$('.qpp').forEach(b=>b.onclick=()=>{if(lock)return;const[,ok]=opts[+b.dataset.k];
   if(!ok){snd.no();shake(b);b.classList.add('out');return tell(HANA,L('Nếp gấp này chia tờ giấy thành một phần to và một phần nhỏ. Bé tìm tờ có hai nửa bằng nhau nhé!','This fold makes one big part and one small part. Find the paper with two equal halves!'))}
   lock=true;snd.good();b.classList.add('yes');$$('.qpp').forEach(x=>x!=b&&x.classList.add('out'));
   setTimeout(()=>{if(!b.isConnected)return;st.innerHTML=`<div class="qcr"><i>${ic('crane')}</i></div>`;fit(1.5);J.got.crane=true;done();tripSave();snd.win();confetti();
    tell(HANA,L('Đúng rồi! Hai nửa bằng nhau. Gấp thêm vài nếp nữa là thành con hạc giấy. Hana tặng bé nè!','That is right! Two equal halves. A few more folds and it becomes a paper crane. This one is for you!'),1);nx(U('Xong','Done'))},calmNow()?200:800)});
 }
}

/* Giao bánh: Hana đặt bánh quy, bé xếp đủ vào hộp mười ô, rồi nhận tiền yên (mỗi bánh 10 yên, đếm cách mười). Một chuyến tốn một mẻ bột như mọi lần làm bánh. */
function giao(){
 if(!Shop.ready())return hetBot(giao,nhat);
 cur=null;const J=JP(),F=S.fin,nb=Shop.batch();
 // Chuyến đầu 3 đến 5 cái; hai chuyến sau 6 đến 10 cái; từ chuyến thứ tư, chuyến lẻ có hai loại bánh (gộp lại không quá 10)
 const two=J.del>=3&&J.del%2==1,a=J.del<1?rnd(3,5):two?rnd(2,6):rnd(6,10),b=two?rnd(2,Math.min(5,10-a)):0,n=a+b;
 const kind=Array.from({length:12},(_,i)=>!two||i<6?1:0),box=[];let lock=false;   // 1: bánh sô-cô-la, 0: bánh dâu
 const KV=['bánh dâu','bánh sô-cô-la'],KE=['strawberry','chocolate'],coV=k=>k?`đang có ${ch(k)} cái`:'chưa có cái nào',coE=k=>k?`has ${en(k)}`:'has none yet';
 frame(2,0,nhat);$('.play').classList.add('trp','jpl');
 $('.stage').innerHTML=`<div class="gb"><div class="gbl"><div class="card gbo"><h3>${U('Hana đặt','Hana’s order')}</h3><div class="gor"><span class="gon"><b>${a}</b>${cookie(1)}</span>${two?`<span class="gon"><b>${b}</b>${cookie(0)}</span>`:''}</div></div>
<div class="card gbt"><h3>${U('Khay bánh quy của tiệm','Our cookie tray')}</h3><div class="gtr" id="tray"></div><p class="gbf">${rep(nb,()=>ic('sack'))}<span>${U(`Làm từ ${nb} túi bột`,`Made from ${nb} ${nb>1?'bags':'bag'} of flour`)}</span></p></div></div>
<div class="card gbx" id="gbx"><h3>${U('Hộp bánh','Cookie box')}</h3><div class="jten" id="box"></div></div></div>`;
 const draw=()=>{$('#tray').innerHTML=kind.map((k,i)=>box.includes(i)?'<span class="jck e"></span>':`<button class="jck" data-i="${i}" aria-label="${U(`Xếp ${KV[k]} vào hộp`,`Put the ${KE[k]} cookie in the box`)}">${cookie(k)}</button>`).join('');
  $('#box').innerHTML=rep(10,s=>box[s]==null?'<span class="sl"></span>':`<button class="sl f" data-s="${s}" aria-label="${U(`Lấy ${KV[kind[box[s]]]} ra khỏi hộp`,`Take the ${KE[kind[box[s]]]} cookie out`)}">${cookie(kind[box[s]])}</button>`);
  $$('#tray button').forEach(x=>x.onclick=()=>{if(lock)return;if(box.length>=10){snd.no();shake($('#gbx'));return tell(HANA,L('Hộp đầy mười ô rồi. Bé chạm vào bánh trong hộp để lấy bớt ra nhé!','The box is full with ten. Tap a cookie in the box to take it out!'))}box.push(+x.dataset.i);snd.pop(box.length);draw();say(num(box.length),true)});
  $$('#box button').forEach(x=>x.onclick=()=>{if(lock)return;box.splice(+x.dataset.s,1);snd.back();draw();say(num(box.length),true)})};
 draw();
 tell(HANA,two?L(`Hana muốn đặt ${ch(a)} bánh sô-cô-la và ${ch(b)} bánh dâu. Bé chạm vào bánh trong khay để xếp đủ cả hai loại vào hộp nhé!`,`I would like ${en(a)} chocolate cookies and ${en(b)} strawberry cookies. Tap the cookies on the tray to put both kinds in the box!`)
  :L(`Hana muốn đặt ${ch(n)} cái bánh quy của tiệm bé. Bé chạm vào bánh trong khay để xếp vào hộp nhé!`,`I would like ${E(n,'cookie')} from your bakery. Tap the cookies on the tray to put them in the box!`));fit(1.4);
 $('.foot').innerHTML=`<button class="big pk" id="ok">${U('Giao bánh','Deliver')}${ic('go')}</button>`;
 $('#ok').onclick=()=>{if(lock)return;const m=box.length,ca=box.filter(i=>kind[i]==1).length,cb=m-ca;
  if(ca==a&&cb==b){lock=true;snd.good();hush();
   // Giao xong mới trừ bột: đồ mua trước thì dùng trước, như lúc bán bánh
   F.stock=Math.max(0,F.stock-nb);if(F.buy)F.buy.flour=Math.max(0,(F.buy.flour||0)-nb);Shop.touch();return traYen(a,b)}
  snd.no();shake($('#gbx'));
  tell(HANA,!m?L('Hộp còn trống. Bé chạm vào bánh trong khay để xếp vào hộp nhé!','The box is empty. Tap the cookies on the tray to put them in the box!')
   :!two?(m<n?L(`Trong hộp mới có ${ch(m)} cái. Hana đặt ${ch(n)} cái. Bé xếp thêm nhé!`,`There ${m==1?'is':'are'} only ${en(m)} in the box. I ordered ${en(n)}. Please add more!`)
    :L(`Trong hộp có ${ch(m)} cái, nhiều hơn Hana đặt rồi. Hana đặt ${ch(n)} cái thôi. Bé chạm vào bánh trong hộp để lấy bớt ra nhé!`,`There are ${en(m)} in the box, and that is more than I ordered. I ordered ${en(n)}. Tap a cookie in the box to take it out!`))
   :ca!=a?L(`Hana đặt ${ch(a)} bánh sô-cô-la, trong hộp ${coV(ca)}. Bé ${ca<a?'xếp thêm':'lấy bớt ra'} nhé!`,`I ordered ${en(a)} chocolate cookies, and the box ${coE(ca)}. Please ${ca<a?'add more':'take some out'}!`)
   :L(`Hana đặt ${ch(b)} bánh dâu, trong hộp ${coV(cb)}. Bé ${cb<b?'xếp thêm':'lấy bớt ra'} nhé!`,`I ordered ${en(b)} strawberry cookies, and the box ${coE(cb)}. Please ${cb<b?'add more':'take some out'}!`))}}
// Hana trả tiền: mỗi bánh một đồng 10 yên. Bé chạm vào từng đồng để nghe đếm cách mười, rồi chọn tất cả bao nhiêu yên.
function traYen(a,b){
 const J=JP(),n=a+b,ans=10*n,ck=[...Array(a).fill(1),...Array(b).fill(0)];
 frame(2,1,nhat);$('.play').classList.add('trp','jpl');
 // Bánh đã giao thì tiền yên vào ví ngay, để bé rời màn giữa chừng cũng không mất
 J.yen=Math.min(990,J.yen+ans);J.del++;tripSave();let paid=false;
 $('.stage').innerHTML=`<div class="gp"><div class="gph"><div class="gpf">${pal(HANA,1)}</div>${jpWord('ありがとう','Arigato','Cảm ơn','Thank you')}</div>
<div class="card gpc"><h3>${U('Mỗi bánh 10 yên','10 yen for each cookie')}</h3><div class="gpr">${ck.map((k,i)=>`<span class="pp"><i>${cookie(k)}</i><button class="yb" data-i="${i}" aria-label="${U(`Đồng 10 yên thứ ${i+1}`,`10 yen coin number ${i+1}`)}">${yenCoin(10,40)}</button></span>`).join('')}</div></div></div>`;
 const coins=$$('.yb'),mark=k=>coins.forEach((c,i)=>c.classList.toggle("lit",i<=k));
 coins.forEach((c,i)=>c.onclick=()=>{snd.pop(i);mark(i);say(ynum(10*(i+1)),true)});
 const tens=async()=>{for(let i=0;i<coins.length;i++){if(!coins[i].isConnected)return;mark(i);snd.pop(i);say(ynum(10*(i+1)),true);await wait(680)}};
 tell(HANA,L(`A-ri-ga-tô! Cảm ơn bé! Mỗi cái bánh Hana trả một đồng mười yên. Bé chạm vào từng đồng để đếm, rồi chọn xem tất cả là bao nhiêu yên nhé!`,`Arigato! Thank you! I pay one ten yen coin for each cookie. Tap the coins to count them, then pick how many yen that makes!`),1);fit(1.4);
 const lo=any([ans-20,ans-10,ans].filter(v=>v>=10)),set=[lo,lo+10,lo+20],ft=$('.foot');
 ft.innerHTML=`<div class="opts">${set.map(v=>`<button class="opt yo" data-v="${v}">${v}<small>${U('yên','yen')}</small></button>`).join('')}</div>`;
 $$('.yo').forEach(o=>o.onclick=()=>{if(paid)return;
  if(+o.dataset.v!=ans){o.classList.add('out');snd.no();tell(HANA,L('Chưa đúng rồi. Mình cùng đếm từng đồng nhé: mười, hai mươi, ba mươi…','Not quite. Let us count the coins together: ten, twenty, thirty…'));return setTimeout(tens,calmNow()?300:2600)}
  o.classList.add('yes');paid=true;mark(n-1);snd.good();confetti();
  tell(HANA,L(`Đúng rồi! ${cap(ch(n))} cái bánh, mỗi cái mười yên, là ${yv(ans)}. Bé có ${yv(J.yen)} rồi!`,`That is right! ${cap(E(n,'cookie'))} at ten yen each makes ${ye(ans)}. You have ${ye(J.yen)} now!`),1);
  $('.gpc').insertAdjacentHTML('beforeend',`<div class="eq">10 × ${n} = ${ans}</div>`);fit(1.4);ft.innerHTML=`<button class="big wt" id="mo">${U('Giao nữa','Deliver again')}</button><button class="big pk" id="nx">${U('Xong','Done')}${ic('go')}</button>`;
  $('#mo').onclick=()=>{snd.pop(2);hush();giao()};$('#nx').onclick=()=>{snd.pop(2);hush();nhat()}})}

/* Mua sắm: quầy quà Nhật Bản. Bé chọn món, rồi chạm từng đồng yên để trả vừa đúng giá. Trả thiếu hay trả dư thì Hana nhắc, bé lấy lại được. */
function mua(pick){
 cur=null;const J=JP();frame(1,0,nhat);$('.play').classList.add('trp','jpl');let sel=pick?GIFTS.find(g=>g.k==pick):null;
 const draw=()=>{$('.stage').innerHTML=`<div class="ms"><div class="msg">${GIFTS.map(g=>`<button class="mg ${J.got[g.k]?'has':''}${sel==g?' on':''}" data-k="${g.k}" aria-label="${cap(U(g.u[0],g.u[1]))}, ${g.c} ${U('yên','yen')}${J.got[g.k]?U(', bé đã có',', you have it'):''}"><i>${ic(g.k)}</i><b>${cap(U(g.u[0],g.u[1]))}</b>${J.got[g.k]?`<em>${ic('ok')}${U('Đã có','Yours')}</em>`:ytag(g.c)}</button>`).join('')}</div>
<div class="card jpy"><h3>${U('Tiền yên của bé','Your yen')}</h3><div class="yl${yenSplit(J.yen).length>10?' pile':''}">${coinsHtml(J.yen,36)}</div><p class="tot"><b>${J.yen}</b> ${U('yên','yen')}</p></div></div>`;
  $$('.mg').forEach(x=>x.onclick=()=>choose_(GIFTS.find(g=>g.k==x.dataset.k),x));fit(1.3)};
 // Thiếu tiền yên thì có hai cách: đổi tiền Việt ở máy đổi tiền (khi bé có tiền Việt), hoặc đi giao bánh
 const foot=()=>{const ok=sel&&!J.got[sel.k]&&J.yen>=sel.c,need=sel&&!J.got[sel.k]&&J.yen<sel.c,ex=need&&S.fin.money>0;
  $('.foot').innerHTML=`<button class="big wt" id="bk">${U('Về','Back')}</button>${ok?`<button class="big pk" id="by">${U('Mua món này','Buy this')}${ic('go')}</button>`:ex?`<button class="big pk" id="dx">${U('Đổi tiền','Change money')}</button><button class="big pk" id="dg">${U('Giao bánh','Deliver')}</button>`:need?`<button class="big pk" id="dg">${U('Đi giao bánh','Go deliver')}${ic('go')}</button>`:''}`;
  $('#bk').onclick=()=>{snd.pop(1);hush();nhat()};if(ok)$('#by').onclick=()=>{snd.pop(2);hush();traMua(sel)};if(need)$('#dg').onclick=()=>{snd.pop(2);hush();giao()};if(ex)$('#dx').onclick=()=>{snd.pop(2);hush();doi({gift:sel})}};
 const choose_=(g,el)=>{sel=g;draw();foot();const[v,e]=g.u;
  if(J.got[g.k]){snd.back();return tell(HANA,L(`Bé có ${v} rồi. ${g.say[0]}`,`You already have the ${e}. ${g.say[1]}`))}
  if(J.yen<g.c){snd.no();shake($('.jpy'));return tell(HANA,L(`${cap(v)}, ${yv(g.c)}. ${J.yen?`Bé có ${yv(J.yen)}, còn thiếu ${yv(g.c-J.yen)}`:'Bé chưa có tiền yên'}. ${S.fin.money>0?'Bé đổi tiền ở máy đổi tiền, hoặc giao bánh cho Hana để có thêm tiền yên nhé!':'Giao bánh cho Hana để có thêm tiền yên nhé!'}`,`The ${e} is ${ye(g.c)}. ${J.yen?`You have ${ye(J.yen)}, so you need ${ye(g.c-J.yen)} more`:'You have no yen yet'}. ${S.fin.money>0?'Change money at the machine, or deliver cookies to earn more yen!':'Deliver cookies to earn more yen!'}`))}
  snd.pop(3);tell(HANA,L(`${cap(v)}, ${yv(g.c)}. ${g.say[0]}`,`The ${e} is ${ye(g.c)}. ${g.say[1]}`))};
 draw();foot();
 if(!sel)tell(HANA,GIFTS.every(g=>J.got[g.k])?L('Bé mua đủ bốn món quà rồi! Giỏi quá!','You have bought all four gifts! Well done!'):L('Đây là quầy quà Nhật Bản. Bé chạm vào món bé thích để nghe kể nhé!','This is the Japanese gift stall. Tap a gift you like to hear about it!'))}
// Trả tiền yên vừa đúng giá: chạm đồng tiền trong ví để đưa, chạm đồng đã đưa để lấy lại
function traMua(g){
 const J=JP(),wl=yenSplit(J.yen),gv=[],[v,e]=g.u,sum=()=>gv.reduce((x,y)=>x+y,0);let lock=false;
 frame(1,0,()=>mua(g.k));$('.play').classList.add('trp','jpl');
 $('.stage').innerHTML=`<div class="mp"><div class="card mpi"><i>${ic(g.k)}</i><b>${cap(U(v,e))}</b>${ytag(g.c)}</div>
<div class="mpw"><div class="card mpg" id="gvc"><h3>${U('Bé trả','You pay')}</h3><div class="yl" id="gv"></div><p class="tot"><b id="gs">0</b> ${U('yên','yen')}</p></div><div class="card jpy"><h3>${U('Tiền yên của bé','Your yen')}</h3><div class="yl" id="wl"></div></div></div></div>`;
 const draw=()=>{$('#gv').innerHTML=gv.map((c,i)=>`<button class="yb" data-i="${i}" aria-label="${U(`Lấy lại đồng ${c} yên`,`Take back the ${c} yen coin`)}">${yenCoin(c,c>10?48:44)}</button>`).join('')||`<span class="hintt">${U('Chạm đồng tiền để trả','Tap a coin to pay')}</span>`;
  $('#wl').innerHTML=wl.map((c,i)=>`<button class="yb" data-i="${i}" aria-label="${U(`Đưa đồng ${c} yên`,`Pay with the ${c} yen coin`)}">${yenCoin(c,c>10?48:44)}</button>`).join('')||`<span class="hintt">${U('Bé đưa hết tiền rồi','All your coins are out')}</span>`;
  $('#gs').textContent=sum();
  $$('#wl button').forEach(x=>x.onclick=()=>{if(lock)return;gv.push(...wl.splice(+x.dataset.i,1));snd.pop(gv.length);draw();say(ynum(sum()),true)});
  $$('#gv button').forEach(x=>x.onclick=()=>{if(lock)return;wl.push(...gv.splice(+x.dataset.i,1));wl.sort((p,q)=>q-p);snd.back();draw();say(ynum(sum()),true)})};
 draw();fit(1.4);
 tell(HANA,L(`${cap(v)} giá ${yv(g.c)}. Bé chạm vào từng đồng tiền để trả cho vừa đủ ${yv(g.c)} nhé!`,`The ${e} costs ${ye(g.c)}. Tap your coins one by one to pay exactly ${ye(g.c)}!`));
 $('.foot').innerHTML=`<button class="big wt" id="bk">${U('Chọn món khác','Pick another')}</button><button class="big pk" id="ok">${U('Trả tiền','Pay')}${ic('go')}</button>`;
 $('#bk').onclick=()=>{snd.pop(1);hush();mua(g.k)};
 $('#ok').onclick=()=>{if(lock)return;const s=sum();
  if(s==g.c){lock=true;J.yen-=g.c;J.got[g.k]=true;tripSave();snd.win();confetti();$('#gvc').classList.add('paid');
   tell(HANA,L(`A-ri-ga-tô! Vừa đủ ${yv(g.c)}. ${cap(v)} là của bé rồi! ${J.yen?`Bé còn ${yv(J.yen)}.`:'Bé tiêu vừa hết tiền yên.'}`,`Arigato! Exactly ${ye(g.c)}. The ${e} is yours! ${J.yen?`You have ${ye(J.yen)} left.`:'You have spent all your yen.'}`),1);
   $('.foot').innerHTML=`<button class="big wt" id="mo">${U('Mua nữa','Buy more')}</button><button class="big pk" id="nx">${U('Xong','Done')}${ic('go')}</button>`;
   $('#mo').onclick=()=>{snd.pop(2);hush();mua()};$('#nx').onclick=()=>{snd.pop(2);hush();nhat()};return}
  snd.no();shake($('#gvc'));
  tell(HANA,!s?L('Bé chạm vào đồng tiền trong ví để trả nhé!','Tap a coin in your purse to pay!')
   :s<g.c?L(`Bé đưa ${yv(s)}, còn thiếu ${yv(g.c-s)} nữa mới đủ ${yv(g.c)}. Bé đưa thêm nhé!`,`You gave ${ye(s)}. We need ${ye(g.c-s)} more to make ${ye(g.c)}. Please add more!`)
   :L(`Bé đưa ${yv(s)}, dư ${yv(s-g.c)} rồi. ${cap(v)} giá ${yv(g.c)} thôi. Bé chạm vào đồng tiền đã đưa để lấy bớt lại nhé!`,`You gave ${ye(s)}, and that is ${ye(s-g.c)} too much. The ${e} costs ${ye(g.c)}. Tap a coin you gave to take it back!`))}}
