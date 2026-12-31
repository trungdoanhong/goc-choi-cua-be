/* Toán khó hơn, chặng 4 "Bài toán của tiệm": toán có lời, vẽ bằng các thanh dài ngắn (sơ đồ đoạn thẳng), không đặt ẩn (khu và bảng chọn màn ở tkh.js).
   Mỗi bài: bé nghe đề, nhìn hình thanh, CHỌN phép tính hợp với câu chuyện (hai lựa chọn), rồi chạm hình để đếm nếu cần và viết kết quả.
   Màn 1, nhiều hơn, ít hơn; màn 2, gấp mấy lần; màn 3, hai bước tính; màn 4, nghĩ ngược lại (biết lúc sau, tìm lúc đầu).
   Số thứ hai của phép cộng, trừ không quá 9 để bé đếm tiếp, đếm lùi được như ở mục Cách tính thú vị.
   Mỗi phép tính ba việc: chọn phép tính (hình to, hai nút), đếm trên hình (.play.tkhlam), viết kết quả. Tiến độ: S.done['0-61'] tới ['0-64']. Không có trường lưu mới. */
const TKH_M4=[['Nhiều hơn, ít hơn','More and fewer'],['Gấp mấy lần','Times as many'],['Hai bước tính','Two steps'],['Nghĩ ngược lại','Think backwards']];
TKH.push({k:'loi',b:60,n:['Bài toán của tiệm','Bakery problems'],m:['Bé nghe bài toán, chọn phép tính rồi tính','Hear a story, pick what to do, work it out'],c:'#eadcff',
 pic:()=>`<svg viewBox="0 0 48 48" aria-hidden="true"><rect x="4" y="9" width="24" height="11" rx="3.5" fill="#ffc94d" stroke="#d99a16" stroke-width="1.6"/><rect x="4" y="28" width="24" height="11" rx="3.5" fill="#ffe7a8" stroke="#e3c070" stroke-width="1.6"/><rect x="28" y="28" width="16" height="11" rx="3.5" fill="#7fdcae" stroke="#2f9a69" stroke-width="1.6"/><path d="M33.5 31.2a2.6 2.6 0 1 1 3.6 2.4c-.8.4-1.1.8-1.1 1.6M36 37.3v.2" fill="none" stroke="#1f6a48" stroke-width="1.7" stroke-linecap="round"/></svg>`,go:l=>tkhLoi(l),
 noi:()=>L('Bài toán của tiệm: bé nghe bài toán, chọn phép tính, rồi tính kết quả.','Bakery problems: hear the story, pick what to do, then work it out.')});
/* ---------- Các mảnh của một thanh. Bề rộng theo đúng tỉ lệ số bánh: w là số bánh mảnh ấy đứng cho, tkhBm là số bánh của thanh dài nhất ---------- */
let tkhBm=1;
// Mảnh liền; số ghi bên trong chỉ hiện khi mảnh đủ rộng
const tkhBS=(w,lab='',cls='')=>`<i class="tkbs${cls?' '+cls:''}" style="--w:${w}">${lab!==''&&w/tkhBm>=(String(lab).length>1?.1:.06)?lab:''}</i>`;
// k ô lẻ. Kiểu 't': ô trống, đếm thêm tới đâu tô tới đó (từ trái sang); 'b': ô đang có, đếm lùi tới đâu bỏ tới đó (từ phải sang);
// 'h': ô đang có, đếm tới đâu sáng tới đó. dn: số ô đã đếm; so(j): số ghi ở ô vừa đếm (không có thì không ghi); cap: chữ nhỏ dưới nhóm ô
const tkhBO=(k,dn,kieu,cap,so,act)=>`<span class="tkbg ${kieu}${act?' act':''}" style="--w:${k}"${cap!==''?` data-c="${cap}"`:''}>${rep(k,j=>{const q=kieu=='b'?k-1-j:j,nay=so&&q==dn-1;return`<i class="${q<dn?'dd':''}${nay?' dm nay':''}"${nay?` data-n="${so(dn)}"`:''}></i>`})}</span>`;
// k phần bằng nhau, mỗi phần c cái (một khay, một hộp, một lần "gấp"); dn phần đầu đã đếm
const tkhBU=(c,k,dn,so,cls='')=>rep(k,j=>{const nay=so&&j==dn-1;return`<i class="tkbu${cls?' '+cls:''}${j<dn?' dd':''}${nay?' dm nay':''}" style="--w:${c}"${nay?` data-n="${so(dn)}"`:''}>${c}</i>`});
// k phần đang được chia đều: mỗi phần đã có j cái (w: bề rộng một phần)
const tkhBP=(k,j,w)=>rep(k,()=>`<i class="tkbp${j?' dd':''}" style="--w:${w}">${j||''}</i>`);
// Một hàng: [mặt bạn hay nhãn, tên để đọc, các mảnh, số ở cuối thanh, số bánh của cả thanh, lớp của nhãn]. Số ở cuối thanh đi liền ngay sau thanh.
const tkhBR=(r,hl)=>`<div class="tkbr${hl?' hl':''}${r[2].includes('data-c=')?' co':''}" role="img" aria-label="${r[1]}: ${r[3]}"><span class="tkba${r[5]?' '+r[5]:''}">${r[0]}</span><span class="tkbk"><span class="tkbb" style="--v:${r[4]}">${r[2]}</span><b class="tkbt${r[3]==='?'?' hoi':''}">${r[3]}</b></span></div>`;
/* ---------- Dựng một bài: câu chuyện, câu hỏi, các bước tính, và hình thanh theo từng lúc ----------
   B: các bước tính {x,op,y,r: phép đúng; sx,sop,sy: phép sai đem ra so; vi: lời giải thích khi bé chọn sai; loai: kiểu đếm trên hình
   (T đếm thêm, B đếm lùi, H đếm phần hơn, G đếm từng phần bằng nhau, P chia đều từng vòng, L đếm số lần); can: số lần chạm để đếm xong; tr: 1 thì nút sai đứng trước}
   rows(t,n,c,o): các hàng của hình ở bước t, đã chạm n lần, c: đã chọn phép tính, o: bài đã xong. hl: câu thứ mấy nói về hàng nào. */
