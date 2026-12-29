/* Bảng bánh bán chạy: hết ngày, bé xếp các thẻ hình bánh đã bán lên bảng kẻ ô. Mỗi loại bánh một cột, mỗi ô một thẻ, cột nào cũng xếp từ dưới lên,
   nên cột cao hơn là bánh bán được nhiều hơn. Xếp xong, bé nhìn bảng để trả lời, rồi chọn bánh nên làm nhiều nhất cho ngày mai.
   Bốn màn: 1) hai loại bánh: bánh nào bán được nhiều hơn, bán được mấy cái;
   2) ba loại bánh: nhiều nhất, ít nhất;
   3) hơn kém nhau mấy cái: bảng có thêm số ở cạnh; bé so hai cột đang sáng (cột cao nhiều hơn mấy thẻ, cột thấp ít hơn mấy thẻ);
   4) hai ngày: thẻ hôm qua (viền xanh) nằm sẵn trên bảng, bé xếp thẻ hôm nay chồng lên; gộp hai ngày của một cột, rồi tìm bánh bán được nhiều nhất cả hai ngày.
   Xếp thẻ: chạm một thẻ thì thẻ bay lên ô trống thấp nhất trong cột của loại bánh đó. Không kéo thả, không xếp sai được.
   Câu hỏi về cột thì bé chạm vào cột; câu hỏi "mấy" thì chọn một trong ba số. Sai thì bạn Thỏ chỉ cách nhìn, cách đếm, rồi bé chọn lại.
   Cuối màn: sáng hôm sau tiệm làm nhiều nhất loại bánh bán chạy, một bạn tới mua. Đó là lần bán của màn này (donTinh ở dat.js: một mẻ bột, hai nghìn mỗi cái bánh).
   Tiến độ: S.done['0-21'] tới S.done['0-24'] (trạm 0 của Đi giao bánh, số màn cộng 20: khoá vẫn hợp lệ với Store.merge và mang.js). Không thêm trường lưu.
   Tên trong file này bắt đầu bằng bc, lớp CSS bằng .bc (bang.css). Lời chỉ dẫn là của bạn Thỏ; lời mua bánh là của bạn khách. */
const BC_S=0,BC_B=20,BC_THO=0,BC_BU=1.25,BC_CU=1.08;   // trạm và số cộng vào số màn; bạn Thỏ; bước giữa hai cột, bước giữa hai thẻ trong khay (tính bằng ô)
const BC_TEN=[['Hai loại bánh: bánh nào bán được nhiều hơn','Ba loại bánh: nhiều nhất, ít nhất','Hơn kém nhau mấy cái','Hai ngày chồng lên nhau: gộp lại rồi so'],['Two kinds of cake: which sold more','Three kinds: the most and the least','How many more, how many fewer','Two days stacked up: add, then compare']];
const bcOpen=()=>S.all||!!S.done['5-2'];
const bcKhoa=l=>BC_S+'-'+(BC_B+l);
const bcPip=()=>[1,2,3,4].filter(l=>S.done[bcKhoa(l)]).length;
// Loại bánh có trên bảng: [màu kem của hình, màu nền của cột]. Năm loại khác nhau cả dáng lẫn màu để bé khỏi nhầm.
const BC_K={cupcake:[0,'#ffdfe9'],donut:[3,'#d4f5e5'],cookie:[1,'#f8e2c4'],tart:[4,'#e9e0ff'],pizza:[2,'#fff0b3']},BC_L=Object.keys(BC_K);
const bcBo=n=>{const o=[],di=(a,i)=>{if(a.length==n)return o.push(a);for(let j=i;j<BC_L.length;j++)di([...a,BC_L[j]],j+1)};di([],0);return o};
const BC_BO={2:bcBo(2),3:bcBo(3)};   // mọi cặp, mọi bộ ba loại bánh
// Số bánh bán được của từng màn (các cột luôn cao khác nhau). Màn 4: [hôm qua, hôm nay], cột nào cũng có bánh cả hai ngày, tổng không quá bảy.
const BC_SO={1:[[5,3],[4,2],[6,4],[5,2],[6,3],[4,3],[5,4]],2:[[5,3,2],[6,4,1],[4,3,1],[6,3,2],[5,4,2],[5,4,3]],3:[[6,4,2],[5,3,1],[6,5,2],[6,4,1],[5,4,2],[6,3,1]],
 4:[[[3,1,2],[3,4,1]],[[2,3,2],[2,3,1]],[[4,2,1],[2,3,2]],[[2,3,1],[4,1,1]],[[3,2,2],[2,4,1]],[[3,1,1],[3,2,1]]]};
