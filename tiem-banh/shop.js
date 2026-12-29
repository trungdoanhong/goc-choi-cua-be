// Sổ tiền: tiền bán bánh bỏ vào hũ rồi được dùng lại. Bốn ngăn, mở dần: giữ tiệm chạy đều, cuộc sống của bé, mở rộng, góp vốn.
const UP={
 kho:{n:'Kho lớn hơn',cost:8,say:'Kho lớn chứa được mười hai túi bột.',why:'Chứa 12 túi bột'},
 lo2:{n:'Lò thứ hai',cost:12,say:'Hai lò thì bán được hai bánh, mà cũng tốn hai túi bột!',why:'Bán 2 bánh, tốn 2 túi bột'},
 may:{n:'Máy nhào bột',cost:14,say:'Máy nhào bột thay tay bé, nên làm bánh xong bé không bị mệt đi nữa.',why:'Làm bánh không mệt'},
 ban:{n:'Bàn ghế',cost:15,say:'Khách ngồi ăn thoải mái, mỗi lần tặng thêm một nghìn.',why:'Mỗi lần thêm 1 nghìn'},
 lo3:{n:'Lò thứ ba',cost:25,need:'lo2',say:'Ba lò thì bán được ba bánh, mà cũng tốn ba túi bột!',why:'Bán 3 bánh, tốn 3 túi bột'}
};
// Tiếng Anh cho từng món: n = tên trên nút, t = tên khi nằm trong câu, say = câu nói khi đã có (đủ ý, không cần ghép thêm), why = dòng nhỏ dưới tên
const UP_EN={
 kho:{n:'Bigger pantry',t:'a bigger pantry',say:'The bakery has a bigger pantry now! It holds twelve bags of flour.',why:'Holds 12 bags of flour'},
 lo2:{n:'Second oven',t:'a second oven',say:'The bakery has a second oven now! Two ovens bake two cakes to sell, and they use two bags of flour too!',why:'Sell 2 cakes, use 2 bags'},
 may:{n:'Dough mixer',t:'a dough mixer',say:'The bakery has a dough mixer now! It kneads the dough for you, so baking no longer makes you tired.',why:'Baking is not tiring'},
 ban:{n:'Table and chairs',t:'a table and chairs',say:'The bakery has a table and chairs now! Customers can sit down to eat, and they give one thousand more each time.',why:'1 thousand more each time'},
 lo3:{n:'Third oven',t:'a third oven',say:'The bakery has a third oven now! Three ovens bake three cakes to sell, and they use three bags of flour too!',why:'Sell 3 cakes, use 3 bags'},
 sach:{n:'Decorating book',t:'the decorating book',say:'You have the decorating book now! After reading it, you can make moons and butterflies to decorate with.',why:'2 new decorations'},
 khoa:{n:'Baking class',t:'the baking class',say:'You took the baking class! You bake better now, so customers pay one thousand more for each cake. You get a chef’s hat too!',why:'1 thousand more per cake'},
 gau:{n:'Teddy bear',t:'the teddy bear',say:'The teddy bear has come home with you. A hug feels so good!',why:'Just for fun'},
 xe:{n:'Toy car',t:'the toy car',say:'The toy car is in the toy corner of your home now. It makes you smile!',why:'Just for fun'},
 robot:{n:'Robot',t:'the robot',say:'The robot is standing in the toy corner of your home now. It makes you smile!',why:'Just for fun'},
 ngu:{n:'A good sleep',t:'a good sleep',say:'What a good sleep. You feel strong again. Some good things cost no money!'},
 keo:{n:'Buy candy',t:'candy',say:'Candy makes you happy right away, but too much of it makes you less healthy.'},
 com:{n:'A good meal',t:'a good meal',say:'A good meal with vegetables and meat makes you much stronger.'},
 congvien:{n:'Go to the park',t:'a trip to the park',say:'Running and jumping in the park is fun and healthy.'},
 qua:{n:'A gift for Mum',t:'a gift for Mum',say:'Mum has a big smile, and that makes you happy too.'}
};
// Phần cho bé: sách và khoá học làm mình giỏi hơn, món yêu thích làm mình vui
const ME={
 sach:{n:'Sách trang trí',cost:5,say:'Đọc sách xong, bé biết làm thêm mặt trăng và bươm bướm để trang trí.',why:'Thêm 2 món trang trí'},
 khoa:{n:'Lớp học làm bánh',cost:10,say:'Bé giỏi hơn rồi, khách trả thêm một nghìn cho mỗi bánh. Bé còn có mũ đầu bếp nữa!',why:'Mỗi bánh thêm 1 nghìn'},
 gau:{n:'Gấu bông',cost:6,say:'Gấu bông về nhà với bé rồi. Ôm là thấy vui!',why:'Để cho vui'},
 xe:{n:'Xe đồ chơi',cost:8,say:'Chiếc xe nằm ở góc đồ chơi trong nhà bé rồi. Nhìn là thấy vui!',why:'Để cho vui'},
 robot:{n:'Robot',cost:12,say:'Robot đứng ở góc đồ chơi trong nhà bé rồi. Nhìn là thấy vui!',why:'Để cho vui'}
};
const ALLUP={...UP,...ME};
const PIC={
 heo:'<ellipse cx="50" cy="52" rx="38" ry="29" fill="#ffa4b8"/><path d="M62 25C82 28 90 42 88 54 86 70 72 80 54 81 78 68 78 40 62 25Z" fill="#fe5a8a"/><path d="M24 30L20 12 40 24Z" fill="#fe5a8a"/><rect x="28" y="74" width="12" height="15" rx="5" fill="#fe5a8a"/><rect x="60" y="74" width="12" height="15" rx="5" fill="#fe5a8a"/><ellipse cx="17" cy="54" rx="9" ry="12" fill="#ffbfcc"/><circle cx="15" cy="50" r="2" fill="#4a3526"/><circle cx="15" cy="58" r="2" fill="#4a3526"/><circle cx="32" cy="45" r="4" fill="#4a3526"/><rect x="42" y="25" width="22" height="5" rx="2.500" fill="#4a3526"/>',
 com:'<ellipse cx="50" cy="70" rx="42" ry="12" fill="#d6e5f0"/><path d="M14 48H86Q84 78 50 80T14 48Z" fill="#57b4e9"/><path d="M60 48H86Q84 78 50 80 66 70 60 48Z" fill="#2793cf"/><path d="M16 48C18 26 34 24 42 24 60 18 82 28 84 48Z" fill="#fff"/><circle cx="36" cy="38" r="8" fill="#ffb67e"/><path d="M56 44C48 30 64 24 72 36Z" fill="#6bbf2e"/>',
 congvien:'<path d="M50 14L20 84M50 14L80 84" stroke="#a66d37" stroke-width="7" stroke-linecap="round"/><path d="M10 14H90" stroke="#df9e57" stroke-width="8" stroke-linecap="round"/><path d="M36 16L44 62M64 16L58 62" stroke="#8190a0" stroke-width="3"/><rect x="38" y="60" width="26" height="8" rx="4" fill="#ff7291"/><circle cx="84" cy="70" r="13" fill="#6bbf2e"/><rect x="81" y="76" width="6" height="13" fill="#a66d37"/>',
 keo:'<path d="M50 50V88" stroke="#fff" stroke-width="6" stroke-linecap="round"/><path d="M50 50V88" stroke="#d9c4a8" stroke-width="2"/><circle cx="50" cy="36" r="28" fill="#ffa4b8"/><path d="M50 36C50 26 64 26 64 38 64 52 38 54 34 38 32 20 56 12 70 22" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/>',
 qua:'<rect x="16" y="36" width="68" height="48" rx="6" fill="#8fe4be"/><path d="M66 36H78a6 6 0 016 6v36a6 6 0 01-6 6H62Z" fill="#5ecda4"/><rect x="10" y="26" width="80" height="16" rx="5" fill="#5ecda4"/><rect x="43" y="26" width="14" height="58" fill="#ff7291"/><path d="M50 26C30 26 28 6 40 8 48 10 50 26 50 26 50 26 52 10 60 8 72 6 70 26 50 26Z" fill="none" stroke="#ff7291" stroke-width="6"/>',
 ngu:'<rect x="6" y="30" width="10" height="54" rx="4" fill="#a66d37"/><rect x="84" y="46" width="10" height="38" rx="4" fill="#a66d37"/><rect x="12" y="52" width="76" height="22" rx="8" fill="#c1a4ff"/><rect x="18" y="40" width="28" height="16" rx="8" fill="#fff"/><circle cx="36" cy="38" r="11" fill="#ffe6ca"/><path d="M58 32h10l-10 12h10M74 16h12L74 30h12" fill="none" stroke="#4a3526" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>',
 sach:'<path d="M50 22Q30 10 8 18V78Q30 70 50 82Z" fill="#57b4e9"/><path d="M50 22Q70 10 92 18V78Q70 70 50 82Z" fill="#2793cf"/><path d="M50 26Q32 16 14 22V71Q32 66 50 75Z" fill="#fff"/><path d="M50 26Q68 16 86 22V71Q68 66 50 75Z" fill="#f0e5d0"/><path d="M32 48C20 38 28 30 32 37 36 30 44 38 32 48Z" fill="#ff7291"/><path d="M58 38l20-5M58 49l20-5M58 60l20-5" stroke="#c1a4ff" stroke-width="4" stroke-linecap="round"/>',
 khoa:'<rect x="8" y="12" width="84" height="54" rx="6" fill="#a66d37"/><rect x="14" y="18" width="72" height="42" rx="3" fill="#41a079"/><path d="M36 42h28l-4 14H40Z" fill="#df9e57"/><path d="M33 42C30 30 42 30 42 28 46 20 56 22 58 28 70 30 68 38 66 42Z" fill="#ffbfcc"/><path d="M30 66L22 86M70 66L78 86" stroke="#a66d37" stroke-width="6" stroke-linecap="round"/>',
 gau:'<circle cx="32" cy="18" r="10" fill="#dc8541"/><circle cx="68" cy="18" r="10" fill="#dc8541"/><ellipse cx="50" cy="66" rx="27" ry="22" fill="#dc8541"/><ellipse cx="50" cy="68" rx="16" ry="14" fill="#ffbc7b"/><circle cx="50" cy="32" r="24" fill="#eb964e"/><ellipse cx="50" cy="40" rx="11" ry="8" fill="#ffd19c"/><circle cx="41" cy="30" r="3" fill="#4a3526"/><circle cx="59" cy="30" r="3" fill="#4a3526"/><ellipse cx="50" cy="37" rx="4" ry="3" fill="#4a3526"/><circle cx="26" cy="82" r="9" fill="#eb964e"/><circle cx="74" cy="82" r="9" fill="#eb964e"/><path d="M50 53L36 47V61ZM50 53L64 47V61Z" fill="#ff7291"/>',
 xe:'<path d="M20 44Q26 20 46 20H58Q74 22 80 44Z" fill="#a3d8f6"/><path d="M50 20h8q16 2 22 24H50Z" fill="#69c2f5"/><rect x="6" y="42" width="88" height="28" rx="12" fill="#ff7291"/><path d="M72 42h10a12 12 0 0112 12v4a12 12 0 01-12 12H66Z" fill="#ed3b71"/><circle cx="28" cy="72" r="13" fill="#4a3526"/><circle cx="72" cy="72" r="13" fill="#4a3526"/><circle cx="28" cy="72" r="5" fill="#fff"/><circle cx="72" cy="72" r="5" fill="#fff"/><circle cx="88" cy="53" r="4" fill="#ffd048"/>',
 robot:'<path d="M50 16V6" stroke="#8190a0" stroke-width="4"/><circle cx="50" cy="6" r="5" fill="#ff7291"/><rect x="26" y="15" width="48" height="32" rx="9" fill="#8fe4be"/><path d="M60 15h5a9 9 0 019 9v14a9 9 0 01-9 9H56Z" fill="#5ecda4"/><circle cx="40" cy="30" r="5" fill="#4a3526"/><circle cx="60" cy="30" r="5" fill="#4a3526"/><path d="M43 39h14" stroke="#4a3526" stroke-width="3" stroke-linecap="round"/><rect x="31" y="50" width="38" height="28" rx="7" fill="#57b4e9"/><circle cx="50" cy="63" r="6" fill="#ffd048"/><path d="M22 54v16M78 54v16" stroke="#8190a0" stroke-width="7" stroke-linecap="round"/><rect x="33" y="79" width="13" height="9" rx="3" fill="#8190a0"/><rect x="54" y="79" width="13" height="9" rx="3" fill="#8190a0"/>',
 may:'<rect x="12" y="76" width="76" height="10" rx="5" fill="#23a9cf"/><rect x="14" y="30" width="20" height="48" rx="6" fill="#3fc6e8"/><rect x="14" y="14" width="70" height="24" rx="12" fill="#3fc6e8"/><path d="M62 14h10a12 12 0 0112 12 12 12 0 01-12 12H56Q66 28 62 14Z" fill="#23a9cf"/><rect x="59" y="38" width="5" height="16" rx="2" fill="#9fb0c0"/><ellipse cx="62" cy="52" rx="19" ry="7" fill="#ffde99"/><path d="M40 52H84Q84 76 62 76T40 52Z" fill="#dfe7ea"/><path d="M70 52h14q0 22-18 24Q76 66 70 52Z" fill="#b9c5d3"/><circle cx="24" cy="56" r="4.500" fill="#ff5a5a"/><circle cx="24" cy="26" r="4" fill="#fffcf3"/>',
 kho:'<path d="M10 40L50 14 90 40V86H10Z" fill="#df9e57"/><path d="M70 27L90 40V86H70Z" fill="#a66d37"/><rect x="26" y="50" width="48" height="36" fill="#633725"/><rect x="30" y="64" width="18" height="22" rx="4" fill="#fcedca"/><rect x="51" y="64" width="18" height="22" rx="4" fill="#ffd048"/>',
 lo:'<rect x="12" y="14" width="76" height="70" rx="10" fill="#ff7291"/><path d="M74 14h4a10 10 0 0110 10v50a10 10 0 01-10 10h-8Q76 60 74 14Z" fill="#ed3b71"/><circle cx="30" cy="26" r="5" fill="#fff"/><circle cx="46" cy="26" r="5" fill="#fff"/><rect x="22" y="38" width="50" height="36" rx="6" fill="#633725"/><rect x="27" y="43" width="40" height="26" rx="4" fill="#ffa634"/>',
 ban:'<ellipse cx="50" cy="42" rx="36" ry="11" fill="#df9e57"/><path d="M45 50h10v28h12v7H33v-7h12Z" fill="#a66d37"/><rect x="6" y="52" width="18" height="8" rx="3" fill="#57b4e9"/><path d="M8 60v24M22 60v24M78 60v24M92 60v24" stroke="#2793cf" stroke-width="5"/><rect x="76" y="52" width="18" height="8" rx="3" fill="#57b4e9"/><circle cx="50" cy="34" r="8" fill="#ffa4b8"/>'
};
const upPic=k=>(has3()&&SPR.up(k))||`<svg viewBox="0 0 100 92" aria-hidden="true">${PIC[k.replace(/\d/,'')]}${/lo/.test(k)?`<circle cx="82" cy="18" r="15" fill="#fff"/><text x="82" y="26" text-anchor="middle" font-size="22" font-weight="800" fill="${INK}" font-family="Baloo 2">${k[2]}</text>`:''}</svg>`;
// Cuộc sống: mỗi lựa chọn làm bé vui hơn, khoẻ hơn, hoặc ngược lại
const LIFE={
 ngu:{n:'Ngủ đủ giấc',cost:0,v:0,k:2,say:'Ngủ ngon quá, bé khoẻ lại rồi. Có những điều tốt mà không tốn tiền!'},
 keo:{n:'Mua kẹo',cost:1,v:2,k:-1,say:'Kẹo ngọt làm bé vui ngay, nhưng ăn nhiều thì kém khoẻ đi.'},
 com:{n:'Bữa ăn ngon',cost:2,v:1,k:2,say:'Ăn cơm ngon, đủ rau đủ thịt, bé khoẻ hẳn ra.'},
 congvien:{n:'Đi công viên',cost:3,v:2,k:1,say:'Chạy nhảy ở công viên, vừa vui vừa khoẻ.'},
 qua:{n:'Quà cho mẹ',cost:4,v:3,k:0,say:'Mẹ cười thật tươi, bé cũng vui theo.'}
};
// Người góp vốn: có thêm tiền ngay, đổi lại mỗi lần bán chia cho họ một nghìn
const VON=[{n:'Bà ngoại',e:['Grandma','Grandma'],p:0},{n:'Bạn thân',e:['Best friend','your best friend'],p:6},{n:'Chú hàng xóm',e:['Neighbour','the neighbour'],p:4}],GOP=6,MUALAI=8;
// Món thêm vào bánh: có thì bánh ngon hơn, không có vẫn làm bánh được. EXF lấy từ nông trại, EXM mua ở chợ.
// Ba món có ở cả hai nơi: đường (ruộng mía), phô mai (sữa bò thêm chanh) và cà chua (vườn cà chua); chợ cũng bán.
const EX={egg:'trứng',milk:'sữa',straw:'dâu',blue:'việt quất',tomato:'cà chua',sugar:'đường',butter:'bơ',yeast:'men',cheese:'phô mai'},EXF=['egg','milk','straw','blue','tomato'],EXM=['sugar','butter','yeast','cheese'];
const EX_EN={egg:'eggs',milk:'milk',straw:'strawberries',blue:'blueberries',tomato:'tomatoes',sugar:'sugar',butter:'butter',yeast:'yeast',cheese:'cheese'};
// Mỗi loại bánh chỉ dùng những món hợp với nó, như ngoài đời: pizza là bánh mặn nên dùng cà chua, phô mai và men, không có trứng sữa, đường hay trái cây ngọt.
const USES={cookie:['egg','sugar','butter'],cupcake:['egg','milk','sugar','butter','straw','blue'],donut:['egg','milk','sugar','butter','yeast'],cake:['egg','milk','sugar','butter','straw','blue'],bread:['egg','milk','sugar','butter','yeast','blue'],pizza:['tomato','cheese','yeast'],tart:['egg','milk','sugar','butter','straw','blue']};
// Bánh làm từ bột có men: có men thì nở xốp
const YEAST=['bread','pizza','donut'];
const exRow=(ks=EXF)=>`<div class="ln" style="justify-content:center;gap:10px">${ks.map(k=>`<span class="exc" aria-label="${U(EX[k],EX_EN[k])} ${S.fin.ex[k]}">${ic(k)}<b>${S.fin.ex[k]}</b></span>`).join('')}</div>`;
const Shop={
 batch:()=>1+(S.fin.up.lo2?1:0)+(S.fin.up.lo3?1:0),
 cap:()=>S.fin.up.kho?12:6,
 touch(){S.fin.at=Date.now();Store.save()},
 feel(v,k){const F=S.fin,c=x=>Math.max(0,Math.min(5,x));F.vui=c(F.vui+v);F.khoe=c(F.khoe+k)},
 // Giá một cái bánh tính từ những gì có trong bánh: bánh nào cũng 3 nghìn, mỗi món thêm cộng 2 nghìn (món ấy phải đủ cho mọi bánh trong mẻ).
 // Đồ mua ở chợ tốn 1 nghìn cho mỗi cái bánh, đồ của nông trại không tốn tiền, nên bán bánh nào cũng có lời. Đồ mua trước thì dùng trước.
 quote(kind){
  const F=S.fin,B=F.buy||(F.buy=buy0()),n=Math.max(1,Math.min(Shop.batch(),F.stock)),sad=F.vui<1||F.khoe<1,joy=F.vui>3&&F.khoe>3?1:0;
  const used=(USES[kind]||[]).filter(k=>F.ex[k]>=n),p=3+2*used.length+(F.up.khoa?1:0)-(sad?1:0),T=p*n,tip=(F.up.ban?1:0)+joy;
  const paid=Object.fromEntries(['flour',...used].map(k=>[k,Math.min(n,B[k]||0)])),cost=Object.values(paid).reduce((a,b)=>a+b,0),share=Math.max(0,Math.min(F.von,T+tip-cost-1));
  return{kind,n,p,T,tip,used,paid,cost,share,sad,low:F.vui<1,joy,thu:T+tip,loi:T+tip-cost-share,free:used.filter(k=>!paid[k])}},
 // Bán xong: trừ đồ làm bánh, cộng tiền, chia cho người cùng làm, và bé hơi mệt đi một chút (có máy nhào bột thì không mệt)
 sale(q){
  const F=S.fin,{n,used,paid,cost,share,sad,low,joy,thu,loi,free}=q,total=thu-share;
  F.stock=Math.max(0,F.stock-n);used.forEach(k=>F.ex[k]=Math.max(0,F.ex[k]-n));for(const k in paid)F.buy[k]=Math.max(0,(F.buy[k]||0)-paid[k]);
  F.money+=total;S.sold++;S.sold%2?Shop.feel(-1,0):F.up.may||Shop.feel(0,-1);F.nap=false;F.at=Date.now();SoNK.them(q);
  // Lời tổng kết phải ngắn để bé còn nhìn thẻ tiền lời: mỗi lần chỉ nhắc một điều. Đang buồn hay mệt thì luôn nhắc điều ấy (bé sửa được); còn lại thì nhắc điều bé ít được nghe nhất.
  const why=[sad&&['sad',L(`Bé đang ${low?'buồn':'mệt'} nên bánh kém ngon, mỗi bánh bớt một nghìn. `,`You are ${low?'sad':'tired'}, so each cake is not as tasty and sells for one thousand less. `)],
   joy&&['joy',L('Bé vui khoẻ nên khách tặng thêm một nghìn. ','You are happy and healthy, so the customer gives one thousand more. ')],
   F.up.khoa&&['khoa',L('Nhờ lớp học, mỗi bánh thêm một nghìn. ','Thanks to the baking class, each cake earns one thousand more. ')],
   F.up.ban&&['ban',L('Khách ngồi bàn tặng thêm một nghìn. ','The customer at the table gives one thousand more. ')],
   free.length&&cost&&['free',L(`${andV(free.map(k=>EX[k]))} là của nông trại nhà mình, không tốn tiền mua. `,`The ${andE(free.map(k=>EX_EN[k]))} came from our farm for free. `)]].filter(Boolean);
  const one=why.find(w=>w[0]=='sad')||why.sort((a,b)=>(Shop.said[a[0]]||0)-(Shop.said[b[0]]||0))[0];
  let t='';if(one){Shop.said[one[0]]=(Shop.said[one[0]]||0)+1;t+=one[1]}
  t+=L(`Khách trả ${kv(thu)}. ${cost?`Mua đồ làm bánh hết ${kv(cost)}.`:'Đồ làm bánh đều là của nông trại, không tốn tiền mua.'}${share?` Chia cho người cùng làm ${kv(share)}.`:''} Vậy bé lời ${kv(loi)}!`,`The customer paid ${ke(thu)}. ${cost?`The things you bought for baking cost ${ke(cost)}.`:'Everything in it came from our farm for free.'}${share?` ${ke(share)} goes to the people who work with you.`:''} So your profit is ${ke(loi)}!`);
  return{...q,total,text:t}},
 said:{},
 ready:()=>S.fin.stock>=Shop.batch()
};
const TABS=[['keep','Kho tiệm',0,'Pantry'],['life','Cho bé',2,'For me'],['grow','Tiệm to hơn',3,'Grow'],['von','Cùng làm',5,'Together']];
const tabOn=t=>S.all||S.sold>=t[2];
let shopTab='keep',shopPick=''; // shopPick: món cần mở sẵn khi vào sổ tiền từ trong nhà
const shopBack=()=>inNha&&W3.ok?nha:home;
// Lần đầu: mở heo đất, quyết định bỏ ra bao nhiêu vốn. Bé đưa từng tờ một nghìn sang ô túi bột (chạm tờ tiền rồi chạm ô, hoặc kéo) thì mới tính là mua.
function opening(then,go=U('Vào tiệm','Into the bakery')){
 cur=null;frame(1,0,shopBack());const CO=8;let buy=0,open=false;
 const how=L('Bé chạm vào tờ tiền, rồi chạm vào ô túi bột nhé! Giữ tờ tiền rồi kéo sang cũng được.','Tap a note, then tap the flour box! You can also hold the note and drag it over.');
 $('.stage').innerHTML=`<div class="work"><div class="card"><h3>${U('Heo đất của bé','Your piggy bank')}</h3><div class="pig">${upPic('heo')}</div><div class="ln" id="pg" style="width:284px;justify-content:center;min-height:100px;align-content:center"></div></div><div class="card dropz" id="bgc"><h3>${U('Túi bột của bé','Your bags of flour')}</h3><div class="toks" id="bg" style="--n:3"></div></div></div>`;
 $('#bgc').onclick=e=>{if(open||DRAG.pick||e.target.closest('button'))return;snd.back();shake($('#pg'));tell(1,how)};
 const draw=()=>{$('#pg').innerHTML=rep(CO-buy,()=>`<button class="nb" aria-label="${U('Tờ 1 nghìn: đưa sang ô túi bột để mua','1 thousand note: move it to the flour box to buy')}">${note(1,60)}</button>`);$('#bg').innerHTML=rep(6,i=>i<buy?`<button class="tok" aria-label="${U('Trả lại','Put back')}">${ic('sack')}</button>`:'<span class="tok e"></span>');
  $$('#pg button').forEach(b=>dragNote(b,1,{zones:()=>[$('#bgc')],drop:()=>{if(open)return;if(buy>=6){snd.no();return shake($('#bg'))}buy++;snd.pop(buy);draw();say(L(`${ch(buy)} túi`,E(buy,'bag')),true)},tap:(miss,pk)=>{if(open)return;pk?snd.pop(2):snd.back();tell(1,pk?L('Bé chạm vào ô túi bột để đặt tờ tiền vào nhé!','Now tap the flour box to put the note in!'):how);if(!miss&&!pk)dragDemo(b,1,$('#bgc'))}}));
  $$('#bg button').forEach(b=>b.onclick=()=>{if(open)return;buy--;snd.back();draw()})};draw();
 tell(1,L(`Heo đất có ${ch(CO)} nghìn. Mình mở tiệm bánh nhé! Một túi bột giá một nghìn, làm được một cái bánh. Bé mua mấy túi? Chạm vào tờ tiền, rồi chạm vào ô túi bột để mua nhé!`,`The piggy bank has ${en(CO)} thousand. Let us open a bakery! One bag of flour costs one thousand and makes one cake. How many bags will you buy? Tap a note, then tap the flour box to buy one!`));fit();
 $('.foot').innerHTML=`<button class="big" id="ok">${ic('ok')}${U('Mở tiệm','Open the bakery')}</button>`;
 $('#ok').onclick=()=>{if(!buy){snd.no();shake($('#pg'));return tell(1,L('Phải có bột mới làm bánh được. Chạm vào tờ tiền, rồi chạm vào ô túi bột để mua nhé!','We need flour to bake. Tap a note, then tap the flour box to buy some!'))}
  open=true;Object.assign(S.fin,{begun:true,money:CO-buy,stock:buy,buy:{...buy0(),flour:buy}});Shop.touch();snd.win();confetti();tell(1,L(`Mở tiệm rồi! Bé mua ${ch(buy)} túi bột, còn để dành ${ch(CO-buy)} nghìn.`,`The bakery is open! You bought ${E(buy,'bag')} of flour and saved ${en(CO-buy)} thousand.`),1);
  $('.foot').innerHTML=`<button class="big pk" id="nx">${go}${ic('go')}</button>`;$('#nx').onclick=()=>S.nameAt?then():nameShop(then)}
}
const meter=(n,v)=>`<div class="mt" role="img" aria-label="${n} ${v} ${U('trên','out of')} 5"><b>${n}</b><span>${rep(5,i=>`<i class="${i<v?'on':''}"></i>`)}</span></div>`;
// Lời giới thiệu khi bé chạm vào một ô (chưa mua gì cả): món này là gì, được gì. Giá và cách trả tiền được ghép thêm ở sau.
const ASK={
 ngu:['Ngủ đủ giấc thì bé khoẻ hơn nhiều.','A good sleep makes you much healthier.'],
 keo:['Ăn kẹo thì bé vui hơn nhiều, nhưng kém khoẻ đi một chút.','Candy makes you much happier, but a little less healthy.'],
 com:['Bữa ăn ngon làm bé vui hơn một chút và khoẻ hơn nhiều.','A good meal makes you a little happier and much healthier.'],
 congvien:['Đi công viên chạy nhảy thì bé vui hơn nhiều và khoẻ hơn một chút.','Playing in the park makes you much happier and a little healthier.'],
 qua:['Tặng quà cho mẹ thì bé vui lắm.','Giving Mum a gift makes you very happy.'],
 sach:['Sách dạy trang trí bánh. Đọc xong, bé biết làm thêm hai món trang trí mới.','A book about decorating cakes. After reading it, you can make two new decorations.'],
 khoa:['Lớp học làm bánh giúp bé giỏi hơn. Học xong, khách trả thêm một nghìn cho mỗi bánh.','A baking class makes you a better baker. After it, customers pay one thousand more for each cake.'],
 gau:['Gấu bông để bé ôm cho vui.','A teddy bear to hug, just for fun.'],
 xe:['Xe đồ chơi để bé chơi cho vui.','A toy car to play with, just for fun.'],
 robot:['Robot đồ chơi để bé chơi cho vui.','A toy robot to play with, just for fun.'],
 kho:['Kho lớn hơn thì chứa được mười hai túi bột.','A bigger pantry holds twelve bags of flour.'],
 lo2:['Có lò thứ hai thì mỗi lần bán được hai bánh. Bột và các món khác cũng tốn hai phần.','With a second oven you sell two cakes each time. You use two lots of flour and of everything else too.'],
 may:['Máy nhào bột nhào thay tay bé. Có máy thì làm bánh xong bé không bị mệt đi nữa.','A dough mixer kneads the dough for you. With it, baking no longer makes you tired.'],
 ban:['Có bàn ghế thì khách ngồi ăn thoải mái, mỗi lần tặng thêm một nghìn.','With a table and chairs, customers sit down to eat and give one thousand more each time.'],
 lo3:['Có lò thứ ba thì mỗi lần bán được ba bánh. Bột và các món khác cũng tốn ba phần.','With a third oven you sell three cakes each time. You use three lots of flour and of everything else too.']
};
/* Sổ tiền. Chạm vào một ô thì chỉ nghe giới thiệu và giá, chưa mua. Đủ tiền thì quầy trả tiền hiện ở đáy màn:
   bé kéo từng tờ tiền của mình vào ô trả tiền; đủ giá thì mới tính là mua, đưa dư thì được thối lại.
   Người góp vốn thì ngược lại: bé kéo tiền của họ vào hũ của mình thì mới tính là đồng ý. */
