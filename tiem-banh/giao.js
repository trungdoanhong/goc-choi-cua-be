/* Đi giao bánh trong làng: bạn Thỏ đạp xe ba bánh đi giao, bé nhìn bản đồ rồi chỉ đường.
   Bản đồ là một lưới 5 x 5 ô. Đường là các ô lát gạch; tiệm và nhà các bạn nằm cạnh đường, ô đường trước cửa nhà là chỗ giao bánh.
   Bé chỉ đường bằng ba nút Rẽ trái, Đi thẳng, Rẽ phải (trái phải tính theo tay của Thỏ: găng hồng là tay trái, găng xanh là tay phải).
   Đi thẳng là đi một ô và đếm thêm một. Bấm rẽ về phía không có đường thì xe không quay, Thỏ nói vì sao: không bao giờ lạc, không có ngõ cụt.
   Bốn màn: 1) đếm ô: đường có một chỗ rẽ, vừa đi vừa đếm; 2) rẽ trái, rẽ phải: đếm trước rồi chỉ đường qua hai ba chỗ rẽ, đường về dài bằng đường đi;
   3) đường nào ngắn hơn: hai đường vòng quanh ao, đếm từng đường rồi so; 4) giao hai nhà: hai chặng, gộp số ô.
   Mỗi chuyến tốn một mẻ bột như mọi lần làm bánh, bạn trả hai nghìn mỗi cái bánh, tính là một lần bán (donTinh ở dat.js).
   Tiến độ: S.done['0-1'] tới S.done['0-4'] (khoá hợp lệ với Store.merge và mang.js; Đông khách bỏ qua vì không có trạm 0).
   Tên trong file này bắt đầu bằng gj, lớp CSS bằng .gj (giao.css). Lời chỉ dẫn là của bạn Thỏ; lời đặt và lời cảm ơn là của bạn khách. */
const GJ_S=0,GJ_THO=0,GJ_N=5;
const GJ_TEN=[['Đếm ô: vừa đi vừa đếm','Rẽ trái, rẽ phải: đường về dài bằng đường đi','Đường nào ngắn hơn: đếm rồi so','Giao hai nhà: gộp số ô của hai chặng'],['Counting squares along the way','Turning left and right; the way back is as long as the way there','Which road is shorter: count, then compare','Two houses: adding the squares of two legs']];
const gjOpen=()=>S.all||!!S.done['4-2'];
const gjPip=()=>[1,2,3,4].filter(l=>S.done[GJ_S+'-'+l]).length;
// Hướng trên màn hình: 0 lên, 1 sang phải, 2 xuống, 3 sang trái
const GJ_DX=[0,1,0,-1],GJ_DY=[-1,0,1,0];
// Bản đồ của từng màn, mỗi hàng năm ô: S ô xuất phát (trước cửa tiệm), B tiệm, # đường, 1 và 2 ô trước cửa nhà, a và b nhà, . cỏ.
// Màn 1, 2, 4: một con đường (màn 4 đi qua cửa nhà thứ nhất rồi tới nhà thứ hai). Màn 3: đường vòng quanh ao, hai lối tới cùng một nhà.
const GJ_MAP=[
 ['.....|a1#..|..#..|..S..|..B..','...a.|.##1.|.#...|.S...|.B...','.....|.##1a|.#...|.#...|BS...','.....|.....|a1##.|...#.|...SB','a....|1##..|..#..|..#..|..SB.'],
 ['.....|###..|#.#..|S.1a.|B....','.a1..|..#..|..###|....#|...BS','.....|.....|###..|#.##1|SB..a','.....|..###|..#.#|a1#.#|...BS','.....|...1a|...#.|.###.|BS...'],
 ['.a...|.1##.|.#.#.|.#S#.|..B..','..a..|.#1##|.#..#|.#S##|..B..','....a|.###1|.#..#|.#S##|..B..','.a...|#1###|#...#|##S##|..B..','a....|1####|#...#|##S##|..B..'],
 ['...b.|###2.|1a...|#....|SB...','...b2|....#|..#1#|..#a.|.BS..','b2###|....#|...a1|....#|...BS','...2b|...#.|##1#.|#.a..|SB...','.....|###2b|#....|1##..|a.SB.']
];
const GJ_MAI=[['#ff7fa8','#e2557f','#ffd9e6'],['#5fbdf2','#2f97dd','#d5ebff']];   // mái nhà, mặt tối của mái, màu ô trước cửa
const GJ_DG=[['đường hoa vàng','đường hoa tím'],['yellow flower road','purple flower road']];   // nhãn đọc cho hai nút chọn đường ở màn 3
const gjNha=f=>L('nhà bạn '+PALS[f][0],PALS_EN[f]+'’s house');
const gjO2=()=>U('ô','squares');