const BC_R={1:7,2:7,3:7,4:7},BC_CH=1.2;   // bảng cao mấy ô (cột cao nhất tới sáu thẻ, luôn dư một ô phía trên cho con số); chân cột (hình loại bánh) cao 1,2 ô
const bcHinh=k=>cake(mini(k,BC_K[k][0]));
const bcTen=k=>U(CAKES[k],CAKES_EN[k]);
// Hình cho bảng "Việc ở tiệm" và huy hiệu số một ở màn kết
const BC_BANG='<svg viewBox="0 0 48 48" aria-hidden="true"><rect x="4" y="5" width="40" height="38" rx="6" fill="#fffdf4" stroke="#4a3526" stroke-width="3"/><g stroke="#4a3526" stroke-width="1.600"><rect x="10" y="12" width="8" height="8" rx="2" fill="#ff9eb8"/><rect x="10" y="20.500" width="8" height="8" rx="2" fill="#ff9eb8"/><rect x="10" y="29" width="8" height="8" rx="2" fill="#ff9eb8"/><rect x="20" y="20.500" width="8" height="8" rx="2" fill="#87e7bd"/><rect x="20" y="29" width="8" height="8" rx="2" fill="#87e7bd"/><rect x="30" y="29" width="8" height="8" rx="2" fill="#ffdf7d"/></g></svg>';
const BC_NHAT='<svg class="bcno" viewBox="0 0 40 48" aria-hidden="true"><path d="M11 26L6 46l8-4 4 6 4-18zM29 26l5 20-8-4-4 6-4-18z" fill="#ff4f7b" stroke="#c22b55" stroke-width="1.500" stroke-linejoin="round"/><circle cx="20" cy="18" r="16" fill="#ffd54a" stroke="#e0a100" stroke-width="2"/><circle cx="20" cy="18" r="11.500" fill="#fff6c9"/><path d="M16.500 13.500l4.500-3v15" fill="none" stroke="#4a3526" stroke-width="3.400" stroke-linecap="round" stroke-linejoin="round"/></svg>';