function shop(then,out=false){
 if(!S.fin.begun)return opening(()=>shop(then),U('Xem sổ tiền','See my money'));
 frame(1,0,shopBack());cur=null;const F=S.fin,W=1;if(out)shopTab='keep';
 const tb=TABS.find(t=>t[0]==shopTab);if(!tabOn(tb))shopTab='keep';
 const hear=L(' Chạm vào từng ô để nghe nhé!',' Tap each one to hear about it!');
 const intro={keep:()=>L(`Mỗi lần làm bánh tốn ${ch(Shop.batch())} túi bột. Hết bột thì ra nông trại gặt lúa, hoặc để dành tiền ra chợ mua nhé!`,`Each bake uses ${E(Shop.batch(),'bag')} of flour. No flour? Harvest wheat at the farm, or save money to buy some!`),life:()=>L(`Hôm nay bé muốn làm gì cho vui, cho khoẻ?${F.vui<2||F.khoe<2?' Bé đang hơi '+(F.vui<F.khoe?'buồn':'mệt')+' rồi đó.':''}`,`What would you like to do today to feel happy and healthy?${F.vui<2||F.khoe<2?' You are a little '+(F.vui<F.khoe?'sad':'tired')+' now.':''}`)+hear,grow:()=>L('Muốn tiệm to hơn thì để dành tiền nhé! Tiệm to bán được nhiều bánh, mà cũng tốn nhiều bột.','To make the bakery bigger, save up your money! A bigger bakery sells more cakes, and uses more flour too.')+hear,von:()=>L(`Bé rủ ai cùng làm tiệm nào? Người đó cho tiệm ${ch(GOP)} nghìn. Sau đó mỗi lần bán bánh, bé chia lại một nghìn.`,`Who will you ask to work with you? They give the bakery ${en(GOP)} thousand. After that, you share one thousand with them every time you sell.`)+hear};
 if(rescue())tell(W,L('Hết bột mà cũng hết tiền rồi. Bác nông dân cho bé vài túi bột nè. Lần sau nhớ để dành tiền mua bột nhé!','No flour and no money left. The farmer gives you a few bags. Next time, save some money for flour!'))
 else if(!shopPick||!tabOn(TABS.find(t=>t[0]==shopTab)))tell(W,out?L(`${F.stock?`Còn ${ch(F.stock)} túi bột`:'Hết bột rồi'}, làm bánh cần ${ch(Shop.batch())} túi. Bé ra chợ mua thêm nhé!`,`${F.stock?`We have ${E(F.stock,'bag')} of flour`:'We are out of flour'}, and baking needs ${en(Shop.batch())}. Let us buy more at the market!`):intro[shopTab]());
 let sel='',pay=null;
 const sum=a=>a.reduce((x,y)=>x+y,0),still=matchMedia('(prefers-reduced-motion:reduce)').matches;
 const warn=(left,nb)=>F.stock+left<nb*2;
 const on=key=>sel==key?' sel':'';
 const tile=(k,u)=>{const has=F.up[k],p=Math.min(100,F.money/u.cost*100);return`<button class="up ${has?'has':''}${on('u:'+k)}" data-p="u:${k}">${upPic(k)}<b>${U(u.n,UP_EN[k].n)}</b><small>${U(u.why,UP_EN[k].why)}</small>${has?`<span class="own">${U('Đã có','Got it')}</span>`:`<span class="goal"><i style="width:${p}%"></i><em>${Math.min(F.money,u.cost)} / ${u.cost}</em></span>`}</button>`};
 const eff=u=>[[U('Vui','Happy'),u.v],[U('Khoẻ','Healthy'),u.k]].filter(x=>x[1]).map(([n,x])=>`<span class="ef ${x<0?'dn':''}">${n} ${x>0?'+':'−'}${Math.abs(x)}</span>`).join('');
 const body={
  keep:()=>`<div class="khot"><div class="kl"><div class="toks" style="--n:6">${rep(Shop.cap(),i=>`<span class="tok ${i<F.stock?'':'e'}">${i<F.stock?ic('sack'):''}</span>`)}</div><p>${U(`Còn đủ làm <b>${Math.floor(F.stock/Shop.batch())}</b> lần nữa`,`Enough for <b>${Math.floor(F.stock/Shop.batch())}</b> more ${Math.floor(F.stock/Shop.batch())==1?'bake':'bakes'}`)}</p></div><div class="kr">${exRow(EXF)}${exRow(EXM)}<p>${U('Có thêm mấy món này thì bánh ngon hơn, bán được thêm tiền','With these, cakes taste better and earn more money')}</p></div><div class="kb"><button class="buy frb" id="fk"><i>${ruongPic()}</i><b>${U('<em>Ra nông trại </em>gặt lúa','Harvest<em> wheat</em>')}</b><span>${U('không tốn tiền','free')}</span></button><button class="buy mkb" id="mk"><i>${choPic()}</i><b>${U('Ra chợ mua<em> thêm</em>','Buy more<em> at the market</em>')}</b><span>${U('bột 1 nghìn','<em>flour: </em>1 thousand')}</span></button></div></div>`,
  life:()=>`<div class="ups">${Object.entries(LIFE).map(([k,u])=>`<button class="up lf${k=='ngu'&&F.nap?' dim':''}${on('l:'+k)}" data-p="l:${k}">${upPic(k)}<b>${U(u.n,UP_EN[k].n)}</b><span>${eff(u)}</span><span class="own">${k=='ngu'&&F.nap?U('Ngủ rồi','Slept'):u.cost?ngh(u.cost):U('Không tốn tiền','Free')}</span></button>`).join('')}</div><div class="ups">${Object.entries(ME).map(([k,u])=>tile(k,u)).join('')}</div>`,
  grow:()=>`<div class="ups">${Object.entries(UP).filter(([k,u])=>u.need?F.up[u.need]:k!='lo2'||!F.up.lo2).map(([k,u])=>tile(k,u)).join('')}</div>`,
  von:()=>`<div class="ups">${VON.map((v,i)=>{const in_=i<F.von,ok=i<Shop.batch();return`<button class="up vn ${in_?'has':''}${i>F.von?' dim':''}${on('v:'+i)}" data-p="v:${i}"><span style="width:78px">${pal(v.p,in_?1:0)}</span><b>${U(v.n,v.e[0])}</b><small>${in_?U('Mỗi lần bán chia 1 nghìn','Gets 1 thousand per sale'):ok?U(`Cho tiệm ${GOP} nghìn`,`Gives the bakery ${GOP} thousand`):U('Chờ tiệm to hơn','When the bakery is bigger')}</small><span class="own">${in_?(i==F.von-1?U(`Trả lại ${MUALAI} nghìn là hết chia`,`Pay back ${MUALAI} thousand to stop sharing`):U('Đang cùng làm','Working together')):U('Rủ làm chung','Ask to join')}</span></button>`}).join('')}</div>`
 };
 const draw=()=>{
  $('.stage').innerHTML=`<div class="shop"><div class="card till">${has3()?`<div class="jar">${SPR.jar(F.money,'',200)}</div>`:''}<div class="ln"><h3>${U('Hũ tiền','Money jar')}</h3><span class="num">${F.money}</span><h3>${U('nghìn','thousand')}</h3></div>${S.sold>1||S.all?meter(U('Vui','Happy'),F.vui)+meter(U('Khoẻ','Healthy'),F.khoe):''}</div><div class="tb" role="tablist">${TABS.map(t=>`<button role="tab" aria-selected="${t[0]==shopTab}" data-t="${t[0]}" class="${t[0]==shopTab?'on':''} ${tabOn(t)?'':'no'}">${U(t[1],t[3])}${tabOn(t)?'':ic('lock')}</button>`).join('')}</div><div class="card pn">${body[shopTab]()}</div></div>`;
  $$('[data-t]').forEach(e=>e.onclick=()=>{if(pay?.lock)return;const t=TABS.find(x=>x[0]==e.dataset.t);closePay();if(!tabOn(t)){snd.no();return tell(W,L(`Bé bán thêm ${ch(t[2]-S.sold)} lần nữa thì mở ngăn ${t[1]} nhé!`,`Sell cakes ${E(t[2]-S.sold,'more time')} to open the ${t[3]} page!`))}shopTab=t[0];snd.pop(2);draw();tell(W,intro[shopTab]())});
  if($('#mk'))$('#mk').onclick=()=>{snd.pop(2);cho(()=>shop(then))};
  if($('#fk'))$('#fk').onclick=()=>{snd.pop(2);hush();zone(0,()=>shop(then))};
  $$('[data-p]').forEach(e=>e.onclick=()=>pick(e.dataset.p,e));
 };
 // Lời ghép sau phần giới thiệu: giá, rồi cách mua (đủ tiền) hoặc còn thiếu bao nhiêu (chưa đủ tiền)
 const price=c=>c?L(` Giá ${kv(c)}.`,` It costs ${ke(c)}.`):L(' Không tốn tiền.',' It costs nothing.');
 const lack=c=>L(` ${F.money?`Hũ tiền có ${kv(F.money)}`:'Hũ tiền đang trống'}, để dành thêm ${kv(c-F.money)} nữa là đủ!`,` ${F.money?`The jar has ${ke(F.money)}`:'The jar is empty'}. Save ${ke(c-F.money)} more and you will have enough!`);
 const how=L(' Bé thích thì đưa tiền vào ô trả tiền nhé!',' If you want it, put your money into the pay box!');
 const rest=()=>F.money?L(` Hũ tiền còn ${kv(F.money)}.`,` The jar has ${ke(F.money)} left.`):L(' Hũ tiền hết rồi.',' The jar is empty now.');
 const jarPic=()=>(has3()&&SPR.jar(F.money,'',120))||upPic('heo');
 // Chạm vào một ô: ô sáng viền, bạn thú giới thiệu. Mua được thì mở quầy trả tiền; chưa mua được thì chỉ nghe.
 const pick=(key,el)=>{if(pay?.lock)return;const[t,k]=key.split(':');
  sel=key;$$('.up.sel').forEach(e=>e.classList.remove('sel'));el.classList.add('sel');snd.pop(1);
  const no=(who,text,mood)=>{closePay(true);tell(who,text,mood)};
  if(t=='l'){const u=LIFE[k],about=L(...ASK[k]);
   if(k=='ngu'&&F.nap)return no(W,L('Bé ngủ đủ giấc rồi. Làm bánh, bán bánh xong rồi mình ngủ tiếp nhé!','You have had a good sleep. Bake and sell some cakes, then you can sleep again!'));
   if(F.money<u.cost)return no(W,about+price(u.cost)+lack(u.cost));
   tell(W,about+price(u.cost)+(u.cost?how:L(' Bé thích thì chạm nút Đi ngủ nhé!',' If you want it, tap Go to sleep!')));
   return openPay({pic:upPic(k),name:U(u.n,UP_EN[k].n),cost:u.cost,go:U('Đi ngủ','Go to sleep'),done:()=>{F.money-=u.cost;Shop.feel(u.v,u.k);if(k=='ngu')F.nap=true;Shop.touch();return{text:L(u.say,UP_EN[k].say)+(u.cost?rest():''),mood:u.k<0?0:1}}})}
  if(t=='u'){const u=ALLUP[k],about=L(...ASK[k]),got=L(`${ME[k]?'Bé':'Tiệm mình'} có ${u.n} rồi! ${u.say}`,UP_EN[k].say);
   if(F.up[k])return no(W,got,1);
   if(F.money<u.cost)return no(W,about+price(u.cost)+lack(u.cost));
   const nb=Shop.batch()+(/lo/.test(k)?1:0),left=F.money-u.cost;
   tell(W,about+price(u.cost)+(warn(left,nb)?L(` Khoan đã! Mua xong thì ${left?`chỉ còn ${kv(left)}`:'hết tiền'} và ${F.stock?`còn ${ch(F.stock)} túi bột`:'hết bột'}, sắp không còn bột làm bánh đó. Vẫn muốn mua thì bé đưa tiền vào ô trả tiền.`,` Wait! After buying it, ${left?`only ${ke(left)}`:'no money'} and ${F.stock?E(F.stock,'bag'):'no bags'} of flour will be left. We will soon run out of flour for baking! If you still want it, put your money into the pay box.`):how));
   return openPay({pic:upPic(k),name:U(u.n,UP_EN[k].n),cost:u.cost,done:()=>{F.money=left;F.up[k]=true;if(ME[k])Shop.feel(k=='sach'||k=='khoa'?1:3,0);Shop.touch();return{text:got+rest(),mood:1,win:true}}})}
  const i=+k,v=VON[i];
  if(i>F.von)return no(v.p,L(`Bé rủ ${VON[F.von].n} trước nhé!`,`Ask ${VON[F.von].e[1]} first!`));
  if(i<F.von){const with_=L(`${v.n} đang cùng làm tiệm với bé. Mỗi lần bán bánh, bé chia cho ${v.n} một nghìn.`,`${v.e[1]} is working with you. Every time you sell, you share one thousand with ${v.e[1]}.`);
   if(i<F.von-1)return no(v.p,with_,1);
   if(F.money<MUALAI)return no(v.p,with_+L(` Muốn thôi chia tiền thì trả lại ${kv(MUALAI)}. Bé đang có ${kv(F.money)} thôi.`,` To stop sharing, pay back ${ke(MUALAI)}. You only have ${ke(F.money)} now.`));
   tell(v.p,with_+L(` Trả lại ${kv(MUALAI)} thì sau này không phải chia tiền nữa. Đồng ý thì bé đưa tiền vào ô trả tiền nhé!`,` Pay back ${ke(MUALAI)} and you will not share the money any more. If you agree, put your money into the pay box!`));
   return openPay({who:v.p,pic:pal(v.p,1),name:U(`Trả lại ${v.n}`,`Pay back ${v.e[1]}`),cost:MUALAI,pre:(s,c)=>L(`Bé đưa ${kv(s)}, trả lại ${v.n} ${kv(MUALAI)}, nên được thối lại ${kv(c)}. `,`You gave ${ke(s)}. You pay back ${ke(MUALAI)}, so you get ${ke(c)} back. `),done:()=>{F.money-=MUALAI;F.von--;Shop.touch();return{text:L('Cảm ơn bé đã giữ lời! Tiệm giỏi lắm.','Thank you for keeping your word! The bakery is doing so well.')+rest(),mood:1}}})}
  if(i>=Shop.batch()){snd.no();shake(el);return no(v.p,L('Tiệm còn nhỏ, chia cho nhiều người thì hết tiền mua bột. Có thêm lò rồi mình làm chung nhé!','The bakery is still small. Sharing with too many people leaves no money for flour. Let us work together when you have another oven!'))}
  tell(v.p,L(`${v.n} cho tiệm ${kv(GOP)} nè! Sau đó mỗi lần bán bánh, bé chia lại cho ${v.n} một nghìn nhé. Đồng ý thì bé bỏ tiền này vào hũ của bé!`,`${v.e[1]} gives the bakery ${ke(GOP)}! After that, you share one thousand with ${v.e[1]} every time you sell. If you agree, put this money into your jar!`));
  openPay({who:v.p,take:true,pic:jarPic(),name:U('Hũ tiền của bé','Your jar'),cost:GOP,from:U(`Tiền của ${v.n}`,`${v.e[0]}’s money`),notes:split(GOP),done:()=>{F.money+=GOP;F.von++;Shop.touch();return{text:L(`Cùng làm nhé! Hũ tiền có ${kv(F.money)} rồi. Bé muốn dùng làm gì?`,`Let us work together! The jar has ${ke(F.money)} now. What will you use it for?`),mood:1,win:true}}})};
 // Đáy màn bình thường: ba nút đi lại
 const nav=()=>{const f=$('.foot');f.classList.remove('paying');
  f.innerHTML=`<button class="big wt" id="bk">${ic('home')}${inNha&&W3.ok?U('Về nhà','Home'):U('Ra làng','Village')}</button>${farmOn()?`<button class="big" id="fm">${ic('hen')}${U('Nông trại','Farm')}</button>`:''}<button class="big pk" id="nx">${U('Làm bánh','Bake')}${ic('go')}</button>`;
  $('#bk').onclick=()=>{hush();shopBack()()};if($('#fm'))$('#fm').onclick=farm;
  // Hết bột mà bấm Làm bánh: bé tự chọn gặt lúa hay mua
  $('#nx').onclick=()=>{const go=()=>then?then():bakery();if(!Shop.ready()){hush();return hetBot(go,()=>shop(then))}go()}};
 // keep: vẫn để ô đang chọn sáng viền (bé vừa nghe giới thiệu nhưng chưa mua được)
 const closePay=keep=>{pay=null;if(!keep){sel='';$$('.up.sel').forEach(e=>e.classList.remove('sel'))}nav()};
 const openPay=d=>{const me=pay={...d,gv:[],wl:d.notes||wallet(F.money),lock:false};payDraw();requestAnimationFrame(()=>$('.up.sel')?.scrollIntoView({block:'nearest'}));
  const st=$('.shop');if(d.cost&&!DRAG.ok&&!still)setTimeout(()=>{if(st.isConnected&&pay==me&&!me.gv.length&&!me.lock)dragDemo($('#pyw .nb'),me.wl[0],$('#pyt'))},900)};
 const X=()=>`<button class="pyx" id="pyx" aria-label="${U('Thôi, không mua','Not now')}"><svg viewBox="-24 -24 48 48" aria-hidden="true"><path d="M-11-11L11 11M11-11L-11 11" stroke="currentColor" stroke-width="7" stroke-linecap="round"/></svg></button>`;
 // Quầy trả tiền: bên trái là tiền để kéo, bên phải là ô nhận có hình món đang chọn
 const noteW=()=>innerWidth<=560?Math.max(48,Math.min(64,Math.floor((innerWidth-112)/4))):72;
 const payDraw=()=>{const p=pay,f=$('.foot'),s=sum(p.gv),nw=noteW();f.classList.add('paying');
  const head=`<div class="pyh"><i>${p.pic}</i><div><b>${p.name}</b>${p.take?'':p.cost?gia(p.cost):`<span class="own">${U('Không tốn tiền','Free')}</span>`}</div></div>`;
  if(!p.cost){f.innerHTML=`<div class="paybar"><div class="card pyt pyfree">${head}</div><button class="big" id="pyf">${ic('ok')}${p.go}</button>${X()}</div>`;$('#pyf').onclick=()=>{if(!p.lock)finish(0,0)}}
  else{f.innerHTML=`<div class="paybar"><div class="card pyw"><h3>${p.from||U('Tiền của bé','Your money')}</h3><div class="ln" id="pyw">${p.wl.map((v,i)=>`<button class="nb" data-i="${i}" aria-label="${p.take?U(`Tờ ${v} nghìn: bỏ vào hũ của bé`,`${v} thousand note: put it into your jar`):U(`Tờ ${v} nghìn: đưa vào ô trả tiền`,`${v} thousand note: put it into the pay box`)}">${note(v,nw)}</button>`).join('')}</div></div><div class="card pyt${p.take?' tk':''}" id="pyt">${head}<div class="pyd"><div class="ln" id="pyg">${p.gv.map((v,i)=>`<button class="nb" data-i="${i}" aria-label="${U(`Lấy lại tờ ${v} nghìn`,`Take back the ${v} thousand note`)}">${note(v,54)}</button>`).join('')||`<span class="hintt">${p.take?U('Bỏ tiền vào hũ','Put the money in the jar'):U('Đưa tiền vào đây','Put your money here')}</span>`}</div><span class="goal"><i style="width:${Math.min(100,s/p.cost*100)}%"></i><em>${s} / ${p.cost}</em></span></div></div>${X()}</div>`;
   $$('#pyw .nb').forEach(b=>{const i=+b.dataset.i,v=p.wl[i];dragNote(b,v,{zones:()=>[$('#pyt'),$('.up.sel')],drop:()=>give(i),tap:(miss,pk)=>teach(b,v,miss,pk)})});
   $$('#pyg .nb').forEach(b=>b.onclick=()=>{if(p.lock)return;p.wl.push(...p.gv.splice(+b.dataset.i,1));p.wl.sort((a,b)=>b-a);snd.back();payDraw();say(num(sum(p.gv)),true)});
   $('#pyt').onclick=e=>{if(p.lock||DRAG.pick||e.target.closest('button'))return;shake($('#pyw'));teach(null,0,true,false)}}
  $('#pyx').onclick=()=>{if(p.lock){if(pay==p){pay=null;nav()}return}snd.back();hush();closePay()}};
 // Chạm mà không kéo, hoặc thả ra ngoài: nhắc cách làm, và làm mẫu một lần
 const teach=(b,v,miss,pk)=>{const p=pay;if(!p||p.lock)return;pk?snd.pop(2):snd.back();tell(p.who??W,pk?(p.take?L('Bé chạm vào hũ của bé để bỏ tờ tiền vào nhé!','Now tap your jar to put the note in!'):L('Bé chạm vào ô trả tiền để đặt tờ tiền vào nhé!','Now tap the pay box to put the note in!')):p.take?L('Bé chạm vào tờ tiền, rồi chạm vào hũ của bé nhé! Giữ tờ tiền rồi kéo vào cũng được.','Tap the note, then tap your jar! You can also hold the note and drag it in.'):L('Bé chạm vào tờ tiền, rồi chạm vào ô trả tiền nhé! Giữ tờ tiền rồi kéo vào cũng được.','Tap the note, then tap the pay box! You can also hold the note and drag it in.'));if(!miss&&!pk)dragDemo(b,v,$('#pyt'))};
 const give=i=>{const p=pay;if(!p||p.lock)return;p.gv.push(...p.wl.splice(i,1));const s=sum(p.gv);snd.pop(p.gv.length);
  if(s<p.cost){payDraw();return say(num(s),true)}
  payDraw();finish(s,s-p.cost)};
 // Đủ tiền: tiền và món được ghi ngay, hũ tiền và các ô đổi ngay, bạn thú nói ngay.
 // Quầy trả tiền nằm lại một lúc cho bé nhìn phép tính và tiền thối rồi mới đóng (chạm nút thôi thì đóng luôn).
 const finish=(s,c)=>{const p=pay,who=p.who??W;p.lock=true;const r=p.done();
  const pre=!c?'':p.pre?p.pre(s,c):L(`Bé đưa ${kv(s)}, giá là ${kv(p.cost)}, nên được thối lại ${kv(c)}. `,`You gave ${ke(s)}. It costs ${ke(p.cost)}, so you get ${ke(c)} back. `);
  if(c){$('.paybar .goal em').textContent=`${s} − ${p.cost} = ${c}`;$('.paybar .goal').classList.add('chg');$('#pyw').insertAdjacentHTML('beforeend',split(c).map(v=>`<span class="nb ret">${note(v,noteW())}</span>`).join(''))}
  $('#pyt')?.classList.add('paid');
  sel='';draw();const st=$('.shop');r.win?(snd.win(),confetti()):snd.good();tell(who,pre+r.text,r.mood);
  setTimeout(()=>{if(pay==p){pay=null;if(st.isConnected)nav()}},!p.cost?0:c?3200:900)};
 draw();nav();
 if(shopPick){const k=shopPick,el=$(`[data-p="${k}"]`);shopPick='';if(el)pick(k,el)}
}