// Đọc một bản đồ. lat: lật trái phải (trái đổi thành phải). Trả về: at(x,y) kí tự của ô, la(x,y) ô đó có phải đường không,
// S0 ô xuất phát, B tiệm, d0 hướng xe lúc đầu, vong (đường vòng), chang (các chặng: mỗi chặng là dãy ô theo thứ tự đi), nha, ao, cay
function gjDoc(s,lat,hat=0){
 const G=s.split('|').map(r=>lat?[...r].reverse().join(''):r),at=(x,y)=>G[y]?.[x]||'.',la=(x,y)=>'S#12'.includes(at(x,y));
 const tim=c=>{for(let y=0;y<GJ_N;y++){const x=G[y].indexOf(c);if(x>=0)return[x,y]}return null};
 const nhay=(p,d)=>[p[0]+GJ_DX[d],p[1]+GJ_DY[d]],canh=p=>[0,1,2,3].filter(d=>la(...nhay(p,d)));
 const S0=tim('S'),B=tim('B'),vong=canh(S0).length>1,d0=vong?[0,1,2,3].find(d=>nhay(B,d)+''==S0+''):canh(S0)[0];
 // đi từ ô xuất phát theo hướng d, tới ô cửa c thì dừng (hoặc tới hết đường)
 const di=(d,c)=>{const o=[];let p=S0;for(let i=0;i<30;i++){p=nhay(p,d);o.push(p);if(at(...p)==c)break;const n=canh(p).filter(e=>e!=(d+2)%4);if(!n.length)break;d=n[0]}return o};
 let chang;
 if(vong)chang=[di((d0+3)%4,'1'),di((d0+1)%4,'1')];           // lối bên tay trái, lối bên tay phải
 else{const c=di(d0,tim('2')?'2':'1'),k=c.findIndex(p=>at(...p)=='1');chang=k<c.length-1?[c.slice(0,k+1),c.slice(k+1)]:[c]}
 const o={at,la,S0,B,d0,vong,chang,nha:[],ao:[],cay:[]};
 [['1','a'],['2','b']].forEach(([c,h])=>{const cua=tim(c);if(cua)o.nha.push({cua,o:tim(h)})});
 let x0=9,x1=-1,y0=9,y1=-1;
 for(let y=0;y<GJ_N;y++)for(let x=0;x<GJ_N;x++)if(la(x,y)){x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y)}
 for(let y=0;y<GJ_N;y++)for(let x=0;x<GJ_N;x++){if(at(x,y)!='.')continue;
  if(vong&&x>x0&&x<x1&&y>y0&&y<y1){o.ao.push([x,y]);continue}
  const h=(x*7+y*13+hat*5+(lat?3:0))%10;if(h<3)o.cay.push([x,y,0]);else if(h<5)o.cay.push([x,y,1]);else if(h<6)o.cay.push([x,y,2])}
 return o;
}
// Một chuyến giao bánh. ep: ép sẵn vài thứ (bài thử): map (bản đồ số mấy), lat, so, fr, mau
function gjChuyen(lv,ep){
 const r=(k,a)=>deal('gj'+lv+k,a),i=ep?.map??r('m',[0,1,2,3,4]),lat=ep?.lat??r('l',[0,1]),m=gjDoc(GJ_MAP[lv-1][i],lat,i);
 return{lv,m,ban:i,lat,fr:mix([1,2,3,4,5,6,7,8]).slice(0,2),so:lv==4?r('b',[4,5,6]):r('b',[2,3,4]),mau:r('c',[0,1]),bad:0,xe:{p:m.S0,d:m.d0,ang:m.d0*90},...ep};
}

// Hình vẽ: ô gạch, bông hoa đánh dấu đường, nhà, tiệm, xe ba bánh của Thỏ nhìn từ trên xuống (đầu xe quay lên)
const GJ_O='<svg viewBox="0 0 10 10" aria-hidden="true"><rect x="1" y="1" width="8" height="8" rx="2.2" fill="#fff6d8" stroke="#d2a658" stroke-width="1.1"/></svg>';
const gjHoaG=k=>`${rep(5,i=>`<circle cx="${(2.5*Math.sin(i*1.2566)).toFixed(2)}" cy="${(-2.5*Math.cos(i*1.2566)).toFixed(2)}" r="2" fill="${k?'#b06cf0':'#ffc400'}"/>`)}<circle r="1.6" fill="${k?'#ffe27a':'#fffbe0'}"/>`;
const gjHoa=k=>`<svg class="gjhoa" viewBox="-5 -5 10 10" aria-hidden="true">${gjHoaG(k)}</svg>`;
const gjNhaSvg=k=>`<svg viewBox="0 0 40 40" aria-hidden="true"><ellipse cx="20" cy="36.500" rx="16" ry="2.600" fill="#0000001f"/><path d="M7 20H33V36H7Z" fill="#fff6dc"/><path d="M24 20H33V36H24Z" fill="#f1dcae"/><path d="M3 21L20 5 37 21Z" fill="${GJ_MAI[k][0]}"/><path d="M20 5L37 21H27Z" fill="${GJ_MAI[k][1]}"/><rect x="11" y="25" width="8" height="11" rx="2" fill="#a66d37"/><circle cx="17" cy="31" r="1" fill="#ffd648"/><rect x="23" y="25" width="7" height="6" rx="1.400" fill="#bfe8ff" stroke="#fffdf4" stroke-width="1.200"/></svg>`;
const GJ_TIEM='<svg viewBox="0 0 40 40" aria-hidden="true"><ellipse cx="20" cy="36.500" rx="17" ry="2.600" fill="#0000001f"/><rect x="5" y="12" width="30" height="24" rx="2" fill="#fff6dc"/><path d="M26 12H35V36H26Z" fill="#f1dcae"/><path d="M3 12H37L35 21H5Z" fill="#ff7fa8"/><path d="M10 12h6.500l-.6 9h-6.200zM23.500 12H30l.7 9h-6.400z" fill="#fffdf4"/><rect x="9" y="25" width="8" height="11" rx="1.600" fill="#a66d37"/><rect x="20" y="25" width="11" height="7" rx="1.400" fill="#bfe8ff" stroke="#fffdf4" stroke-width="1.200"/><circle cx="20" cy="7" r="5.600" fill="#ffd648" stroke="#4a3526" stroke-width="1.300"/><path d="M16.800 7.600h6.400l-.9 2.600h-4.600z" fill="#df9e57"/><path d="M16.600 7.400a3.400 3 0 0 1 6.800 0z" fill="#ff7fa8"/><circle cx="20" cy="3.900" r=".9" fill="#e2334d"/></svg>';
const GJ_XE='<svg viewBox="-20 -20 40 40" aria-hidden="true"><rect x="-2.200" y="-18.500" width="4.400" height="8" rx="2" fill="#4a3526"/><rect x="-14" y="5" width="4.400" height="9.500" rx="2" fill="#4a3526"/><rect x="9.600" y="5" width="4.400" height="9.500" rx="2" fill="#4a3526"/><path d="M0-12V-7" stroke="#8a6a4f" stroke-width="2.400" stroke-linecap="round"/><rect x="-9.500" y="3.500" width="19" height="13" rx="3" fill="#fffdf4" stroke="#4a3526" stroke-width="1.300"/><path d="M0 4.200V15.800M-8.800 10H8.800" stroke="#ff7fa8" stroke-width="2.400"/><circle cy="10" r="2.300" fill="#f55f8a"/><rect x="-6.500" y="-6" width="13" height="11" rx="5" fill="#8fd0ff" stroke="#4a3526" stroke-width="1.100"/><path d="M-10.500-8.500H10.500" stroke="#4a3526" stroke-width="2.400" stroke-linecap="round"/><path d="M-5-2.500L-10-8M5-2.500L10-8" stroke="#4a3526" stroke-width="3.800" stroke-linecap="round"/><path d="M-5-2.500L-10-8M5-2.500L10-8" stroke="#fff5ef" stroke-width="1.900" stroke-linecap="round"/><g stroke="#4a3526" stroke-width="1.100"><ellipse cx="-3.800" cy="3.200" rx="2.300" ry="5" transform="rotate(-16 -3.800 3.200)" fill="#fff5ef"/><ellipse cx="3.800" cy="3.200" rx="2.300" ry="5" transform="rotate(16 3.800 3.200)" fill="#fff5ef"/></g><ellipse cx="-3.900" cy="3.800" rx="1" ry="3.200" transform="rotate(-16 -3.900 3.800)" fill="#ffbfcc"/><ellipse cx="3.900" cy="3.800" rx="1" ry="3.200" transform="rotate(16 3.900 3.800)" fill="#ffbfcc"/><circle cy="-2.200" r="6.300" fill="#fff5ef" stroke="#4a3526" stroke-width="1.200"/><circle cx="-2.400" cy="-4.700" r=".95" fill="#4a3526"/><circle cx="2.400" cy="-4.700" r=".95" fill="#4a3526"/><ellipse cy="-7.200" rx="1.200" ry=".9" fill="#ff8fb0"/><circle cx="-10.500" cy="-8.500" r="3.300" fill="#ff5d8f" stroke="#4a3526" stroke-width="1.200"/><circle cx="10.500" cy="-8.500" r="3.300" fill="#2f97dd" stroke="#4a3526" stroke-width="1.200"/></svg>';
// Mũi tên trên ba nút chỉ đường: rẽ trái, đi thẳng, rẽ phải
const GJ_MUI=['<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M22 28V17a6 6 0 0 0-6-6H7M13 5L7 11l6 6" fill="none" stroke="#4a3526" stroke-width="4.200" stroke-linecap="round" stroke-linejoin="round"/></svg>','<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 28V6M8 13l8-8 8 8" fill="none" stroke="#4a3526" stroke-width="4.200" stroke-linecap="round" stroke-linejoin="round"/></svg>','<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M10 28V17a6 6 0 0 1 6-6h9M19 5l6 6-6 6" fill="none" stroke="#4a3526" stroke-width="4.200" stroke-linecap="round" stroke-linejoin="round"/></svg>'];
const GJ_CO='<g fill="#d6f5ab"><ellipse cx="9" cy="8" rx="6" ry="2.600"/><ellipse cx="38" cy="16" rx="7" ry="2.800"/><ellipse cx="17" cy="29" rx="6" ry="2.400"/><ellipse cx="41" cy="43" rx="6" ry="2.600"/><ellipse cx="8" cy="45" rx="5" ry="2.200"/></g>';
const GJ_CAY=['<ellipse cy="3.400" rx="2.700" ry=".9" fill="#0000001c"/><rect x="-.6" y=".8" width="1.200" height="2.800" rx=".5" fill="#a66d37"/><circle cy="-.8" r="3.100" fill="#5cc04a"/><path d="M0-3.900a3.100 3.100 0 0 1 0 6.200 4.600 4.600 0 0 0 0-6.200z" fill="#3fa238"/><circle cx="-1.100" cy="-1.800" r=".8" fill="#92e274"/>',
 '<g fill="#fffdf4"><circle cx="-2" cy="1.200" r="1"/><circle cx="1.700" cy="-1.500" r="1"/><circle cx="2.200" cy="2.200" r="1"/></g><g fill="#ff8fb0"><circle cx="-2" cy="1.200" r=".45"/><circle cx="1.700" cy="-1.500" r=".45"/><circle cx="2.200" cy="2.200" r=".45"/></g>',
 '<ellipse cy="2.600" rx="3" ry=".8" fill="#0000001c"/><ellipse cy=".8" rx="3.200" ry="2.200" fill="#6fcf5a"/><ellipse cx="1.100" cy="1.300" rx="1.800" ry="1.300" fill="#4fb244"/>'];

