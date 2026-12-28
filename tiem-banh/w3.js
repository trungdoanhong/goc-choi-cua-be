// Khung 3D. Dựng hình ít mặt bằng three.js (tải từ cdnjs), chụp từng món thành ảnh nhỏ cho các màn chơi,
// và chiếu những cảnh lớn: ngôi làng, trong tiệm, cái cân. Máy không có WebGL thì W3.ok = false, game dùng hình phẳng.
const W3={ok:false,live:null,fixed:!!window.W3FIX,gap:+window.W3FIX||0};
{
let T,RN,BK,cv,raf=0,last=0,slow=0,ro=null,host=null,ray,bake=null;
const D=Math.PI/180,mat={},urls=new Map(),tmps=new Map(),texs=new Map();
const calm=matchMedia('(prefers-reduced-motion:reduce)');

// Bộ dựng hình: gom mọi khối vào ba mẻ (thường, tự sáng, kính), mỗi mẻ vẽ một lần
class Kit{
 constructor(seed=11){this.b={lit:[[],[],[]],glow:[[],[],[]],glass:[[],[],[]]};this.m=[new T.Matrix4()];this.seed=seed;this.jit=.03;this.grad=.13;this.more=[]}
 rnd(a=0,b=1){this.seed=this.seed*16807%2147483647;return a+(b-a)*this.seed/2147483647}
 // Nhóm: mọi khối bên trong dời, xoay (độ), co giãn theo nhóm
 g(x,y,z,o,fn){if(typeof o=='function'){fn=o;o=null}this.m.push(this.m[this.m.length-1].clone().multiply(xf(x,y,z,o)));fn(this);this.m.pop();return this}
 use(f,x=0,y=0,z=0,o=null,...a){return this.g(x,y,z,o,()=>f(this,...a))}
 top(){return this.m[this.m.length-1]}
 // Điểm và ma trận tính theo nhóm đang dựng, để gắn nhãn hay gắn phần cử động sau này
 pt(x=0,y=0,z=0){return new T.Vector3(x,y,z).applyMatrix4(this.top())}
 mx(x=0,y=0,z=0,o=null){return this.top().clone().multiply(xf(x,y,z,o))}
 add(geo,c,a,flat){
  let x=0,y=0,z=0,o;if(typeof a[0]=='number')[x,y,z,o]=a;else o=a[0];o=o||{};
  const g=geo.index?geo.toNonIndexed():geo,P=g.attributes.position.array,N=g.attributes.normal.array;
  const m=this.top().clone().multiply(xf(x,y,z,o)),nm=new T.Matrix3().getNormalMatrix(m),flip=m.determinant()<0;
  g.computeBoundingBox();const y0=g.boundingBox.min.y,dy=g.boundingBox.max.y-y0||1;
  const c1=lin(c),c2=o.c2?lin(o.c2):c1,gr=o.g??this.grad,j=1+(this.rnd()-.5)*2*(o.j??this.jit);
  const[bp,bn,bc]=this.b[o.glow?'glow':o.glass?'glass':'lit'],fl=o.flat??flat,v=[new T.Vector3(),new T.Vector3(),new T.Vector3()],n=new T.Vector3(),e=new T.Vector3();
  for(let i=0;i<P.length;i+=9){
   const ord=flip?[0,2,1]:[0,1,2];
   for(let k=0;k<3;k++)v[k].set(P[i+k*3],P[i+k*3+1],P[i+k*3+2]);
   const ts=v.map(p=>(p.y-y0)/dy);v.forEach(p=>p.applyMatrix4(m));
   if(fl){n.subVectors(v[ord[1]],v[ord[0]]).cross(e.subVectors(v[ord[2]],v[ord[0]])).normalize()}
   for(const k of ord){const p=v[k],t=ts[k],q=(1-gr*(1-t))*j;bp.push(p.x,p.y,p.z);
    if(!fl){n.set(N[i+k*3],N[i+k*3+1],N[i+k*3+2]).applyMatrix3(nm).normalize()}bn.push(n.x,n.y,n.z);
    bc.push((c1.r+(c2.r-c1.r)*t)*q,(c1.g+(c2.g-c1.g)*t)*q,(c1.b+(c2.b-c1.b)*t)*q)}
  }
  geo.dispose();return this}
 // Các khối cơ bản. Hộp, trụ, nón đứng trên đáy; cầu, vòng lấy tâm.
 box(w,h,d,c,...a){const g=new T.BoxGeometry(w,h,d);g.translate(0,h/2,0);const o=typeof a[0]=='number'?a[3]:a[0];
  if(o?.t){const P=g.attributes.position,[tx,tz=tx]=[].concat(o.t);for(let i=0;i<P.count;i++)if(P.getY(i)>h/2){P.setX(i,P.getX(i)*tx);P.setZ(i,P.getZ(i)*tz)}g.computeVertexNormals()}
  return this.add(g,c,a,true)}
 cyl(rt,rb,h,c,...a){const o=opt(a),g=new T.CylinderGeometry(rt,rb,h,o.n||12,1,!!o.open,(o.a0||0)*D,(o.arc??360)*D);g.translate(0,h/2,0);return this.add(g,c,a,false)}
 cone(r,h,c,...a){const o=opt(a),g=new T.ConeGeometry(r,h,o.n||10);g.translate(0,h/2,0);return this.add(g,c,a,false)}
 ball(r,c,...a){const o=opt(a),[w,h]=o.n||[12,8],g=new T.SphereGeometry(r,w,h,0,Math.PI*2,(o.t0||0)*D,(o.t1??180)*D);return this.add(g,c,a,false)}
 ico(r,c,...a){const o=opt(a),g=new T.IcosahedronGeometry(r,o.d||0);if(o.noise){const P=g.attributes.position;for(let i=0;i<P.count;i++){const x=P.getX(i),y=P.getY(i),z=P.getZ(i),k=1+o.noise*(hash(x,y,z)-.5)*2;P.setXYZ(i,x*k,y*k,z*k)}}return this.add(g,c,a,true)}
 lathe(pts,c,...a){const o=opt(a),g=new T.LatheGeometry(pts.map(p=>new T.Vector2(Math.max(p[0],.0001),p[1])),o.n||14);return this.add(g,c,a,false)}
 tor(R,r,c,...a){const o=opt(a),[w,h]=o.n||[7,16],g=new T.TorusGeometry(R,r,w,h,(o.arc??360)*D);return this.add(g,c,a,false)}
 ext(pts,d,c,...a){const o=opt(a),s=pts.curves?pts:new T.Shape(pts.map(p=>new T.Vector2(p[0],p[1]))),g=new T.ExtrudeGeometry(s,o.bev?{depth:d,bevelEnabled:true,bevelThickness:o.bev,bevelSize:o.bev,bevelSegments:2,curveSegments:8}:{depth:d,bevelEnabled:false,curveSegments:8});g.translate(0,0,-d/2);return this.add(g,c,a,true)}
 tube(pts,r,c,...a){const o=opt(a),[w,h]=o.n||[10,6],g=new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p))),w,r,h,false);return this.add(g,c,a,false)}
 // Chữ, số dán lên vật (tấm phẳng có hình vẽ chữ)
 txt(s,x,y,z,o={}){const m=new T.Mesh(new T.PlaneGeometry(o.w||1,o.h||o.w||1),W3.text(s,o));m.applyMatrix4(this.top().clone().multiply(xf(x,y,z,o)));this.more.push(m);return this}
 mesh(sh=true){const G=new T.Group();for(const k in this.b){const[p,n,c]=this.b[k];if(!p.length)continue;const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('normal',new T.Float32BufferAttribute(n,3));g.setAttribute('color',new T.Float32BufferAttribute(c,3));const m=new T.Mesh(g,mat[k]);if(k=='lit')m.castShadow=m.receiveShadow=sh;if(k=='glass'){m.renderOrder=3;m.castShadow=sh}G.add(m)}this.more.forEach(m=>G.add(m));return G}
}
const opt=a=>(typeof a[0]=='number'?a[3]:a[0])||{};
const lin=h=>new T.Color(h).convertSRGBToLinear();
const hash=(x,y,z)=>{const s=Math.sin(x*127.1+y*311.7+z*74.7)*43758.5453;return s-Math.floor(s)};
function xf(x,y,z,o){const m=new T.Matrix4(),s=o?.s??1,r=o?.r;
 return m.compose(new T.Vector3(x,y,z),new T.Quaternion().setFromEuler(new T.Euler((r?.[0]||0)*D,(r?.[1]||0)*D,(r?.[2]||0)*D,'YXZ')),typeof s=='number'?new T.Vector3(s,s,s):new T.Vector3(...s))}