// Một bảng mới. ep: ép sẵn vài thứ (bài thử): ks (loại bánh của từng cột), nay, qua (số bánh từng cột), bai (thứ tự thẻ trong khay), fr
function bcMoi(lv,ep){
 const r=(k,a)=>deal('bc'+lv+k,a),cd={lv,bad:0,luot:0,fr:mix([1,2,3,4,5,6,7,8]).slice(0,1)};
 cd.ks=mix(r('k',BC_BO[lv==1?2:3]));
 if(lv<4){cd.nay=mix(r('n',BC_SO[lv]));cd.qua=cd.nay.map(()=>0)}
 else{const[a,b]=r('n',BC_SO[4]),hv=mix([0,1,2]);cd.qua=hv.map(i=>a[i]);cd.nay=hv.map(i=>b[i])}
 Object.assign(cd,ep);
 cd.tong=cd.nay.map((v,i)=>v+cd.qua[i]);
 const xep=cd.tong.map((v,i)=>i).sort((a,b)=>cd.tong[b]-cd.tong[a]);   // các cột, từ cao xuống thấp
 cd.nhat=xep[0];cd.giua=xep[1];cd.it=xep.at(-1);
 cd.so=Math.min(6,Math.max(3,cd.nay[cd.nhat]));   // sáng hôm sau bạn mua mấy cái bánh bán chạy
 cd.bai=cd.bai||mix(cd.nay.flatMap((v,i)=>Array(v).fill(i)));
 return cd;
}
const bcVt=(x,y,w,h,them='')=>`style="--x:${+x.toFixed(2)};--y:${+y.toFixed(2)};--w:${+w.toFixed(2)};--h:${+h.toFixed(2)}${them}"`;
const bcDat=(e,x,y)=>{e.style.setProperty('--x',+x.toFixed(2));e.style.setProperty('--y',+y.toFixed(2))};
const bcKhung=cd=>{frame(4,0,bakery);$('.play').classList.add('bc','bcd','bcxp');return cd.R={stage:$('.stage'),foot:$('.foot'),miss(){cd.bad++}}};
const bcBuoc=i=>$$('.play .steps i').forEach((e,k)=>e.className=k<i?'on':k==i?'now':'');
// Các thẻ đang nằm trong cột i, từ dưới lên
const bcThe=i=>$$(`.bck.in[data-i="${i}"]`).sort((a,b)=>a.dataset.r-b.dataset.r);
// Hiện số đếm ở đầu các cột cs
const bcSo=cs=>cs.forEach(i=>{const e=$(`.bcn[data-i="${i}"]`);if(e)e.hidden=false});
// Cho các cột cs sáng lên (cột đang được hỏi)
const bcSang=cs=>$$('.bcc').forEach(b=>b.classList.toggle('sang',cs.includes(+b.dataset.i)));
// Đếm thành tiếng các thẻ: từng thẻ hiện số rồi nhún. Bé trả lời hay chọn tiếp giữa chừng (cd.luot đổi) thì thôi, kể cả khi chưa kịp bắt đầu đếm.
// hen: đợi Thỏ nói xong lời rủ đếm rồi mới đếm. es là hàm trả về các thẻ (lấy lúc bắt đầu đếm).
function bcDem(cd,es){const t=++cd.luot;setTimeout(async()=>{if(cd.luot!=t||!cd.R.stage.isConnected)return;for(const[j,e]of es().entries()){if(!e.isConnected||cd.luot!=t)return;const m=$('em',e);m.textContent=j+1;m.hidden=false;e.classList.remove('pop');void e.getBoundingClientRect();e.classList.add('pop');snd.pop(j);say(num(j+1),true);await wait(W3.calm()?350:620)}},W3.calm()?300:1300)}
// Hết một câu hỏi: thôi đếm, cất vạch so và các số đếm trên thẻ
const bcTat=cd=>{cd.luot++;const v=$('#bv');if(v)v.hidden=true;$$('.bck').forEach(e=>{e.classList.remove('du','pop');const m=$('em',e);m.hidden=true;if(e.dataset.r)m.textContent=+e.dataset.r+1});bcSang([])};