const tkhCanh=d=>{
 const M={},mat=f=>M[f]||(M[f]=pal(f,0)),ten=f=>U(PALS[f][0],PALS_EN[f]),tiem=ic('stall'),tT=U('Tiệm','Shop'),chu=s=>`<small>${s}</small>`;
 const C=(x,op,y,sop,vi,loai,can,sx=x,sy=y)=>({x,op,y,r:op=='+'?x+y:op=='-'?x-y:op=='x'?x*y:x/y,sx,sop,sy,vi,loai,can:can??y,tr:rnd(0,1)});
 const vBan=L('Bán đi thì bánh ít đi, nên mình trừ!','Selling means fewer cakes, so we take away!'),
  vHon=L('Bạn Mèo có nhiều hơn, nên mình phải thêm vào!','Kitty has more, so we add!'),
  vKhay=L('Các khay bằng nhau, nên mình nhân!','The trays are all the same, so we multiply!'),
  tho=a=>L(`Bạn Thỏ có ${ch(a)} cái bánh.`,`Bunny has ${en(a)} cakes.`),
  meoHon=k=>L(`Bạn Mèo có nhiều hơn bạn Thỏ ${ch(k)} cái.`,`Kitty has ${en(k)} more than Bunny.`),
  heo=a=>L(`Bạn Heo có ${ch(a)} cái bánh.`,`Piggy has ${en(a)} cakes.`),
  vit=a=>L(`Bạn Vịt có ${ch(a)} cái bánh.`,`Ducky has ${en(a)} cakes.`),
  vitGap=k=>L(`Bạn Vịt có nhiều gấp ${ch(k)} lần bạn Heo.`,`Ducky has ${en(k)} times as many as Piggy.`),
  tiemCo=a=>L(`Tiệm có ${ch(a)} cái bánh.`,`The shop has ${en(a)} cakes.`),
  khay=(k,c)=>L(`Có ${ch(k)} khay bánh, mỗi khay ${ch(c)} cái.`,`There are ${en(k)} trays with ${en(c)} cakes on each.`),
  tiemSo=L('Tiệm có một số bánh.','The shop had some cakes.'),
  hCon=L('Tiệm còn mấy cái bánh?','How many cakes are left?'),
  hDau=L('Lúc đầu tiệm có mấy cái bánh?','How many cakes did the shop have at first?'),
  ghiChia=(p,k,r)=>(t,n,c)=>!c?'':n<r?U(`còn ${p-k*n} cái chưa chia`,`${p-k*n} still to share`):U('chia hết rồi','all shared out');
 switch(d.kind){
  // ----- Màn 1 -----
  case'hon':{const{a,k}=d,r=a+k;return{m:r,hl:[0,1],cau:[tho(a),meoHon(k)],hoi:L('Bạn Mèo có mấy cái bánh?','How many cakes does Kitty have?'),
   B:[C(a,'+',k,'-',vHon,'T')],
   rows:(t,n,c)=>[[mat(0),ten(0),tkhBS(a,a),a,a],[mat(2),ten(2),tkhBS(a,a,'nh')+tkhBO(k,n,'t',U(`hơn ${k}`,`${k} more`),j=>a+j,c),n?a+n:'?',r]]}}
  case'kem':{const{a,k}=d,r=a-k;return{m:a,hl:[0,1],cau:[vit(a),L(`Bạn Cừu có ít hơn bạn Vịt ${ch(k)} cái.`,`Sheep has ${en(k)} fewer than Ducky.`)],hoi:L('Bạn Cừu có mấy cái bánh?','How many cakes does Sheep have?'),
   B:[C(a,'-',k,'+',L('Bạn Cừu có ít hơn, nên mình phải bớt đi!','Sheep has fewer, so we take away!'),'B')],
   rows:(t,n,c)=>[[mat(7),ten(7),tkhBS(a,a),a,a],[mat(8),ten(8),tkhBS(r,'','nh')+tkhBO(k,n,'b',U(`ít hơn ${k}`,`${k} fewer`),j=>a-j,c),n?a-n:'?',a]]}}
  case'hieu':{const{a,b}=d,r=b-a;return{m:b,hl:[0,1],cau:[tho(a),L(`Bạn Mèo có ${ch(b)} cái bánh.`,`Kitty has ${en(b)} cakes.`)],hoi:L('Bạn Mèo có nhiều hơn bạn Thỏ mấy cái?','How many more cakes does Kitty have than Bunny?'),
   B:[C(b,'-',a,'+',L('Muốn biết nhiều hơn mấy cái, mình lấy số lớn trừ số bé!','To find how many more, take the small number away from the big one!'),'H',r)],
   rows:(t,n,c)=>[[mat(0),ten(0),tkhBS(a,a),a,a],[mat(2),ten(2),tkhBS(a,a,'nh')+tkhBO(r,n,'h',n==r?U(`hơn ${r}`,`${r} more`):'?',j=>j,c),b,b]]}}
  // ----- Màn 2 -----
  case'gap':{const{a,k}=d,r=a*k;return{m:r,hl:[0,1],cau:[heo(a),vitGap(k)],hoi:L('Bạn Vịt có mấy cái bánh?','How many cakes does Ducky have?'),
   B:[C(a,'x',k,'+',L('Gấp mấy lần thì lấy bấy nhiêu lần, nên mình nhân!','Times as many means we multiply!'),'G')],
   rows:(t,n)=>[[mat(6),ten(6),tkhBU(a,1,1),a,a],[mat(7),ten(7),tkhBU(a,k,n,j=>a*j),n?a*n:'?',r]]}}
  case'phan':{const{p,k}=d,r=p/k;return{m:p,hl:[0,0],cau:[vit(p),vitGap(k)],hoi:L('Bạn Heo có mấy cái bánh?','How many cakes does Piggy have?'),
   B:[C(p,':',k,'-',L('Bạn Heo chỉ có một phần trong các phần bằng nhau, nên mình chia!','Piggy has just one of the equal parts, so we divide!'),'P',r)],ghi:ghiChia(p,k,r),
   rows:(t,n)=>[[mat(7),ten(7),tkhBP(k,n,r),p,p],[mat(6),ten(6),tkhBP(1,n,r),n==r?r:'?',r]]}}
  case'lan':{const{a,p}=d,r=p/a;return{m:p,hl:[0,1],cau:[heo(a),vit(p)],hoi:L('Số bánh của bạn Vịt gấp mấy lần của bạn Heo?','How many times as many cakes does Ducky have as Piggy?'),
   B:[C(p,':',a,'-',L('Muốn biết gấp mấy lần, mình chia!','To find how many times, we divide!'),'L',r)],ghi:(t,n)=>n?U(`${n} lần`,`${n} ${n==1?'time':'times'}`):'',
   rows:(t,n)=>[[mat(6),ten(6),tkhBU(a,1,1),a,a],[mat(7),ten(7),tkhBU(a,n,n,j=>j)+(n<r?tkhBS(p-a*n,'','nh'):''),p,p]]}}
  // ----- Màn 3: hai bước tính -----
  case'ban2':{const{s,a,b}=d,m=s-a,r=m-b;return{m:s,hl:[0,0],cau:[tiemCo(s),L(`Buổi sáng bán ${ch(a)} cái, buổi chiều bán ${ch(b)} cái.`,`It sells ${en(a)} in the morning and ${en(b)} in the afternoon.`)],hoi:hCon,
   B:[C(s,'-',a,'+',vBan,'B'),C(m,'-',b,'+',vBan,'B')],noi:L(`Sau buổi sáng còn ${ch(m)} cái. Còn buổi chiều nữa!`,`After the morning there are ${en(m)} left. Now the afternoon!`),
   rows:(t,n,c,o)=>[[tiem,tT,tkhBS(r,o?r:'?','nh')+tkhBO(b,t?n:0,'b',b,t?j=>m-j:null,c&&t==1)+tkhBO(a,t?a:n,'b',a,t?null:j=>s-j,c&&!t),t?m-n:s-n,s]]}}
  case'themban':{const{a,b,c:c0}=d,m=a+b,r=m-c0;return{m,hl:[0,0],cau:[tiemCo(a),L(`Bé làm thêm ${ch(b)} cái, rồi bán ${ch(c0)} cái.`,`You bake ${en(b)} more, then sell ${en(c0)}.`)],hoi:hCon,
   B:[C(a,'+',b,'-',L('Làm thêm thì bánh nhiều lên, nên mình cộng!','Baking more means more cakes, so we add!'),'T'),C(m,'-',c0,'+',vBan,'B')],noi:L(`Làm thêm xong thì có ${ch(m)} cái. Giờ tới lúc bán!`,`After baking there are ${en(m)}. Now the selling!`),
   rows:(t,n,c,o)=>[[tiem,tT,t?tkhBS(r,o?r:'?','nh')+tkhBO(c0,n,'b',U(`bán ${c0}`,`sold ${c0}`),j=>m-j,c):tkhBS(a,a)+tkhBO(b,n,'t',U(`thêm ${b}`,`${b} more`),j=>a+j,c),t?m-n:a+n,m]]}}
  case'khayt':{const{c:c0,k,d:d0}=d,m=c0*k,r=m+d0;return{m:r,hl:[0,0],cau:[khay(k,c0),L(`Còn ${ch(d0)} cái để ngoài khay.`,`And ${en(d0)} more cakes sit beside the trays.`)],hoi:L('Có tất cả mấy cái bánh?','How many cakes are there in all?'),
   B:[C(c0,'x',k,'+',vKhay,'G'),C(m,'+',d0,'-',L('Tính cả bánh để ngoài khay, nên mình cộng!','We count the cakes beside the trays too, so we add!'),'T')],noi:L(`Trên khay có ${ch(m)} cái. Còn bánh để ngoài nữa!`,`The trays hold ${en(m)}. Now the cakes beside them!`),
   rows:(t,n,c)=>[[tiem,tT,(t?tkhBS(m,m,'kh'):tkhBU(c0,k,n,j=>c0*j,'kh'))+tkhBO(d0,t?n:0,'t',U(`ngoài khay ${d0}`,`${d0} beside`),t?j=>m+j:null,c&&t==1),t?m+n:n?c0*n:'?',r]]}}
  case'khayb':{const{c:c0,k,d:d0}=d,m=c0*k,r=m-d0;return{m,hl:[0,0],cau:[khay(k,c0),L(`Khách mua ${ch(d0)} cái.`,`A customer buys ${en(d0)}.`)],hoi:hCon,
   B:[C(c0,'x',k,'+',vKhay,'G'),C(m,'-',d0,'+',vBan,'B')],noi:L(`Trên khay có ${ch(m)} cái. Giờ khách mua bánh!`,`The trays hold ${en(m)}. Now the customer buys some!`),
   rows:(t,n,c,o)=>[[tiem,tT,t?tkhBS(r,o?r:'?','nh')+tkhBO(d0,n,'b',U(`bán ${d0}`,`sold ${d0}`),j=>m-j,c):tkhBU(c0,k,n,j=>c0*j,'kh'),t?m-n:n?c0*n:'?',m]]}}
  case'cahai':{const{a,k}=d,m=a+k,r=a+m;return{m:r,hl:[0,1],cau:[tho(a),meoHon(k)],hoi:L('Cả hai bạn có mấy cái bánh?','How many cakes do they have together?'),
   B:[C(a,'+',k,'-',vHon,'T'),C(a,'+',m,'-',L('Gộp bánh của hai bạn lại, nên mình cộng!','Put both friends’ cakes together, so we add!'),'T',m,m,a)],noi:L(`Bạn Mèo có ${ch(m)} cái. Giờ gộp bánh của hai bạn!`,`Kitty has ${en(m)}. Now put them together!`),
   rows:(t,n,c)=>[[mat(0),ten(0),tkhBS(a,a),a,a],[mat(2),ten(2),t?tkhBS(m,m):tkhBS(a,a,'nh')+tkhBO(k,n,'t',U(`hơn ${k}`,`${k} more`),j=>a+j,c),t?m:n?a+n:'?',m]]
    .concat(t?[[mat(0)+mat(2),U('Cả hai bạn','Both'),tkhBS(a,a,'nh')+tkhBO(m,n,'t','',j=>a+j,c),n?a+n:'?',r,'doi']]:[])}}
  // ----- Màn 4: biết lúc sau, tìm lúc đầu -----
  case'cho':{const{k,r0}=d,r=r0+k;return{m:r,hl:[0,0],cau:[L('Bạn Thỏ có một số bánh.','Bunny had some cakes.'),L(`Bạn Thỏ cho bạn Mèo ${ch(k)} cái thì còn ${ch(r0)} cái.`,`Bunny gave Kitty ${en(k)} and has ${en(r0)} left.`)],hoi:L('Lúc đầu bạn Thỏ có mấy cái bánh?','How many cakes did Bunny have at first?'),
   B:[C(r0,'+',k,'-',L('Lúc đầu nhiều hơn bây giờ: lấy lại số bánh đã cho, nên mình cộng!','There were more at first: put back the cakes given away, so we add!'),'T')],
   rows:(t,n,c)=>[[mat(0),ten(0),tkhBS(r0,r0)+tkhBO(k,n,'t',U(`cho ${k}`,`gave ${k}`),j=>r0+j,c),n?r0+n:'?',r]]}}
  case'duoc':{const{k,t:t0}=d,r=t0-k;return{m:t0,hl:[0,0],cau:[L('Bạn Cừu có một số bánh.','Sheep had some cakes.'),L(`Mẹ cho thêm ${ch(k)} cái thì bạn Cừu có ${ch(t0)} cái.`,`Mum gave ${en(k)} more and now Sheep has ${en(t0)}.`)],hoi:L('Lúc đầu bạn Cừu có mấy cái bánh?','How many cakes did Sheep have at first?'),
   B:[C(t0,'-',k,'+',L('Lúc đầu ít hơn bây giờ: bỏ số bánh mẹ cho thêm ra, nên mình trừ!','There were fewer at first: take off the cakes Mum gave, so we take away!'),'B')],
   rows:(t,n,c)=>[[mat(8),ten(8),tkhBS(r,n==k?r:'?','nh')+tkhBO(k,n,'b',U(`mẹ cho ${k}`,`Mum’s ${k}`),j=>t0-j,c),t0-n,t0]]}}
  case'hopn':{const{c:c0,k}=d,r=c0*k;return{m:r,hl:[0,0],cau:[tiemSo,L(`Bé xếp hết vào ${ch(k)} hộp, mỗi hộp ${ch(c0)} cái thì vừa đủ.`,`You packed them all into ${en(k)} boxes, ${en(c0)} in each, with none left.`)],hoi:hDau,
   B:[C(c0,'x',k,'+',L('Các hộp bằng nhau, nên mình nhân!','The boxes are all the same, so we multiply!'),'G')],
   rows:(t,n)=>[[tiem,tT,tkhBU(c0,k,n,j=>c0*j,'hp'),n?c0*n:'?',r]]}}
  case'homqua':{const{p,k}=d,r=p/k,nay=U('Hôm nay','Today'),qua=U('Hôm qua','Yesterday');return{m:p,hl:[0,0],cau:[L(`Hôm nay tiệm làm ${ch(p)} cái bánh.`,`Today the shop baked ${en(p)} cakes.`),L(`Hôm nay làm nhiều gấp ${ch(k)} lần hôm qua.`,`That is ${en(k)} times as many as yesterday.`)],hoi:L('Hôm qua tiệm làm mấy cái bánh?','How many cakes did the shop bake yesterday?'),
   B:[C(p,':',k,'x',L('Hôm qua làm ít hơn hôm nay, chỉ bằng một phần thôi, nên mình chia!','Yesterday was less than today, just one of the parts, so we divide!'),'P',r)],ghi:ghiChia(p,k,r),
   rows:(t,n)=>[[chu(nay),nay,tkhBP(k,n,r),p,p,'chu'],[chu(qua),qua,tkhBP(1,n,r),n==r?r:'?',r,'chu']]}}
  default:{const{a,b,t:t0}=d,m=t0-b,r=m+a;return{m:Math.max(t0,r),hl:[0,0],cau:[tiemSo,L(`Tiệm bán ${ch(a)} cái, rồi làm thêm ${ch(b)} cái thì có ${ch(t0)} cái.`,`It sold ${en(a)}, then baked ${en(b)} more, and now has ${en(t0)}.`)],hoi:hDau,
   B:[C(t0,'-',b,'+',L('Mình đi ngược lại: bỏ số bánh làm thêm ra trước, nên mình trừ!','We go backwards: first take off the cakes baked later, so we take away!'),'B'),C(m,'+',a,'-',L('Lấy lại số bánh đã bán, nên mình cộng!','Put back the cakes sold, so we add!'),'T')],noi:L(`Trước khi làm thêm, tiệm có ${ch(m)} cái. Giờ lấy lại số bánh đã bán!`,`Before baking more, the shop had ${en(m)}. Now put back the cakes sold!`),
   rows:(t,n,c)=>[[tiem,tT,t?tkhBS(m,m)+tkhBO(a,n,'t',U(`bán ${a}`,`sold ${a}`),j=>m+j,c):tkhBS(m,n==b?m:'?','nh')+tkhBO(b,n,'b',U(`làm thêm ${b}`,`baked ${b}`),j=>t0-j,c),t?m+n:t0-n,t?r:t0]]}}
 }};
