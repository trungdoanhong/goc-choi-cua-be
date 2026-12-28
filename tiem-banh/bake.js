// Khâu làm bánh từng bước, sau ba bài toán: khuấy bột, nhào bột (bánh bột lỏng thì múc vào khuôn), ủ bột khi có men, làm nóng lò, cho vào lò.
// Trong lúc chờ nướng, bạn thú đố bé hai câu cho vui. Lời nào cũng có hai thứ tiếng: L(Việt, Anh) để đọc, U(Việt, Anh) cho nhãn.
const DOUGH=['bread','pizza','donut','cookie','tart']; // bánh nhào bằng tay; bánh cốc và bánh kem là bột lỏng nên múc vào khuôn
const HEAT={cake:2,cupcake:3,cookie:3,donut:3,tart:4,bread:4,pizza:5}; // lò nóng mức mấy: bánh to nướng lửa nhỏ cho chín đều, pizza cần lò thật nóng
const BK_N={stir:[[3,4],[4,6],[6,8],[8,10]],knead:[[2,3],[3,5],[4,6],[5,8]],pour:[[2,3],[3,4],[4,5],[5,6]]}; // số lần khuấy, nhào, múc theo từng mức
const BK_STEP={stir:['Khuấy bột','Stir'],knead:['Nhào bột','Knead'],pour:['Múc vào khuôn','Fill the tin'],rise:['Ủ bột','Let it rise'],heat:['Làm nóng lò','Heat the oven'],oven:['Nướng bánh','Bake']};
const BK_FLAME='M0-22C8-12 14-5 14 6A14 14 0 01-14 6C-14-1-10-5-8-10-5-6-2-10 0-22Z',BK_FLAME2='M0-4C4 1 7 5 7 9A7 7 0 01-7 9C-7 5-4 2 0-4Z';
// Hình nhỏ của từng bước, vẽ trong ô 48
const BK_IC={
 stir:`<path d="M4-5L16-21" stroke="#d08e48" stroke-width="5" stroke-linecap="round"/><path d="M-19-4H19C19 10 10 18 0 18S-19 10-19-4Z" fill="#5fbdf2"/><path d="M9-4H19C19 10 10 18 0 18 8 12 11 5 9-4Z" fill="#48a3da"/><ellipse cy="-4" rx="19" ry="4.5" fill="#ffe18e"/>`,
 knead:`<rect x="-21" y="7" width="42" height="11" rx="4" fill="#df9e57"/><ellipse cy="0" rx="17" ry="12" fill="#ffde99"/><path d="M6-11C14-8 18-1 16 5 13 10 8 12 2 12 10 6 11-3 6-11Z" fill="#fac452"/>`,
 pour:`<path d="M-17-11H17L13 17H-13Z" fill="#fffdf7" stroke="#5fbdf2" stroke-width="4" stroke-linejoin="round"/><path d="M-15.300 1H15.300L13 15H-13Z" fill="#ffe18e"/>`,
 rise:`<circle r="18" fill="#fffcf3" stroke="#df9e57" stroke-width="5"/><path d="M0 0V-11M0 0L8 5" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`,
 heat:`<path d="${BK_FLAME}" fill="#ff8f36"/><path d="${BK_FLAME2}" fill="#ffe6a4"/>`,
 oven:`<rect x="-19" y="-19" width="38" height="38" rx="7" fill="#ff7291"/><rect x="-13" y="-7" width="26" height="20" rx="4" fill="#633725"/><rect x="-10" y="-4" width="20" height="14" rx="2" fill="#ffa634"/><circle cx="-11" cy="-13" r="2.500" fill="#fff"/><circle cx="-3" cy="-13" r="2.500" fill="#fff"/>`
};
const bkIc=k=>`<svg viewBox="-24 -24 48 48" aria-hidden="true">${BK_IC[k]}</svg>`;
// Dải các bước ở đầu màn: bước xong có dấu tích, bước đang làm thì hiện tên
const bkStrip=(list,i)=>`<ol class="bks" aria-label="${U('Các bước làm bánh','Baking steps')}">${list.map((k,j)=>`<li class="${j<i?'on':j==i?'now':''}"${j==i?' aria-current="step"':''}>${bkIc(k)}<span>${U(...BK_STEP[k])}</span></li>`).join('')}</ol>`;
// Bảng đếm: mỗi lần làm là tô một chấm, xếp năm chấm một hàng
const bkCount=(k,n,lv)=>`<div class="card bkn" id="cn">${bkIc(k)}${lv>1?`<b>${n}</b>`:''}<div class="bkd" style="--n:${Math.min(n,5)}">${rep(n,()=>'<i></i>')}</div></div>`;
const bkTick=(st,i)=>$$('#cn .bkd i',st)[i-1]?.classList.add('on');
const bkFlame=on=>`<svg class="flm${on?' on':''}" viewBox="-16 -24 32 46" aria-hidden="true"><path d="${BK_FLAME}"/><path class="in" d="${BK_FLAME2}"/></svg>`;
const bkFace=(x,y)=>`<circle cx="${x-17}" cy="${y}" r="4.500" fill="${INK}"/><circle cx="${x+17}" cy="${y}" r="4.500" fill="${INK}"/><path d="M${x-8} ${y+9}Q${x} ${y+17} ${x+8} ${y+9}" fill="none" stroke="${INK}" stroke-width="3.500" stroke-linecap="round"/><circle cx="${x-30}" cy="${y+10}" r="6.500" fill="#ffaca2" opacity=".7"/><circle cx="${x+30}" cy="${y+10}" r="6.500" fill="#ffaca2" opacity=".7"/>`;
const BK_BOWL=`<ellipse cx="150" cy="216" rx="98" ry="12" fill="#4a352618"/><path d="M22 92C22 180 84 222 150 222S278 180 278 92Z" fill="#5fbdf2"/><path d="M216 92h62c0 88-62 130-128 130 52-22 72-66 66-130Z" fill="#48a3da"/><ellipse cx="150" cy="92" rx="128" ry="54" fill="#93cff7"/><ellipse cx="150" cy="96" rx="113" ry="44" fill="#ddeaf4"/><path d="M37 96a113 44 0 01226 0c-30-22-196-22-226 0Z" fill="#c7dff1"/>`;
// Bột pizza: bột, nước và một chút dầu
const BK_WATER=`<ellipse cx="112" cy="100" rx="30" ry="13" fill="#bfe6fb" stroke="#8fd0f5" stroke-width="2"/><ellipse cx="103" cy="96" rx="10" ry="3.500" fill="#fff" opacity=".85"/>`;
const BK_OIL=`<ellipse cx="186" cy="101" rx="17" ry="8" fill="#ffd648" stroke="#f3b61d" stroke-width="2"/><ellipse cx="181" cy="98" rx="5" ry="2" fill="#fff6c4"/>`;
// Tô bột nhìn từ trên xuống: lớp chưa khuấy (bột, trứng hoặc bơ, đường; pizza thì bột, nước, dầu), lớp đã khuấy đều, hạt men và cái thìa gỗ
const bkBowl=(vo,yeast)=>`<svg class="bwl" viewBox="0 -50 300 280" aria-hidden="true"><defs><clipPath id="bwc"><ellipse cx="150" cy="96" rx="113" ry="44"/></clipPath></defs>${BK_BOWL}<g clip-path="url(#bwc)"><g class="raw"><path d="M52 124C64 74 112 60 150 60S236 74 248 124Z" fill="#fff"/><path d="M150 60C200 60 236 74 248 124H196C200 96 184 72 150 60Z" fill="#f3e8d1"/>${vo=='tomato'?BK_WATER:vo=='egg'?`<ellipse cx="112" cy="101" rx="27" ry="14" fill="#fffcf3" stroke="#f1e2c4" stroke-width="2"/><circle cx="110" cy="98" r="11" fill="#ffbd33"/><circle cx="106" cy="94" r="3" fill="#ffe6a4"/>`:`<path d="M92 94l16-8h22v14l-14 8H92Z" fill="#ffdc68"/><path d="M116 94l14-8v14l-14 8Z" fill="#f2b400"/><path d="M92 94l16-8h22l-14 8Z" fill="#fff2b1"/>`}${vo=='tomato'?BK_OIL:'<g fill="#fff" stroke="#d6e5f0" stroke-width="2"><rect x="172" y="88" width="15" height="13" rx="2"/><rect x="190" y="96" width="15" height="13" rx="2"/><rect x="176" y="104" width="15" height="13" rx="2"/></g>'}</g><g class="mix" style="opacity:0"><ellipse cx="150" cy="100" rx="116" ry="46" fill="#ffe18e"/><g transform="translate(150 100) scale(1 .39)"><g class="swl"><path d="M0 0C24-8 44 16 22 38-12 62-62 34-56-14-48-66 26-88 70-44" fill="none" stroke="#fec700" stroke-width="12" stroke-linecap="round"/></g></g></g>${yeast?`<g class="yst" fill="#d79e4b">${[[128,84],[142,93],[156,82],[166,96],[136,105],[152,109],[178,84],[120,96]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="3.200"/>`).join('')}</g>`:''}</g><g class="spn" style="transform:translate(195.900px,85.100px)"><g class="wig"><path d="M0 0L58-112" stroke="#d08e48" stroke-width="13" stroke-linecap="round"/><path d="M-3-1L55-113" stroke="#e6a65d" stroke-width="4" stroke-linecap="round"/><ellipse rx="18" ry="12" fill="#a66d37" transform="rotate(-28)"/></g></g></svg>`;
// Cục bột trên thớt gỗ: nhào dần thì các cục lổn nhổn biến mất
const bkKnead=()=>`<svg class="knd" viewBox="0 0 300 226" aria-hidden="true"><ellipse cx="150" cy="212" rx="124" ry="11" fill="#4a352618"/><rect x="16" y="92" width="268" height="112" rx="16" fill="#a66d37"/><rect x="16" y="82" width="268" height="112" rx="16" fill="#df9e57"/><path d="M40 106h64M200 178h58M50 172h30" stroke="#d08e48" stroke-width="4" stroke-linecap="round"/><circle cx="260" cy="104" r="8" fill="#a66d37"/><g fill="#fffdf7" opacity=".9"><ellipse cx="62" cy="146" rx="24" ry="8"/><ellipse cx="244" cy="150" rx="20" ry="7"/><circle cx="96" cy="178" r="5"/><circle cx="216" cy="116" r="4"/></g><ellipse cx="150" cy="172" rx="76" ry="9" fill="#4a352622"/><g transform="translate(150 176)"><g class="dgh"><g transform="translate(-150 -176)"><path d="M76 132C76 92 112 74 150 74S224 92 224 132C224 162 192 176 150 176S76 162 76 132Z" fill="#ffde99"/><path d="M178 79C208 88 224 108 224 132 224 162 192 176 150 176 198 164 206 114 178 79Z" fill="#fac452"/><g class="lmp" fill="#fac452"><circle cx="100" cy="112" r="8"/><circle cx="118" cy="154" r="6"/><circle cx="150" cy="92" r="6"/><circle cx="186" cy="156" r="5"/><circle cx="196" cy="110" r="6"/></g><path d="M100 100C110 88 126 82 140 82" fill="none" stroke="#fff7e3" stroke-width="7" stroke-linecap="round"/>${bkFace(150,124)}</g></g></g></svg>`;
// Khuôn bánh nhìn ngang, thành trong để bé thấy bột dâng lên; các vạch chia khuôn thành n phần bằng nhau
const bkTin=(t,n)=>`<svg class="tin" viewBox="0 -54 300 280" aria-hidden="true"><defs><clipPath id="tnc"><path d="M62 70H238L222 198H78Z"/></clipPath></defs><ellipse cx="150" cy="214" rx="96" ry="11" fill="#4a352618"/><path d="M52 60H248L230 206H70Z" fill="#fffdf7" stroke="#5fbdf2" stroke-width="10" stroke-linejoin="round"/><g clip-path="url(#tnc)"><g class="lvl"><path d="M40 204Q95 194 150 204T260 204V360H40Z" fill="#ffe18e"/><path d="M40 204Q95 194 150 204T260 204" fill="none" stroke="#fec700" stroke-width="5"/></g></g>${t=='cupcake'?[100,125,150,175,200].map(x=>`<path d="M${x} 70L${150+(x-150)*.82} 198" stroke="#5fbdf24d" stroke-width="4"/>`).join(''):''}${rep(n-1,j=>`<path d="M${(68+(j+1)*14/n).toFixed(1)} ${(204-(j+1)*124/n).toFixed(1)}h18" stroke="#5fbdf2" stroke-width="4" stroke-linecap="round"/>`)}<g class="drp"><ellipse cx="150" cy="6" rx="12" ry="17" fill="#ffe18e"/></g><g transform="translate(150 -24)"><g class="ldl"><g transform="translate(-150 24)"><path d="M162-20L226-46" stroke="#d08e48" stroke-width="11" stroke-linecap="round"/><path d="M126-24h48c0 17-11 26-24 26s-24-9-24-26Z" fill="#a66d37"/><ellipse cx="150" cy="-24" rx="24" ry="6.500" fill="#ffe18e"/></g></g></g></svg>`;
// Tô bột đậy khăn ca-rô để ủ. Khăn phồng dần; mở khăn ra thì thấy cục bột to gấp đôi, nét đứt là cỡ lúc đầu.
const bkRise=()=>`<svg class="bwl" viewBox="0 -50 300 280" aria-hidden="true"><defs><pattern id="chk" width="30" height="30" patternUnits="userSpaceOnUse"><rect width="30" height="30" fill="#fffcf3"/><rect width="15" height="15" fill="#ffa3b6"/><rect x="15" y="15" width="15" height="15" fill="#ffa3b6"/></pattern></defs>${BK_BOWL}<g class="dgb"><path d="M46 100C46 18 254 18 254 100 254 130 46 130 46 100Z" fill="#ffde99"/><path d="M196 44C234 56 254 76 254 100 254 124 200 130 150 130 214 118 226 78 196 44Z" fill="#fac452"/>${bkFace(150,82)}</g><path class="old" d="M84 100C84 62 216 62 216 100" fill="none" stroke="#997554" stroke-width="3.500" stroke-dasharray="7 7" stroke-linecap="round"/><g transform="translate(150 112)"><g class="clt"><g transform="translate(-150 -112)"><path d="M24 102C32 6 268 6 276 102 252 142 48 142 24 102Z" fill="url(#chk)" stroke="#ff7c99" stroke-width="3"/><path d="M24 102C48 142 252 142 276 102" fill="none" stroke="#ff7c99" stroke-width="7" stroke-linecap="round"/></g></g></g></svg>`;
const bkClock=()=>`<svg viewBox="-60 -60 120 120" aria-hidden="true"><circle r="56" fill="#df9e57"/><circle r="47" fill="#fffcf3"/><circle class="arc" r="20" fill="none" stroke="#ffd648" stroke-width="40" stroke-dasharray="125.700" stroke-dashoffset="125.700" transform="rotate(-90)"/>${rep(12,i=>`<circle cx="${(39*Math.sin(i*Math.PI/6)).toFixed(1)}" cy="${(-39*Math.cos(i*Math.PI/6)).toFixed(1)}" r="${i%3?2.2:3.8}" fill="#a66d37"/>`)}<g class="hnd"><path d="M0 5V-33" stroke="${INK}" stroke-width="6" stroke-linecap="round"/></g><circle r="6" fill="${INK}"/></svg>`;
// Lò nướng. Có hình 3D thì chụp từ mô hình; không thì vẽ phẳng. o là cái bánh đặt trong lò (bỏ trống là lò chưa có bánh), on là lò đang đỏ lửa.
const ovenFlat=(o,on)=>`<svg class="oven" viewBox="0 0 300 260" aria-hidden="true"><rect x="10" y="10" width="280" height="232" rx="26" fill="#ff7291"/><path d="M262 10H264a26 26 0 0126 26V216a26 26 0 01-26 26H240Q262 200 262 10Z" fill="#ed3b71"/><rect x="30" y="242" width="40" height="14" rx="5" fill="${INK}"/><rect x="230" y="242" width="40" height="14" rx="5" fill="${INK}"/>${[60,100,140].map(x=>`<circle cx="${x}" cy="38" r="12" fill="#fff"/><path d="M${x} 38V29" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`).join('')}<circle cx="236" cy="38" r="9" fill="${on?'#ffd048':'#8fe4be'}"/><rect x="34" y="64" width="222" height="156" rx="18" fill="#633725"/><rect x="46" y="76" width="198" height="132" rx="10" fill="${on?'#ffa634':o?'#ffdf7d':'#81523b'}"/>${o?`<g transform="translate(93 80) scale(.56)">${cakeIn(o)}</g>`:''}<rect x="46" y="190" width="198" height="6" fill="#633725"/></svg>`;
const ovenIn=(o,on)=>(has3()&&SPR.oven(o,on,'oven'))||ovenFlat(o,on);
const ovenPic=on=>(has3()&&pic3(W3.url('ov'+on,()=>W3.make(M.oven,on),{px:420,yaw:0,pitch:9,shadow:false,pad:.02}),'oven'))||ovenFlat(null,on);
// Máy nhào bột: ba hình chụp, mỗi hình móc nhào quay thêm một phần ba vòng. Máy không vẽ được 3D thì dùng hình phẳng.
const mayUrl=ph=>W3.url('may'+ph,()=>W3.make(M.may,ph),{px:420,yaw:-28,pitch:16,pad:.02});
const mayPic=ph=>(has3()&&pic3(mayUrl(ph),'mxp'))||`<svg class="mxp" viewBox="0 0 100 92" aria-hidden="true">${PIC.may}</svg>`;

// Câu đố vui lúc chờ nướng. Mỗi câu: q là câu hỏi, o là các lựa chọn [hình, tên Việt, tên Anh] với lựa chọn đầu là đáp án, ok là lời giải thích,
// p (nếu có) là hình minh hoạ đặt phía trên các lựa chọn. Câu nào cũng trả lời được bằng cách nhìn hình: bé chưa biết đọc vẫn chơi được.
// Có nhiều kiểu hỏi: nông trại và món ăn, con vật, số và phép tính, quy luật, tờ tiền, hình, to nhỏ, nặng nhẹ. Rút như rút bài nên hết một lượt mới lặp lại.
const qIc=(n,v,e)=>[ic(n),v,e],qCake=t=>[cake(mini(t)),CAKES[t],CAKES_EN[t]],qPal=(i,v,e)=>[pal(i,0),v,e],qNum=n=>[`<b class="qn">${n}</b>`,ch(n),en(n)];
const qGrp=(k,n)=>[`<span class="qg">${rep(n,()=>ic(k))}</span>`,nm(n,k),nmE(n,k)];
const qShape=(k,v,e)=>[`<svg viewBox="-24 -24 48 48" aria-hidden="true">${k=='o'?'<circle r="19" fill="#5fbdf2"/>':k=='s'?'<rect x="-18" y="-18" width="36" height="36" rx="3" fill="#f55f8a"/>':'<path d="M0-20L21 17H-21Z" fill="#ffd648" stroke="#f3a71d" stroke-width="2" stroke-linejoin="round"/>'}</svg>`,v,e];
const qName=k=>qIc(k,NAME[k][1],NAME_EN[k][0]),qNote=v=>[note(v,72),kv(v),ke(v)],qPie=n=>[pie(even(n),{c:2}),`cắt ${ch(n)} phần`,`cut into ${en(n)}`];
const qSize=(t,s,v,e)=>[`<span class="qs" style="--s:${s}">${cake(mini(t,2))}</span>`,v,e],qStep=k=>[bkIc(k),BK_STEP[k][0].toLowerCase(),BK_STEP[k][1].toLowerCase()];
const qRow=h=>`<div class="qrow">${h}</div>`,qTok=k=>`<span class="tok">${ic(k)}</span>`,qCk=(t,c,x='')=>`<span class="tok${x}">${cake(mini(t,c))}</span>`,qT=v=>`<span class="tok num qt">${v}</span>`,qQ='<span class="tok e num qt">?</span>';
const QUIZ=[
 // Nông trại, món ăn, con vật
 ()=>({q:['Con gì cho chúng mình sữa?','Which animal gives us milk?'],o:[qIc('cow','con bò','cow'),qIc('hen','con gà','hen'),qPal(3,'con ếch','frog')],ok:['Bò cho chúng mình sữa.','Cows give us milk.']}),
 ()=>({q:['Con gì đẻ trứng?','Which animal lays eggs?'],o:[qIc('hen','con gà','hen'),qIc('cow','con bò','cow'),qPal(0,'con thỏ','bunny')],ok:['Gà mái đẻ trứng.','Hens lay eggs.']}),
 ()=>({q:['Bột mì làm từ gì?','What is flour made from?'],o:[qIc('wheat','lúa mì','wheat'),qIc('straw','dâu tây','strawberry'),qIc('egg','trứng','egg')],ok:['Hạt lúa mì xay ra thành bột.','Wheat is ground into flour.']}),
 ()=>{const[k,v,e]=any([['straw','dâu tây','strawberry'],['cherry','anh đào','cherry'],['blue','việt quất','blueberry']]);return{q:['Món nào là trái cây?','Which one is a fruit?'],o:[qIc(k,v,e),qIc('egg','trứng','egg'),qIc('butter','bơ','butter')],ok:[`${v} là trái cây, mọc ngoài vườn.`,`A ${e} is a fruit. It grows in the garden.`]}},
 ()=>({q:['Bánh nào có lỗ ở giữa?','Which cake has a hole in the middle?'],o:[qCake('donut'),qCake('cupcake'),qCake('bread')],ok:['Bánh vòng có lỗ tròn ở giữa.','A donut has a round hole in the middle.']}),
 ()=>({q:['Ban đêm, trên trời có gì?','What can we see in the sky at night?'],o:[qIc('moon','mặt trăng','the moon'),qIc('flower','bông hoa','flower'),qIc('egg','trứng','egg')],ok:['Ban đêm có mặt trăng và các vì sao.','At night we see the moon and the stars.']}),
 ()=>({q:['Món nào ngọt nhất?','Which one is the sweetest?'],o:[qIc('sugar','đường','sugar'),qIc('flour','bột','flour'),qIc('egg','trứng','egg')],ok:['Đường ngọt lắm, nên làm bánh chỉ cho một ít thôi.','Sugar is very sweet, so we only use a little.']}),
 ()=>({q:['Bơ làm từ gì?','What is butter made from?'],o:[qIc('milk','sữa','milk'),qIc('wheat','lúa mì','wheat'),qIc('straw','dâu tây','strawberry')],ok:['Bơ làm từ sữa bò.','Butter is made from milk.']}),
 ()=>({q:['Phô mai làm từ gì?','What is cheese made from?'],o:[qIc('milk','sữa','milk'),qIc('sack','túi bột','sack of flour'),qIc('tomato','cà chua','tomato')],ok:['Phô mai cũng làm từ sữa.','Cheese is made from milk too.']}),
 ()=>({q:['Đường làm từ cây gì?','Which plant is sugar made from?'],o:[qIc('cane','cây mía','sugarcane'),qIc('wheat','lúa mì','wheat'),qIc('mushroom','cây nấm','mushroom')],ok:['Mía ép ra nước ngọt, nấu lên thành đường.','Sugarcane juice is sweet. We cook it to make sugar.']}),
 ()=>({q:['Trên bánh pizza thường có món nào?','Which one goes on a pizza?'],o:[qIc('cheese','phô mai','cheese'),qIc('cherry','anh đào','cherry'),qIc('star','sao đường','sugar star')],ok:['Pizza là bánh mặn, có phô mai và cà chua.','Pizza is a savoury bake with cheese and tomato.']}),
 ()=>({q:['Bánh sinh nhật thường cắm gì ở trên?','What do we put on top of a birthday cake?'],o:[qIc('candle','nến','candle'),qIc('egg','trứng','egg'),qIc('sack','túi bột','sack of flour')],ok:['Sinh nhật thì cắm nến lên bánh rồi thổi.','We put candles on the cake and blow them out.']}),
 ()=>({q:['Thợ làm bánh đội gì trên đầu?','What does a baker wear on the head?'],o:[qIc('chef','mũ đầu bếp','baker’s hat'),qIc('egg','trứng','egg'),qIc('butter','bơ','butter')],ok:['Thợ làm bánh đội mũ trắng cho tóc khỏi rơi vào bánh.','Bakers wear a white hat to keep hair out of the cakes.']}),
 ()=>({q:['Cái gì bay lên trời được?','Which one can float up into the sky?'],o:[qIc('balloon','bong bóng','balloon'),qIc('sack','túi bột','sack of flour'),qIc('butter','bơ','butter')],ok:['Bong bóng nhẹ nên bay lên cao.','A balloon is light, so it floats up high.']}),
 ()=>({q:['Cái gì làm bột bánh mì nở phồng?','What makes bread dough puff up?'],o:[qIc('yeast','men','yeast'),qIc('sugar','đường','sugar'),qIc('butter','bơ','butter')],ok:['Men làm bột nở phồng lên.','Yeast makes the dough puff up.']}),
 ()=>({q:['Bạn nào có bộ lông xoăn?','Who has curly wool?'],o:[qPal(8,'bạn Cừu','Sheep'),qPal(3,'bạn Ếch','Froggy'),qPal(7,'bạn Vịt','Ducky')],ok:['Bạn Cừu có bộ lông xoăn, ấm lắm.','Sheep has curly wool. It is very warm.']}),
 ()=>({q:['Lông của bạn nào dùng để đan áo len?','Whose wool do we knit into jumpers?'],o:[qPal(8,'bạn Cừu','Sheep'),qIc('hen','con gà','hen'),qIc('cow','con bò','cow')],ok:['Lông cừu se thành sợi len để đan áo ấm.','Sheep’s wool is spun into yarn for warm jumpers.']}),
 ()=>({q:['Bạn nào có đôi tai dài?','Who has long ears?'],o:[qPal(0,'bạn Thỏ','Bunny'),qPal(1,'bạn Gấu','Bear'),qPal(7,'bạn Vịt','Ducky')],ok:['Bạn Thỏ có đôi tai dài, nghe rất rõ.','Bunny has long ears and hears very well.']}),
 ()=>({q:['Bạn nào kêu quạc quạc?','Who says quack, quack?'],o:[qPal(7,'bạn Vịt','Ducky'),qPal(2,'bạn Mèo','Kitty'),qIc('cow','con bò','cow')],ok:['Vịt kêu quạc quạc.','Ducks say quack, quack.']}),
 ()=>({q:['Bạn nào kêu meo meo?','Who says meow?'],o:[qPal(2,'bạn Mèo','Kitty'),qPal(6,'bạn Heo','Piggy'),qIc('hen','con gà','hen')],ok:['Mèo kêu meo meo.','Cats say meow.']}),
 ()=>({q:['Gà con nở ra từ đâu?','Where do baby chicks come from?'],o:[qIc('egg','quả trứng','egg'),qIc('milk','hộp sữa','carton of milk'),qIc('sack','túi bột','sack of flour')],ok:['Gà con nở ra từ quả trứng.','Chicks hatch from eggs.']}),
 ()=>({q:['Muốn mua bột thì mình đi đâu?','Where do we go to buy flour?'],o:[qIc('stall','chợ','market'),qIc('moon','mặt trăng','the moon'),qIc('balloon','bong bóng','balloon')],ok:['Mình ra chợ của cô Vịt để mua bột.','We go to Mrs Duck’s market to buy flour.']}),
 ()=>({q:['Tiền để dành thì bỏ vào đâu?','Where do we keep the money we save?'],o:[[upPic('heo'),'heo đất','piggy bank'],qIc('cup','cái cốc','cup'),qIc('sack','túi bột','sack of flour')],ok:['Tiền để dành thì bỏ vào heo đất.','We keep our savings in the piggy bank.']}),
 ()=>({q:['Món nào màu đỏ?','Which one is red?'],o:[qIc('tomato','cà chua','tomato'),qIc('blue','việt quất','blueberry'),qIc('cheese','phô mai','cheese')],ok:['Cà chua chín có màu đỏ.','A ripe tomato is red.']}),
 ()=>({q:['Món nào màu vàng?','Which one is yellow?'],o:[qIc('cheese','phô mai','cheese'),qIc('straw','dâu tây','strawberry'),qIc('blue','việt quất','blueberry')],ok:['Phô mai có màu vàng.','Cheese is yellow.']}),
 ()=>({q:['Quả nào bé nhất?','Which fruit is the smallest?'],o:[qIc('blue','việt quất','blueberry'),qIc('melon','dưa hấu','watermelon'),qIc('tomato','cà chua','tomato')],ok:['Quả việt quất bé xíu, nhón hai ngón tay là cầm được.','A blueberry is tiny. You can hold it with two fingers.']}),
 ()=>({q:['Quả nào to nhất?','Which fruit is the biggest?'],o:[qIc('melon','dưa hấu','watermelon'),qIc('straw','dâu tây','strawberry'),qIc('cherry','anh đào','cherry')],ok:['Dưa hấu to nhất, phải ôm bằng hai tay.','A watermelon is the biggest. You need two arms to carry it.']}),
 ()=>({q:['Món nào ăn được?','Which one can we eat?'],o:[qCake('cupcake'),qIc('balloon','bong bóng','balloon'),qIc('candle','nến','candle')],ok:['Bánh cốc thì ăn được. Bong bóng và nến thì không ăn.','We can eat a cupcake. Balloons and candles are not food.']}),
 ()=>({q:['Món nào chưa phải là bánh?','Which one is not a cake yet?'],o:[qIc('egg','trứng','egg'),qCake('cookie'),qCake('tart')],ok:['Trứng là món để làm bánh, chưa phải là bánh.','An egg goes into a cake, but it is not a cake.']}),
 ()=>({q:['Làm bánh thì bước nào trước?','When we bake, which step comes first?'],o:[qStep('stir'),qStep('oven')],ok:['Khuấy bột trước, rồi mới cho vào lò nướng.','First we stir, then we bake in the oven.']}),
 // Số và phép tính
 ()=>{const n=rnd(2,8);return{q:[`Số nào đứng ngay sau số ${ch(n)}?`,`Which number comes right after ${en(n)}?`],o:[qNum(n+1),qNum(n-1),qNum(n+2)],ok:[`Sau ${ch(n)} là ${ch(n+1)}.`,`After ${en(n)} comes ${en(n+1)}.`]}},
 ()=>{const n=rnd(3,9);return{q:[`Số nào đứng ngay trước số ${ch(n)}?`,`Which number comes right before ${en(n)}?`],o:[qNum(n-1),qNum(n+1),qNum(n-2)],ok:[`Trước ${ch(n)} là ${ch(n-1)}.`,`Before ${en(n)} comes ${en(n-1)}.`]}},
 ()=>{const k=any(['egg','straw','tomato']),a=rnd(3,6),b=rnd(1,a-1);return{q:[`Bên nào nhiều ${NAME[k][1]} hơn?`,`Which one has more ${NAME_EN[k][2]}?`],o:[qGrp(k,a),qGrp(k,b)],ok:[`${ch(a)} nhiều hơn ${ch(b)}.`,`${en(a)} is more than ${en(b)}.`]}},
 ()=>{const k=any(['egg','cherry','blue']),a=rnd(3,6),b=rnd(1,a-1);return{q:[`Bên nào ít ${NAME[k][1]} hơn?`,`Which one has fewer ${NAME_EN[k][2]}?`],o:[qGrp(k,b),qGrp(k,a)],ok:[`${ch(b)} ít hơn ${ch(a)}.`,`${en(b)} is fewer than ${en(a)}.`]}},
 ()=>{const k=any(['straw','blue','cherry','tomato','egg']),n=rnd(3,7);return{p:qRow(rep(n,()=>qTok(k))),q:[`Có mấy ${NAME[k][0]} ${NAME[k][1]}?`,`How many ${NAME_EN[k][1]} are there?`],o:[qNum(n),qNum(n-1),qNum(n+1)],ok:[`Có ${nm(n,k)}.`,`There are ${nmE(n,k)}.`]}},
 ()=>{const k=any(['straw','egg','cherry']),a=rnd(1,3),b=rnd(1,3);return{p:qRow(rep(a,()=>qTok(k))+'<b class="qo">+</b>'+rep(b,()=>qTok(k))),q:[`${nm(a,k)} và ${nm(b,k)}, gộp lại là mấy?`,`${nmE(a,k)} and ${nmE(b,k)}: how many altogether?`],o:[qNum(a+b),qNum(a+b+1),qNum(a+b-1)],ok:[`${ch(a)} và ${ch(b)} gộp lại là ${ch(a+b)}.`,`${en(a)} and ${en(b)} make ${en(a+b)}.`]}},
 ()=>{const n=rnd(3,6);return{p:qRow(rep(n,i=>qCk('cookie',1,i==n-1?' gone':''))),q:[`Có ${ch(n)} cái bánh quy, bạn Gấu ăn mất một cái. Còn lại mấy cái?`,`There are ${E(n,'cookie')}, and Bear eats one. How many are left?`],o:[qNum(n-1),qNum(n),qNum(n-2)],ok:[`${ch(n)} bớt một còn ${ch(n-1)}.`,`${en(n)} take away one leaves ${en(n-1)}.`]}},
 ()=>{const[y,x]=mix([1,2,3,4,5,6,7,8,9]).slice(0,2).sort((a,b)=>a-b);return{q:['Số nào lớn hơn?','Which number is bigger?'],o:[qNum(x),qNum(y)],ok:[`${ch(x)} lớn hơn ${ch(y)}.`,`${en(x)} is bigger than ${en(y)}.`]}},
 ()=>{const s=mix([1,2,3,4,5,6,7,8,9]).slice(0,3).sort((a,b)=>a-b);return{q:['Số nào nhỏ nhất?','Which number is the smallest?'],o:s.map(qNum),ok:[`${ch(s[0])} nhỏ nhất.`,`${en(s[0])} is the smallest.`]}},
 ()=>{const a=rnd(1,6),i=rnd(1,2),s=[a,a+1,a+2,a+3];return{p:qRow(s.map((v,j)=>j==i?qQ:qT(v)).join('')),q:['Số nào còn thiếu?','Which number is missing?'],o:[qNum(s[i]),qNum(a+4),qNum(a>1?a-1:a+5)],ok:[`Đếm lần lượt: ${s.map(ch).join(', ')}.`,`Counting in order: ${s.map(en).join(', ')}.`]}},
 ()=>{const[n,f]=any([[4,2],[6,2],[6,3]]),fr=friends(f);return{p:qRow(rep(n,()=>qCk('cookie',2)))+qRow(fr.map(p=>`<span class="qf">${pal(p)}</span>`).join('')),q:[`${ch(n)} cái bánh chia đều cho ${ch(f)} bạn. Mỗi bạn được mấy cái?`,`${E(n,'cookie')} shared equally between ${E(f,'friend')}. How many does each friend get?`],o:[qNum(n/f),qNum(n/f+1),qNum(n/f-1)],ok:[`Mỗi bạn được ${ch(n/f)} cái, bạn nào cũng bằng nhau.`,`Each friend gets ${en(n/f)}, and everyone has the same.`]}},
 ()=>{const[k,n,v,e]=any([['hen',2,'gà','hen'],['cow',4,'bò','cow']]);return{p:qRow(`<span class="qbig">${ic(k)}</span>`),q:[`Con ${v} có mấy cái chân?`,`How many legs does a ${e} have?`],o:[qNum(n),qNum(6-n),qNum(3)],ok:[`Con ${v} có ${ch(n)} cái chân.`,`A ${e} has ${en(n)} legs.`]}},
 ()=>({q:['Một bàn tay có mấy ngón tay?','How many fingers are on one hand?'],o:[qNum(5),qNum(4),qNum(6)],ok:['Một bàn tay có năm ngón. Bé xoè tay ra đếm thử nhé!','One hand has five fingers. Hold up your hand and count!']}),
 // Quy luật
 ()=>{const[a,b,c]=mix(['straw','blue','cherry','star','heart','tomato']);return{p:qRow([a,b,a,b,a].map(qTok).join('')+qQ),q:['Dãy này cứ lặp đi lặp lại. Tiếp theo là món nào?','This row repeats again and again. What comes next?'],o:[qName(b),qName(a),qName(c)],ok:['Cứ một món này rồi tới một món kia, lặp lại mãi.','One of this, then one of that, again and again.']}},
 // Tờ tiền
 ()=>{const[y,x]=mix([1,2,5,10]).slice(0,2).sort((a,b)=>a-b);return{q:['Tờ nào nhiều tiền hơn?','Which note is worth more?'],o:[qNote(x),qNote(y)],ok:[`Tờ ${kv(x)} nhiều tiền hơn tờ ${kv(y)}.`,`The ${ke(x)} note is worth more than the ${ke(y)} note.`]}},
 ()=>({p:qRow(note(1,70)+note(1,70)),q:['Hai tờ một nghìn bằng tờ nào?','Two one-thousand notes are worth the same as which note?'],o:[qNote(2),qNote(5),qNote(1)],ok:['Hai tờ một nghìn bằng một tờ hai nghìn.','Two one-thousand notes make one two-thousand note.']}),
 ()=>{const[a,b]=any([[2,1],[5,1],[2,2],[5,2]]);return{p:qRow(note(a,70)+note(b,70)),q:[`Một tờ ${kv(a)} và một tờ ${kv(b)}, tất cả là mấy nghìn?`,`A ${ke(a)} note and a ${ke(b)} note: how many thousand in all?`],o:[qNum(a+b),qNum(a+b+1),qNum(a+b-1)],ok:[`${kv(a)} thêm ${kv(b)} là ${kv(a+b)}.`,`${ke(a)} and ${ke(b)} more make ${ke(a+b)}.`]}},
 // Hình, to nhỏ, nặng nhẹ
 ()=>({q:['Hình nào là hình tròn?','Which shape is a circle?'],o:[qShape('o','hình tròn','circle'),qShape('s','hình vuông','square'),qShape('t','hình tam giác','triangle')],ok:['Hình tròn giống cái bánh quy.','A circle is round like a cookie.']}),
 ()=>({q:['Hình nào là hình vuông?','Which shape is a square?'],o:[qShape('s','hình vuông','square'),qShape('o','hình tròn','circle'),qShape('t','hình tam giác','triangle')],ok:['Hình vuông có bốn cạnh dài bằng nhau.','A square has four sides, all the same length.']}),
 ()=>({q:['Hình nào có ba cạnh?','Which shape has three sides?'],o:[qShape('t','hình tam giác','triangle'),qShape('o','hình tròn','circle'),qShape('s','hình vuông','square')],ok:['Hình tam giác có ba cạnh.','A triangle has three sides.']}),
 ()=>({q:['Cái bánh nào được cắt làm đôi?','Which cake is cut in half?'],o:[qPie(2),qPie(3),qPie(4)],ok:['Cắt làm đôi là thành hai nửa bằng nhau.','Cut in half means two equal pieces.']}),
 ()=>({q:['Cái bánh nào được cắt thành bốn phần?','Which cake is cut into four pieces?'],o:[qPie(4),qPie(2),qPie(3)],ok:['Bốn phần bằng nhau, mỗi phần là một phần tư.','Four equal pieces. Each one is a quarter.']}),
 ()=>{const t=any(['cupcake','cookie','cake']);return{q:['Cái bánh nào to nhất?','Which cake is the biggest?'],o:[qSize(t,1,'bánh to','the big one'),qSize(t,.72,'bánh vừa','the middle one'),qSize(t,.48,'bánh nhỏ','the small one')],ok:['Cái bánh này to nhất.','This cake is the biggest.']}},
 ()=>{const t=any(['cupcake','cookie','tart']);return{q:['Cái bánh nào nhỏ nhất?','Which cake is the smallest?'],o:[qSize(t,.48,'bánh nhỏ','the small one'),qSize(t,.72,'bánh vừa','the middle one'),qSize(t,1,'bánh to','the big one')],ok:['Cái bánh này nhỏ nhất.','This cake is the smallest.']}},
 ()=>{const[a,b]=any([[['melon','quả dưa hấu','watermelon'],['balloon','bong bóng','balloon']],[['sack','bao bột','sack of flour'],['egg','quả trứng','egg']],[['melon','quả dưa hấu','watermelon'],['cherry','quả anh đào','cherry']]]);return{q:['Món nào nặng hơn?','Which one is heavier?'],o:[qIc(...a),qIc(...b)],ok:[`${a[1]} nặng hơn ${b[1]} nhiều.`,`The ${a[2]} is much heavier than the ${b[2]}.`]}},
 ()=>{const[a,b]=any([[['balloon','bong bóng','balloon'],['melon','quả dưa hấu','watermelon']],[['egg','quả trứng','egg'],['sack','bao bột','sack of flour']]]);return{q:['Món nào nhẹ hơn?','Which one is lighter?'],o:[qIc(...a),qIc(...b)],ok:[`${a[1]} nhẹ hơn ${b[1]} nhiều.`,`The ${a[2]} is much lighter than the ${b[2]}.`]}},
 ()=>({q:['Cái bánh nào hình tròn?','Which bake is round?'],o:[qCake('cookie'),qCake('bread')],ok:['Bánh quy hình tròn.','A cookie is round.']})
];

function bake(t,who,then){
 const lv=Math.min(4,Math.max(1,cur?.lv||1)),at=cur,F=S.fin,dough=DOUGH.includes(t),wantY=YEAST.includes(t),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
 let useY=wantY&&F.ex.yeast>=Shop.batch(),noY=false;
 const list=()=>['stir',dough?'knead':'pour',...(useY?['rise']:[]),'heat','oven'];
 // Mỗi bước là một màn: dải các bước ở trên, cảnh làm bánh ở dưới
 const scene=(k,html)=>{frame(TOTAL,4);const a=list(),s=$('.stage');s.innerHTML=`<div class="bk bk-${k}">${bkStrip(a,a.indexOf(k))}<div class="bkm">${html}</div></div>`;$('.foot').innerHTML='';return s};
 const nextBtn=fn=>{$('.foot').innerHTML=`<button class="big pk" id="nx">${U('Tiếp','Next')}${ic('go')}</button>`;$('#nx').onclick=fn};
 const STEPS={stir,knead,pour,rise,heat,oven},after=k=>{const a=list();STEPS[a[a.indexOf(k)+1]]()};
 const good=(k,text)=>{snd.good();tell(who,text,1);nextBtn(()=>after(k))};

 // Bánh cần men mà tiệm hết men: bé chọn ra chợ mua, hoặc làm bánh không men
 function askYeast(){
  const nb=Shop.batch(),hv=F.ex.yeast,can=F.money>=nb-hv;scene('stir',`<div class="bkw">${bkBowl(MON[t][0],false)}</div><div class="card bky"><i>${ic('yeast')}</i><b>${hv}</b></div>`);
  tell(who,L(`Bột ${CAKES[t]} cần men thì mới nở phồng, mà tiệm mình ${hv?`chỉ còn ${ch(hv)} gói men, không đủ cho ${ch(nb)} cái bánh`:'hết men rồi'}. `,`This dough needs yeast to puff up, but the bakery has ${hv?`only ${E(hv,'packet')} left, not enough for ${E(nb,'cake')}`:'no yeast left'}. `)+(can?L('Bé ra chợ mua men, hay làm bánh không có men?','Shall we buy some at the market, or bake without yeast?'):L('Hũ tiền cũng hết rồi, nên lần này mình làm bánh không có men nhé.','The jar is empty too, so this time we bake without yeast.')));fit(1.3,'.bkm');
  $('.foot').innerHTML=(can?`<button class="big" id="mk">${ic('stall')}${U('Ra chợ mua men','Buy yeast')}</button>`:'')+`<button class="big wt" id="ny">${U('Làm không men','No yeast')}</button>`;
  if(can)$('#mk').onclick=()=>{hush();snd.pop(2);cho(()=>{cur=at;bake(t,who,then)},false,'yeast')};
  $('#ny').onclick=()=>{noY=true;stir()};
 }
 // 1. Khuấy bột: mỗi lần chạm là thìa quay một vòng, đếm thành tiếng; đủ số vòng thì bột quyện đều
 function stir(){
  if(wantY&&!useY&&!noY)return askYeast();
  const n=rnd(...BK_N.stir[lv-1]),A0=-.7;let i=0,busy=false,yIn=!useY;
  const st=scene('stir',`<button class="bkb" id="bw" aria-label="${U('Tô bột: chạm để khuấy','Mixing bowl: tap to stir')}">${bkBowl(MON[t][0],useY)}</button><div class="bkr">${useY?`<button class="src hint" id="ys" aria-label="${U('Gói men: chạm để rắc vào tô','Yeast packet: tap to add it')}">${ic('yeast')}<span>${U('men','yeast')}</span></button>`:''}${bkCount('stir',n,lv)}</div>`);
  const sp=$('.spn',st),sw=$('.swl',st),ask=L(`Khuấy bột ${ch(n)} vòng cho thật đều. Chạm vào tô để khuấy nhé!`,`Stir it ${en(n)} times until it is well mixed. Tap the bowl to stir!`);
  tell(who,useY?L(`Bột ${CAKES[t]} cần men thì mới nở phồng. Bé chạm gói men để rắc men vào tô nhé!`,'This dough needs yeast to puff up. Tap the yeast packet to sprinkle it in!'):(noY?L('Không có men thì bánh hơi dẹt một chút, nhưng vẫn ngon. ','Without yeast it will be a little flat, but still yummy. '):'')+ask);fit(1.3,'.bkm');
  if(useY)$('#ys').onclick=()=>{yIn=true;snd.pop(4);$('#ys').remove();$('.yst',st).classList.add('in');tell(who,L('Men vào tô rồi. ','The yeast is in. ')+ask)};
  // Thìa đi một vòng quanh tô; phòng khi máy không chạy hoạt hình thì vẫn tính là xong
  const spin=done=>{const t0=performance.now(),D=calm?1:460,b=i-1;let end=false;const fin=()=>{if(!end){end=true;done()}};
   const f=now=>{if(end||!st.isConnected)return;const k=Math.min(1,(now-t0)/D),a=A0+(b+k)*2*Math.PI;sp.style.transform=`translate(${(150+60*Math.cos(a)).toFixed(1)}px,${(98+20*Math.sin(a)).toFixed(1)}px)`;sw.style.transform=`rotate(${Math.round((b+k)*360)}deg)`;k<1?requestAnimationFrame(f):fin()};
   requestAnimationFrame(f);setTimeout(fin,D+300)};
  $('#bw').onclick=()=>{
   if(!yIn){snd.no();shake($('#ys'));return tell(who,L('Rắc men vào trước đã. Bé chạm gói men nhé!','The yeast goes in first. Tap the yeast packet!'))}
   if(busy||i>=n)return;busy=true;i++;snd.pop(i);say(num(i),true);bkTick(st,i);$('.wig',st).classList.add('off');$('.raw',st).style.opacity=1-i/n;$('.mix',st).style.opacity=i/n;if(useY)$('.yst',st).style.opacity=1-i/n;
   spin(()=>{busy=false;if(i==n&&st.isConnected)good('stir',L(`Đủ ${ch(n)} vòng rồi! ${dough?'Bột quyện lại thành một khối rồi.':'Bột mịn rồi đó.'}`,`That is ${E(n,'stir')}! ${dough?'It has come together into a dough.':'The batter is nice and smooth.'}`))})};
 }
 // 2a. Nhào bột: mỗi lần chạm là ấn cục bột một lần. Tiệm có máy nhào bột thì máy nhào thay tay bé (kneadM).
 function knead(){
  const n=rnd(...BK_N.knead[lv-1]);if(F.up.may)return kneadM(n);let i=0,busy=false;
  const st=scene('knead',`<button class="bkb" id="dg" aria-label="${U('Cục bột: chạm để nhào','Dough: tap to knead')}">${bkKnead()}</button><div class="bkr">${bkCount('knead',n,lv)}</div>`),d=$('.dgh',st);
  tell(who,L(`Nhào bột ${ch(n)} lần cho dẻo. Chạm vào cục bột để ấn nhé!`,`Knead the dough ${en(n)} times to make it soft and stretchy. Tap the dough to press it!`));fit(1.3,'.bkm');
  $('#dg').onclick=()=>{if(busy||i>=n)return;busy=true;i++;snd.pop(i);say(num(i),true);bkTick(st,i);d.classList.remove('sq');void d.getBoundingClientRect();d.classList.add('sq');$('.lmp',st).style.opacity=1-i/n;
   setTimeout(()=>{busy=false;if(i==n&&st.isConnected)good('knead',L(`${ch(n)} lần rồi! Bột dẻo và mịn rồi.`,`${en(n)} times! The dough is soft and smooth.`)+(wantY&&!useY?L(' Không có men nên mình không cần ủ bột.',' There is no yeast, so we do not need to let it rise.'):''))},calm?60:380)};
 }
 // Máy nhào bột: bé đặt số vòng cho đúng công thức (dấu cộng thêm một vòng, dấu trừ bớt một vòng) rồi bấm Chạy máy.
 // Trang công thức nằm trên, máy và bảng đặt số vòng nằm cạnh nhau ở dưới.
 // Máy quay vòng nào thì đếm vòng đó thành tiếng, chấm tròn sáng dần lên.
 function kneadM(n){
  let c=0,miss=0,lock=false;const pm=(id,lab,plus)=>`<button class="mn${plus?' pl':''}" id="${id}" aria-label="${lab}"><svg viewBox="-24 -24 48 48"><path d="M-13 0H13${plus?'M0-13V13':''}" stroke="currentColor" stroke-width="8" stroke-linecap="round"/></svg></button>`;
  const st=scene('knead',`<div class="book bkh"><h3>${U(CAKES[t],CAKES_EN[t])}</h3><div class="rl now">${bkIc('knead')}${lv>1?`<b>${n}</b>`:''}<div class="bkd" style="--n:${Math.min(n,5)}">${rep(n,()=>'<i class="on"></i>')}</div></div></div><i class="brk"></i><div class="bko mxr" id="mx">${mayPic(0)}</div><div class="card bkl" id="dl"><h3>${U('Máy nhào mấy vòng','Mixer turns')}</h3><div class="bkd" id="md" style="--n:5"></div><div class="pmr">${pm('dn',U('Bớt một vòng','One turn fewer'))}<b class="num" id="lvn"></b>${pm('up',U('Thêm một vòng','One more turn'),1)}</div></div>`);
  if(has3())setTimeout(()=>{if(st.isConnected){mayUrl(1);mayUrl(2)}},500);
  const draw=()=>{$('#md').innerHTML=rep(Math.max(5,c),j=>`<i class="${j<c?'on':''}"></i>`);$('#lvn').textContent=c};
  const set=d=>{if(lock)return;const v=c+d;if(v<0||v>10){snd.no();return shake($('#dl'))}c=v;d>0?snd.pop(c):snd.back();say(num(c),true);draw()};
  $('#up').onclick=()=>set(1);$('#dn').onclick=()=>set(-1);draw();
  tell(who,L(`Tiệm mình có máy nhào bột rồi! Công thức cần nhào ${ch(n)} vòng. Bé chạm dấu cộng để đặt máy ${ch(n)} vòng, rồi bấm Chạy máy nhé!`,`We have a dough mixer now! The recipe says ${E(n,'turn')}. Tap plus to set the mixer to ${en(n)}, then press Start!`));fit(1.3,'.bkm');
  $('.foot').innerHTML=`<button class="big" id="ok">${ic('ok')}${U('Chạy máy','Start')}</button>`;
  $('#ok').onclick=()=>{if(lock)return;
   if(c!=n){miss++;snd.no();shake($('#dl'));const d=Math.abs(n-c),say2=lv<3||miss>1;
    return tell(who,c<n?L(`Chưa đủ. Công thức cần ${ch(n)} vòng, máy mới đặt ${ch(c)} vòng. ${say2?`Thêm ${ch(d)} vòng nữa nhé!`:'Cần thêm mấy vòng nữa nhỉ?'}`,`Not enough. The recipe says ${E(n,'turn')}, and the mixer is set to ${en(c)}. ${say2?`Add ${en(d)} more!`:'How many more do we need?'}`)
     :L(`Nhiều quá, nhào lâu thì bột bị dai. Công thức cần ${ch(n)} vòng, máy đang đặt ${ch(c)} vòng. ${say2?`Bớt ${ch(d)} vòng nhé!`:'Cần bớt mấy vòng nhỉ?'}`,`Too many, and the dough would get tough. The recipe says ${E(n,'turn')}, and the mixer is set to ${en(c)}. ${say2?`Take off ${en(d)}!`:'How many should we take off?'}`))}
   lock=true;$('.foot').innerHTML='';const mx=$('#mx'),dots=()=>$$('#md i',st);let i=0,ph=0;mx.classList.add('run');dots().forEach(e=>e.classList.remove('on'));
   // móc nhào quay: đổi lần lượt ba hình chụp của máy
   const sp=setInterval(()=>{if(!st.isConnected)return clearInterval(sp);ph=(ph+1)%3;const im=$('img',mx);if(im&&has3()){const u=mayUrl(ph);if(u)im.src=u}},calm?420:140);
   const turn=()=>{if(!st.isConnected)return clearInterval(sp);i++;snd.pop(i);say(num(i),true);dots()[i-1]?.classList.add('on');
    if(i<n)return void setTimeout(turn,calm?220:LANG=='both'?1300:900);
    setTimeout(()=>{clearInterval(sp);if(!st.isConnected)return;mx.classList.remove('run');good('knead',L(`Máy quay đủ ${ch(n)} vòng rồi! Bột dẻo và mịn, mà tay bé không mỏi.`,`The mixer has done ${E(n,'turn')}! The dough is soft and smooth, and your arms are not tired.`)+(wantY&&!useY?L(' Không có men nên mình không cần ủ bột.',' There is no yeast, so we do not need to let it rise.'):''))},calm?120:800)};
   tell(who,L(`Đúng rồi, ${ch(n)} vòng! Máy chạy nào, mình cùng đếm nhé.`,`That’s right, ${E(n,'turn')}! Off it goes. Let us count together.`),1);setTimeout(turn,calm?120:LANG=='both'?3800:2300)};
 }
 // 2b. Bánh bột lỏng: múc từng muỗng bột vào khuôn, bột dâng lên từng vạch
 function pour(){
  const n=rnd(...BK_N.pour[lv-1]);let i=0,busy=false;
  const st=scene('pour',`<button class="bkb" id="tn" aria-label="${U('Khuôn bánh: chạm để múc bột vào','Cake tin: tap to pour in a scoop')}">${bkTin(t,n)}</button><div class="bkr">${bkCount('pour',n,lv)}</div>`),dr=$('.drp',st),ld=$('.ldl',st);
  tell(who,L(`Múc ${ch(n)} muỗng bột vào khuôn cho đầy. Chạm vào khuôn để múc nhé!`,`Fill the tin with ${E(n,'scoop')} of batter. Tap the tin to pour one in!`));fit(1.3,'.bkm');
  $('#tn').onclick=()=>{if(busy||i>=n)return;busy=true;i++;snd.pop(i);say(num(i),true);bkTick(st,i);for(const e of[dr,ld]){e.classList.remove('go');void e.getBoundingClientRect();e.classList.add('go')}
   setTimeout(()=>{if(!st.isConnected)return;$('.lvl',st).style.transform=`translateY(${(-i/n*124).toFixed(1)}px)`;busy=false;if(i==n)good('pour',L(`Đủ ${ch(n)} muỗng, khuôn đầy rồi!`,`${E(n,'scoop')}, and the tin is full!`))},calm?60:300)};
 }
 // 3. Ủ bột: men cần thời gian. Bé chạm đồng hồ, kim quay hết một vòng thì bột nở to gấp đôi.
 function rise(){
  const D=calm?700:LANG=='both'?8000:5200;let on=false;
  const st=scene('rise',`<div class="bkw">${bkRise()}</div><button class="bkb clk" id="ck" aria-label="${U('Đồng hồ: chạm để bắt đầu chờ','Clock: tap to start waiting')}">${bkClock()}</button>`),bk=$('.bk',st);
  tell(who,L('Men cần thời gian để làm bột nở. Mình đậy khăn lại rồi chờ kim đồng hồ quay hết một vòng. Bé chạm vào đồng hồ để bắt đầu chờ nhé!','Yeast needs time to make the dough rise. We cover the bowl with a cloth and wait for the clock hand to go all the way round. Tap the clock to start!'));fit(1.3,'.bkm');
  $('#ck').onclick=()=>{if(on)return;on=true;snd.pop(2);bk.style.setProperty('--d',D+'ms');bk.classList.add('rgo');
   tell(who,L('Men đang thổi những bong bóng tí hon, làm bột phồng lên từ từ.','The yeast is blowing tiny bubbles, and the dough slowly puffs up.'));
   setTimeout(()=>{if(!st.isConnected)return;bk.classList.add('rup');good('rise',L('Kim quay hết một vòng rồi. Bột nở to gấp đôi!','The hand has gone all the way round. The dough is twice as big!'))},D)};
 }
 // 4. Làm nóng lò: chỉnh mức nóng cho đúng công thức. Dấu cộng (hoặc chạm vào ngọn lửa) là nóng hơn, dấu trừ là bớt nóng.
 function heat(){
  const k=HEAT[t];let c=lv==1?0:any([0,1,2,3,4,5].filter(x=>x!=k&&Math.abs(x-k)<4)),miss=0,lock=false;
  const st=scene('heat',`<div class="bko" id="ov">${ovenPic(0)}</div><div class="bkr"><div class="book bkh"><h3>${U(CAKES[t],CAKES_EN[t])}</h3><div class="rl now">${lv<3?`<span class="fls">${rep(k,()=>bkFlame(1))}</span>`:''}${lv>1?`<b>${k}</b>`:''}</div></div><div class="card bkl" id="dl"><h3>${U('Lò nóng mức','Oven heat')}</h3><button class="fls" id="fl" aria-label="${U('Nóng thêm một mức','One level hotter')}"></button><div class="pmr"><button class="mn" id="dn" aria-label="${U('Bớt nóng một mức','One level cooler')}"><svg viewBox="-24 -24 48 48"><path d="M-13 0H13" stroke="currentColor" stroke-width="8" stroke-linecap="round"/></svg></button><b class="num" id="lvn"></b><button class="mn pl" id="up" aria-label="${U('Nóng thêm một mức','One level hotter')}"><svg viewBox="-24 -24 48 48"><path d="M-13 0H13M0-13V13" stroke="currentColor" stroke-width="8" stroke-linecap="round"/></svg></button></div></div></div>`);
  const draw=()=>{$('#fl').innerHTML=rep(5,j=>bkFlame(j<c));$('#lvn').textContent=c};
  const set=d=>{if(lock)return;const v=c+d;if(v<0||v>5){snd.no();return shake($('#dl'))}c=v;d>0?snd.pop(c):snd.back();say(num(c),true);draw()};
  $('#fl').onclick=$('#up').onclick=()=>set(1);$('#dn').onclick=()=>set(-1);draw();
  tell(who,L(`${CAKES[t]} cần lò nóng mức ${ch(k)}. ${c?`Lò đang ở mức ${ch(c)}. `:''}Chạm dấu cộng cho lò nóng hơn, dấu trừ cho bớt nóng nhé!`,`The ${CAKES_EN[t]} needs the oven at level ${en(k)}. ${c?`It is at level ${en(c)} now. `:''}Tap plus to make it hotter and minus to cool it down!`));fit(1.3,'.bkm');
  $('.foot').innerHTML=`<button class="big" id="ok">${ic('ok')}${U('Xong','Done')}</button>`;
  $('#ok').onclick=()=>{if(lock)return;
   if(c==k){lock=true;snd.pop(5);$('#ov').innerHTML=ovenPic(1);$('#ov').classList.add('fire');$('.foot').innerHTML='';tell(who,L(`Đúng rồi, mức ${ch(k)}! Chờ một chút cho lò nóng lên nhé.`,`That’s right, level ${en(k)}! Let us wait a moment while it heats up.`),1);
    return void setTimeout(()=>{if(!st.isConnected)return;snd.good();$('#ov').classList.remove('fire');nextBtn(()=>after('heat'))},calm?300:1800)}
   miss++;snd.no();shake($('#dl'));const d=Math.abs(k-c),say2=lv<3||miss>1,nowV=c?`lò đang ở mức ${ch(c)}`:'lò chưa bật',nowE=c?`the oven is at level ${en(c)}`:'the oven is still off';
   tell(who,c<k?L(`Chưa đủ nóng. Công thức cần mức ${ch(k)}, ${nowV}. ${say2?`Thêm ${ch(d)} mức nữa nhé!`:'Cần thêm mấy mức nữa nhỉ?'}`,`Not hot enough. The recipe says level ${en(k)}, and ${nowE}. ${say2?`Go up ${E(d,'level')}!`:'How many more levels do we need?'}`)
    :L(`Nóng quá, bánh sẽ cháy mất! Công thức cần mức ${ch(k)}, ${nowV}. ${say2?`Bớt ${ch(d)} mức nhé!`:'Cần bớt mấy mức nhỉ?'}`,`Too hot, the cake would burn! The recipe says level ${en(k)}, and ${nowE}. ${say2?`Go down ${E(d,'level')}!`:'How many levels should we go down?'}`))};
 }
 // 5. Cho bánh vào lò, rồi trả lời hai câu đố trong lúc chờ. Mỗi câu đúng là bánh chín thêm một nửa.
 function oven(){
  const raw={...mini(t),c:5,face:1},ids=QUIZ.map((q,j)=>j),q1=deal('quiz',ids),qs=[q1,deal('quiz',ids,q1)];
  const st=scene('oven',`<div class="bko" id="ov">${ovenPic(1)}</div><button class="bkb btr hint" id="tr" aria-label="${U('Khay bánh: chạm để cho vào lò','Baking tray: tap to put it in the oven')}"><span class="trc">${cake(raw)}</span></button>`),m=$('.bkm',st);
  tell(who,(MAN(t)?L('Đế bánh đã phết sốt cà chua và rắc phô mai rồi. ','The base has tomato sauce and cheese on it now. '):'')+L('Lò nóng rồi! Bé chạm vào khay bánh để cho bánh vào lò nhé.','The oven is hot! Tap the tray to put the cake in the oven.'));fit(1.25,'.bkm');
  const quiz=j=>{const q=QUIZ[qs[j]](),ask=L(q.q[0],q.q[1]);
   m.classList.toggle('hasp',!!q.p);m.innerHTML=`<div class="bkq"><div class="bko fire">${ovenIn(raw,1)}</div><i class="bkp" style="--p:${j/2}" aria-hidden="true"></i></div>${q.p?`<div class="card qpic">${q.p}</div>`:''}<div class="opts qz">${mix(q.o.map((o,x)=>x)).map(x=>`<button class="opt" data-x="${x}" aria-label="${esc(U(q.o[x][1],q.o[x][2]))}"><span class="qp">${q.o[x][0]}</span><small>${esc(U(q.o[x][1],q.o[x][2]))}</small></button>`).join('')}</div>`;$('.foot').innerHTML='';
   tell(who,(j?L('Thêm một câu nữa nhé! ','One more! '):L('Trong lúc chờ bánh chín, mình đố bé nhé! ','While the cake bakes, here is a riddle for you! '))+ask);fit(1.25,'.bkm');
   $$('.qz .opt',st).forEach(b=>b.onclick=()=>{
    if(+b.dataset.x){snd.no();b.classList.add('out');return tell(who,L('Chưa phải rồi. Bé nghĩ lại nhé! ','Not that one. Have another think! ')+ask)}
    $$('.qz .opt',st).forEach(o=>{o.onclick=null;if(o!=b)o.classList.add('out')});b.classList.add('yes');snd.good();$('.bkp',st).style.setProperty('--p',(j+1)/2);
    tell(who,L('Đúng rồi! ','That’s right! ')+L(q.ok[0],q.ok[1])+(j?'':L(' Bánh chín được một nửa rồi.',' The cake is halfway done.')),1);nextBtn(()=>j?ding():quiz(1))})};
  const ding=()=>{if(!st.isConnected)return;m.classList.remove('hasp');m.innerHTML=`<div class="bko pop">${ovenIn({...mini(t),c:2,face:0},0)}</div>`;snd.ding();tell(who,L('Ting! Bánh chín rồi, thơm quá! Lò còn nóng lắm, mình đeo găng tay rồi mới mở nhé.','Ding! The cake is baked, and it smells so good! The oven is still very hot, so we put on oven gloves before we open it.'),1);
   $('.foot').innerHTML=`<button class="big" id="op">${U('Mở lò','Open the oven')}</button>`;$('#op').onclick=then;fit(1.25,'.bkm')};
  $('#tr').onclick=()=>{const b=$('#tr'),o=$('#ov').getBoundingClientRect(),r=b.getBoundingClientRect(),z=+m.style.zoom||1;b.onclick=null;snd.pop(3);b.classList.remove('hint');
   b.style.setProperty('--tx',((o.left+o.width/2-r.left-r.width/2)/z).toFixed(0)+'px');b.style.setProperty('--ty',((o.top+o.height*.62-r.top-r.height/2)/z).toFixed(0)+'px');b.classList.add('in');
   setTimeout(()=>{if(st.isConnected)quiz(0)},calm?80:540)};
 }
 stir();
}
