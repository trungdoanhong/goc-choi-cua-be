/* Toán khó hơn, chặng 2 "Xếp khay": làm quen phép nhân qua bánh xếp thành từng hàng đều nhau trên khay (khu, bảng chọn màn và chặng 1 ở tkh.js).
   Viết theo sách lớp 2 ở Việt Nam: "5 được lấy 3 lần" là 5 × 3, tức số cái mỗi hàng × số hàng.
   Màn 1, đếm theo hàng: chạm từng hàng để đếm (5, 10, 15); phép tính viết là phép cộng 5 + 5 + 5.
   Màn 2, xếp đủ khay: khay còn trống, mỗi lần chạm xếp thêm một hàng; lần đầu bé thấy dấu nhân 5 × 3.
   Màn 3, xoay khay: 5 × 2 đã biết bằng 10; xoay khay thì thành 2 × 5, số bánh vẫn thế.
   Màn 4, tách khay lớn: khay 6 tới 9 hàng tách thành khay năm hàng và khay còn lại; đếm khay năm hàng trước rồi đếm tiếp.
   Mỗi bài hai bước như chặng 1: bước làm (.play.tkhlam), rồi bước viết. Tiến độ: S.done['0-41'] tới ['0-44']. Không có trường lưu mới. */
const TKH_M2=[['Đếm theo hàng','Counting by rows'],['Xếp đủ khay','Filling the tray'],['Xoay khay','Turning the tray'],['Tách khay lớn','Splitting a big tray']];
const TKH_XOAY='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4.8a7.4 7.4 0 1 0 7.1 5.3" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/><path d="M11 .9v7.8l5.6-3.9z" fill="currentColor"/></svg>';
// Khay vẽ bằng SVG (hình ở bảng chọn màn): r hàng, mỗi hàng c cái, mỗi ô rộng q
const tkhKhayG=(r,c,x=0,y=0,q=10)=>`<g transform="translate(${x} ${y})"><rect x=".8" y=".8" width="${c*q+5.4}" height="${r*q+5.4}" rx="4" fill="#b5e4cb" stroke="#4fae82" stroke-width="1.6"/>${rep(r*c,j=>`<g transform="translate(${3.5+j%c*q+q/2} ${3.5+Math.floor(j/c)*q+q/2}) scale(${q*.019})">${ITEM.pip()}</g>`)}</g>`;
TKH.push({k:'khay',b:40,n:['Xếp khay','Trays of cakes'],m:['Bé làm quen phép nhân: mấy hàng, mỗi hàng mấy cái','Meet multiplying: equal rows of cakes'],c:'#cdf0dc',pic:()=>`<svg viewBox="0 0 48 48" aria-hidden="true">${tkhKhayG(3,4,1.3,6.3)}</svg>`,go:l=>tkhKhay(l),
 noi:()=>L('Xếp khay: bánh xếp thành từng hàng đều nhau, bé đếm theo từng hàng.','Trays of cakes: the cakes sit in equal rows, and you count row by row.')});
// Ra đề cho màn lv, bài thứ i (0 tới 4), khác đề vừa làm: c cái mỗi hàng, r hàng. Bài sau khó hơn bài trước một chút.
// Màn 3: khay lúc đầu có r hàng, mỗi hàng c cái (c × r đã biết); bé tìm r × c. tkhKhay.de: bài thử tự động chọn đề.
const tkhDe2=(lv,i,not)=>{for(let g=0;;g++){let c,r;const R=rnd;
  if(tkhKhay.de)({c,r}=tkhKhay.de(lv,i));
  else if(lv==1)[c,r]=[[2,R(2,3)],[5,R(2,3)],[10,R(2,4)],[2,R(4,5)],[5,R(4,5)]][i];
  else if(lv==2)[c,r]=[[2,R(2,4)],[5,R(2,4)],[3,R(2,4)],[4,R(2,4)],[R(3,4),5]][i];
  else if(lv==3)[c,r]=[any([[5,2],[4,2]]),any([[6,2],[3,2]]),any([[5,3],[4,3]]),any([[5,4],[6,3]]),any([[6,4],[6,5]])][i];
  else[c,r]=[[2,6],[5,R(6,7)],[2,R(7,9)],[3,R(6,8)],[R(4,5),R(8,9)]][i];
  const k=c+'x'+r;if(k!=not?.k||g>30||tkhKhay.de)return{c,r,p:c*r,k}}};