/* Chợ của cô Vịt. Món nông trại không làm ra (bơ, men), cùng bột, đường, phô mai, cà chua khi kho hết thì bé cầm tiền trong hũ đi mua:
   chọn món bỏ vào giỏ, chọn tờ tiền để đưa cho đủ, rồi tính xem cô thối lại mấy nghìn. */
// k: món; i: hình; c: giá (nghìn); add: mua một lần đủ cho mấy cái bánh. Giá luôn bằng số bánh làm được, nên mỗi cái bánh tốn đúng một nghìn cho món ấy.
// u: tên gọi (Việt, Anh số ít, Anh số nhiều)
const CHO=[
 {k:'flour',i:'sack',c:1,add:1,u:['túi bột','bag of flour','bags of flour'],say:['Một túi bột làm được một cái bánh.','One bag of flour makes one cake.']},
 {k:'sugar',i:'sugar',c:2,add:2,u:['hộp đường','box of sugar','boxes of sugar'],say:['Một hộp đường đủ cho hai cái bánh. Bánh có đường thì ngọt hơn, mỗi bánh bán được thêm hai nghìn.','One box of sugar is enough for two cakes. A sweeter cake sells for two thousand more.']},
 {k:'butter',i:'butter',c:3,add:3,u:['miếng bơ','block of butter','blocks of butter'],say:['Một miếng bơ đủ cho ba cái bánh. Bánh có bơ thì thơm hơn, mỗi bánh bán được thêm hai nghìn.','One block of butter is enough for three cakes. A richer cake sells for two thousand more.']},
 {k:'yeast',i:'yeast',c:1,add:1,u:['gói men','packet of yeast','packets of yeast'],say:['Một gói men đủ cho một cái bánh. Có men thì bánh mì, pizza và donut mới nở xốp, bán được thêm hai nghìn.','One packet of yeast is enough for one cake. Bread, pizza and donuts need yeast to rise, and then sell for two thousand more.']},
 {k:'cheese',i:'cheese',c:2,add:2,u:['miếng phô mai','piece of cheese','pieces of cheese'],say:['Một miếng phô mai đủ cho hai cái pizza. Pizza có phô mai thì thơm ngon hơn, bán được thêm hai nghìn.','One piece of cheese is enough for two pizzas. Pizza with cheese sells for two thousand more.']},
 {k:'tomato',i:'tomato',c:1,add:1,u:['rổ cà chua','basket of tomatoes','baskets of tomatoes'],say:['Một rổ cà chua đủ cho một cái pizza. Pizza có sốt cà chua thì ngon hơn, bán được thêm hai nghìn.','One basket of tomatoes is enough for one pizza. Pizza with tomato sauce sells for two thousand more.']}
];
// Ví của bé: tiền trong hũ đổi ra các tờ. Mới chơi thì chỉ có tờ nhỏ; thối tiền giỏi dần thì có tờ lớn hơn.
const wallet=m=>{const c0=[5,5,10,20][S.sell-1]||5;for(const c of[5,10,20,50]){if(c<c0)continue;const w=split(m,c);if(w.length<=8||c==50)return w}return[]};
// Hết bột mà cũng hết tiền: bác nông dân cho vài túi để tiệm chạy tiếp
const rescue=()=>{const F=S.fin,b=Shop.batch();if(F.stock>=b||F.money>=b-F.stock)return false;F.stock=b*2;Shop.touch();return true};
const choPic=()=>(has3()&&pic3(W3.url('cho'+(LANG=='en'?'e':''),()=>W3.make(B=>World.stall(B)),{px:128,yaw:20,pitch:13,pad:.02})))||ic('stall');
// Hết bột: bé tự chọn ra nông trại gặt lúa (không tốn tiền, phải làm một việc) hay ra chợ mua (nhanh hơn, tốn tiền).
// then: việc làm bánh đang dở, làm tiếp khi đủ bột. back: nút quay về. Chọn nhầm thì từ nông trại hay từ chợ đều quay lại màn này được.
// dangDo giữ việc đang dở trong lúc bé đi gặt lúa: đủ bột thì màn kết ở ruộng lúa có nút "Làm bánh".
let dangDo=null;
const ruongPic=()=>(has3()&&pic3(W3.url('ruong',()=>W3.make(B=>World.field(B)),{px:128,yaw:24,pitch:20,pad:.02})))||ic('wheat');
function hetBot(then,back=bakery){
 if(!S.fin.begun)return opening(()=>hetBot(then,back));
 if(Shop.ready())return then();
 cur=null;dangDo=null;const F=S.fin,nb=Shop.batch(),again=()=>hetBot(then,back);frame(1,0,back);
 $('.stage').innerHTML=`<div class="cz"><div class="card czk"><h3>${U('Bột để làm bánh','Flour for baking')}</h3><div class="toks sm" style="--n:${nb}">${rep(nb,i=>`<span class="tok ${i<F.stock?'':'e'}">${ic('sack')}</span>`)}</div></div>
<div class="czo"><button class="czc f" id="czf" aria-label="${U('Ra nông trại gặt lúa, không tốn tiền','Harvest wheat at the farm, free')}"><i>${ruongPic()}</i><b>${U('Ra nông trại<br>gặt lúa','Harvest wheat<br>at the farm')}</b><small>${U('Không tốn tiền','Free')}</small></button><button class="czc m" id="czm" aria-label="${U('Ra chợ mua bột, một túi một nghìn','Buy flour at the market, one thousand a bag')}"><i>${choPic()}</i><b>${U('Ra chợ<br>mua bột','Buy flour<br>at the market')}</b><small>${U('Một túi','One bag')} ${gia(1)}</small></button></div></div>`;
 $('.foot').innerHTML='';
 tell(1,L(`${F.stock?`Tiệm còn ${ch(F.stock)} túi bột`:'Tiệm hết bột rồi'}, làm bánh cần ${ch(nb)} túi. Ra nông trại gặt lúa thì không tốn tiền. Ra chợ mua thì nhanh hơn, mà tốn tiền. Bé chọn cách nào?`,`${F.stock?`The bakery has ${E(F.stock,'bag')} of flour`:'The bakery is out of flour'}, and baking needs ${en(nb)}. Harvesting wheat at the farm is free. Buying at the market is quicker, but it costs money. Which one do you choose?`));fit(1.4);
 $('#czf').onclick=()=>{snd.pop(2);hush();dangDo=then;zone(0,again)};
 $('#czm').onclick=()=>{snd.pop(2);hush();cho(then,again)};
}
// want: món bé đang cần (đi mua men giữa lúc làm bánh): cô Vịt hỏi đúng món ấy và món ấy sáng viền lên
// need: bé tới đây vì hết bột; là hàm quay lại màn chọn (gặt lúa hay mua) khi bé về mà vẫn chưa đủ bột
function cho(then,need=false,want=''){
 if(!S.fin.begun)return opening(()=>cho(then,need,want),U('Ra chợ','To the market'));
 cur=null;const F=S.fin,W=7,LIM=S.sell<3?10:20,bag=[],seen={};
 const sum=a=>a.reduce((x,y)=>x+y,0),G=k=>CHO.find(g=>g.k==k),cnt=k=>bag.filter(x=>x==k).length,total=()=>sum(bag.map(k=>G(k).c));
 const have=k=>k=='flour'?F.stock:F.ex[k],room=k=>(k=='flour'?Shop.cap():12)-have(k)-cnt(k)*G(k).add;
 const lui=()=>typeof need=='function'?need():home();
 const leave=()=>{hush();need&&!Shop.ready()?lui():then?then():home()};
 const gift=rescue();
 // Bước 1: chọn món. mode 1: mới tới chợ; 0: mua tiếp; 2: vẫn chưa đủ bột
 const pick=mode=>{
  frame(1,0,()=>need&&!Shop.ready()?lui():home());$('.play').classList.add('mkt');let pop=false;
  const draw=()=>{const t=total(),wl=wallet(F.money);
   $('.stage').innerHTML=`<div class="mk"><div class="awn"></div><div class="goods">${CHO.map(g=>`<button class="gd${g.k==want&&!have(g.k)&&!cnt(g.k)?' hint':''}" data-k="${g.k}"><i>${ic(g.i)}</i><b>${U(cap(g.u[0]),cap(g.u[1]))}</b>${gia(g.c)}<em>${U(`Tiệm có ${have(g.k)}`,`We have ${have(g.k)}`)}</em></button>`).join('')}</div>
<div class="mrow"><div class="card bsk"><h3>${U('Giỏ của bé','Your basket')}</h3><div class="ln" id="bg">${bag.map((k,i)=>`<button class="tok ${pop&&i==bag.length-1?'pop':''}" data-i="${i}" aria-label="${U(`Bỏ ${G(k).u[0]} ra khỏi giỏ`,`Take the ${G(k).u[1]} out`)}">${ic(G(k).i)}</button>`).join('')||`<span class="hintt">${U('Giỏ đang trống','The basket is empty')}</span>`}</div>${t?`<p class="tot">${U('Tất cả','Total')} ${gia(t)}</p>`:''}</div>
<div class="card wal"><h3>${U('Tiền của bé','Your money')}</h3><div class="ln">${wl.map(v=>note(v,52)).join('')||`<span class="hintt">${U('Hũ tiền hết rồi','The jar is empty')}</span>`}</div><p class="tot"><b>${F.money}</b> ${U('nghìn','thousand')}</p></div></div></div>`;
   pop=false;
   $$('.gd').forEach(b=>b.onclick=()=>add(G(b.dataset.k),b));
   $$('#bg .tok').forEach(b=>b.onclick=()=>{const[k]=bag.splice(+b.dataset.i,1),g=G(k);snd.back();draw();tell(W,L(`Bỏ ${g.u[0]} ra. ${bag.length?`Tất cả còn ${kv(total())}.`:'Giỏ trống rồi.'}`,`The ${g.u[1]} is out. ${bag.length?`The total is now ${ke(total())}.`:'The basket is empty.'}`))});
   fit(1.25)};
  const add=(g,el)=>{const t=total();
   if(!F.money){snd.no();shake($('.wal'));return tell(W,L('Hũ tiền hết rồi. Bé bán bánh để có tiền, rồi quay lại chợ nhé!','The jar is empty. Sell some cakes, then come back to the market!'))}
   if(room(g.k)<g.add){snd.no();shake(el);return tell(W,g.k=='flour'?L(`Kho của tiệm chỉ chứa được ${ch(Shop.cap())} túi bột thôi.`,`The pantry only holds ${en(Shop.cap())} bags of flour.`):L(`Tiệm còn nhiều ${EX[g.k]} rồi, chưa cần mua thêm đâu.`,`The bakery still has plenty of ${EX_EN[g.k]}. No need for more yet.`))}
   if(t+g.c>F.money){snd.no();shake($('.wal'));return tell(W,L(`Bé có ${kv(F.money)}. ${t?`Trong giỏ đã ${kv(t)} rồi, thêm`:'Mua'} ${g.u[0]} ${kv(g.c)} ${t?'nữa ':''}thì không đủ tiền.`,`You have ${ke(F.money)}. ${t?`The basket is already ${ke(t)}, so another`:'A'} ${g.u[1]} for ${ke(g.c)} is too much.`))}
   if(t+g.c>LIM){snd.no();shake($('.bsk'));return tell(W,L('Giỏ đầy rồi! Mình tính tiền chỗ này trước nhé.','The basket is full! Let us pay for these first.'))}
   bag.push(g.k);snd.pop(bag.length);pop=true;draw();const T=total(),more=bag.length>1;
   tell(W,L(`${g.u[0]}, ${kv(g.c)}. ${seen[g.k]?'':g.say[0]+' '}${more?`Tất cả là ${kv(T)}.`:''}`,`${g.u[1]}, ${ke(g.c)}. ${seen[g.k]?'':g.say[1]+' '}${more?`That makes ${ke(T)} in all.`:''}`));seen[g.k]=1};
  draw();
  tell(W,gift&&mode==1?L('Hết bột mà cũng hết tiền rồi. Bác nông dân cho bé vài túi bột nè. Lần sau nhớ để dành tiền mua bột nhé!','No flour and no money left. The farmer gives you a few bags. Next time, save some money for flour!')
   :mode==2||need&&mode==1&&!Shop.ready()?L(`${F.stock?`Tiệm còn ${ch(F.stock)} túi bột`:'Tiệm hết bột rồi'}, làm bánh cần ${ch(Shop.batch())} túi. Bé chạm vào túi bột để mua nhé!`,`${F.stock?`The bakery has ${E(F.stock,'bag')} of flour`:'The bakery is out of flour'}, and baking needs ${en(Shop.batch())}. Tap the flour to buy some!`)
   :mode&&want&&!have(want)?L(`Chào bé! Bé cần ${G(want).u[0]} để làm bánh phải không? Chạm vào ${G(want).u[0]} để mua nhé!`,`Hello! Do you need a ${G(want).u[1]} for your baking? Tap it to buy one!`)
   :mode?L('Chào bé! Bé muốn mua gì nào? Chạm vào món bé muốn mua nhé!','Hello! What would you like to buy? Tap what you want!')
   :L('Bé muốn mua gì nữa nào?','What else would you like?'));
  $('.foot').innerHTML=`<button class="big wt" id="bk">${U('Về','Leave')}</button><button class="big pk" id="pay">${U('Tính tiền','Pay')}${ic('go')}</button>`;
  $('#bk').onclick=leave;
  $('#pay').onclick=()=>{if(!bag.length){snd.no();shake($('.goods'));return tell(W,L('Giỏ còn trống. Bé chạm vào món muốn mua nhé!','The basket is empty. Tap what you want to buy!'))}snd.pop(2);payUp()}};
 // Bước 2: đưa tiền. Bé chạm tờ tiền trong ví để đưa; đưa thiếu hoặc dư một tờ thì cô Vịt nhắc. Bước 3: tính tiền thối.
 const payUp=()=>{const T=total(),wl=wallet(F.money),gv=[],how=L('Bé chạm vào tờ tiền, rồi chạm vào ô đưa tiền nhé! Giữ tờ tiền rồi kéo vào cũng được.','Tap a note, then tap the pay box! You can also hold the note and drag it in.');let lock=false,miss=0,ask=false;
  $('.stage').innerHTML=`<div class="col sellc"><div class="scn mks" id="scn"><div class="ck bkt"><u>${bag.map(k=>ic(G(k).i)).join('')}</u>${gia(T)}</div><div class="hd" id="hd"></div><div class="kh" id="kh">${pal(W,0)}</div></div>
<div class="work"><div class="card dropz" id="gvc"><h3>${U('Bé đưa cho cô Vịt','You give')}</h3><div class="ln" id="gv"></div><div id="tr"></div></div><div class="card wal"><h3>${U('Tiền của bé','Your money')}</h3><div class="ln" id="wl"></div></div></div></div>`;
  $('#gvc').onclick=e=>{if(lock||DRAG.pick||e.target.closest('button'))return;snd.back();shake($('#wl'));tell(W,how)};
  const draw=()=>{const s=sum(gv);
   $('#gv').innerHTML=gv.map((v,i)=>`<button data-i="${i}" data-v="${v}" aria-label="${U(`Lấy lại tờ ${v} nghìn`,`Take back the ${v} thousand note`)}">${note(v,66)}</button>`).join('')||`<span class="hintt">${U('Đưa tờ tiền vào đây','Put a note here')}</span>`;
   $('#wl').innerHTML=wl.map((v,i)=>`<button class="nb" data-i="${i}" aria-label="${U(`Tờ ${v} nghìn: đưa vào ô đưa tiền`,`${v} thousand note: put it into the pay box`)}">${note(v,76)}</button>`).join('')||`<span class="hintt">${U('Bé đưa hết tiền rồi','All your money is out')}</span>`;
   $('#tr').innerHTML=S.sell<4||miss||ask?strip(Math.max(T,s),i=>i<Math.min(s,T)?'g':i<T?'p':'b'):'';
   $$('#wl button').forEach(b=>{const i=+b.dataset.i,v=wl[i];dragNote(b,v,{zones:()=>[$('#gvc'),$('#scn')],drop:()=>{if(lock)return;gv.push(...wl.splice(i,1));snd.pop(gv.length);draw();say(num(sum(gv)),true)},tap:(miss,pk)=>{if(lock)return;pk?snd.pop(2):snd.back();tell(W,pk?L('Bé chạm vào ô đưa tiền để đặt tờ tiền vào nhé!','Now tap the pay box to put the note in!'):how);if(!miss&&!pk)dragDemo(b,v,$('#gvc'))}})});
   $$('#gv button').forEach(b=>b.onclick=()=>{if(lock)return;wl.push(...gv.splice(+b.dataset.i,1));wl.sort((a,b)=>b-a);snd.back();draw();say(num(sum(gv)),true)})};
  // Mua xong: trừ tiền, món vào kho, tiền thối về ví
  const done=(s,c)=>{F.money-=T;const got=CHO.filter(g=>cnt(g.k));
   const B=F.buy||(F.buy=buy0());bag.forEach(k=>{const g=G(k),had=have(k);if(k=='flour')F.stock=Math.min(Shop.cap(),F.stock+g.add);else F.ex[k]=Math.min(12,F.ex[k]+g.add);B[k]=Math.min(have(k),(B[k]||0)+have(k)-had)});Shop.touch();
   const h=$('#hd'),ch_=split(c);
   if(c){h.className='hd';h.innerHTML=ch_.map(v=>note(v,ch_.length>3?46:ch_.length>1?58:84)).join('');void h.offsetWidth;h.classList.add('offer')}
   $('#kh').innerHTML=pal(W,1);$('#scn').classList.add('sold');
   $('#wl').innerHTML=[...wl,...ch_].sort((a,b)=>b-a).map(v=>note(v,76)).join('')||`<span class="hintt">${U('Hũ tiền hết rồi','The jar is empty')}</span>`;
   if(c)$('#tr').insertAdjacentHTML('beforeend',`<div class="eq">${s} − ${T} = ${c}</div>`);
   const vi=got.map(g=>`${ch(cnt(g.k))} ${g.u[0]}`).join(', '),e2=got.map(g=>`${en(cnt(g.k))} ${cnt(g.k)>1?g.u[2]:g.u[1]}`).join(', ');
   snd.good();tell(W,L(`${c?`Đúng rồi! ${ch(s)} bớt ${ch(T)} còn ${ch(c)}. Cô gửi lại bé ${kv(c)}.`:`Vừa đủ ${kv(T)}, cô không cần thối lại.`} Bé mua được ${vi}. Hũ tiền còn ${kv(F.money)}.`,`${c?`That’s right! ${en(s)} take away ${en(T)} leaves ${en(c)}. Here is your ${ke(c)} change.`:`Exactly ${ke(T)}, so there is no change.`} You bought ${e2}. The jar has ${ke(F.money)} left.`),1);
   $('.foot').innerHTML=`<button class="big wt" id="mo">${U('Mua nữa','Buy more')}</button><button class="big pk" id="nx">${need?U('Làm bánh','Bake'):want?U('Về làm bánh','Back to baking'):U('Xong','Done')}${ic('go')}</button>`;
   $('#mo').onclick=()=>{bag.length=0;pick(0)};
   $('#nx').onclick=()=>{if(need&&!Shop.ready()){snd.no();bag.length=0;return pick(2)}leave()}};
  const give=()=>{if(lock)return;const s=sum(gv);
   if(s<T){miss++;snd.no();draw();shake($('#gv'));return tell(W,s?L(`Bé đưa ${kv(s)}, còn thiếu ${kv(T-s)} nữa mới đủ ${kv(T)}. Đưa thêm nhé!`,`You gave ${ke(s)}. We need ${ke(T-s)} more to make ${ke(T)}.`):how)}
   const extra=[...gv].sort((a,b)=>b-a).find(v=>s-v>=T);
   if(extra){miss++;snd.no();draw();shake($(`#gv [data-v="${extra}"]`));return tell(W,L(`Bé đưa dư một tờ rồi. Không cần tờ ${kv(extra)} thì vẫn đủ tiền. Chạm vào tờ ấy để lấy lại nhé!`,`That is one note too many. Without the ${ke(extra)} note it is still enough. Tap it to take it back!`))}
   lock=true;const c=s-T,h=$('#hd');h.innerHTML=gv.map(v=>note(v,gv.length>3?46:gv.length>1?58:84)).join('');h.className='hd back';snd.pop(4);
   if(!c)return done(s,0);
   ask=true;draw();tell(W,L(`Bé đưa ${kv(s)}, mua hết ${kv(T)}. Cô thối lại bé mấy nghìn nhỉ?`,`You gave ${ke(s)} and it costs ${ke(T)}. How much change do you get?`));
   choose({foot:$('.foot'),miss(){miss++}},c,{min:1,unit:U('nghìn','thousand'),onNo:()=>{snd.no();draw();tell(W,L('Bé đếm những ô màu xanh dương nhé: đó là tiền thừa cô phải thối lại.','Count the blue squares. That is the extra money I give back.'))},onYes:()=>done(s,c)})};
  draw();
  tell(W,L(`Tất cả là ${kv(T)}. Bé đưa tiền cho cô nhé! Chạm vào tờ tiền bé muốn đưa, rồi chạm vào ô đưa tiền.`,`That is ${ke(T)} in all. Time to pay! Tap the note you want to give, then tap the pay box.`));fit(1.3);
  $('.foot').innerHTML=`<button class="big wt" id="bk">${U('Chọn lại','Back')}</button><button class="big" id="ok">${ic('ok')}${U('Đưa tiền','Pay')}</button>`;
  $('#bk').onclick=()=>{if(lock)return;snd.back();pick(0)};$('#ok').onclick=give};
 pick(1);
}
