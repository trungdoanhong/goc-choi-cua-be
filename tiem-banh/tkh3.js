/* Toán khó hơn, chặng 3 "Chia vào hộp": làm quen phép chia (khu và bảng chọn màn ở tkh.js; khay và hàng bánh dùng lại của chặng 2, tkh2.css).
   Dấu chia viết ":" như sách ở Việt Nam; khi chỉ bật tiếng Anh thì là "÷".
   Màn 1, chia đều cho các bạn: mỗi lần chạm, mỗi bạn được thêm một cái; 12 : 3 là số bánh của mỗi bạn.
   Màn 2, xếp vào hộp: mỗi lần chạm xếp đầy một hộp; 15 : 5 là số hộp.
   Màn 3, nhân và chia: khay 5 × 3 = 15 đã biết; đếm số hàng để thấy 15 : 5 = 3.
   Màn 4, chia còn dư: xếp hộp tới khi không đủ một hộp nữa; viết số hộp và số bánh còn dư.
   Mỗi bài hai bước như chặng 1, 2: bước làm (.play.tkhlam), rồi bước viết. Tiến độ: S.done['0-51'] tới ['0-54']. Không có trường lưu mới. */
const TKH_M3=[['Chia đều cho các bạn','Sharing with friends'],['Xếp vào hộp','Packing boxes'],['Nhân và chia','Times and divide'],['Chia còn dư','Some left over']];
// Các bạn được chia bánh ở màn 1: Thỏ, Mèo, Vịt, Cừu, Heo (bạn Gấu dẫn bài nên không nhận)
const TKH_BAN=[0,2,7,8,6];
// Một hộp bánh vẽ bằng SVG (hình ở bảng chọn màn): c cái xếp một hàng, mỗi ô rộng q
const tkhHop3G=(c,x=0,y=0,q=9)=>`<g transform="translate(${x} ${y})"><rect x=".8" y=".8" width="${c*q+5.4}" height="${q+5.4}" rx="3.5" fill="#f6dcb4" stroke="#c98f4a" stroke-width="1.6"/>${rep(c,j=>`<g transform="translate(${3.5+j*q+q/2} ${3.5+q/2}) scale(${q*.019})">${ITEM.pip()}</g>`)}</g>`;
TKH.push({k:'chia',b:50,n:['Chia vào hộp','Sharing into boxes'],m:['Bé làm quen phép chia: chia đều, xếp vào hộp','Meet dividing: equal shares, packing boxes'],c:'#d9e9ff',pic:()=>`<svg viewBox="0 0 48 48" aria-hidden="true">${tkhHop3G(4,3.3,3.5)}${tkhHop3G(4,3.3,17.3)}${tkhHop3G(4,3.3,31.1)}</svg>`,go:l=>tkhChia(l),
 noi:()=>L('Chia vào hộp: bé chia bánh cho đều, rồi xếp bánh vào hộp.','Sharing into boxes: share the cakes equally, then pack them into boxes.')});
// Ra đề cho màn lv, bài thứ i (0 tới 4), khác đề vừa làm. b: số chia (màn 1: số bạn; màn 2, 4: số cái mỗi hộp; màn 3: số cái mỗi hàng),
// q: kết quả, d: số dư (chỉ màn 4), p: số bánh. tkhChia.de: bài thử tự động chọn đề.
const tkhDe3=(lv,i,not)=>{for(let g=0;;g++){let b,q,d=0;const R=rnd;
  if(tkhChia.de)({b,q,d=0}=tkhChia.de(lv,i));
  else if(lv==1)[b,q]=[[2,R(2,3)],[2,R(4,5)],[3,R(2,4)],[4,R(2,4)],[5,R(2,4)]][i];
  else if(lv==2)[b,q]=[[2,R(2,4)],[5,R(2,4)],[10,R(2,4)],[3,R(2,5)],[4,R(2,5)]][i];
  else if(lv==3)[b,q]=[[2,R(3,5)],[5,R(2,5)],[10,R(2,5)],[3,R(3,6)],[4,R(3,6)]][i];
  else[b,q,d]=[[2,R(2,4),1],[5,R(2,3),R(1,4)],[10,R(2,3),R(1,9)],[3,R(2,5),R(1,2)],[4,R(2,5),R(1,3)]][i];
  const p=b*q+d,k=p+':'+b;if(k!=not?.k||g>30||tkhChia.de)return{b,q,d,p,k}}};