// Ra đề cho màn lv, bài thứ i (0 tới 4), khác đề vừa làm. Không ra đề mà phép sai cũng cho cùng kết quả (như 2 × 2 và 2 + 2). tkhLoi.de: bài thử tự động chọn đề.
const tkhDe4=(lv,i,not)=>{for(let g=0;;g++){const R=rnd,F=tkhLoi.de&&tkhLoi.de(lv,i);let d;
  if(F)d=F;
  else if(lv==1)d=i==4?(a=>({kind:'hieu',a,b:a+R(3,8)}))(R(6,15)):i%2?{kind:'kem',a:i>1?R(20,28):R(8,14),k:i>1?R(5,9):R(2,5)}:{kind:'hon',a:i?R(14,22):R(6,12),k:i?R(5,8):R(2,5)};
  else if(lv==2){const k=[2,3,R(4,5),R(2,4),0][i],r=R(k==2?3:2,5);d=i<3?{kind:'gap',a:r,k}:i==3?{kind:'phan',p:k*r,k}:(a=>({kind:'lan',a,p:a*R(a==2?3:2,5)}))(R(2,5))}
  else if(lv==3){
   if(i==0){const a=R(5,9),b=R(4,8);d={kind:'ban2',s:R(Math.max(18,a+b+4),30),a,b:b==a?b-1:b}}
   else if(i==1){const b=R(3,9),c=R(3,8);d={kind:'themban',a:R(10,18),b,c:c==b?c+1:c}}
   else if(i==2){const[c,k]=any([[2,3],[2,4],[2,5],[3,2],[3,3],[3,4],[4,2],[4,3],[4,4],[5,2],[5,3],[5,4]]);d={kind:'khayt',c,k,d:R(2,Math.min(8,c*k-1))}}
   else if(i==3){const[c,k]=any([[3,3],[3,4],[4,3],[4,4],[5,2],[5,3],[5,4],[10,2],[10,3]]);d={kind:'khayb',c,k,d:R(2,8)}}
   else{const a=R(3,6);d={kind:'cahai',a,k:R(2,Math.min(3,a-1))}}}
  else{
   if(i==0){const k=R(3,8);d={kind:'cho',k,r0:R(Math.max(5,k+1),15)}}
   else if(i==1)d={kind:'duoc',k:R(3,9),t:R(12,25)};
   else if(i==2){const[c,k]=any([[2,3],[2,4],[2,5],[3,2],[3,3],[3,4],[3,5],[4,2],[4,3],[4,4],[4,5],[5,2],[5,3],[5,4],[5,5]]);d={kind:'hopn',c,k}}
   else if(i==3){const k=R(2,3);d={kind:'homqua',p:k*R(3,6),k}}
   else{const a=R(3,6),b=R(3,9),st=R(Math.max(10,2*a+1),20);d={kind:'nguoc2',a,b:b==a?b+1:b,t:st-a+(b==a?b+1:b)}}}
  d.key=JSON.stringify(d);if(d.key!=not?.key||g>30||F)return d}};