W3.init=()=>{
 if(W3.ok)return true;if(!window.THREE||W3.dead)return false;T=THREE;
 try{
  cv=document.createElement('canvas');cv.className='gl';
  RN=new T.WebGLRenderer({canvas:cv,antialias:true,alpha:true,powerPreference:'high-performance'});
  RN.outputEncoding=T.sRGBEncoding;RN.shadowMap.enabled=true;RN.shadowMap.type=T.PCFSoftShadowMap;RN.setClearColor(0,0);
  mat.lit=new T.MeshLambertMaterial({vertexColors:true});
  mat.glow=new T.MeshBasicMaterial({vertexColors:true});
  mat.glass=new T.MeshPhongMaterial({vertexColors:true,transparent:true,opacity:.3,shininess:90,specular:0x888888,depthWrite:false});
  ray=new T.Raycaster();
  cv.addEventListener('webglcontextlost',e=>{e.preventDefault();W3.lost=true});
  cv.addEventListener('webglcontextrestored',()=>{W3.lost=false;if(W3.live){W3.live.sh=1;W3.live.drawn=0}});
  cv.addEventListener('click',e=>{const V=W3.live;if(!V?.hits?.length)return;const id=pick(V,e);if(id!=null)V.onPick?.(id)});
  cv.addEventListener('pointermove',e=>{const V=W3.live;if(!V?.hits?.length||e.pointerType!='mouse')return;const id=pick(V,e);cv.style.cursor=id!=null?'pointer':'';if(id!==V.hover){V.hover=id;V.onHover?.(id)}});
  W3.ok=true;W3.T=T;W3.mat=mat;
 }catch(e){W3.dead=true;W3.ok=false}
 return W3.ok};