function tkhChia(lv){
 hush();const C=TKH.find(c=>c.k=='chia'),N=5,ten=TKH_M3[lv-1];let i=0,de=null;
 const banh=ic('pip'),hang=n=>E(n,'row'),hop=n=>E(n,'box','boxes');
 const bai=()=>{
  de=tkhDe3(lv,i,de);const{b,q,d,p}=de,ban=lv==1,khay=lv==3,du3=lv==4,kiTu=!i,dau=U(':','÷');
  // n: số lần bé đã làm (màn 1: số vòng chia, cũng là số bánh mỗi bạn đang có; màn 2, 4: số hộp đã xếp; màn 3: số hàng đã đếm)
  // hg: thứ tự đếm của từng hàng ở màn 3 (0: chưa đếm)
  let n=0,pha='lam',xong=false,daNoi=false;const hg=Array(q).fill(0);
  const het=()=>n==q,con=()=>p-n*b;
  frame(N,i,gocHoc);const pl=$('.play');pl.classList.add('ghp','tkhp');
  const mat=ban?TKH_BAN.slice(0,b).map(f=>[pal(f,0),pal(f,1)]):[];
  const o=co=>co?`<i>${banh}</i>`:'<i class="o"></i>',chuHop=()=>U(`${n} hộp`,`${n} ${n==1?'box':'boxes'}`);
  // Khay bánh chưa chia (màn 1, 2, 4): mỗi hàng b cái, hàng đã lấy thì để ô trống; màn 4 có thêm hàng lẻ d cái ở cuối
  const nguon=()=>`<div class="tkxw"><div class="tkx ng" style="--c:${b}">${rep(q,j=>`<button class="tkxr${j<n?' o':''}" data-r="${j}" aria-label="${U('Hàng','Row')} ${j+1}: ${j<n?U('đã lấy','taken'):b}">${rep(b,()=>o(j>=n))}</button>`)}${d?`<button class="tkxr le${het()?' nay':''}" data-r="${q}" aria-label="${U('Hàng lẻ','Short row')}: ${d}">${rep(d,()=>o(1))}</button>`:''}</div><small class="tkxl${het()?' co':''}">${con()?U(`còn ${con()} cái`,`${con()} left`):U('hết bánh','no cakes left')}</small></div>`;
  // Màn 1: mỗi bạn một cột bánh, mặt bạn ở dưới
  const banBe=()=>`<div class="tkxw"><div class="tkcn ban" role="group" aria-label="${U(`${b} bạn`,`${b} friends`)}">${TKH_BAN.slice(0,b).map((f,j)=>`<div class="tkcc" role="img" aria-label="${U(PALS[f][0],PALS_EN[f])}: ${n}"><span class="tkcs">${rep(q,t=>t<n?`<i${t==n-1?' class="nay"':''}>${banh}</i>`:'<i class="o"></i>')}</span><span class="tkcf">${mat[j][n?1:0]}</span></div>`).join('')}</div><small class="tkxl${het()?' co':''}">${U(`mỗi bạn ${n} cái`,`${n} each`)}</small></div>`;
  // Màn 2, 4: mỗi hộp đã xếp là một hàng b cái có số thứ tự; còn xếp được thì có sẵn một hộp trống chờ
  const cacHop=()=>`<div class="tkxw"><div class="tkcn hop" style="--c:${b};--r:${q}" role="group" aria-label="${chuHop()}">${rep(n,j=>`<div class="tkxr tkcb dm${j==n-1?' nay':''}" data-n="${j+1}">${rep(b,()=>o(1))}</div>`)}${n<q?`<div class="tkxr tkcb o">${rep(b,()=>o(0))}</div>`:''}</div><small class="tkxl${het()?' co':''}">${chuHop()}</small></div>`;
  // Màn 3: khay như chặng 2, số ghi ở cuối hàng là số hàng đã đếm
  const khayBanh=()=>`<div class="tkxw"><div class="tkx" style="--c:${b}">${hg.map((t,j)=>`<button class="tkxr${t?' dm':''}${t&&t==n?' nay':''}" data-r="${j}"${t?` data-n="${t}"`:''} aria-label="${U('Hàng','Row')} ${j+1}${t?': '+t:''}">${rep(b,()=>o(1))}</button>`).join('')}</div></div>`;
  const hinh=()=>khay?khayBanh():nguon()+(ban?banBe():cacHop());
  // Dòng viết kết quả dưới hình
  const so=(v,t)=>`<b class="ben" data-t="${t}">${v}</b>`;
  const dongViet=x=>khay?`<div class="gpe tkhe tkxe" role="group" aria-label="${b} × ${q} = ${p}. ${p} ${dau} ${b} ="><small class="tkxb">${b} × ${q} = ${p}</small><b>${p}</b><i>${dau}</i><b>${b}</b><i>=</i>${x.boxes(0)}</div>`
   :`<div class="gpe tkhe tkxe co${du3?' du':''}" role="group" aria-label="${p} ${dau} ${b} =">${so(p,U('cái bánh','cakes'))}<i>${dau}</i>${so(b,ban?U('số bạn','friends'):U('mỗi hộp','in a box'))}<i>=</i>${x.boxes(0)}${du3?`<span class="tkhp tkcd"><span class="tkcdu">${U('dư','left over')}</span>${x.boxes(1)}</span>`:''}</div>`;
  // Lời bạn Gấu
  const pc=()=>`${ch(p)} chia ${ch(b)}`,pe=()=>`${en(p)} divided by ${en(b)}`;
  const hoi=()=>ban?(kiTu?L(`Có ${ch(p)} cái bánh, chia đều cho ${ch(b)} bạn. Mỗi lần bé chạm là mỗi bạn được thêm một cái. Mỗi bạn được mấy cái?`,`There are ${en(p)} cakes to share equally among ${en(b)} friends. Each tap gives every friend one more cake. How many cakes does each friend get?`)
     :L(`${ch(p)} cái bánh chia đều cho ${ch(b)} bạn. Mỗi bạn được mấy cái?`,`${en(p)} cakes shared equally among ${en(b)} friends. How many cakes does each friend get?`))
   :khay?L(`${ch(b)} nhân ${ch(q)} bằng ${ch(p)}. Vậy ${pc()} bằng mấy?`,`${en(b)} times ${en(q)} makes ${en(p)}. So what is ${pe()}?`)+(kiTu?L(' Bé chạm từng hàng để đếm số hàng nhé!',' Tap each row to count the rows!'):'')
   :du3?(kiTu?L(`Có ${ch(p)} cái bánh, mỗi hộp xếp ${ch(b)} cái. Bé xếp cho tới khi không đủ một hộp nữa nhé! Xếp được mấy hộp, còn dư mấy cái?`,`There are ${en(p)} cakes, and each box holds ${en(b)}. Fill boxes until there are not enough cakes for one more! How many boxes can you fill, and how many cakes are left over?`)
     :L(`${ch(p)} cái bánh, mỗi hộp xếp ${ch(b)} cái. Xếp được mấy hộp, còn dư mấy cái?`,`${en(p)} cakes, and each box holds ${en(b)}. How many boxes can you fill, and how many cakes are left over?`))
   :(kiTu?L(`Có ${ch(p)} cái bánh, mỗi hộp xếp ${ch(b)} cái. Mỗi lần bé chạm là xếp đầy một hộp. Xếp được mấy hộp?`,`There are ${en(p)} cakes, and each box holds ${en(b)}. Each tap fills one box. How many boxes can you fill?`)
     :L(`${ch(p)} cái bánh, mỗi hộp xếp ${ch(b)} cái. Xếp được mấy hộp?`,`${en(p)} cakes, and each box holds ${en(b)}. How many boxes can you fill?`));
  const xongDem=()=>ban?L(`Hết bánh rồi! Mỗi bạn được ${ch(q)} cái.`,`No cakes left! Each friend gets ${en(q)}.`)+(kiTu?L(` Viết là ${pc()}.`,` We write it as ${pe()}.`):'')
   :khay?L(`${ch(q)} hàng! ${ch(p)} cái bánh, mỗi hàng ${ch(b)} cái thì được ${ch(q)} hàng.`,`${hang(q)}! ${en(p)} cakes in rows of ${en(b)} make ${hang(q)}.`)
   :du3?L(`Còn ${ch(d)} cái, không đủ một hộp nữa. Xếp được ${ch(q)} hộp, còn dư ${ch(d)} cái.`,`${en(d)} left, not enough for another box. That fills ${hop(q)}, with ${en(d)} left over.`)
   :L(`Hết bánh rồi! Xếp được ${ch(q)} hộp.`,`No cakes left! That fills ${hop(q)}.`)+(kiTu?L(` Viết là ${pc()}.`,` We write it as ${pe()}.`):'');
  const dung=()=>khay?L(`Đúng rồi! ${ch(b)} nhân ${ch(q)} bằng ${ch(p)}, nên ${pc()} bằng ${ch(q)}.`,`That’s right! ${en(b)} times ${en(q)} makes ${en(p)}, so ${pe()} is ${en(q)}.`)
   :du3?L(`Đúng rồi! ${pc()} được ${ch(q)}, còn dư ${ch(d)}.`,`That’s right! ${pe()} is ${en(q)}, with ${en(d)} left over.`)
   :L(`Đúng rồi! ${pc()} bằng ${ch(q)}.`,`That’s right! ${pe()} is ${en(q)}.`);
  const cachViet=()=>du3?L('Bé viết số hộp trước, rồi viết số bánh còn dư nhé!','Write the number of boxes first, then the cakes left over!'):GHM=='chon'?L('Bé chọn kết quả, rồi tô theo nét mờ nhé!','Pick the answer, then trace the dotted line!'):L('Bé viết kết quả vào ô nhé!','Write the answer in the box!');
  const goiY=x=>!het()?(ban?L('Bé chia cho hết bánh đã nhé!','Share out all the cakes first!'):khay?L('Bé chạm từng hàng để đếm đã nhé!','Tap each row to count first!'):L('Bé xếp bánh vào hộp đã nhé!','Pack the cakes into boxes first!'))
   :ban?L('Bé đếm số bánh của một bạn nhé!','Count the cakes one friend has!'):khay?L('Bé đếm số hàng nhé!','Count the rows!'):du3&&x&&x.fi?L('Bé đếm số bánh còn ở khay nhé!','Count the cakes left on the tray!'):L('Bé đếm số hộp nhé!','Count the boxes!');
  // Hàng nút dưới hình theo đúng tình hình lúc này
  const nutr=()=>{const z=$('#tkhz'),w=$('#tkhw');if(z)z.hidden=xong||!n;
   if(w){const co=het()&&!xong;w.hidden=!co;w.classList.toggle('hht',co&&pha=='lam')}};
  const lop=()=>pl.classList.toggle('tkhlam',pha=='lam'&&!xong);
  // Vẽ lại hình tại chỗ
  const ve=()=>{const K=$('#tkhk');if(!K)return;K.innerHTML=hinh();nutr()};
  const sang=t=>{if(xong||pha==t)return;pha=t;snd.pop(2);lop();nutr();fit(innerWidth<600?1:1.2,'#vo');
   if(t=='viet'&&!daNoi){daNoi=true;tell(GW,cachViet())}};
  const xongRoi=()=>{snd.no();shake($('#tkhw'));tell(GW,L('Xong rồi! Bé chạm nút Viết kết quả nhé.','All done! Tap the Write the answer button.'))};
  // Một lần chạm: chia một vòng (màn 1), xếp một hộp (màn 2, 4), đếm một hàng (màn 3: hàng bé chạm, chạm chỗ khác hay chạm lại thì lấy hàng kế)
  const buoc=j=>{
   if(het())return xongRoi();
   n++;if(khay)hg[hg[j]===0?j:hg.indexOf(0)]=n;
   snd.pop(n);ve();
   if(het())return tell(GW,xongDem(),1);
   say(num(n),true)};
  const cham=ev=>{if(xong)return;if(pha!='lam')return sang('lam');const e=ev.target.closest('[data-r]');buoc(e?+e.dataset.r:-1)};
  voBai({FS:du3?[{v:q},{v:d}]:[{v:q}],col:true,cls:'vti vtkh vtkc',
   paper:x=>`<h3>${U(ten[0],ten[1])}</h3><div class="tkhk kx kc c${lv}${b>8?' rong':''}${!khay&&b==5?' hep':''}${q+(d?1:0)>5?' cao':''}" id="tkhk">${hinh()}</div>
    <div class="tkhr"><button class="tkhz" id="tkhz" hidden>${ic('undo')}${U('Làm lại','Start again')}</button><button class="tkhw" id="tkhw" hidden>${GH_GIUP}${U('Viết kết quả','Write the answer')}</button></div>${dongViet(x)}`,
   bind:()=>{lop();nutr();$('#tkhk').onclick=cham;
    $('#tkhz').onclick=()=>{if(xong)return;n=0;hg.fill(0);snd.back();ve();tell(GW,L('Mình làm lại từ đầu nhé!','Let us start again!'))};
    $('#tkhw').onclick=()=>sang('viet');
    // Chạm ô kết quả lúc đang làm trên hình: sang bước viết luôn (bé đã biết kết quả thì không bắt làm trên hình)
    $$('#vo .tkhe .hb').forEach(t=>t.addEventListener('click',()=>{if(pha=='lam')sang('viet')}))},
   ask:(prev,x)=>{if(prev===undefined)return tell(GW,hoi());if(du3)tell(GW,x.fi?L('Còn dư mấy cái?','How many cakes are left over?'):L('Xếp được mấy hộp?','How many boxes can you fill?'))},
   clue:goiY,
   done:()=>{const chuyen=pha!='viet';xong=true;pha='viet';lop();nutr();if(chuyen)fit(innerWidth<600?1:1.2,'#vo');snd.good();tell(GW,dung(),1);
    $('.foot').innerHTML=`<button class="big pk" id="nx">${U('Tiếp','Next')}${ic('go')}</button>`;$('#nx').onclick=()=>{hush();++i<N?bai():ket()};
    return`<div class="hok gsao">${ic('star')}</div>`}});
  // Cho bài thử tự động
  tkhChia.xem=()=>({lv,i,p,b,q,d,pha,xong,n,het:het(),hg:[...hg]});
 };
 // Hết một lượt năm bài: màn này tính là xong, màn kế mở ra; bé chọn làm tiếp hay về góc học
 const ket=()=>{const moi=!S.done[tkhKhoa(C,lv)];S.done[tkhKhoa(C,lv)]=1;Store.save();const sau=lv<4?lv+1:lv;
  frame(1,1,gocHoc);$('.play').classList.add('ghp');snd.win();confetti();tkhChia.xem=null;
  tell(GW,L('Bé làm xong năm bài rồi, giỏi quá!','You finished all five. Well done!')+(moi&&lv<4?L(` Màn ${ch(lv+1)} mở rồi đó.`,` Level ${en(lv+1)} is open now.`):''),1);
  $('.stage').innerHTML=`<div class="end ghe"><div class="w hop">${pal(GW,1)}</div><div class="card"><h3>${U(ten[0],ten[1])}</h3><div class="gst" role="img" aria-label="${U('Năm ngôi sao','Five stars')}">${rep(N,()=>`<i>${ic('star')}</i>`)}</div><p>${U(`${C.n[0]}: xong ${tkhXong(C)} trên 4 màn`,`${C.n[1]}: ${tkhXong(C)} of 4 levels done`)}</p></div></div>`;fit(1.3);
  $('.foot').innerHTML=`<button class="big wt" id="bk">${ic('home')}${U('Về góc học','Study corner')}</button><button class="big pk" id="nx">${sau>lv?U(`Lên màn ${sau}`,`Level ${sau}`):U('Làm tiếp','Play again')}${ic('go')}</button>`;
  $('#bk').onclick=()=>{hush();gocHoc()};$('#nx').onclick=()=>tkhChia(sau)};
 bai();
}