function tkhLoi(lv){
 hush();const C=TKH.find(c=>c.k=='loi'),N=5,ten=TKH_M4[lv-1];let i=0,de=null;
 const bai=()=>{
  de=tkhDe4(lv,i,de);const cv=tkhCanh(de),B=cv.B,kiTu=!i,DAU={'+':'+','-':'−',x:'×',':':U(':','÷')};
  // t: đang ở phép tính thứ mấy; chn[t]: bé đã chọn đúng phép tính; dem[t]: số lần đã chạm hình để đếm; loi[t]: bé đã chạm nút sai; kh: đang nghe lại câu thứ mấy của đề
  let t=0,pha='lam',xong=false,daNoi=false,kh=-1;const chn=B.map(()=>false),dem=B.map(()=>0),loi=B.map(()=>false);
  // Lúc trang vở vừa đổi cảnh (viết xong bước một thì hai nút chọn của bước hai hiện ra ngay chỗ bé đang viết), nét viết dở của bé có thể rơi trúng nút hay hình.
  // khoa: trước giờ này chưa nhận chạm; nhan: lúc ngón tay ấn xuống lần gần nhất trong trang vở (cú chạm bắt đầu trước giờ khoa cũng bỏ qua)
  let khoa=0,nhan=0;const nghi=ms=>{khoa=performance.now()+ms;nhan=0},ban=()=>{const b=performance.now()<khoa||(nhan>0&&nhan<khoa);nhan=0;return b};
  const du=()=>dem[t]>=B[t].can,bt=(x,op,y)=>`${x} ${DAU[op]} ${y}`;
  frame(N,i,gocHoc);const pl=$('.play');pl.classList.add('ghp','tkhp');
  // Hình thanh theo đúng tình hình lúc này
  const hinh=()=>{tkhBm=cv.m;const rs=cv.rows(t,dem[t],chn[t],xong),g=cv.ghi?cv.ghi(t,dem[t],chn[t]):'',hl=kh<0?-1:kh<cv.cau.length?Math.min(cv.hl[kh],rs.length-1):rs.length-1;
   return`<div class="tkb${rs.some(r=>r[5]=='chu')?' chu':''}" style="--m:${cv.m}">${rs.map((r,j)=>tkhBR(r,j==hl)).join('')}</div>${cv.ghi?`<small class="tkxl${g?' co':''}">${g||'&nbsp;'}</small>`:''}`};
  // Hai nút chọn phép tính của bước này; nút sai bé đã chạm thì mờ đi
  const luaChon=()=>{const b=B[t],o=[bt(b.x,b.op,b.y),bt(b.sx,b.sop,b.sy)];return(b.tr?[1,0]:[0,1]).map(q=>`<button data-o="${q}"${q&&loi[t]?' class="sai" disabled':''}>${o[q]}</button>`).join('')};
  const an=q=>!xong&&(q>t||q==t&&!chn[q]);
  const dong=(x,q)=>{const b=B[q];return`<div class="gpe tkhe tkbe${q<t?' cu':''}" id="tkbe${q}"${an(q)?' hidden':''} role="group" aria-label="${bt(b.x,b.op,b.y)} ="><b>${b.x}</b><i>${DAU[b.op]}</i><b>${b.y}</b><i>=</i>${x.boxes(q)}</div>`};
  // Lời bạn Gấu
  const mo=()=>cv.cau.join(' ')+' '+cv.hoi+(kiTu?L(' Bé chọn phép tính đúng nhé!',' Tap the one that fits the story!'):'');
  const so=()=>{const s=B[t],n=dem[t];return s.loai=='T'?s.x+n:s.loai=='B'?s.x-n:s.loai=='G'?s.x*n:n};
  const xongDem=()=>{const{x,y,r,loai}=B[t];return loai=='T'?L(`${ch(x)} thêm ${ch(y)} là ${ch(r)}.`,`${en(x)} and ${en(y)} more makes ${en(r)}.`)
   :loai=='B'?L(`${ch(x)} bớt ${ch(y)} còn ${ch(r)}.`,`${en(x)} take away ${en(y)} leaves ${en(r)}.`)
   :loai=='H'?L(`Nhiều hơn ${ch(r)} cái.`,`${en(r)} more.`)
   :loai=='G'?L(`${ch(x)} lấy ${ch(y)} lần là ${ch(r)}.`,`${en(y)} lots of ${en(x)} make ${en(r)}.`)
   :loai=='P'?L(`Chia hết rồi! Mỗi phần ${ch(r)} cái.`,`All shared out! ${en(r)} in each part.`)
   :L(`Vừa đủ ${ch(r)} lần!`,`It fits ${en(r)} times!`)};
  const dung=s=>{const{x,y,r,op}=s;return op=='+'?L(`Đúng rồi! ${ch(x)} cộng ${ch(y)} bằng ${ch(r)}.`,`That’s right! ${en(x)} plus ${en(y)} makes ${en(r)}.`)
   :op=='-'?L(`Đúng rồi! ${ch(x)} trừ ${ch(y)} bằng ${ch(r)}.`,`That’s right! ${en(x)} take away ${en(y)} leaves ${en(r)}.`)
   :op=='x'?L(`Đúng rồi! ${ch(x)} nhân ${ch(y)} bằng ${ch(r)}.`,`That’s right! ${en(x)} times ${en(y)} makes ${en(r)}.`)
   :L(`Đúng rồi! ${ch(x)} chia ${ch(y)} bằng ${ch(r)}.`,`That’s right! ${en(x)} divided by ${en(y)} is ${en(r)}.`)};
  const cachViet=()=>GHM=='chon'?L('Bé chọn kết quả, rồi tô theo nét mờ nhé!','Pick the answer, then trace the dotted line!'):L('Bé viết kết quả vào ô nhé!','Write the answer in the box!');
  const goiY=()=>{const l=B[t].loai;return du()?L('Bé nhìn số trong hình nhé!','Look at the number in the picture!'):l=='T'?L('Bé chạm vào hình để đếm thêm nhé!','Tap the picture to count on!'):l=='B'?L('Bé chạm vào hình để đếm lùi nhé!','Tap the picture to count back!'):l=='P'?L('Bé chạm vào hình để chia đều nhé!','Tap the picture to share equally!'):L('Bé chạm vào hình để đếm nhé!','Tap the picture to count!')};
  // Đặt lại lớp, nút theo đúng tình hình lúc này (trang vở được vẽ lại mỗi lần bé viết xong một chữ số)
  const dat=()=>{const v=$('#vo');if(!v)return;v.classList.toggle('chua',!xong&&!chn[t]);pl.classList.toggle('tkhlam',pha=='lam'&&!xong);
   const z=$('#tkhz'),w=$('#tkhw');if(z)z.hidden=xong||!chn[t]||!dem[t];
   if(w){const co=chn[t]&&!xong;w.hidden=!co;w.classList.toggle('hht',co&&du()&&pha=='lam')}};
  const ganChon=()=>$$('#tkbs button').forEach(b=>b.onclick=()=>chon(+b.dataset.o,b));
  // Vẽ lại hình, hai nút chọn và các dòng phép tính tại chỗ
  const ve=()=>{const K=$('#tkhk');if(!K)return;K.innerHTML=hinh();const s=$('#tkbs');if(s){s.innerHTML=luaChon();ganChon()}
   B.forEach((_,q)=>{const e=$('#tkbe'+q);if(e)e.hidden=an(q)});dat()};
  const vua=()=>fit(innerWidth<600?1:1.2,'#vo');
  const sang=tt=>{if(xong||pha==tt||!chn[t])return;pha=tt;snd.pop(2);dat();vua();
   if(tt=='viet'&&!daNoi){daNoi=true;tell(GW,cachViet())}};
  // Bé chạm một trong hai phép tính: đúng thì dòng phép tính hiện ra và hình đếm được; sai thì bạn Gấu nói vì sao, nút ấy mờ đi
  const chon=(q,b)=>{if(xong||chn[t])return;
   if(q){loi[t]=true;snd.no();shake(b);b.classList.add('sai');b.disabled=true;return tell(GW,B[t].vi)}
   chn[t]=true;kh=-1;nghi(450);snd.good();ve();vua();
   tell(GW,kiTu&&!t?L('Đúng rồi! Giờ bé tính kết quả nhé. Chạm vào hình để đếm cũng được.','That’s right! Now work it out. You can tap the picture to count.'):L('Đúng rồi! Bé tính kết quả nhé.','That’s right! Now work it out.'),1)};
  const xongRoi=()=>{snd.no();shake($('#tkhw'));tell(GW,L('Xong rồi! Bé chạm nút Viết kết quả nhé.','All done! Tap the Write the answer button.'))};
  // Chạm vào hình. Chưa chọn phép tính: nghe lại đề từng câu, câu nào thì hàng ấy sáng lên. Chọn rồi: mỗi lần chạm đếm thêm một (một ô, một phần, một vòng chia)
  const cham=()=>{if(xong)return;if(pha!='lam')return sang('lam');
   if(!chn[t]){kh=(kh+1)%(cv.cau.length+1);snd.pop(1);ve();return tell(GW,kh<cv.cau.length?cv.cau[kh]:cv.hoi)}
   if(du())return xongRoi();
   dem[t]++;snd.pop(dem[t]);ve();
   if(du())return tell(GW,xongDem(),1);
   say(num(so()),true)};
  voBai({FS:B.map(s=>({v:s.r})),col:true,cls:'vti vtkh vtkl',
   // Trang vở vẽ lại mỗi khi ô viết đổi: sang ô của phép tính sau thì về lại việc chọn phép tính; bé chạm ô cũ để viết lại thì về phép tính ấy
   paper:x=>{if(x.over)xong=true;else if(x.fi>=0&&x.fi!=t){t=x.fi;pha=chn[t]?'viet':'lam';kh=-1}
    // Phép tính của bước trước (đã viết xong) đứng ngay dưới hình; phép tính đang làm đứng sau hàng nút
    return`<h3>${U(ten[0],ten[1])}</h3><div class="tkhk kl l${lv}${B.length>1?' hai':''}" id="tkhk">${hinh()}</div>${B.map((_,q)=>q<t?dong(x,q):'').join('')}
    <div class="tkbo" id="tkbo"><small>${U('Bé chọn phép tính','Which one fits the story?')}</small><span id="tkbs">${luaChon()}</span></div>
    <div class="tkhr"><button class="tkhz" id="tkhz" hidden>${ic('undo')}${U('Đếm lại','Count again')}</button><button class="tkhw" id="tkhw" hidden>${GH_GIUP}${U('Viết kết quả','Write the answer')}</button></div>${B.map((_,q)=>q<t?'':dong(x,q)).join('')}`},
   bind:()=>{dat();$('#tkhk').onclick=cham;ganChon();
    $('#tkhz').onclick=()=>{if(xong||!chn[t])return;dem[t]=0;snd.back();ve();tell(GW,L('Mình đếm lại từ đầu nhé!','Let us count again!'))};
    $('#tkhw').onclick=()=>sang('viet');
    // Chạm ô kết quả lúc đang đếm trên hình: sang bước viết luôn (bé đã biết kết quả thì không bắt đếm)
    $$('#vo .tkhe .hb').forEach(e=>e.addEventListener('click',()=>{if(pha=='lam'&&chn[t])sang('viet')}))},
   ask:(prev,x)=>{if(prev===undefined)return tell(GW,mo());if(prev>=0&&x.fi>prev&&B[prev]){nghi(800);vua();tell(GW,dung(B[prev])+' '+(cv.noi||''),1)}},
   clue:goiY,
   done:()=>{xong=true;pha='viet';dat();vua();snd.good();tell(GW,dung(B[B.length-1]),1);
    $('.foot').innerHTML=`<button class="big pk" id="nx">${U('Tiếp','Next')}${ic('go')}</button>`;$('#nx').onclick=()=>{hush();++i<N?bai():ket()};
    return`<div class="hok gsao">${ic('star')}</div>`}});
  // Trang vở (#vo) còn nguyên suốt một bài, chỉ ruột của nó được vẽ lại: gắn một lần ở đây, chặn từ ngoài vào để cả ô viết của góc học cũng không nhận cú chạm lỡ
  const vo=$('#vo');vo.addEventListener('pointerdown',()=>{nhan=performance.now()},true);
  vo.addEventListener('click',ev=>{if(ban()){ev.stopPropagation();ev.preventDefault()}},true);
  // Cho bài thử tự động
  tkhLoi.xem=()=>({lv,i,d:de,t,pha,xong,kh,ban:performance.now()<khoa,chn:[...chn],dem:[...dem],loi:[...loi],du:du(),B:B.map(s=>({x:s.x,op:s.op,y:s.y,r:s.r,sx:s.sx,sop:s.sop,sy:s.sy,loai:s.loai,can:s.can,tr:s.tr}))});
 };
 // Hết một lượt năm bài: màn này tính là xong, màn kế mở ra; bé chọn làm tiếp hay về góc học
 const ket=()=>{const moi=!S.done[tkhKhoa(C,lv)];S.done[tkhKhoa(C,lv)]=1;Store.save();const sau=lv<4?lv+1:lv;
  frame(1,1,gocHoc);$('.play').classList.add('ghp');snd.win();confetti();tkhLoi.xem=null;
  tell(GW,L('Bé làm xong năm bài rồi, giỏi quá!','You finished all five. Well done!')+(moi&&lv<4?L(` Màn ${ch(lv+1)} mở rồi đó.`,` Level ${en(lv+1)} is open now.`):''),1);
  $('.stage').innerHTML=`<div class="end ghe"><div class="w hop">${pal(GW,1)}</div><div class="card"><h3>${U(ten[0],ten[1])}</h3><div class="gst" role="img" aria-label="${U('Năm ngôi sao','Five stars')}">${rep(N,()=>`<i>${ic('star')}</i>`)}</div><p>${U(`${C.n[0]}: xong ${tkhXong(C)} trên 4 màn`,`${C.n[1]}: ${tkhXong(C)} of 4 levels done`)}</p></div></div>`;fit(1.3);
  $('.foot').innerHTML=`<button class="big wt" id="bk">${ic('home')}${U('Về góc học','Study corner')}</button><button class="big pk" id="nx">${sau>lv?U(`Lên màn ${sau}`,`Level ${sau}`):U('Làm tiếp','Play again')}${ic('go')}</button>`;
  $('#bk').onclick=()=>{hush();gocHoc()};$('#nx').onclick=()=>tkhLoi(sau)};
 bai();
}