W3.kit=s=>new Kit(s);
W3.make=(f,...a)=>{const B=new Kit();f(B,...a);return B.mesh()};
// Đèn: trời sáng dịu, nắng ấm từ bên trái; bóng đổ mềm
W3.rig=(scene,sh=0)=>{const h=new T.HemisphereLight(0xfff7ea,0xb9c2a6,.64),s=new T.DirectionalLight(0xfff2dc,.58);s.position.set(-9,15,8);
 if(sh){s.castShadow=true;s.shadow.mapSize.set(1024,1024);const c=s.shadow.camera;c.left=c.bottom=-sh;c.right=c.top=sh;c.near=1;c.far=70;s.shadow.bias=-.0008;s.shadow.normalBias=.04;s.shadow.radius=2.2}
 scene.add(h,s,s.target);return{h,s}};
// Chữ số vẽ lên tấm ảnh trong suốt
W3.text=(s,{fg='#4a3526',bg='',ring='',font='800 150px "Baloo 2",sans-serif',px=256,ar=1}={})=>{const k=[s,fg,bg,ring,font,ar].join('|');let m=texs.get(k);if(m)return m;
 const c=document.createElement('canvas'),w=Math.round(px*ar);c.width=w;c.height=px;const x=c.getContext('2d');
 if(bg){x.fillStyle=bg;x.beginPath();x.arc(w/2,px/2,px*.46,0,7);x.fill()}if(ring){x.strokeStyle=ring;x.lineWidth=px*.05;x.beginPath();x.arc(w/2,px/2,px*.43,0,7);x.stroke()}
 x.fillStyle=fg;x.font=font;x.textAlign='center';x.textBaseline='middle';
 // ar > 1 là tấm bảng dài (bảng tên tiệm): chữ dài quá thì thu lại cho vừa bề ngang
 const tw=x.measureText(s).width,f=tw>w*.94?w*.94/tw:1;x.translate(w/2,px*.54);x.scale(f,f);x.fillText(s,0,0);
 const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=4;m=new T.MeshBasicMaterial({map:t,transparent:true,depthWrite:false});texs.set(k,m);return m};

