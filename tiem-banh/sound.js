// Âm thanh và giọng đọc hai thứ tiếng. Mỗi thứ tiếng tự tìm đường phát:
//  0. Giọng thu sẵn (Rec, trong rec.js): câu nào ghép được từ các đoạn tiếng đã thu thì đọc bằng giọng này, máy nào cũng nghe được.
//     Các đường dưới đây chỉ dùng cho câu không ghép được, lúc gói tiếng chưa tải về kịp, hoặc khi ba mẹ tắt giọng thu sẵn (Voice.opt.rec).
//  1. Giọng có sẵn của máy (speechSynthesis): nhanh, không giới hạn. Windows thường chỉ có giọng Anh; app trên Android không có giọng nào.
//  2. Thiếu thì nhờ giọng của Claude (tts), chỉ cho câu phụ đề. Giọng Claude có hạn mức: hai lần bắt đầu cách nhau 1 giây, 30 lượt một phút,
//     30 phút đọc mỗi giờ và mỗi dòng tính ít nhất 5 giây; nên lúc bé đếm thì không dùng. Giọng Claude chưa nhận tiếng Việt (languages() không có "vi"):
//     chỉ đọc tiếng Việt bằng giọng Claude khi ba mẹ bật thử trong Góc ba mẹ (Voice.opt.ccVi).
//  3. Không có đường nào thì không đọc; game nhắc một lần và Góc ba mẹ nói rõ thiếu gì, thêm bằng cách nào.
// Voice.vi, Voice.en: giọng của máy. Voice.tts: giọng của Claude đang dùng được (Voice.ns giữ lại để thử lại). Voice.langs: các tiếng giọng Claude gọi tên được.
const Voice={on:true,vi:null,en:null,tts:null,ns:null,langs:null,last:'',plat:false,gen:0,us:[],touched:false,want:false,settled:false,unsaid:null,
 dev:{ok:false,bad:false,miss:0,err:''},cc:{at:0,n:0,live:false,done:true,until:0,hold:false,off:'',err:''},opt:{ccVi:false,hint:0,rec:true}};
{
 // Lựa chọn về giọng đọc lưu riêng theo máy, không nằm trong tiến độ của bé
 try{const o=JSON.parse(localStorage.getItem('tiem-banh-voice')||'{}');Voice.opt.ccVi=o.ccVi===true;Voice.opt.hint=+o.hint||0;Voice.opt.rec=o.rec!==false}catch{}
 Voice.save=()=>{try{localStorage.setItem('tiem-banh-voice',JSON.stringify(Voice.opt))}catch{}};
 const best=(re,good)=>{try{const v=speechSynthesis.getVoices().filter(v=>re.test(v.lang));return v.find(x=>good.test(x.name))||v.find(x=>x.localService)||v[0]||null}catch{return null}};
 // Có thêm giọng (danh sách giọng của máy về trễ, giọng Claude vừa sẵn sàng): câu đang hiện mà chưa đọc được thì đọc lại
 const again=()=>{if(Voice.unsaid&&Voice.on&&Voice.touched&&Voice.last&&Voice.unsaid.some(l=>Voice.route(l,0)))say(Voice.last)};
 const pick=()=>{Voice.vi=best(/^vi/i,/natural|online|google|hoaimy|linh/i);Voice.en=best(/^en[-_](US|GB)/i,/natural|online|google|samantha|aria|jenny|zira/i)||best(/^en/i,/natural|online|google/i);again()};
 const knows=l=>!!Voice.langs&&Voice.langs.some(x=>String(x).toLowerCase().split('-')[0]==l);
 Voice.knows=knows;
 // Đường phát cho một thứ tiếng: 'dev' (máy), 'cc' (Claude) hoặc '' (không có)
 Voice.route=(l,count)=>Voice[l]&&!Voice.dev.bad?'dev':count||!Voice.tts?'':l=='vi'&&!knows('vi')?(Voice.opt.ccVi?'cc':''):'cc';
 // Dừng câu đang đọc, ở mọi đường
 Voice.quiet=()=>{Rec.quiet();try{const S=speechSynthesis;if(S.speaking||S.pending)Voice.cut=Date.now();S.cancel()}catch{}const C=Voice.cc;if(C.live){C.live=false;try{Voice.tts?.stop?.()?.catch?.(()=>{})}catch{}}};
 // Dòng nhắc nhỏ cho ba mẹ, tự tắt
 Voice.toast=(t,ms=8000)=>{let e=document.getElementById('vtoast');if(!e){e=document.createElement('div');e.id='vtoast';e.setAttribute('role','status');document.body.append(e)}e.textContent=t;e.classList.add('on');clearTimeout(Voice.tt);Voice.tt=setTimeout(()=>e.classList.remove('on'),ms)};
 // Câu phụ đề có thứ tiếng không đọc được: nhắc ba mẹ một lần mỗi lần mở, nhiều nhất ba lần mở
 Voice.missed=ls=>{if(Voice.hinted||!Voice.settled||!Voice.touched||Voice.opt.hint>=3)return;Voice.hinted=true;Voice.opt.hint++;Voice.save();
  const vi=ls.includes('vi');Voice.toast(U(`Máy này chưa có giọng đọc ${vi?'tiếng Việt':'tiếng Anh'}. Ba mẹ nhấn giữ nút Ba mẹ ở trang đầu để xem cách thêm.`,`This device has no ${vi?'Vietnamese':'English'} voice. Parents: press and hold the Parents button on the first page to see how to add one.`))};

 // Giọng của máy. next chạy khi đọc xong (để nối sang thứ tiếng kế tiếp)
 Voice.devSay=(parts,count,gen,next)=>{
  const S=speechSynthesis,D=Voice.dev;let started=false,fin=false;const end=()=>{if(!fin){fin=true;gen==Voice.gen&&next&&next()}};
  const go=()=>{if(gen!=Voice.gen)return;try{S.resume()}catch{}
   Voice.us=parts.map(([l,s],k)=>{const u=new SpeechSynthesisUtterance(s),v=Voice[l];u.voice=v;u.lang=v.lang;u.rate=count?1.1:.92;u.pitch=1.1;
    u.onstart=()=>{started=true;D.ok=true;D.miss=0;D.err='';if(!count)Voice.want=false};
    u.onend=()=>{k==parts.length-1&&end()};
    u.onerror=e=>{const c=e.error||'error';if(gen!=Voice.gen||c=='interrupted'||c=='canceled')return;D.err=c;if(c=='not-allowed'&&!count)Voice.want=true;k==parts.length-1&&end()};
    return u});
   try{Voice.us.forEach(u=>S.speak(u))}catch(x){D.err=String(x?.message||x);return end()}
   // Máy nhận lệnh mà mãi không lên tiếng (đã có người chạm, trang đang hiện): hai lần liền mà chưa lần nào đọc được thì coi giọng của máy là hỏng và đổi đường
   setTimeout(()=>{if(started||fin||gen!=Voice.gen||!Voice.touched||document.hidden)return;try{S.cancel()}catch{}
    if(++D.miss>=2&&!D.ok){D.bad=true;D.err=D.err||'silent';if(!count)return say(Voice.last)}end()},4500);
  };
  // Vừa huỷ câu cũ mà nói ngay câu mới thì có máy nuốt mất câu mới: chờ một nhịp
  Date.now()-(Voice.cut||0)<90?setTimeout(go,70):go();
 };

 // Giọng của Claude
 Voice.ccSay=(parts,gen,next,retry=0)=>{
  const C=Voice.cc,t=Voice.tts,skip=()=>{gen==Voice.gen&&next&&next()};
  if(!t||Date.now()<C.until)return skip();
  // Người xem vừa bấm Dừng: chỉ đọc lại khi lời gọi đến thẳng từ một cú bấm của họ
  if(C.hold&&navigator.userActivation&&!navigator.userActivation.isActive)return skip();
  const go=()=>{if(gen!=Voice.gen)return;const my=++C.n;C.at=Date.now();C.done=false;C.live=true;C.hold=false;let p;
   try{p=t.speak(parts.map(([l,s],i)=>({text:s.slice(0,1900),...(knows(l)?{language:l}:{}),...(i?{gapBeforeMs:280}:{})})),{rate:.95})}catch(x){p=Promise.reject(x)}
   Promise.resolve(p).then(()=>{if(my==C.n){C.live=false;C.done=true}C.err='';Voice.want=false;skip()},x=>{if(my==C.n)C.live=false;Voice.ccFail(x,parts,gen,next,retry)})};
  // Lần đọc trước chưa xong thì lần mới phải cách lúc nó bắt đầu hơn 1 giây, không thì bị từ chối
  const w=C.done?0:1300-(Date.now()-C.at);w>0?setTimeout(go,w):go();
 };
 Voice.ccFail=(x,parts,gen,next,retry)=>{
  const C=Voice.cc,c=x?.code||'upstream_error',ms=+x?.retryAfterMs||0,cur=gen==Voice.gen,skip=()=>{cur&&next&&next()};
  if(c=='stopped'){if(x.reason=='viewer_stopped'){C.hold=true;C.err='viewer_stopped'}return}   // bị câu mới thay, trang bị ẩn, hoặc người xem bấm Dừng
  C.err=c=='rate_limited'&&(ms>9e4||/hour/.test(x?.message||''))?'hour':c;
  // Người xem đã tắt đọc to cho trang này, hoặc ở đây không dùng được: thôi hẳn, không đọc câu đó bằng đường khác
  if(c=='not_granted'||c=='unavailable'){Voice.tts=null;C.off=c;return skip()}
  if(c=='no_gesture'){if(ms)C.hold=true;else Voice.want=true;return skip()}
  if(c=='rate_limited'){if(ms>0&&ms<=2500&&cur&&retry<1)return setTimeout(()=>Voice.ccSay(parts,gen,next,retry+1),ms+150);C.until=Date.now()+Math.min(ms||5000,36e5);return skip()}
  if((c=='busy'||c=='upstream_error')&&cur&&retry<1)return setTimeout(()=>Voice.ccSay(parts,gen,next,retry+1),1500);
  skip();
 };

 // Cho Góc ba mẹ: mỗi thứ tiếng đang đọc bằng đường nào, giọng Claude ra sao
 Voice.info=()=>{const C=Voice.cc,o={api:typeof speechSynthesis!='undefined',cc:Voice.tts?(Date.now()<C.until?(C.err=='hour'?'hour':'wait'):'ok'):(C.off||'none'),ccVi:knows('vi'),plat:Voice.plat,devBad:Voice.dev.bad};
  // rec: giọng thu sẵn của thứ tiếng đó ('ok', 'load' đang tải bảng vị trí, 'bad' không tải được, 'off' đang tắt hoặc máy không phát được)
  for(const l of['vi','en']){const rec=Rec.state(l);o[l]={via:rec=='ok'||rec=='load'?'rec':Voice.route(l,0),name:Voice[l]?.name||'',rec}}return o};
 // Nghe thử từng đường: 'beep', 'rec:vi', 'rec:en', 'dev:vi', 'dev:en', 'cc:vi', 'cc:en'. Trả về 'ok', 'none', 'silent', 'blocked' hoặc 'err:mã'
 Voice.test=kind=>new Promise(res=>{
  const[via,l]=kind.split(':'),txt=l=='en'?'Hello! Let us count together: one, two, three.':'Chào bé! Mình cùng đếm nhé: một, hai, ba.';
  hush();Voice.touched=true;
  if(via=='beep'){try{AC??=new(window.AudioContext||webkitAudioContext)();Promise.resolve(AC.resume?.()).then(()=>{const on=Voice.on;Voice.on=true;[523,659,784].forEach((f,i)=>tone(f,i*.12,.25));Voice.on=on;res(AC.state=='running'?'ok':'blocked')},()=>res('blocked'))}catch{res('blocked')}return}
  if(via=='rec'){const line=l=>l=='en'?'That’s right! Well done! One, two, three.':'Đúng rồi! Giỏi quá! Một, hai, ba.',gen=Voice.gen;
   // bảng vị trí của thứ tiếng này còn đang về thì chờ nó (nhiều nhất 4 giây) rồi mới thử
   Promise.race([Rec.use()?Rec.lang(l).p:null,new Promise(r=>setTimeout(r,4000))]).then(()=>{if(gen!=Voice.gen)return res('err:stopped');const p=Rec.plan(l,line(l));if(!p)return res(Rec.state(l)=='off'?'none':'err:load');
    Rec.say([[l,line(l),'rec',p]],false,gen,()=>res('ok'),c=>res(c=='blocked'?c:'err:'+c))});return}
  if(via=='dev'){const v=Voice[l];if(!v)return res('none');
   try{const S=speechSynthesis,u=new SpeechSynthesisUtterance(txt);let st=false,fin=false;const out=r=>{if(!fin){fin=true;res(r)}};u.voice=v;u.lang=v.lang;u.rate=.92;u.pitch=1.1;
    u.onstart=()=>{st=true;Object.assign(Voice.dev,{ok:true,bad:false,miss:0,err:''})};u.onend=()=>out('ok');u.onerror=e=>out('err:'+(e.error||'error'));
    Voice.us=[u];S.cancel();setTimeout(()=>{try{S.resume();S.speak(u)}catch(x){out('err:'+(x?.message||x))}},70);setTimeout(()=>{st||out('silent')},7000)}catch(x){res('err:'+(x?.message||x))}return}
  const t=Voice.tts||Voice.ns,C=Voice.cc;if(!t)return res('none');
  const my=++C.n;C.at=Date.now();C.done=false;C.live=true;let p;
  try{p=t.speak([{text:txt,...(knows(l)?{language:l}:{})}],{rate:.95})}catch(x){p=Promise.reject(x)}
  Promise.resolve(p).then(()=>{if(my==C.n){C.live=false;C.done=true}Voice.tts=t;Object.assign(C,{off:'',err:'',until:0,hold:false});res('ok')},
   x=>{if(my==C.n)C.live=false;const c=x?.code||'error';if(c=='not_granted'||c=='unavailable'){Voice.tts=null;C.off=c}res('err:'+(c=='rate_limited'&&(+x?.retryAfterMs>9e4||/hour/.test(x?.message||''))?'hour':c)+(x?.reason?':'+x.reason:''))});
 });

 pick();try{speechSynthesis.addEventListener('voiceschanged',pick)}catch{}
 // Chỗ dành cho nút âm thanh của ứng dụng (trùng vị trí nút âm thanh của game, góc trên bên phải)
 {const e=document.createElement('div');e.id='sslot';document.body.append(e)}
 setTimeout(()=>Voice.settled=true,6000);
 (async()=>{try{const t=await window.claude?.use?.('tts');if(!t)return;try{Voice.langs=await t.languages?.()||null}catch{Voice.langs=null}Voice.ns=Voice.tts=t;
  // Trên điện thoại, nút âm thanh là của ứng dụng: nhường chỗ cho nó và nghe theo nó
  try{const slot=document.getElementById('sslot');if(slot&&t.soundButton&&await t.soundButton(slot,{tone:'light'}))t.onSound?.(({drawn,on})=>{Voice.plat=!!drawn;document.body.classList.toggle('psb',!!drawn);if(drawn){Voice.on=!!on;if(!on)hush()}})}catch{}
 }catch{}finally{Voice.settled=true;again()}})();
 // Trình duyệt chỉ cho phát tiếng sau khi người xem chạm vào trang. Lần chạm đầu: mở khoá tiếng động; câu đang hiện mà chưa đọc được thì đọc lại
 // (chạm vào nút thì thôi, vì nút sẽ tự nói câu của nó).
 const act=e=>{const was=Voice.touched;Voice.touched=true;
  if(!was)try{AC??=new(window.AudioContext||webkitAudioContext)();AC.resume?.()}catch{}
  if(Voice.plat&&!Voice.on&&!Voice.platHint){Voice.platHint=true;Voice.toast(U('Chạm vào nút loa ở góc trên để bật tiếng.','Tap the speaker button at the top to turn sound on.'),6000)}
  if(Voice.want&&Voice.on&&Voice.last){Voice.want=false;if(e.type=='click'&&!e.target.closest?.('button,a,input,select')&&document.querySelector('.wsay,.talk'))say(Voice.last)}};
 addEventListener('click',act,true);addEventListener('keydown',act,true);
}
// Đọc các phần [tiếng, câu] bằng đường cũ (giọng của máy, giọng của Claude), nối nhau; phần nào không có đường thì bỏ qua. next chạy khi xong.
Voice.old=(parts,count,gen,next)=>{
 const gs=[];for(const[l,s]of parts){const via=Voice.route(l,count);if(!via)continue;const g=gs.at(-1);g&&g.via==via?g.parts.push([l,s]):gs.push({via,parts:[[l,s]]})}
 const run=i=>{if(gen!=Voice.gen)return;if(i>=gs.length)return next&&next();const g=gs[i],nx=()=>run(i+1);g.via=='dev'?Voice.devSay(g.parts,count,gen,nx):Voice.ccSay(g.parts,gen,nx)};
 run(0);
};
// Đọc một câu. text là chuỗi L(Việt, Anh); đọc tiếng nào là theo LANG. Đếm (count) thì chỉ đọc một tiếng cho kịp tay bé.
// now: không chờ bảng vị trí của giọng thu sẵn nữa (say tự gọi lại chính nó với now sau khi đã chờ).
function say(text,count=false,now=false){
 if(!count)Voice.last=text;
 if(!Voice.on)return;
 // Bảng vị trí của giọng thu sẵn còn đang về (vừa mở trang, vừa đổi thứ tiếng): chờ một nhịp rồi mới chọn đường, để câu đầu không bị đọc bằng giọng khác
 if(!count&&!now){const w=Rec.pending();if(w){const gen=++Voice.gen;Voice.quiet();if(!Voice.touched)Voice.want=true;w.then(()=>{gen==Voice.gen&&say(text,false,true)});return}}
 const v=cap(VI(text)),e=cap(EN(text)),two=LANG=='both'&&!count&&e!=v;
 // Đường phát của một phần: giọng thu sẵn nếu ghép được cả câu, không thì giọng của máy hoặc của Claude ('' là không có đường nào)
 const via=(l,s)=>{const p=Rec.plan(l,s);return p?[l,s,'rec',p]:[l,s,Voice.route(l,count)]};
 let parts=LANG=='en'?[['en',e]]:two?[['vi',v],['en',e]]:[['vi',v]];
 // Lúc đếm ở chế độ hai thứ tiếng: không đếm được bằng tiếng Việt mà đếm được bằng tiếng Anh thì đếm bằng tiếng Anh, còn hơn im lặng
 if(count&&LANG=='both'&&e!=v&&!via('vi',v)[2]&&via('en',e)[2])parts=[['en',e]];
 const plan=parts.filter(p=>p[1]).map(([l,s])=>via(l,s)),todo=plan.filter(p=>p[2]),miss=plan.filter(p=>!p[2]).map(p=>p[0]);
 if(count&&!todo.length)return;   // đếm mà không có giọng thì thôi, đừng cắt ngang câu đang đọc
 // Thứ tiếng đã có giọng thu sẵn (hoặc bảng vị trí còn đang về) thì không nhắc ba mẹ thêm giọng cho máy
 if(!count){Voice.unsaid=miss.length?miss:null;const lack=miss.filter(l=>!/ok|load/.test(Rec.state(l)));if(lack.length)Voice.missed(lack);if(!Voice.touched)Voice.want=true}
 const gen=++Voice.gen;Voice.quiet();
 // Gom các phần liền nhau cùng đường phát, rồi đọc nối nhau
 const gs=[];for(const p of todo){const g=gs.at(-1);g&&g.via==p[2]?g.parts.push(p):gs.push({via:p[2],parts:[p]})}
 const run=i=>{if(gen!=Voice.gen||i>=gs.length)return;const g=gs[i],nx=()=>run(i+1);
  // sau giọng thu sẵn mà còn phần đọc bằng đường khác thì nghỉ một nhịp, như giữa hai thứ tiếng
  g.via=='rec'?Rec.say(g.parts,count,gen,i+1<gs.length?()=>setTimeout(nx,Rec.LANG*1000):nx):g.via=='dev'?Voice.devSay(g.parts,count,gen,nx):Voice.ccSay(g.parts,gen,nx)};
 run(0);
}
function hush(){Voice.gen++;Voice.quiet()}
let AC;
function tone(f,t=0,d=.14,type='sine',v=.13){
 if(!Voice.on)return;
 try{AC??=new(window.AudioContext||webkitAudioContext)();if(AC.state!='running'){AC.resume?.();if(!Voice.touched)return}const o=AC.createOscillator(),q=AC.createGain(),s=AC.currentTime+t;o.type=type;o.frequency.value=f;q.gain.setValueAtTime(v,s);q.gain.exponentialRampToValueAtTime(.001,s+d);o.connect(q).connect(AC.destination);o.start(s);o.stop(s+d)}catch{}
}
const snd={pop:n=>tone(420+(n||0)*45),back:()=>tone(260),good:()=>[523,659,784].forEach((f,i)=>tone(f,i*.1,.25)),no:()=>{tone(240,0,.18,'triangle');tone(200,.14,.22,'triangle')},ding:()=>{tone(1320,0,.6);tone(1760,.05,.6)},win:()=>[523,659,784,1047,784,1047].forEach((f,i)=>tone(f,i*.12,.3,'triangle'))};