// Dựng bảng: bên trái là các cột kẻ ô (dưới chân cột là hình loại bánh), bên phải là khay thẻ của hôm nay. Mọi thứ đặt theo ô.
function bcBan(cd){
 const{lv,ks,qua,bai,tong}=cd,H=BC_R[lv],ax=lv>2?.6:0,xc=i=>ax+i*BC_BU,x1=ax+ks.length*BC_BU-(BC_BU-1)+.8,rk=3*BC_CU-(BC_CU-1),hk=Math.ceil(bai.length/3),hinh=ks.map(bcHinh);
 Object.assign(cd,{hang:H,xc,hinh,gon:lv<4?+(x1-.8+(lv==3?.35:0)).toFixed(2):0});
 const cot=ks.map((k,i)=>`<button class="bca bcc" data-i="${i}" ${bcVt(xc(i),0,1,H+BC_CH,`;--c:${BC_K[k][1]};--r:${H}`)} disabled aria-label="${U('Cột','Column:')} ${bcTen(k)}"><span class="bco">${rep(H,()=>'<i></i>')}</span><i class="bcl">${hinh[i]}</i></button><div class="bca bcn" data-i="${i}" ${bcVt(xc(i),H-tong[i]-.8,1,.8)} hidden><b>${tong[i]}</b></div>`).join('');
 const truc=lv>2?rep(H,r=>`<b class="bca bcx" ${bcVt(0,H-1-r,ax,1)}>${r+1}</b>`):'';
 const cu=qua.map((v,i)=>rep(v,r=>`<div class="bca bck in qua" data-i="${i}" data-r="${r}" ${bcVt(xc(i),H-1-r,1,1)} role="img" aria-label="${bcTen(ks[i])}, ${U('hôm qua','yesterday')}">${hinh[i]}<em hidden>${r+1}</em></div>`)).join('');
 const moi=bai.map((i,j)=>`<button class="bca bck" data-j="${j}" data-i="${i}" ${bcVt(x1+(j%3)*BC_CU,.2+Math.floor(j/3)*BC_CU,1,1,`;--g:${[-7,5,-3,8,-5,3,6,-8][j%8]}deg`)} disabled aria-label="${bcTen(ks[i])}">${hinh[i]}<em hidden></em></button>`).join('');
 const chu=lv==4?`<div class="bca bcg" ${bcVt(x1-.1,.2+hk*BC_CU+.25,rk+.2,1.5)}><span class="q"><i></i>${U('Hôm qua','Yesterday')}</span><span><i></i>${U('Hôm nay','Today')}</span></div>`:'';
 cd.R.stage.innerHTML=`<div class="bcw bc${lv}"><div class="bct" id="bt" style="--R:${H+BC_CH};--C:${+(x1+rk).toFixed(2)}">${cot}${truc}<div class="bca bcp" id="bp" ${bcVt(x1-.14,.06,rk+.28,hk*BC_CU-(BC_CU-1)+.28)}></div>${chu}${cu}${moi}<div class="bca bcv" id="bv" hidden></div></div></div>`;
 fit(1.8);
}
function bcStart(lv,ep){
 if(!S.fin.begun)return opening(()=>bcStart(lv,ep));
 if(!Shop.ready())return hetBot(()=>bcStart(lv,ep));
 hush();cur=null;bcMo(bcMoi(lv,ep));
}
// Hết ngày: bảng và khay thẻ đã bày sẵn nhưng chưa bấm được; Thỏ nói xong thì bé bấm Xếp thẻ
function bcMo(cd){
 const Rr=bcKhung(cd),who=BC_THO;bcBan(cd);
 tell(who,cd.lv==4?L('Hết ngày rồi! Bảng đang có thẻ của hôm qua. Bé xếp thêm thẻ của hôm nay lên bảng nhé!','The day is over! The chart already has yesterday’s cards. Will you add today’s cards to the chart?')
  :L('Hết ngày rồi! Mỗi cái bánh bán được, mình giữ lại một tấm thẻ. Bé xếp thẻ lên bảng để xem bánh nào bán chạy nhé!','The day is over! For every cake we sold, I kept a card. Let us put the cards on the chart and see which cake sold best!'),1);
 Rr.foot.innerHTML=`<button class="big pk" id="nx">${U('Xếp thẻ','Sort the cards')}${ic('go')}</button>`;
 $('#nx').onclick=()=>{snd.pop(2);Rr.foot.innerHTML='';bcBuoc(1);bcXep(cd);fit(1.8)};
}
// Xếp thẻ: chạm thẻ nào thì thẻ đó bay lên ô trống thấp nhất trong cột của mình, và đọc số thẻ của cột đó
function bcXep(cd){
 const{R:Rr,lv,qua,bai}=cd,who=BC_THO,dem=qua.slice();let con=bai.length;
 const bam=b=>{if(b.classList.contains('in'))return;const i=+b.dataset.i,r=dem[i]++;b.classList.add('in','bay');b.disabled=true;b.dataset.r=r;b.style.setProperty('--g','0deg');bcDat(b,cd.xc(i),cd.hang-1-r);$('em',b).textContent=r+1;
  snd.pop(dem[i]);say(num(dem[i]),true);setTimeout(()=>b.classList.remove('bay'),W3.calm()?0:420);
  if(--con)return;$('#bp').classList.add('het');const nhanh=W3.calm();
  // thẻ cuối đã vào cột: khay thẻ biến hẳn, tấm bảng thu gọn quanh các cột rồi Thỏ mới nói
  setTimeout(()=>{if(!Rr.stage.isConnected)return;$('#bp').hidden=true;if(cd.gon)$('#bt').style.setProperty('--C',cd.gon)},nhanh?0:400);
  setTimeout(()=>{if(Rr.stage.isConnected){$('.play').classList.remove('bcxp');datOk(who,lv>2?L('Xếp xong rồi! Bên cạnh bảng có các số. Cột cao tới số nào thì bánh đó bán được bấy nhiêu cái.','All sorted! The numbers beside the chart tell you how many cakes: just see how high each column reaches.')
   :L('Xếp xong rồi! Giờ nhìn bảng là biết ngay: cột nào cao hơn thì bánh đó bán được nhiều hơn.','All sorted! Now the chart shows it at a glance: the taller the column, the more of that cake we sold.'),'',()=>{bcBuoc(2);bcHoi(cd)});fit(1.8)}},nhanh?200:900)};
 tell(who,lv==1?L('Thẻ nằm lộn xộn thế này thì khó biết bánh nào bán được nhiều hơn. Bé chạm vào từng thẻ nhé! Thẻ sẽ bay lên cột của mình, mỗi ô một thẻ.','With the cards all mixed up, it is hard to tell which cake sold more. Tap each card! It will fly up to its own column, one card in each square.')
  :lv==4?L('Thẻ viền xanh là bánh bán hôm qua. Bé chạm vào từng thẻ của hôm nay, thẻ sẽ xếp chồng lên trên nhé!','The cards with a blue edge are yesterday’s cakes. Tap each of today’s cards and it will stack on top!')
  :L('Bé chạm vào từng thẻ để xếp lên bảng nhé! Mỗi loại bánh một cột, mỗi ô một thẻ.','Tap each card to put it on the chart! One column for each kind of cake, one card in each square.'));
 $$('.bck:not(.in)').forEach(b=>{b.disabled=false;b.onclick=()=>bam(b)});
}
// Hỏi bé chạm vào một cột. o: loi, dung (cột đúng), sai (lời khi chạm cột khác), khen, so (các cột hiện số sau khi đúng), xong
function bcHoiCot(cd,o){
 const{R:Rr}=cd,who=BC_THO;let lock=false;
 Rr.foot.innerHTML='';tell(who,o.loi);fit(1.8);
 $$('.bcc').forEach(b=>{b.disabled=false;b.classList.remove('out','yes');b.onclick=()=>{if(lock)return;
  if(+b.dataset.i==o.dung){lock=true;$$('.bcc').forEach(x=>{x.disabled=true});b.classList.add('yes');bcSo(o.so||[]);return datOk(who,o.khen,'',()=>{$$('.bcc').forEach(x=>x.classList.remove('out','yes'));o.xong()})}
  cd.bad++;snd.no();shake(b);b.classList.add('out');b.disabled=true;tell(who,o.sai)}});
}
// Hỏi một số (chọn một trong ba). o: loi, ans, sang (các cột sáng lên), goi(lần sai thứ mấy), khen, eq, so, xong
function bcHoiSo(cd,o){
 const{R:Rr}=cd,who=BC_THO;let sai=0;
 bcSang(o.sang||[]);tell(who,o.loi);
 choose(Rr,o.ans,{near:2,min:1,onNo:()=>{snd.no();o.goi(++sai)},onYes:()=>{bcTat(cd);bcSo(o.so||[]);datOk(who,o.khen,o.eq,o.xong)}});
 fit(1.8);
}
// Các câu hỏi của từng màn, rồi tới việc chọn bánh cho ngày mai
function bcHoi(cd){
 const{lv,ks,qua,nay,tong,nhat,giua,it}=cd,who=BC_THO,a=tong[nhat],mai=()=>bcMai(cd),tatCa=ks.map((k,i)=>i);
 const demHet=i=>{tell(who,L('Mình cùng đếm hết nhé!','Let us count them all together!'));bcDem(cd,()=>bcThe(i))};
 const nhieuNhat=(loi,xong)=>bcHoiCot(cd,{loi,dung:nhat,so:tatCa,xong,sai:L('Cột này chưa phải cột cao nhất. Bé nhìn lại nhé!','This is not the tallest column. Look again!'),
  khen:L(`Đúng rồi! Cột này cao nhất. ${CAKES[ks[nhat]]} bán được nhiều nhất.`,`That’s right! This column is the tallest. We sold the most ${CAKES_ENS[ks[nhat]]}.`)});
 if(lv==1)return bcHoiCot(cd,{loi:L('Bánh nào bán được nhiều hơn? Bé chạm vào cột cao hơn nhé!','Which cake sold more? Tap the taller column!'),dung:nhat,
  sai:L('Cột này thấp hơn mà. Bé tìm cột cao hơn nhé!','This column is the shorter one. Find the taller one!'),
  khen:L(`Đúng rồi! Cột này cao hơn. ${CAKES[ks[nhat]]} bán được nhiều hơn.`,`That’s right! This column is taller. We sold more ${CAKES_ENS[ks[nhat]]}.`),
  xong:()=>bcHoiSo(cd,{sang:[nhat],ans:a,so:tatCa,goi:()=>demHet(nhat),xong:mai,
   loi:L(`${CAKES[ks[nhat]]} bán được mấy cái? Bé đếm các thẻ trong cột đang sáng nhé!`,`How many ${CAKES_ENS[ks[nhat]]} did we sell? Count the cards in the glowing column!`),
   khen:L(`Đúng rồi! Cột này có ${ch(a)} thẻ, vậy là bán được ${ch(a)} cái.`,`That’s right! This column has ${E(a,'card')}, so we sold ${en(a)}.`)})});
 if(lv==2)return nhieuNhat(L('Bánh nào bán được nhiều nhất? Bé chạm vào cột cao nhất nhé!','Which cake sold the most? Tap the tallest column!'),
  ()=>bcHoiCot(cd,{loi:L('Còn bánh nào bán được ít nhất? Bé chạm vào cột thấp nhất nhé!','And which cake sold the least? Tap the shortest column!'),dung:it,xong:mai,
   sai:L('Cột này chưa phải cột thấp nhất. Bé nhìn lại nhé!','This is not the shortest column. Look again!'),
   khen:L(`Đúng rồi! Cột này thấp nhất. ${CAKES[ks[it]]} bán được ít nhất.`,`That’s right! This column is the shortest. We sold the fewest ${CAKES_ENS[ks[it]]}.`)}));
 if(lv==3){
  // So cột cao nhất với một cột thấp hơn (cột j, cao h thẻ). Sai lần đầu: kẻ vạch ngang đầu cột thấp, các thẻ nằm trên vạch sáng lên. Sai nữa: đếm thành tiếng các thẻ đó.
  const so2=(j,loi,khen,xong)=>{const h=tong[j],du=()=>bcThe(nhat).slice(h);
   bcHoiSo(cd,{sang:[nhat,j],ans:a-h,loi,khen,eq:`${a} − ${h} = ${a-h}`,so:[nhat,j],xong,goi:n=>{const v=$('#bv'),x0=Math.min(cd.xc(nhat),cd.xc(j)),x9=Math.max(cd.xc(nhat),cd.xc(j));
    v.style.cssText=`--x:${+(x0-.12).toFixed(2)};--y:${cd.hang-h};--w:${+(x9-x0+1.24).toFixed(2)};--h:0`;v.hidden=false;du().forEach(e=>e.classList.add('du'));
    if(n<2)return tell(who,L('Bé nhìn vạch đỏ nhé! Các thẻ nằm cao hơn vạch là phần nhiều hơn. Bé đếm các thẻ đó xem!','Look at the red line! The cards above it are the extra ones. Count those cards!'));
    tell(who,L('Mình cùng đếm các thẻ nằm trên vạch nhé!','Let us count the cards above the line together!'));bcDem(cd,du)}})};
  const b=tong[giua],c=tong[it];
  return so2(giua,L('Bé nhìn hai cột đang sáng nhé! Cột cao nhiều hơn cột thấp mấy thẻ?','Look at the two glowing columns! How many more cards does the taller one have?'),
   L(`Đúng rồi! ${ch(a)} nhiều hơn ${ch(b)} là ${ch(a-b)}.`,`That’s right! ${en(a)} is ${en(a-b)} more than ${en(b)}.`),
   ()=>so2(it,L('Bây giờ bé nhìn hai cột này nhé! Cột thấp ít hơn cột cao mấy thẻ?','Now look at these two columns! How many fewer cards does the shorter one have?'),
    L(`Đúng rồi! ${ch(c)} ít hơn ${ch(a)} là ${ch(a-c)}.`,`That’s right! ${en(c)} is ${en(a-c)} fewer than ${en(a)}.`),mai));
 }
 // Màn 4: gộp hai ngày của cột đứng giữa, rồi tìm cột cao nhất của cả hai ngày
 const y=qua[giua],t=nay[giua];
 bcHoiSo(cd,{sang:[giua],ans:y+t,eq:`${y} + ${t} = ${y+t}`,so:[giua],goi:()=>demHet(giua),
  loi:L(`Bé nhìn cột đang sáng nhé! Hôm qua bán được ${ch(y)} cái, hôm nay bán được ${ch(t)} cái. Cả hai ngày bán được mấy cái?`,`Look at the glowing column! We sold ${en(y)} yesterday and ${en(t)} today. How many is that over the two days?`),
  khen:L(`Đúng rồi! ${ch(y)} thêm ${ch(t)} là ${ch(y+t)}.`,`That’s right! ${en(y)} and ${en(t)} more make ${en(y+t)}.`),
  xong:()=>nhieuNhat(L('Tính cả hai ngày, bánh nào bán được nhiều nhất? Bé chạm vào cột cao nhất nhé!','Over the two days, which cake sold the most? Tap the tallest column!'),mai)});
}
// Chọn bánh làm nhiều nhất cho ngày mai: mỗi loại bánh một nút ở dưới
function bcMai(cd){
 const{R:Rr,ks,hinh,nhat}=cd,who=BC_THO;bcBuoc(3);bcSo(ks.map((k,i)=>i));
 tell(who,L('Vậy ngày mai mình nên làm nhiều bánh nào nhất? Bé chọn nhé!','So which cake should we bake the most of tomorrow? You choose!'));
 Rr.foot.innerHTML=`<div class="opts bcm">${ks.map((k,i)=>`<button class="opt" data-i="${i}"><span>${hinh[i]}</span><small>${cap(bcTen(k))}</small></button>`).join('')}</div>`;fit(1.8);
 $$('.bcm .opt').forEach(b=>b.onclick=()=>{
  if(+b.dataset.i==nhat){$$('.bcm .opt').forEach(x=>{x.onclick=null});b.classList.add('yes');$(`.bcc[data-i="${nhat}"]`).classList.add('yes');
   return datOk(who,L('Đúng rồi! Bánh nào bán chạy nhất thì mai mình làm nhiều nhất.','That’s right! We bake the most of whatever sells best.'),'',()=>bcSom(cd))}
  cd.bad++;snd.no();b.classList.add('out');tell(who,L('Bánh này chưa phải bánh bán chạy nhất. Bé nhìn cột cao nhất trên bảng nhé!','This one is not our best seller. Look for the tallest column on the chart!'))});
}
// Sáng hôm sau: kệ có nhiều bánh bán chạy, một bạn tới mua
function bcSom(cd){
 const{R:Rr,ks,so,nhat}=cd,k=ks[nhat],A=cd.fr[0];
 Rr.stage.innerHTML=`<div class="bcw bcs"><div class="card bcsc"><h3>${DAT_SUN}<span>${U('Sáng hôm sau','The next morning')}</span></h3><div class="bcsk" style="--n:${so>4&&innerWidth<600?Math.ceil(so/2):so}" role="img" aria-label="${so} ${bcTen(k)}">${rep(so,()=>`<i>${cd.hinh[nhat]}</i>`)}</div></div></div>`;fit(1.5);
 tell(A,L(`Chào bé! Sáng nay tiệm có nhiều ${CAKES[k]} quá, đúng bánh mình thích! Mình mua ${ch(so)} cái, gửi bé ${kv(DAT_GIA*so)}.`,`Hello! So many ${CAKES_ENS[k]} this morning, just what I like! I will take ${en(so)}, and here is ${ke(DAT_GIA*so)}.`),1);
 Rr.foot.innerHTML=`<button class="big pk" id="nx">${U('Đếm tiền','Count the money')}${ic('go')}</button>`;$('#nx').onclick=()=>bcXong(cd);
}
// Bán xong mới đếm tiền và trừ bột (bé rời màn giữa chừng thì không mất gì)
function bcXong(cd){
 if(cd.xong)return;cd.xong=true;hush();
 const who=cd.fr[0],k=cd.ks[cd.nhat],e=donTinh(cd.so,k),F=S.fin;S.done[bcKhoa(cd.lv)]=1;Store.save();
 frame(1,1,bakery);$('.play').classList.add('bc');snd.win();confetti();
 tell(who,L(`Nhờ có bảng mà bé biết nên làm bánh nào! ${donLoi(e)}`,`The chart told you what to bake! ${donLoi(e)}`),1);
 $('.stage').innerHTML=`<div class="end e2 ode bce"><div class="c pop bcec">${bcHinh(k)}${BC_NHAT}</div><div class="w hop odew">${pal(who,1)}</div><div class="card jarc"><div class="jl"><h3>${U('Hũ tiền của tiệm','The bakery jar')}</h3>${has3()?`<div class="jar">${SPR.jar(F.money,'',280)}</div>`:''}<div class="num">${F.money}</div><h3>${U('nghìn đồng','thousand dong')}</h3></div>${loiRows(e)}</div></div>`;
 fit(1.3);
 $('.foot').innerHTML=`<button class="big wt" id="bk">${ic('home')}${U('Về tiệm','To the bakery')}</button><button class="big pk" id="nx">${U('Bảng nữa','Another chart')}${ic('go')}</button>`;
 $('#bk').onclick=()=>{hush();bakery()};
 $('#nx').onclick=()=>donTiep(()=>bcStart(Math.min(BC_TEN[0].length,cd.lv+1)));
}
// Mục trong Góc ba mẹ
const bcPc=()=>`<div class="pc"><h3><span>${U('Bảng bánh bán chạy','Best-seller chart')}</span><span>${bcPip()} / ${BC_TEN[0].length}</span></h3><p>${U(`Việc này nằm ở nút Việc ở tiệm trong tiệm bánh, mở khi bé chơi xong hai màn ${ST[4].n}. Hết ngày, bạn Thỏ đưa ra các tấm thẻ: mỗi cái bánh bán được là một thẻ có hình cái bánh đó. Bé chạm từng thẻ, thẻ bay lên bảng kẻ ô, mỗi loại bánh một cột, mỗi ô một thẻ, cột nào cũng xếp từ dưới lên. Nhờ vậy bé chỉ cần nhìn cột cao hay thấp là biết bánh nào bán được nhiều: đây là cách đọc biểu đồ đầu tiên của bé. Màn một có hai loại bánh, bé tìm cột cao hơn rồi đếm xem bán được mấy cái. Màn hai có ba loại, bé tìm bánh bán nhiều nhất và ít nhất. Màn ba, bảng có thêm số ở cạnh, bé so hai cột xem hơn kém nhau mấy thẻ; chọn chưa đúng thì có vạch đỏ kẻ ngang cho bé thấy phần nhiều hơn. Màn bốn, thẻ của hôm qua nằm sẵn trên bảng, bé xếp thẻ hôm nay chồng lên rồi gộp hai ngày lại. Cuối mỗi màn, bé chọn loại bánh nên làm nhiều nhất cho ngày mai; sáng hôm sau một bạn tới mua đúng loại bánh ấy. Lần bán này tốn một mẻ bột như mọi lần làm bánh, bạn trả hai nghìn mỗi cái bánh, và được ghi vào nhật kí làm bánh.`,`This job is under the Bakery jobs button in the bakery, and opens after two levels of ${ST[4].e.n}. At the end of the day Bunny brings out a pile of cards: one picture card for every cake sold. Your child taps each card and it flies onto a squared chart, one column for each kind of cake, one card in each square, every column built from the bottom up. So a glance at how tall the columns are tells which cake sold more: this is a first step in reading charts. Level one has two kinds of cake: find the taller column, then count how many were sold. Level two has three kinds: find the most and the least. In level three the chart has numbers down the side, and your child compares two columns to say how many more or fewer; after a wrong answer a red line shows the extra cards. In level four yesterday’s cards are already on the chart, today’s cards stack on top, and the two days are added together. Each level ends with choosing which cake to bake the most of tomorrow; the next morning a friend comes to buy exactly that cake. This sale uses one batch of flour like any other bake, the friend pays two thousand a cake, and it goes into the baking diary.`)}</p><p>${U('Bốn màn','Four levels')}: ${U(BC_TEN[0],BC_TEN[1]).join('; ')}.</p></div>`;