// Chụp một vật thành ảnh: dựng trong phòng chụp riêng, nhìn chếch từ trên xuống
function studio(){
 if(bake)return bake;const c=document.createElement('canvas'),r=new T.WebGLRenderer({canvas:c,antialias:true,alpha:true});r.outputEncoding=T.sRGBEncoding;r.setClearColor(0,0);
 const scene=new T.Scene();W3.rig(scene);const cam=new T.OrthographicCamera(-1,1,1,-1,.1,100),out=document.createElement('canvas');
 const sg=new T.CanvasTexture(Object.assign(document.createElement('canvas'),{width:64,height:64}));{const x=sg.image.getContext('2d'),g=x.createRadialGradient(32,32,2,32,32,31);g.addColorStop(0,'rgba(74,53,38,.34)');g.addColorStop(1,'rgba(74,53,38,0)');x.fillStyle=g;x.fillRect(0,0,64,64)}
 const blob=new T.Mesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({map:sg,transparent:true,depthWrite:false}));blob.rotation.x=-Math.PI/2;scene.add(blob);
 return bake={r,c,scene,cam,out,blob}}
W3.shot=(obj,{px=160,yaw=16,pitch=24,pad=.06,shadow=true,box=null,keep=false,frame=null}={})=>{
 const S=studio(),R=Math.min(1024,px*2);if(S.c.width!=R){S.r.setSize(R,R,false)}
 S.scene.add(obj);obj.updateMatrixWorld(true);const b=box||new T.Box3().setFromObject(obj),ctr=b.getCenter(new T.Vector3());
 S.blob.visible=shadow;if(shadow){const w=Math.max(b.max.x-b.min.x,b.max.z-b.min.z)*1.25;S.blob.scale.set(w,w,1);S.blob.position.set(ctr.x,b.min.y+.004,ctr.z)}
 const dir=new T.Vector3(Math.sin(yaw*D)*Math.cos(pitch*D),Math.sin(pitch*D),Math.cos(yaw*D)*Math.cos(pitch*D));
 S.cam.position.copy(ctr).addScaledVector(dir,40);S.cam.up.set(0,1,0);S.cam.lookAt(ctr);S.cam.updateMatrixWorld(true);
 // Khung vừa khít: chiếu tám góc hộp lên mặt phẳng máy quay
 const inv=S.cam.matrixWorldInverse.copy(S.cam.matrixWorld).invert(),p=new T.Vector3();let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;
 const bb=shadow?b.clone().expandByVector(new T.Vector3((b.max.x-b.min.x)*.1,0,(b.max.z-b.min.z)*.1)):b;
 for(let i=0;i<8;i++){p.set(i&1?bb.max.x:bb.min.x,i&2?bb.max.y:bb.min.y,i&4?bb.max.z:bb.min.z).applyMatrix4(inv);x0=Math.min(x0,p.x);x1=Math.max(x1,p.x);y0=Math.min(y0,p.y);y1=Math.max(y1,p.y)}
 let h=Math.max(x1-x0,y1-y0)*(.5+pad),cx=(x0+x1)/2,cy=(y0+y1)/2;if(frame){p.set(...frame.at).applyMatrix4(inv);cx=p.x;cy=p.y;h=frame.h}S.cam.left=cx-h;S.cam.right=cx+h;S.cam.top=cy+h;S.cam.bottom=cy-h;S.cam.updateProjectionMatrix();
 S.r.render(S.scene,S.cam);S.out.width=S.out.height=px;const x=S.out.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(S.c,0,0,R,R,0,0,px,px);
 S.scene.remove(obj);if(!keep)W3.free(obj);
 const d=S.out.toDataURL('image/png'),bin=atob(d.slice(d.indexOf(',')+1)),u=new Uint8Array(bin.length);for(let i=0;i<u.length;i++)u[i]=bin.charCodeAt(i);
 return URL.createObjectURL(new Blob([u],{type:'image/png'}))};
// Tia đi từ máy chụp qua điểm (nx, ny) trong khung cố định, nx và ny từ -1 đến 1
W3.frameRay=(frame,nx,ny,yaw=0,pitch=24)=>{const dir=new T.Vector3(Math.sin(yaw*D)*Math.cos(pitch*D),Math.sin(pitch*D),Math.cos(yaw*D)*Math.cos(pitch*D)),right=new T.Vector3(Math.cos(yaw*D),0,-Math.sin(yaw*D)),up=new T.Vector3().crossVectors(dir,right);
 const o=new T.Vector3(...frame.at).addScaledVector(right,nx*frame.h).addScaledVector(up,ny*frame.h).addScaledVector(dir,30);ray.set(o,dir.clone().negate());return ray};