// Vẽ bản đồ: nền cỏ, ao, đường, ô gạch, hoa đánh dấu hai đường (màn 3) nằm trong một tấm SVG; nút từng ô đường, nhà, tiệm và xe nằm bên trên
function gjBanDo(cd){
 const{m,lv,fr,so}=cd,tam=v=>v*10+5,vt=p=>`style="--x:${p[0]};--y:${p[1]}"`;let dg='',nho='',gach='',o='',hoa='';
 for(let y=0;y<GJ_N;y++)for(let x=0;x<GJ_N;x++){if(!m.la(x,y))continue;const k=m.at(x,y);
  if(m.la(x+1,y))dg+=`M${tam(x)} ${tam(y)}H${tam(x+1)}`;if(m.la(x,y+1))dg+=`M${tam(x)} ${tam(y)}V${tam(y+1)}`;
  gach+=`<rect x="${x*10+1.9}" y="${y*10+1.9}" width="6.200" height="6.200" rx="1.600" fill="${k=='S'?'#ffe9a6':k=='1'?GJ_MAI[0][2]:k=='2'?GJ_MAI[1][2]:'#fff6d8'}" stroke="#e3c589" stroke-width=".35"/>`;
  o+=`<button class="gja gjo" data-c="${x},${y}" ${vt([x,y])} disabled aria-label="${U('Ô đường','Road square')}"></button>`}
 const loi=(a,b)=>{nho+=`M${tam(a[0])} ${tam(a[1])}L${tam(b[0])} ${tam(b[1])}`};loi(m.S0,m.B);m.nha.forEach(h=>loi(h.cua,h.o));
 if(lv==3)m.chang.forEach((c,i)=>c.slice(0,-1).forEach(([x,y])=>{const k=i?1-cd.mau:cd.mau;hoa+=`<g transform="translate(${x*10+2.1} ${y*10+2.1}) scale(.3)">${gjHoaG(k)}</g><g transform="translate(${x*10+7.9} ${y*10+7.9}) scale(.3)">${gjHoaG(k)}</g>`}));
 let ao='';if(m.ao.length){const xs=m.ao.map(p=>p[0]),ys=m.ao.map(p=>p[1]),x0=Math.min(...xs)*10+1.5,y0=Math.min(...ys)*10+1.5,w=(Math.max(...xs)-Math.min(...xs)+1)*10-3,h=(Math.max(...ys)-Math.min(...ys)+1)*10-3;
  ao=`<rect x="${x0}" y="${y0}" width="${w}" height="${h}" rx="3.300" fill="#7fcdfb" stroke="#b9e6ff" stroke-width=".9"/><path d="M${x0+1.6} ${y0+2.4}q1.300-1 2.600 0M${x0+w-4.6} ${y0+h-2}q1.300-1 2.600 0" fill="none" stroke="#fff" stroke-width=".5" stroke-linecap="round" opacity=".8"/><circle cx="${x0+w-2.4}" cy="${y0+2.3}" r="1" fill="#63c24f"/>`}
 const chip=(k,hinh,v)=>`<div class="gjc" data-k="${k}"><i>${hinh}</i><b>${v}</b><small>${gjO2()}</small></div>`;
 return`<div class="gjw gj${lv}"><div class="gji"><div class="card gjn">${fr.slice(0,lv==4?2:1).map(f=>`<i class="gjp">${pal(f,1)}</i>`).join('')}<span class="gjq" style="--c:${so>4?3:2}">${rep(so,j=>`<span class="tok">${cake(datCk(j))}</span>`)}</span></div>
<div class="gjcs${lv>2?' hai':''}">${lv==3?chip(0,gjHoa(0),'?')+chip(1,gjHoa(1),'?'):lv==4?chip(0,gjNhaSvg(0),0)+chip(2,gjNhaSvg(1),0):chip(0,GJ_O,0)}</div></div>
<div class="gjm" id="gm"><svg class="gjv" viewBox="0 0 50 50" aria-hidden="true"><rect width="50" height="50" rx="3.200" fill="#c6ee96"/>${GJ_CO}${ao}<g fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="${dg}" stroke="#d2a658" stroke-width="7.800"/><path d="${nho}" stroke="#d2a658" stroke-width="4"/><path d="${dg}" stroke="#f0d9a2" stroke-width="6.600"/><path d="${nho}" stroke="#f0d9a2" stroke-width="2.800"/></g>${gach}${hoa}${m.cay.map(([x,y,k])=>`<g transform="translate(${tam(x)} ${tam(y)})">${GJ_CAY[k]}</g>`).join('')}</svg>
${o}<div class="gja gjk" ${vt(m.B)}>${GJ_TIEM}</div>${m.nha.map((h,i)=>`<div class="gja gjh" data-h="${i}" ${vt(h.o)}>${gjNhaSvg(i)}<i class="gjf">${pal(fr[i],1)}</i></div>`).join('')}<div class="gja gjx" id="gx" style="--x:${cd.xe.p[0]};--y:${cd.xe.p[1]};--r:${cd.xe.ang}deg">${GJ_XE}</div></div></div>`;
}
const gjKhung=(cd,n)=>{frame(n,0,bakery);$('.play').classList.add('gj','gjd');return cd.R={stage:$('.stage'),foot:$('.foot'),miss(){cd.bad++}}};
const gjBuoc=i=>$$('.play .steps i').forEach((e,k)=>e.className=k<i?'on':k==i?'now':'');
const gjO=c=>$(`.gjo[data-c="${c}"]`);
// Số đếm trên một ô đường. k: màu của số (0 vàng, 1 tím, 2 xanh). them: giữ số đang có, ghi thêm số mới bên cạnh (ô trước cửa nhà ở màn 3)
const gjSo=(c,n,k=0,them=false)=>{const e=gjO(c);if(!e)return;const h=`<em data-k="${k}">${n}</em>`;if(them)e.insertAdjacentHTML('beforeend',h);else e.innerHTML=h;e.classList.toggle('hai',them)};
const gjXoaSo=()=>$$('.gjo').forEach(e=>{e.innerHTML='';e.classList.remove('hai')});
const gjChip=(k,n)=>{const c=$(`.gjc[data-k="${k}"] b`);if(c)c.textContent=n};
const gjXeDat=cd=>{const e=$('#gx'),x=cd.xe;if(!e)return;e.style.setProperty('--x',x.p[0]);e.style.setProperty('--y',x.p[1]);e.style.setProperty('--r',x.ang+'deg');$$('.gjo.xe').forEach(c=>c.classList.remove('xe'));gjO(x.p)?.classList.add('xe')};
const gjDen=(cd,i)=>$(`.gjh[data-h="${i}"]`)?.classList.add('den');
const gjDemLaiLoi=()=>L('Bé đếm lại các ô có số nhé! Số cuối cùng là số ô của cả đường.','Count the numbered squares again! The last number tells how many squares there are.');
const gjDemLai=dg=>setTimeout(()=>countUp(dg.map(c=>$('em',gjO(c))).filter(Boolean)),1300);