function tkhKhay(lv){
 hush();const C=TKH.find(c=>c.k=='khay'),N=5,ten=TKH_M2[lv-1];let i=0,de=null;
 const banh=ic('pip'),hang=n=>E(n,'row');
 const bai=()=>{
  de=tkhDe2(lv,i,de);const{c,r,p}=de,xep=lv==2,quay=lv==3,tach=lv==4,nam=5*c,kiTu=!i;
  // hg: các hàng đang vẽ (n: số bé đếm tới ở hàng ấy; co: hàng đã có bánh); dm: số hàng đã đếm; tong: số đang đếm tới
  // daXoay: khay đang ở chiều đã xoay; tungXoay: bé đã xoay khay ít nhất một lần (màn 3)
  let hg,dm,tong,nay,daXoay=false,tungXoay=false,pha='lam',xong=false,daNoi=false;
  const soHang=()=>quay&&daXoay?c:r,moiHang=()=>quay&&daXoay?r:c;
  const dat=()=>{hg=Array.from({length:soHang()},()=>({n:0,co:!xep}));dm=0;tong=0;nay=null};
  dat();
  const het=()=>dm==hg.length,du=()=>quay?tungXoay:het();
  frame(N,i,gocHoc);const pl=$('.play');pl.classList.add('ghp','tkhp');
  const veHang=(h,j)=>`<button class="tkxr${h.co?'':' o'}${h.n?' dm':''}${h==nay?' nay':''}" data-r="${j}"${h.n?` data-n="${h.n}"`:''} aria-label="${U('Hàng','Row')} ${j+1}${h.n?': '+h.n:h.co?'':': '+U('còn trống','empty')}">${rep(moiHang(),()=>h.co?`<i>${banh}</i>`:'<i class="o"></i>')}</button>`;
  // Dòng chữ dưới từng khay của màn 4: lúc đầu ghi số hàng, đếm xong khay nào thì ghi phép tính của khay ấy
  const nhan=(a,b)=>{const n=b-a,roi=hg.slice(a,b).every(h=>h.n);return`<small class="tkxl${roi?' co':''}">${roi?`${c} × ${n} = ${c*n}`:U(`${n} hàng`,`${n} ${n==1?'row':'rows'}`)}</small>`};
  const veKhoi=(a,b,co)=>`<div class="tkxw"><div class="tkx" style="--c:${moiHang()}">${hg.slice(a,b).map((h,j)=>veHang(h,a+j)).join('')}</div>${co?nhan(a,b):''}</div>`;
  const khay=()=>tach?veKhoi(0,5,1)+veKhoi(5,r,1):veKhoi(0,hg.length,0);
  // Dòng viết kết quả dưới hình
  const dongViet=x=>lv==1?`<div class="gpe tkhe tkxe cong${r>3?' dai':''}" role="group" aria-label="${Array(r).fill(c).join(' + ')} =">${Array(r).fill(`<b>${c}</b>`).join('<i>+</i>')}<i>=</i>${x.boxes(0)}</div>`
   :quay?`<div class="gpe tkhe tkxe" role="group" aria-label="${c} × ${r} = ${p}. ${r} × ${c} ="><small class="tkxb">${c} × ${r} = ${p}</small><b>${r}</b><i>×</i><b>${c}</b><i>=</i>${x.boxes(0)}</div>`
   :`<div class="gpe tkhe tkxe co" role="group" aria-label="${c} × ${r} ="><b class="ben" data-t="${U('mỗi hàng','in a row')}">${c}</b><i>×</i><b class="ben" data-t="${U('số hàng','rows')}">${r}</b><i>=</i>${x.boxes(0)}</div>`;
  // Lời bạn Gấu
  const biet=()=>L(`${ch(r)} hàng, mỗi hàng ${ch(c)} cái: ${ch(c)} nhân ${ch(r)} bằng ${ch(p)}.`,`${hang(r)} of ${en(c)}: ${en(c)} times ${en(r)} makes ${en(p)}.`);
  const hoi=()=>lv==1?(kiTu?L(`Bánh xếp thành từng hàng, hàng nào cũng ${ch(c)} cái. Bé chạm từng hàng để đếm nhé! Có tất cả bao nhiêu cái bánh?`,`The cakes sit in rows, with ${en(c)} in every row. Tap each row to count! How many cakes are there in all?`)
     :L(`Có ${ch(r)} hàng, mỗi hàng ${ch(c)} cái. Có tất cả bao nhiêu cái bánh?`,`There are ${hang(r)}, with ${en(c)} in each row. How many cakes are there in all?`))
   :xep?(kiTu?L(`Bé xếp bánh vào khay nhé: ${ch(r)} hàng, mỗi hàng ${ch(c)} cái. Mỗi lần chạm là xếp thêm một hàng.`,`Fill the tray: ${hang(r)}, with ${en(c)} in each row. Each tap adds one row.`)
     :L(`${ch(c)} nhân ${ch(r)} bằng mấy? Bé xếp ${ch(r)} hàng, mỗi hàng ${ch(c)} cái nhé!`,`What is ${en(c)} times ${en(r)}? Fill ${hang(r)}, with ${en(c)} in each row!`))
   :quay?biet()+(kiTu?L(' Bé chạm nút Xoay khay xem nào!',' Tap the Turn the tray button and see!'):L(' Bé xoay khay nhé!',' Now turn the tray!'))
   :(kiTu?L(`Khay này có ${ch(r)} hàng, nhiều quá! Mình tách thành khay năm hàng và khay ${ch(r-5)} hàng. Bé đếm khay năm hàng trước nhé!`,`This tray has ${hang(r)}, so many! Let us split it into a tray of five rows and a tray of ${hang(r-5)}. Count the tray of five rows first!`)
     :L(`${ch(c)} nhân ${ch(r)} bằng mấy? Bé đếm khay năm hàng trước, rồi đếm tiếp nhé!`,`What is ${en(c)} times ${en(r)}? Count the tray of five rows first, then count on!`));
  const xongDem=()=>lv==1?L(`${ch(p)}! ${ch(r)} hàng, mỗi hàng ${ch(c)} cái là ${ch(p)}.`,`${en(p)}! ${hang(r)} of ${en(c)} make ${en(p)}.`)
   :xep?L(`${ch(p)}! ${ch(c)} cái lấy ${ch(r)} lần là ${ch(p)}.`,`${en(p)}! ${en(c)} taken ${en(r)} times makes ${en(p)}.`)+(kiTu?L(` Viết là ${ch(c)} nhân ${ch(r)}.`,` We write it as ${en(c)} times ${en(r)}.`):'')
   :quay?(daXoay?L(`${ch(p)}! Vẫn là ${ch(p)} cái bánh.`,`${en(p)}! Still ${en(p)} cakes.`):L(`${ch(p)}! Bây giờ bé xoay khay nhé.`,`${en(p)}! Now turn the tray.`))
   :L(`${ch(p)}! ${ch(nam)} thêm ${ch(p-nam)} là ${ch(p)}.`,`${en(p)}! ${en(nam)} and ${en(p-nam)} more make ${en(p)}.`);
  const dung=()=>lv==1?L(`Đúng rồi! Có ${ch(p)} cái bánh.`,`That’s right! There are ${en(p)} cakes.`)
   :quay?L(`Đúng rồi! Xoay khay thì số bánh không đổi: ${ch(r)} nhân ${ch(c)} cũng bằng ${ch(p)}.`,`That’s right! Turning the tray does not change the number: ${en(r)} times ${en(c)} is ${en(p)} too.`)
   :L(`Đúng rồi! ${ch(c)} nhân ${ch(r)} bằng ${ch(p)}.`,`That’s right! ${en(c)} times ${en(r)} makes ${en(p)}.`);
  const cachViet=()=>p>9?L('Số này có hai chữ số, bé viết từng chữ số một nhé!','This number has two digits. Write one digit at a time!'):GHM=='chon'?L('Bé chọn kết quả, rồi tô theo nét mờ nhé!','Pick the answer, then trace the dotted line!'):L('Bé viết kết quả vào ô nhé!','Write the answer in the box!');
  const nhacXoay=()=>L('Bé chạm nút Xoay khay xem nào!','Tap the Turn the tray button and see!');
  const goiY=()=>quay?(tungXoay?L('Xoay khay thì số bánh không đổi. Bé nhìn phép tính ở trên nhé!','Turning the tray does not change the number. Look at the sum above!'):nhacXoay())
   :!het()?(xep?L('Bé xếp cho đủ hàng đã nhé!','Fill all the rows first!'):L('Bé chạm từng hàng để đếm đã nhé!','Tap each row to count first!'))
   :L('Bé nhìn số cuối cùng vừa đếm nhé!','Look at the last number you counted!');
  // Hàng nút dưới hình theo đúng tình hình lúc này
  const nutr=()=>{const z=$('#tkhz'),w=$('#tkhw'),q=$('#tkxq');if(z)z.hidden=xong||!dm;
   if(q){q.hidden=xong;q.classList.toggle('hht',!tungXoay&&!xong&&pha=='lam')}
   if(w){const co=du()&&!xong;w.hidden=!co;w.classList.toggle('hht',co&&pha=='lam'&&(!quay||het()))}};
  const lop=()=>pl.classList.toggle('tkhlam',pha=='lam'&&!xong);
  // Vẽ lại hình tại chỗ
  const ve=()=>{const K=$('#tkhk');if(!K)return;K.innerHTML=khay();K.classList.toggle('cao',!tach&&soHang()>5);nutr()};
  const sang=q=>{if(xong||pha==q)return;pha=q;snd.pop(2);lop();nutr();fit(innerWidth<600?1:1.2,'#vo');
   if(q=='viet'&&!daNoi){daNoi=true;tell(GW,cachViet())}};
  const xongRoi=()=>{snd.no();if(quay&&!tungXoay){shake($('#tkxq'));return tell(GW,nhacXoay())}shake($('#tkhw'));tell(GW,L('Xong rồi! Bé chạm nút Viết kết quả nhé.','All done! Tap the Write the answer button.'))};
  // Đếm (màn 2: xếp) một hàng. j: hàng bé chạm; chạm chỗ khác, chạm lại hàng đã đếm, hay ở màn 2 chạm hàng nào cũng vậy, thì máy lấy hàng kế từ trên xuống
  const demHang=j=>{
   if(het())return xongRoi();
   let h=hg[j];
   if(tach&&h&&!h.n&&j>4&&hg.slice(0,5).some(x=>!x.n)){snd.no();shake($('#tkhk .tkxw'));return tell(GW,L('Bé đếm khay năm hàng trước nhé!','Count the tray of five rows first!'))}
   if(!h||h.n||xep)h=hg.find(x=>!x.n);
   tong+=moiHang();h.n=tong;h.co=true;nay=h;dm++;snd.pop(dm);ve();
   if(het())return tell(GW,xongDem(),1);
   if(tach&&dm==5)return tell(GW,L(`${ch(tong)}! Năm hàng là ${ch(tong)}. Bé đếm tiếp khay còn lại nhé!`,`${en(tong)}! Five rows make ${en(tong)}. Now count on with the other tray!`));
   say(num(tong),true)};
  // Màn 3: xoay khay (hàng thành cột), đếm lại từ đầu ở chiều mới
  const xoay=()=>{if(xong)return;if(pha!='lam')sang('lam');daXoay=!daXoay;tungXoay=true;dat();snd.pop(4);ve();
   const K=$('#tkhk');K.classList.remove('quay');void K.offsetWidth;K.classList.add('quay');fit(innerWidth<600?1:1.2,'#vo');
   tell(GW,daXoay?L(`Xoay khay rồi: ${ch(c)} hàng, mỗi hàng ${ch(r)} cái. ${ch(r)} nhân ${ch(c)} bằng mấy?`,`The tray has turned: ${hang(c)} of ${en(r)}. What is ${en(r)} times ${en(c)}?`):biet())};
  const cham=ev=>{if(xong)return;if(pha!='lam')return sang('lam');const e=ev.target.closest('[data-r]');demHang(e?+e.dataset.r:-1)};
  voBai({FS:[{v:p}],col:true,cls:'vti vtkh vtkx',
   paper:x=>`<h3>${U(ten[0],ten[1])}</h3><div class="tkhk kx m${lv}${c>8?' rong':''}${tach&&c>4?' hep':''}" id="tkhk">${khay()}</div>
    <div class="tkhr">${quay?`<button class="tkhz tkxq" id="tkxq">${TKH_XOAY}${U('Xoay khay','Turn the tray')}</button>`:`<button class="tkhz" id="tkhz" hidden>${ic('undo')}${U('Làm lại','Start again')}</button>`}<button class="tkhw" id="tkhw" hidden>${GH_GIUP}${U('Viết kết quả','Write the answer')}</button></div>${dongViet(x)}`,
   bind:()=>{lop();nutr();$('#tkhk').onclick=cham;
    if(quay)$('#tkxq').onclick=xoay;
    else $('#tkhz').onclick=()=>{if(xong)return;dat();snd.back();ve();tell(GW,L('Mình làm lại từ đầu nhé!','Let us start again!'))};
    $('#tkhw').onclick=()=>sang('viet');
    // Chạm ô kết quả lúc đang làm trên hình: sang bước viết luôn (bé đã biết kết quả thì không bắt làm trên hình)
    $$('#vo .tkhe .hb').forEach(t=>t.addEventListener('click',()=>{if(pha=='lam')sang('viet')}))},
   ask:prev=>{if(prev===undefined)tell(GW,hoi())},
   clue:goiY,
   done:()=>{const chuyen=pha!='viet';xong=true;pha='viet';lop();nutr();if(chuyen)fit(innerWidth<600?1:1.2,'#vo');snd.good();tell(GW,dung(),1);
    $('.foot').innerHTML=`<button class="big pk" id="nx">${U('Tiếp','Next')}${ic('go')}</button>`;$('#nx').onclick=()=>{hush();++i<N?bai():ket()};
    return`<div class="hok gsao">${ic('star')}</div>`}});
  // Cho bài thử tự động
  tkhKhay.xem=()=>({lv,i,c,r,p,pha,xong,tong,dm,R:soHang(),K:moiHang(),xoay:daXoay,tung:tungXoay,het:het(),du:du()});
 };
 // Hết một lượt năm bài: màn này tính là xong, màn kế mở ra; bé chọn làm tiếp hay về góc học
 const ket=()=>{const moi=!S.done[tkhKhoa(C,lv)];S.done[tkhKhoa(C,lv)]=1;Store.save();const sau=lv<4?lv+1:lv;
  frame(1,1,gocHoc);$('.play').classList.add('ghp');snd.win();confetti();tkhKhay.xem=null;
  tell(GW,L('Bé làm xong năm bài rồi, giỏi quá!','You finished all five. Well done!')+(moi&&lv<4?L(` Màn ${ch(lv+1)} mở rồi đó.`,` Level ${en(lv+1)} is open now.`):''),1);
  $('.stage').innerHTML=`<div class="end ghe"><div class="w hop">${pal(GW,1)}</div><div class="card"><h3>${U(ten[0],ten[1])}</h3><div class="gst" role="img" aria-label="${U('Năm ngôi sao','Five stars')}">${rep(N,()=>`<i>${ic('star')}</i>`)}</div><p>${U(`${C.n[0]}: xong ${tkhXong(C)} trên 4 màn`,`${C.n[1]}: ${tkhXong(C)} of 4 levels done`)}</p></div></div>`;fit(1.3);
  $('.foot').innerHTML=`<button class="big wt" id="bk">${ic('home')}${U('Về góc học','Study corner')}</button><button class="big pk" id="nx">${sau>lv?U(`Lên màn ${sau}`,`Level ${sau}`):U('Làm tiếp','Play again')}${ic('go')}</button>`;
  $('#bk').onclick=()=>{hush();gocHoc()};$('#nx').onclick=()=>tkhKhay(sau)};
 bai();
}