// Ảnh của một món có tên; chụp một lần rồi dùng lại
W3.url=(key,f,o)=>{let u=urls.get(key);if(!u){try{u=W3.shot(f(),o)}catch(e){u=''}urls.set(key,u)}return u};
// Ảnh dùng tạm (bánh đang trang trí): chỉ giữ một số ảnh mới nhất, ảnh cũ thì nhả bộ nhớ
W3.tmp=(key,f,o)=>{let u=tmps.get(key);if(u){tmps.delete(key);tmps.set(key,u);return u}try{u=W3.shot(f(),o)}catch(e){u=''}tmps.set(key,u);
 if(tmps.size>90){const[k,old]=tmps.entries().next().value;tmps.delete(k);if(old)setTimeout(()=>URL.revokeObjectURL(old),9000)}return u};
// Nhả bộ nhớ của một vật hay cả cảnh: lưới và bản đồ bóng đổ của đèn
W3.free=o=>o.traverse(m=>{if(m.geometry&&!m.userData.keep)m.geometry.dispose();if(m.isLight&&m.shadow){m.shadow.dispose();m.shadow.map=null}});

// Cảnh sống: gắn khung vẽ vào một ô trên trang, quay phim cảnh V cho tới khi gỡ ra
// V = {scene, cam, view:{x,y,z,hw,hh,yaw,pitch}, inset:{t,r,b,l}, tick(dt,t), hits:[mesh], onPick(id), tags:[{el,at}]}
W3.show=(el,V)=>{
 W3.hide();host=el;W3.live=V;el.prepend(cv);V.inset=V.inset||{t:0,r:0,b:0,l:0};
 // Cảnh đứng yên thì bóng đổ chỉ tính một lần
 RN.shadowMap.autoUpdate=!V.staticShadow;V.sh=1;
 ro=new ResizeObserver(size);ro.observe(el);size();last=0;slow=0;if(!raf)raf=requestAnimationFrame(loop);return V};
// Cảnh dùng một lần (V.temp, như cái cân của từng câu hỏi) thì gỡ xong là nhả bộ nhớ
W3.hide=()=>{const V=W3.live;ro?.disconnect();ro=null;if(cv?.isConnected)cv.remove();W3.live=null;host=null;if(raf){cancelAnimationFrame(raf);raf=0}if(V?.temp){V.tags=null;W3.free(V.scene)}};
function size(){const V=W3.live;if(!V||!host)return;const w=host.clientWidth||1,h=host.clientHeight||1;W3.pr=W3.pr||Math.min(devicePixelRatio||1,w*h>9e5?1.5:2);
 RN.setPixelRatio(W3.pr);RN.setSize(w,h,false);V.w=w;V.h=h;V.drawn=0;V.resize?.(w,h);aim(V)}
// Đặt máy quay sao cho vùng hw x hh quanh tâm nằm gọn trong phần màn hình còn trống
function aim(V){V.drawn=0;const c=V.cam,v=V.view,i=V.inset,sw=Math.max(40,V.w-i.l-i.r),sh=Math.max(40,V.h-i.t-i.b),asp=sw/sh,tv=Math.tan(c.fov*D/2);
 const d=Math.max(v.hh/tv,v.hw/(tv*asp)),cp=Math.cos(v.pitch*D);
 c.position.set(v.x+d*Math.sin(v.yaw*D)*cp,v.y+d*Math.sin(v.pitch*D),v.z+d*Math.cos(v.yaw*D)*cp);c.lookAt(v.x,v.y,v.z);
 c.aspect=asp;c.setViewOffset(sw,sh,-i.l,-i.t,V.w,V.h);c.updateProjectionMatrix();c.updateMatrixWorld()}