// Bé chạm từng ô của một đường theo thứ tự để đếm. Ô kế tiếp luôn sáng lên; chạm ô khác thì ô đó rung nhẹ, không tính là sai.
function gjDem(cd,dg,k,xong){
 const R=cd.R,o=dg.map(gjO);let i=0;R.foot.innerHTML='';gjChip(k,0);
 const sang=()=>o.forEach((e,j)=>{e.disabled=j<i;e.classList.toggle('sang',j==i)});
 o.forEach((e,j)=>{e.onclick=()=>{if(j!=i){snd.no();shake(e);return}
  i++;gjSo(dg[j],i,k,!!$('em',e));gjChip(k,i);snd.pop(i);say(num(i),true);sang();
  if(i==dg.length){o.forEach(x=>{x.disabled=true;x.onclick=null});setTimeout(()=>{if(R.stage.isConnected)xong(i)},W3.calm()?250:700)}}});
 sang();
}
let gjPhim=null;   // hàm nghe bàn phím của lượt chỉ đường đang chạy (mỗi lúc chỉ một)
// Bé chỉ đường cho xe. o: dich (ô phải tới), mau (màu số đếm và ô ghi số), goi (màn 1: nhắc ở chỗ rẽ, gợi ý ngay),
//    cam(ô) (lời nói nếu không được đi vào ô đó: lối dài ở màn 3), toi(n) (tới nơi sau n ô)
function gjLai(cd,o){
 const R=cd.R,m=cd.m,xe=cd.xe,who=GJ_THO,dan=Voice.last;let n=0,lock=false,sai=0,bam=0,nhac=false;   // bam: số lần bé đã bấm, để lời nhắc hẹn giờ không đè lên lời vừa nói
 R.foot.innerHTML=`<div class="gjb"><button class="big gjt tr" id="gl">${GJ_MUI[0]}<span>${U('Rẽ trái','Turn left')}</span></button><button class="big gjt th" id="gf">${GJ_MUI[1]}<span>${U('Đi thẳng','Go straight')}</span></button><button class="big gjt ph" id="gr">${GJ_MUI[2]}<span>${U('Rẽ phải','Turn right')}</span></button></div>`;
 fit(1.8);   // khung nút vừa đổi chiều cao: đo lại để bản đồ to hết mức (fit chỉ tự thu nhỏ, không tự to lại)
 gjChip(o.mau,0);
 const ke2=d=>{const c=[xe.p[0]+GJ_DX[d],xe.p[1]+GJ_DY[d]];return m.la(...c)?c:null};      // ô đường kề xe theo hướng d
 const di=d=>{const c=ke2(d);return c&&!o.cam?.(c)?c:null};                                // ô đó có đi vào được không
 const xoa=()=>$$('.gjt').forEach(e=>e.classList.remove('hint'));
 const goiY=()=>{xoa();$(di(xe.d)?'#gf':di((xe.d+3)%4)?'#gl':'#gr').classList.add('hint')};
 const hong=(loi,ngay)=>{bam++;sai++;cd.bad++;snd.no();shake($('#gx'));nhac=true;tell(who,loi);if(ngay||o.goi||sai>1)goiY()};
 // bé bấm đúng rồi thì khung lời trở về lời dặn chỉ đường (dan: câu vừa nói ngay trước khi lái), lặng lẽ, không đọc lại
 const traLoi=()=>{if(!nhac||!dan)return;nhac=false;hush();tell(who,dan,0,true)};
 const re=k=>{if(lock)return;const d=(xe.d+k+4)%4,c=ke2(d),bi=c&&o.cam?.(c);
  if(bi)return hong(bi);
  if(!c)return hong(di(xe.d)?L('Bên đó không có đường. Đường vẫn đi thẳng mà!','There is no road on that side. The road goes straight on!')
   :L(`Bên ${k<0?'trái':'phải'} của mình không có đường đâu. Bé nhìn găng tay của mình nhé: găng hồng là tay trái, găng xanh là tay phải.`,`There is no road on my ${k<0?'left':'right'}. Look at my mittens: pink is my left hand, and blue is my right hand.`));
  bam++;sai=0;xoa();traLoi();xe.d=d;xe.ang+=k*90;gjXeDat(cd);snd.pop(1);say(k<0?L('Rẽ trái','Turn left'):L('Rẽ phải','Turn right'),true)};
 const thang=()=>{if(lock)return;const c=ke2(xe.d),bi=c&&o.cam?.(c);
  if(bi)return hong(bi);
  if(!c)return hong(m.vong&&xe.p+''==m.S0+''?L('Phía trước là ao nước, không đi thẳng được. Mình phải rẽ thôi!','That is the pond ahead, so we cannot go straight. We have to turn!'):L('Phía trước hết đường rồi. Bé xem đường rẽ sang bên nào nhé!','The road ends ahead. Which way does the road turn?'));
  const b0=++bam;sai=0;xoa();traLoi();lock=true;xe.p=c;n++;gjXeDat(cd);gjSo(c,n,o.mau);gjChip(o.mau,n);snd.pop(n);say(num(n),true);
  setTimeout(()=>{if(!R.stage.isConnected)return;lock=false;
   if(c+''==o.dich+''){R.foot.innerHTML='';return o.toi(n)}
   // màn 1: tới chỗ rẽ thì nhắc, sau khi số đếm đã đọc xong; bé rẽ rồi thì thôi
   if(o.goi&&!di(xe.d))setTimeout(()=>{if(R.stage.isConnected&&bam==b0&&$('#gf')){nhac=true;tell(who,L('Tới chỗ rẽ rồi! Bé xem đường rẽ sang bên nào nhé!','Here is the turn! Which way does the road turn?'))}},W3.calm()?200:650)},W3.calm()?140:430)};
 $('#gl').onclick=()=>re(-1);$('#gr').onclick=()=>re(1);$('#gf').onclick=thang;
 // Máy có bàn phím: mũi tên trái, lên, phải cũng là ba nút này (trái phải vẫn tính theo tay của Thỏ)
 const phim=e=>{if(!R.stage.isConnected||!$('#gf'))return removeEventListener('keydown',phim);
  const k={ArrowLeft:-1,ArrowUp:0,ArrowRight:1}[e.key];if(k==null||e.repeat||e.defaultPrevented||e.ctrlKey||e.altKey||e.metaKey||$('.shade')||/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName||''))return;e.preventDefault();k?re(k):thang()};
 removeEventListener('keydown',gjPhim);gjPhim=phim;addEventListener('keydown',phim);
}
// Xe tự chạy về tiệm theo đường cũ. dem: vừa chạy vừa đếm từng ô cho bé nghe
async function gjVe(cd,dg,dem){
 const R=cd.R,xe=cd.xe,k=cd.dem=(cd.dem||0)+1,ds=[...dg.slice(0,-1).reverse(),cd.m.S0];await wait(dem?1300:450);
 for(let i=0;i<ds.length;i++){if(!R.stage.isConnected||cd.dem!=k)return;const c=ds[i],d=[0,1,2,3].find(e=>xe.p[0]+GJ_DX[e]==c[0]&&xe.p[1]+GJ_DY[e]==c[1]),t=((d-xe.d)%4+4)%4;
  xe.ang+=(t==3?-1:t)*90;xe.d=d;xe.p=c;gjXeDat(cd);if(dem){gjSo(c,i+1,2);gjChip(0,i+1);snd.pop(i+1);say(num(i+1),true)}await wait(dem?900:360)}
}
// Đếm tiếp từ số ô của chặng đầu (màn 4, sau khi bé chọn sai)
async function gjDemTiep(cd,dg,a){
 const R=cd.R,k=cd.dem=(cd.dem||0)+1;await wait(1300);
 for(let i=0;i<dg.length;i++){if(!R.stage.isConnected||cd.dem!=k)return;gjSo(dg[i],a+i+1,2);snd.pop(a+i+1);say(num(a+i+1),true);await wait(900)}
}
function gjStart(lv,ep){
 if(!S.fin.begun)return opening(()=>gjStart(lv,ep));
 if(!Shop.ready())return hetBot(()=>gjStart(lv,ep));
 hush();cur=null;gjDon(gjChuyen(lv,ep));
}
// Bạn nhờ mang bánh tới nhà: bản đồ hiện ra, nhà của bạn nhún nhảy
function gjDon(cd){
 const R=gjKhung(cd,cd.lv==1?3:4),{fr,so,lv}=cd,A=fr[0];
 R.stage.innerHTML=gjBanDo(cd);fit(1.8);$$('.gjh').forEach(e=>e.classList.add('moi'));
 tell(A,lv==4?L('Chào bé! Bé mang bánh tới nhà mình, rồi tới nhà bạn mình nữa nhé! Hai nhà đang nhún nhảy trên bản đồ đó.','Hello! Could you bring cakes to my house, and then to my friend’s house too? Our two houses are the ones bouncing on the map.')
  :L(`Chào bé! Bé mang giúp mình ${ch(so)} cái bánh tới nhà nhé! Nhà mình đang nhún nhảy trên bản đồ đó.`,`Hello! Could you bring ${E(so,'cake')} to my house, please? My house is the one bouncing on the map.`),1);
 R.foot.innerHTML=`<button class="big pk" id="nx">${U('Đi giao bánh','Go deliver')}${ic('go')}</button>`;
 $('#nx').onclick=()=>{snd.pop(2);$$('.gjh').forEach(e=>e.classList.remove('moi'));[gjMot,gjHai,gjBa,gjBon][lv-1](cd)};
}
// Lời bạn khách lúc nhận bánh và trả tiền
const gjTra=(cd,f,xong,nhan)=>datOk(f,L(`Bánh tới rồi, thơm quá! Mình gửi bé ${kv(DAT_GIA*cd.so)} cho ${ch(cd.so)} cái bánh. Cảm ơn bé và bạn Thỏ!`,`The cakes are here, and they smell lovely! Here is ${ke(DAT_GIA*cd.so)} for the ${E(cd.so,'cake')}. Thank you both!`),'',xong,nhan);
const gjDemTien=()=>U('Đếm tiền','Count the money');
// Màn 1: vừa đi vừa đếm, tới nơi thì hỏi đã đi mấy ô
function gjMot(cd){
 const{R,m,fr}=cd,A=fr[0],dg=m.chang[0],n=dg.length,who=GJ_THO;gjBuoc(1);
 tell(who,L(`Mình chở bánh tới ${gjNha(A)} nhé! Bé bấm Đi thẳng thì mình đi một ô. Tới chỗ rẽ, bé bấm Rẽ trái hoặc Rẽ phải.`,`I will take the cakes to ${gjNha(A)}! Press Go straight and I move one square. At a turn, press Turn left or Turn right.`));
 gjLai(cd,{dich:dg[n-1],goi:1,mau:0,toi:()=>{gjBuoc(2);gjDen(cd,0);
  tell(who,L('Tới nơi rồi! Từ tiệm tới đây, mình đã đi mấy ô? Bé đếm các ô có số nhé!','Here we are! How many squares did we go from the bakery? Count the numbered squares!'));
  gjChip(0,'?');
  choose(R,n,{near:2,min:2,unit:gjO2(),onNo:()=>{snd.no();tell(who,gjDemLaiLoi());gjDemLai(dg)},
   onYes:()=>{gjChip(0,n);datOk(who,L(`Đúng rồi! Từ tiệm tới đây, mình đã đi ${ch(n)} ô.`,`That’s right! We went ${E(n,'square')} from the bakery.`),'',()=>gjTra(cd,A,()=>gjXong(cd),gjDemTien()))}})}});
}
// Màn 2: đếm trước xem đường dài mấy ô, chỉ đường qua các chỗ rẽ, rồi nghĩ xem đường về dài mấy ô
function gjHai(cd){
 const{R,m,fr}=cd,A=fr[0],dg=m.chang[0],n=dg.length,who=GJ_THO;gjBuoc(1);
 tell(who,L('Trước khi đi, mình xem đường dài mấy ô nhé! Bé chạm từng ô đường, bắt đầu từ ô đang sáng ở cạnh tiệm.','Before we go, let us see how long the road is! Tap each square of the road, starting with the one lighting up next to the bakery.'));
 const ve=()=>{gjBuoc(3);let da=false;
  tell(who,L(`Giao xong rồi! Mình đạp xe về tiệm theo đúng đường cũ. Lúc đi là ${ch(n)} ô. Vậy đường về dài mấy ô?`,`All delivered! I will ride back to the bakery along the same road. It was ${E(n,'square')} on the way here. So how many squares is the way back?`));
  choose(R,n,{near:2,min:2,unit:gjO2(),onNo:()=>{snd.no();tell(who,L('Mình về theo đúng đường lúc nãy, không thêm không bớt ô nào. Mình đếm lại nhé!','I go back along the very same road, with no squares added or taken away. Let us count again!'));if(!da){da=true;gjVe(cd,dg,1)}},
   onYes:()=>{if(da){cd.dem++;cd.xe.p=m.S0;gjXeDat(cd)}else gjVe(cd,dg,0);
    datOk(who,L(`Đúng rồi! Đi theo đường cũ thì đường về dài bằng đường đi: cũng ${ch(n)} ô.`,`That’s right! Along the same road, the way back is as long as the way there: ${E(n,'square')} too.`),`${n} = ${n}`,()=>gjXong(cd),gjDemTien())}})};
 gjDem(cd,dg,0,()=>{
  tell(who,L('Đường từ tiệm tới nhà bạn dài mấy ô?','How many squares long is the road from the bakery to the house?'));gjChip(0,'?');
  choose(R,n,{near:2,min:2,unit:gjO2(),onNo:()=>{snd.no();tell(who,gjDemLaiLoi());gjDemLai(dg)},
   onYes:()=>{gjChip(0,n);datOk(who,L(`Đúng rồi! Đường từ tiệm tới nhà bạn dài ${ch(n)} ô.`,`That’s right! The road from the bakery to the house is ${E(n,'square')} long.`),'',()=>{gjBuoc(2);gjXoaSo();
    tell(who,L('Giờ bé chỉ đường cho mình nhé! Mình đeo găng hồng bên tay trái, găng xanh bên tay phải. Rẽ trái là rẽ về bên găng hồng.','Now show me the way! I wear a pink mitten on my left hand and a blue one on my right. Turning left means turning to the pink side.'));
    gjLai(cd,{dich:dg[n-1],mau:0,toi:()=>{gjDen(cd,0);gjTra(cd,A,ve)}})})}})});
}
// Màn 3: hai đường tới cùng một nhà. Đếm từng đường, so xem đường nào ngắn hơn, rồi đi đường ngắn.
// Đường đếm trước luôn là đường hoa vàng; đường nào ngắn hơn thì tuỳ bản đồ, nên câu so có hai kiểu viết sẵn nguyên câu.
function gjBa(cd){
 const{R,m,fr,mau}=cd,A=fr[0],who=GJ_THO,dgM=k=>m.chang[k?1-mau:mau],n=[dgM(0).length,dgM(1).length],ng=n[0]<n[1]?0:1,dai=1-ng,a=n[ng],b=n[dai];gjBuoc(1);
 tell(who,L('Có hai đường tới nhà bạn: đường hoa vàng và đường hoa tím. Bé chạm từng ô của đường hoa vàng để đếm nhé!','There are two roads to the house: the yellow flower road and the purple flower road. Tap each square of the yellow flower road to count it!'));
 const lai=()=>{gjBuoc(3);gjXoaSo();const dN=dgM(ng),dD=dgM(dai);
  tell(who,ng?L('Mình đi đường hoa tím nhé! Bé nhìn xem đường hoa tím ở bên tay trái hay tay phải của mình, rồi bấm nút rẽ.','Let us take the purple flower road! Is it on my left hand or my right hand? Press the turn button.')
   :L('Mình đi đường hoa vàng nhé! Bé nhìn xem đường hoa vàng ở bên tay trái hay tay phải của mình, rồi bấm nút rẽ.','Let us take the yellow flower road! Is it on my left hand or my right hand? Press the turn button.'));
  gjLai(cd,{dich:dN[dN.length-1],mau:ng,cam:c=>c+''!=dD[0]+''?null:ng?L('Bên đó là đường hoa vàng, dài hơn. Đường hoa tím ở bên kia cơ!','That way is the yellow flower road, which is longer. The purple flower road is on the other side!')
    :L('Bên đó là đường hoa tím, dài hơn. Đường hoa vàng ở bên kia cơ!','That way is the purple flower road, which is longer. The yellow flower road is on the other side!'),
   toi:()=>{gjDen(cd,0);gjTra(cd,A,()=>gjXong(cd),gjDemTien())}})};
 gjDem(cd,dgM(0),0,()=>{
  tell(who,L(`Đường hoa vàng dài ${ch(n[0])} ô. Giờ bé chạm từng ô của đường hoa tím nhé!`,`The yellow flower road is ${E(n[0],'square')} long. Now tap each square of the purple flower road!`));
  gjDem(cd,dgM(1),1,()=>{gjBuoc(2);
   tell(who,L(`Đường hoa tím dài ${ch(n[1])} ô. Vậy đường nào ngắn hơn? Bé chạm vào đường ngắn hơn nhé!`,`The purple flower road is ${E(n[1],'square')} long. So which road is shorter? Tap the shorter road!`));
   R.foot.innerHTML=`<div class="opts">${[0,1].map(k=>`<button class="opt gjso" data-k="${k}" aria-label="${U(GJ_DG[0][k],GJ_DG[1][k])}: ${n[k]} ${gjO2()}">${gjHoa(k)}${n[k]}<small>${gjO2()}</small></button>`).join('')}</div>`;
   $$('.gjso').forEach(x=>x.onclick=()=>{
    if(+x.dataset.k!=ng){x.classList.add('out');cd.bad++;snd.no();
     return tell(who,ng?L(`${ch(b)} nhiều hơn ${ch(a)}, nên đường hoa vàng dài hơn. Đường ngắn hơn là đường có ít ô hơn.`,`${en(b)} is more than ${en(a)}, so the yellow flower road is longer. The shorter road has fewer squares.`)
      :L(`${ch(b)} nhiều hơn ${ch(a)}, nên đường hoa tím dài hơn. Đường ngắn hơn là đường có ít ô hơn.`,`${en(b)} is more than ${en(a)}, so the purple flower road is longer. The shorter road has fewer squares.`))}
    $$('.gjso').forEach(y=>{y.onclick=null});x.classList.add('yes');
    datOk(who,ng?L(`Đúng rồi! ${ch(a)} ít hơn ${ch(b)}, nên đường hoa tím ngắn hơn.`,`That’s right! ${en(a)} is less than ${en(b)}, so the purple flower road is shorter.`)
     :L(`Đúng rồi! ${ch(a)} ít hơn ${ch(b)}, nên đường hoa vàng ngắn hơn.`,`That’s right! ${en(a)} is less than ${en(b)}, so the yellow flower road is shorter.`),'',lai)})})});
}
// Màn 4: giao hai nhà trên cùng một con đường. Mỗi chặng đếm lại từ một, cuối cùng gộp số ô của hai chặng.
// Hai nhà gọi theo màu mái (nhà thứ nhất mái hồng, nhà thứ hai mái xanh), trùng với hình trên hai ô đếm.
function gjBon(cd){
 const{R,m,fr}=cd,[A,B2]=fr,who=GJ_THO,[d1,d2]=m.chang,a=d1.length,b=d2.length;gjBuoc(1);
 tell(who,L('Hôm nay mình giao hai nhà. Mình tới nhà mái hồng trước nhé! Bé chỉ đường cho mình.','We have two houses today. Let us go to the house with the pink roof first! Show me the way.'));
 const hoi=()=>{gjBuoc(3);
  tell(who,L(`Từ tiệm tới nhà mái hồng là ${ch(a)} ô. Từ nhà mái hồng tới nhà mái xanh là ${ch(b)} ô. Mình đã đi tất cả mấy ô?`,`It was ${E(a,'square')} from the bakery to the pink roof, and ${E(b,'square')} from the pink roof to the blue roof. How many squares did I go altogether?`));
  choose(R,a+b,{near:2,min:2,unit:gjO2(),onNo:()=>{snd.no();tell(who,L(`Mình đếm tiếp từ ${ch(a)} nhé!`,`Let us count on from ${en(a)}!`));gjDemTiep(cd,d2,a)},
   onYes:()=>{cd.dem=(cd.dem||0)+1;d2.forEach((c,i)=>gjSo(c,a+i+1,2));
    datOk(who,L(`Đúng rồi! ${ch(a)} ô rồi thêm ${ch(b)} ô nữa là ${ch(a+b)} ô.`,`That’s right! ${E(a,'square')} and ${en(b)} more makes ${E(a+b,'square')}.`),`${a} + ${b} = ${a+b}`,()=>gjXong(cd),gjDemTien())}})};
 gjLai(cd,{dich:d1[a-1],mau:0,toi:()=>{gjDen(cd,0);
  datOk(A,L('Bánh của mình tới rồi! Cảm ơn bé và bạn Thỏ!','My cakes are here! Thank you both!'),'',()=>{gjBuoc(2);
   tell(who,L(`Từ tiệm tới nhà mái hồng là ${ch(a)} ô. Giờ mình tới nhà mái xanh. Mình đếm lại từ một nhé!`,`It was ${E(a,'square')} from the bakery to the pink roof. Now on to the house with the blue roof. Let us count from one again!`));
   gjLai(cd,{dich:d2[b-1],mau:2,toi:()=>{gjDen(cd,1);
    datOk(B2,L(`Bánh tới rồi, thơm quá! Chúng mình gửi bé ${kv(DAT_GIA*cd.so)} cho ${ch(cd.so)} cái bánh. Cảm ơn bé và bạn Thỏ!`,`The cakes are here, and they smell lovely! Here is ${ke(DAT_GIA*cd.so)} from the two of us for the ${E(cd.so,'cake')}. Thank you both!`),'',hoi)}})},U('Đi tiếp','Go on'))}});
}
// Giao xong mới đếm tiền và trừ bột (bé rời màn giữa chừng thì không mất gì)
function gjXong(cd){
 if(cd.xong)return;cd.xong=true;hush();
 const who=cd.fr[cd.lv==4?1:0],e=donTinh(cd.so,'cupcake'),F=S.fin;S.done[GJ_S+'-'+cd.lv]=1;Store.save();
 frame(1,1,bakery);$('.play').classList.add('gj');snd.win();confetti();
 tell(who,L(`Giao bánh xong rồi! Bé chỉ đường giỏi quá! ${donLoi(e)}`,`All the cakes are delivered! You showed the way so well! ${donLoi(e)}`),1);
 $('.stage').innerHTML=`<div class="end e2 ode gje"><div class="c pop gjec">${GJ_XE}${gjNhaSvg(cd.lv==4?1:0)}</div><div class="w hop odew">${pal(who,1)}</div><div class="card jarc"><div class="jl"><h3>${U('Hũ tiền của tiệm','The bakery jar')}</h3>${has3()?`<div class="jar">${SPR.jar(F.money,'',280)}</div>`:''}<div class="num">${F.money}</div><h3>${U('nghìn đồng','thousand dong')}</h3></div>${loiRows(e)}</div></div>`;
 fit(1.3);
 $('.foot').innerHTML=`<button class="big wt" id="bk">${ic('home')}${U('Về tiệm','To the bakery')}</button><button class="big pk" id="nx">${U('Chuyến nữa','Another trip')}${ic('go')}</button>`;
 $('#bk').onclick=()=>{hush();bakery()};
 $('#nx').onclick=()=>donTiep(()=>gjStart(Math.min(GJ_TEN[0].length,cd.lv+1)));
}
// Mục trong Góc ba mẹ
const gjPc=()=>`<div class="pc"><h3><span>${U('Đi giao bánh','Delivering cakes')}</span><span>${gjPip()} / ${GJ_TEN[0].length}</span></h3><p>${U(`Việc này nằm ở nút Việc ở tiệm trong tiệm bánh, mở khi bé chơi xong hai màn ${ST[3].n}. Bạn Thỏ đạp xe ba bánh đi giao bánh, bé nhìn bản đồ làng rồi chỉ đường bằng ba nút: Rẽ trái, Đi thẳng, Rẽ phải. Mỗi lần đi thẳng là đi một ô đường và đếm thêm một, nên bé thấy số đếm cuối cùng chính là độ dài của cả đường. Trái và phải tính theo tay của bạn Thỏ chứ không theo màn hình: Thỏ đeo găng hồng bên tay trái, găng xanh bên tay phải, và hai nút rẽ cũng mang hai màu đó. Lúc xe quay đầu xuống dưới, bé phải tự đặt mình vào chỗ của Thỏ mới biết bên nào là trái. Bấm rẽ về phía không có đường thì xe không quay, Thỏ nói vì sao rồi bé chọn lại, nên bé không bao giờ bị lạc. Màn hai có thêm câu hỏi đường về dài mấy ô (về theo đường cũ thì dài bằng đường đi). Màn ba có hai đường vòng quanh ao: bé đếm từng đường rồi chọn đường ít ô hơn. Màn bốn giao hai nhà, cuối cùng gộp số ô của hai chặng. Mỗi chuyến tốn một mẻ bột như mọi lần làm bánh, bạn trả hai nghìn mỗi cái bánh, và tính là một lần bán.`,`This job is under the Bakery jobs button in the bakery. It opens after two levels of ${ST[3].e.n}. Bunny rides a delivery tricycle, and your child reads the village map and shows the way with three buttons: Turn left, Go straight, Turn right. Each Go straight moves one road square and counts one more, so your child sees that the last number counted is the length of the whole road. Left and right are Bunny’s, not the screen’s: Bunny wears a pink mitten on the left hand and a blue one on the right, and the two turn buttons have the same colours. When the tricycle faces down the screen, your child has to imagine being in Bunny’s place to know which side is left. A turn towards a side with no road does nothing; Bunny says why and your child chooses again, so they can never get lost. Level two also asks how long the way back is (along the same road it is as long as the way there). Level three has two roads around a pond: your child counts each one and picks the road with fewer squares. Level four delivers to two houses and then adds the squares of the two legs. Each trip uses one batch of flour like any bake, the friend pays two thousand for each cake, and it counts as one sale.`)}</p><p>${U(`${cap(CHU[GJ_TEN[0].length])} màn`,`${cap(ENW[GJ_TEN[0].length])} levels`)}: ${GJ_TEN[LANG=='en'?1:0].join('; ')}.</p><p>${U('Ở nhà','At home')}: ${U('Lúc đi bộ quanh nhà, nhờ bé chỉ đường: tới ngã rẽ thì hỏi bé rẽ trái hay rẽ phải. Vẽ cùng bé một bản đồ nhỏ từ nhà ra cổng hay ra tiệm tạp hoá, rồi đếm xem đi mấy bước, mấy ngã rẽ. Có hai lối đi thì cùng đếm bước xem lối nào ngắn hơn.','On a walk near home, let your child give directions: at each corner, ask whether to turn left or right. Draw a little map together from your door to the gate or the corner shop, and count the steps and the turns. If there are two ways to go, count the steps together to see which one is shorter.')}</p></div>`;