W3.aim=()=>{if(W3.live)aim(W3.live)};
// Lia máy quay sang góc nhìn khác
W3.fly=(to,ms=700,done)=>{const V=W3.live;if(!V){done?.();return}if(calm.matches||!ms){Object.assign(V.view,to);aim(V);done?.();return}V.fly={a:{...V.view},b:{...V.view,...to},t:0,ms,done}};
const ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
function loop(t){
 raf=requestAnimationFrame(loop);const V=W3.live;if(!V||W3.lost||document.hidden)return;if(!host?.isConnected){W3.hide();return}
 if(W3.fixed&&last&&t-last<W3.gap)return;
 const dt=Math.min(W3.fixed?.4:.05,last?(t-last)/1000:0);
 // Lúc cảnh đứng yên thì vẽ thưa lại cho đỡ nóng máy
 if(!V.fly&&!V.busy&&last&&t-last<30&&!W3.fixed)return;
 // Cảnh không có gì động thì vẽ vài khung rồi nghỉ
 if(V.still&&!V.fly&&V.drawn>3)return;V.drawn=(V.drawn||0)+1;
 if(last&&!W3.fixed){const ms=t-last;slow=ms>45?slow+1:Math.max(0,slow-.25);if(slow>24){slow=0;if(W3.pr>1){W3.pr=Math.max(1,W3.pr-.5);size()}else if(RN.shadowMap.enabled){RN.shadowMap.enabled=false;mat.lit.needsUpdate=true}}}
 last=t;
 if(V.fly){const f=V.fly;f.t+=dt*1000;const k=ease(Math.min(1,f.t/f.ms));for(const q in f.b)if(typeof f.b[q]=='number')V.view[q]=f.a[q]+(f.b[q]-f.a[q])*k;aim(V);if(f.t>=f.ms){V.fly=null;f.done?.()}}
 // Lia máy quay xong (hay một nhịp tick) có thể đã mở cảnh khác: khi đó không vẽ nốt cảnh cũ nữa
 if(W3.live!==V)return;
 if(!calm.matches||V.busy)V.tick?.(dt,t/1000);
 if(W3.live!==V)return;
 // Yêu cầu tính lại bóng đổ đi theo từng cảnh (V.sh), để lần vẽ của cảnh khác không lấy mất
 if(V.sh){V.sh=0;RN.shadowMap.needsUpdate=true}
 RN.render(V.scene,V.cam);tags(V)}
// Nhãn và nút trên trang bám theo điểm trong cảnh
const tv=()=>tags.v||(tags.v=new T.Vector3());
function tags(V){if(!V.tags)return;const v=tv();for(const g of V.tags){const p=typeof g.at=='function'?g.at():g.at;v.copy(p.isObject3D?p.getWorldPosition(v):p).project(V.cam);
  const x=(v.x+1)/2*V.w,y=(1-v.y)/2*V.h;g.el.style.transform=`translate(${x.toFixed(1)}px,${y.toFixed(1)}px) translate(-50%,${g.up??-100}%)`}}
W3.project=p=>{const V=W3.live,v=tv().copy(p).project(V.cam);return[(v.x+1)/2*V.w,(1-v.y)/2*V.h]};
function pick(V,e){const r=cv.getBoundingClientRect();ray.setFromCamera({x:(e.clientX-r.left)/r.width*2-1,y:-((e.clientY-r.top)/r.height*2-1)},V.cam);
 const h=ray.intersectObjects(V.hits,false)[0];return h?h.object.userData.id:null}
// Hộp vô hình để bé chạm cho dễ trúng
W3.hit=(id,w,h,d,x,y,z)=>{const m=new T.Mesh(new T.BoxGeometry(w,h,d),hitMat());m.position.set(x,y+h/2,z);m.userData.id=id;return m};
const hitMat=()=>mat.hit||(mat.hit=new T.MeshBasicMaterial({visible:false}));
W3.ray=(V,x,y)=>{ray.setFromCamera({x,y},V.cam);return ray};
W3.reshadow=()=>{if(W3.live)W3.live.sh=1};
W3.calm=()=>calm.matches;
// Số liệu để kiểm tra bộ nhớ và độ nặng của cảnh
W3.info=()=>({geo:RN.info.memory.geometries,tex:RN.info.memory.textures,txt:texs.size,tri:RN.info.render.triangles,calls:RN.info.render.calls,pr:W3.pr});
W3.snap=()=>{const V=W3.live;if(V){RN.render(V.scene,V.cam);tags(V)}};
}
