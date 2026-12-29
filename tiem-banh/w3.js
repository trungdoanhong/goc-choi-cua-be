// Khung 3D. Dựng hình ít mặt bằng three.js (tải từ cdnjs), chụp từng món thành ảnh nhỏ cho các màn chơi,
// và chiếu những cảnh lớn: ngôi làng, trong tiệm, cái cân. Máy không có WebGL thì W3.ok = false, game dùng hình phẳng.
const W3={ok:false,live:null,fixed:!!window.W3FIX,gap:+window.W3FIX||0};
{
let T,RN,BK,cv,raf=0,last=0,slow=0,ro=null,host=null,ray,bake=null;
const D=Math.PI/180,mat={},urls=new Map(),tmps=new Map(),texs=new Map();
const calm=matchMedia('(prefers-reduced-motion:reduce)');

// Bộ dựng hình: gom mọi khối vào ba mẻ (thường, tự sáng, kính), mỗi mẻ vẽ một lần
// Mỗi mẻ là ba dãy số thực 32 bit (vị trí, pháp tuyến, màu) tự nới dài, k là số ô đã dùng. room nới cho đủ thêm ba dãy need ô.
const pile=()=>({p:new Float32Array(0),n:new Float32Array(0),c:new Float32Array(0),k:0});
const room=(b,need)=>{if(b.k+need<=b.p.length)return;let cap=Math.max(1536,b.p.length*2);while(cap<b.k+need)cap*=2;for(const q of'pnc'){const a=new Float32Array(cap);a.set(b[q].subarray(0,b.k));b[q]=a}};
// Khối cơ bản đã tạo thì giữ lại dùng tiếp (cùng một khối, cùng kích thước, được gọi hàng trăm lần mỗi cảnh); giữ nhiều nhất 700 khối, khối lâu không dùng thì bỏ
const GEO=new Map(),shape=(k,f)=>{let g=GEO.get(k);if(g){GEO.delete(k);GEO.set(k,g);return g}g=f();g.kept=1;GEO.set(k,g);if(GEO.size>700)GEO.delete(GEO.keys().next().value);return g};
const V9=new Float64Array(9),T3=new Float64Array(3),Q3=new Int32Array(3);let NM=null;
class Kit{
 constructor(seed=11){this.b={lit:pile(),glow:pile(),glass:pile()};this.m=[new T.Matrix4()];this.seed=seed;this.jit=.03;this.grad=.13;this.more=[]}
 rnd(a=0,b=1){this.seed=this.seed*16807%2147483647;return a+(b-a)*this.seed/2147483647}
 // Nhóm: mọi khối bên trong dời, xoay (độ), co giãn theo nhóm
 g(x,y,z,o,fn){if(typeof o=='function'){fn=o;o=null}this.m.push(this.m[this.m.length-1].clone().multiply(xf(x,y,z,o)));fn(this);this.m.pop();return this}
 use(f,x=0,y=0,z=0,o=null,...a){return this.g(x,y,z,o,()=>f(this,...a))}
 top(){return this.m[this.m.length-1]}
 // Điểm và ma trận tính theo nhóm đang dựng, để gắn nhãn hay gắn phần cử động sau này
 pt(x=0,y=0,z=0){return new T.Vector3(x,y,z).applyMatrix4(this.top())}
 mx(x=0,y=0,z=0,o=null){return this.top().clone().multiply(xf(x,y,z,o))}
 // Gộp một khối vào mẻ: dời, xoay theo nhóm đang dựng, tô màu chuyển dần từ đáy lên, mỗi khối lệch sáng tối một chút cho giống đồ nặn tay.
 // Vòng lặp chạy hàng chục nghìn tam giác mỗi cảnh nên viết thẳng bằng số, không tạo vật trung gian; phép tính giữ đúng thứ tự như của three.js để hình không đổi một bit nào.
 add(geo,c,a,flat){
  let x=0,y=0,z=0,o;if(typeof a[0]=='number')[x,y,z,o]=a;else o=a[0];o=o||{};
  const P=geo.attributes.position.array,N=geo.attributes.normal.array,I=geo.index?geo.index.array:null,cnt=I?I.length:P.length/3;
  const m=this.top().clone().multiply(xf(x,y,z,o)),E=m.elements,F=(NM=NM||new T.Matrix3()).getNormalMatrix(m).elements,flip=m.determinant()<0;
  let y0=Infinity,y1=-Infinity;for(let i=0;i<cnt;i++){const v=P[(I?I[i]:i)*3+1];if(v<y0)y0=v;if(v>y1)y1=v}
  const dy=y1-y0||1,c1=lin(c),c2=o.c2?lin(o.c2):c1,gr=o.g??this.grad,j=1+(this.rnd()-.5)*2*(o.j??this.jit);
  const r1=c1.r,g1=c1.g,b1=c1.b,dr=c2.r-r1,dg=c2.g-g1,db=c2.b-b1,b=this.b[o.glow?'glow':o.glass?'glass':'lit'],fl=o.flat??flat;
  room(b,cnt*3);const bp=b.p,bn=b.n,bc=b.c,s1=flip?2:1,s2=flip?1:2;let k=b.k,nx=0,ny=0,nz=0;
  const e0=E[0],e1=E[1],e2=E[2],e3=E[3],e4=E[4],e5=E[5],e6=E[6],e7=E[7],e8=E[8],e9=E[9],e10=E[10],e11=E[11],e12=E[12],e13=E[13],e14=E[14],e15=E[15],f0=F[0],f1=F[1],f2=F[2],f3=F[3],f4=F[4],f5=F[5],f6=F[6],f7=F[7],f8=F[8];
  for(let i=0;i<cnt;i+=3){
   // ba đỉnh của tam giác (khối bị lật gương thì đổi chiều): chỗ đứng sau khi dời xoay, và độ cao trong khối để chuyển màu
   for(let v=0;v<3;v++){const s=i+(v==0?0:v==1?s1:s2),q=(I?I[s]:s)*3,x=P[q],y=P[q+1],z=P[q+2],w=1/(e3*x+e7*y+e11*z+e15);
    Q3[v]=q;T3[v]=(y-y0)/dy;V9[v*3]=(e0*x+e4*y+e8*z+e12)*w;V9[v*3+1]=(e1*x+e5*y+e9*z+e13)*w;V9[v*3+2]=(e2*x+e6*y+e10*z+e14)*w}
   if(fl){const ux=V9[3]-V9[0],uy=V9[4]-V9[1],uz=V9[5]-V9[2],vx=V9[6]-V9[0],vy=V9[7]-V9[1],vz=V9[8]-V9[2];nx=uy*vz-uz*vy;ny=uz*vx-ux*vz;nz=ux*vy-uy*vx;const l=1/(Math.sqrt(nx*nx+ny*ny+nz*nz)||1);nx*=l;ny*=l;nz*=l}
   for(let v=0;v<3;v++){const t=T3[v],q=(1-gr*(1-t))*j;
    if(!fl){const u=Q3[v],x=N[u],y=N[u+1],z=N[u+2];nx=f0*x+f3*y+f6*z;ny=f1*x+f4*y+f7*z;nz=f2*x+f5*y+f8*z;const l=1/(Math.sqrt(nx*nx+ny*ny+nz*nz)||1);nx*=l;ny*=l;nz*=l}
    bp[k]=V9[v*3];bp[k+1]=V9[v*3+1];bp[k+2]=V9[v*3+2];bn[k]=nx;bn[k+1]=ny;bn[k+2]=nz;bc[k]=(r1+dr*t)*q;bc[k+1]=(g1+dg*t)*q;bc[k+2]=(b1+db*t)*q;k+=3}
  }
  b.k=k;if(!geo.kept)geo.dispose();return this}
 // Các khối cơ bản. Hộp, trụ, nón đứng trên đáy; cầu, vòng lấy tâm.
 box(w,h,d,c,...a){const t=opt(a).t;return this.add(shape('x'+[w,h,d,t||''],()=>{const g=new T.BoxGeometry(w,h,d);g.translate(0,h/2,0);
   if(t){const P=g.attributes.position,[tx,tz=tx]=[].concat(t);for(let i=0;i<P.count;i++)if(P.getY(i)>h/2){P.setX(i,P.getX(i)*tx);P.setZ(i,P.getZ(i)*tz)}g.computeVertexNormals()}return g}),c,a,true)}
 cyl(rt,rb,h,c,...a){const o=opt(a),n=o.n||12,op=!!o.open,a0=(o.a0||0)*D,arc=(o.arc??360)*D;return this.add(shape('c'+[rt,rb,h,n,op,a0,arc],()=>{const g=new T.CylinderGeometry(rt,rb,h,n,1,op,a0,arc);g.translate(0,h/2,0);return g}),c,a,false)}
 cone(r,h,c,...a){const n=opt(a).n||10;return this.add(shape('k'+[r,h,n],()=>{const g=new T.ConeGeometry(r,h,n);g.translate(0,h/2,0);return g}),c,a,false)}
 ball(r,c,...a){const o=opt(a),[w,h]=o.n||[12,8],t0=(o.t0||0)*D,t1=(o.t1??180)*D;return this.add(shape('b'+[r,w,h,t0,t1],()=>new T.SphereGeometry(r,w,h,0,Math.PI*2,t0,t1)),c,a,false)}
 ico(r,c,...a){const o=opt(a),d=o.d||0,nz=o.noise;return this.add(shape('i'+[r,d,nz||''],()=>{const g=new T.IcosahedronGeometry(r,d);if(nz){const P=g.attributes.position;for(let i=0;i<P.count;i++){const x=P.getX(i),y=P.getY(i),z=P.getZ(i),k=1+nz*(hash(x,y,z)-.5)*2;P.setXYZ(i,x*k,y*k,z*k)}}return g}),c,a,true)}
 lathe(pts,c,...a){const o=opt(a),g=new T.LatheGeometry(pts.map(p=>new T.Vector2(Math.max(p[0],.0001),p[1])),o.n||14);return this.add(g,c,a,false)}
 tor(R,r,c,...a){const o=opt(a),[w,h]=o.n||[7,16],arc=(o.arc??360)*D;return this.add(shape('t'+[R,r,w,h,arc],()=>new T.TorusGeometry(R,r,w,h,arc)),c,a,false)}
 ext(pts,d,c,...a){const o=opt(a),s=pts.curves?pts:new T.Shape(pts.map(p=>new T.Vector2(p[0],p[1]))),g=new T.ExtrudeGeometry(s,o.bev?{depth:d,bevelEnabled:true,bevelThickness:o.bev,bevelSize:o.bev,bevelSegments:2,curveSegments:8}:{depth:d,bevelEnabled:false,curveSegments:8});g.translate(0,0,-d/2);return this.add(g,c,a,true)}
 tube(pts,r,c,...a){const o=opt(a),[w,h]=o.n||[10,6],g=new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p))),w,r,h,false);return this.add(g,c,a,false)}
 // Chữ, số dán lên vật (tấm phẳng có hình vẽ chữ)
 txt(s,x,y,z,o={}){const m=new T.Mesh(new T.PlaneGeometry(o.w||1,o.h||o.w||1),W3.text(s,o));m.applyMatrix4(this.top().clone().multiply(xf(x,y,z,o)));this.more.push(m);return this}
 mesh(sh=true){const G=new T.Group();for(const k in this.b){const b=this.b[k];if(!b.k)continue;const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(b.p.slice(0,b.k),3));g.setAttribute('normal',new T.BufferAttribute(b.n.slice(0,b.k),3));g.setAttribute('color',new T.BufferAttribute(b.c.slice(0,b.k),3));const m=new T.Mesh(g,mat[k]);if(k=='lit')m.castShadow=m.receiveShadow=sh;if(k=='glass'){m.renderOrder=3;m.castShadow=sh}G.add(m)}this.more.forEach(m=>G.add(m));return G}
}
const opt=a=>(typeof a[0]=='number'?a[3]:a[0])||{};
// Màu đổi sang hệ tuyến tính; màu viết bằng chữ hay số thì đổi một lần rồi nhớ
const LIN=new Map(),lin=h=>{const key=typeof h=='string'||typeof h=='number';let c=key&&LIN.get(h);if(!c){c=new T.Color(h).convertSRGBToLinear();if(key)LIN.set(h,c)}return c};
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
// Phông của game đã về chưa (cho đúng chữ s)? Chưa về thì chữ vẽ bằng phông thay thế của máy: hình có chữ ấy không được giữ vào kho hình (W3.miss đếm số lần như vậy).
const fontOk=(font,s)=>{try{const fam=(/px\s+"?([^",]+)/.exec(font)||[])[1];if(!document.fonts||!fam)return true;let has=false;for(const f of document.fonts)if(f.family.replace(/["']/g,'')==fam&&f.status=='loaded'){has=true;break}
 return has&&document.fonts.check(font,s)}catch(e){return true}};
W3.text=(s,{fg='#4a3526',bg='',ring='',font='800 150px "Baloo 2",sans-serif',px=256,ar=1}={})=>{const k=[s,fg,bg,ring,font,ar].join('|');let m=texs.get(k);if(m){if(m.miss)W3.miss++;return m}
 const c=document.createElement('canvas'),w=Math.round(px*ar);c.width=w;c.height=px;const x=c.getContext('2d');
 if(bg){x.fillStyle=bg;x.beginPath();x.arc(w/2,px/2,px*.46,0,7);x.fill()}if(ring){x.strokeStyle=ring;x.lineWidth=px*.05;x.beginPath();x.arc(w/2,px/2,px*.43,0,7);x.stroke()}
 x.fillStyle=fg;x.font=font;x.textAlign='center';x.textBaseline='middle';
 // ar > 1 là tấm bảng dài (bảng tên tiệm): chữ dài quá thì thu lại cho vừa bề ngang
 const tw=x.measureText(s).width,f=tw>w*.94?w*.94/tw:1;x.translate(w/2,px*.54);x.scale(f,f);x.fillText(s,0,0);
 const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=4;m=new T.MeshBasicMaterial({map:t,transparent:true,depthWrite:false});if(!fontOk(font,s)){m.miss=1;W3.miss++}texs.set(k,m);return m};

// Chụp một vật thành ảnh: dựng trong phòng chụp riêng, nhìn chếch từ trên xuống
function studio(){
 // Máy chụp từng mất bộ xử lý hình (máy thiếu bộ nhớ, thẻ nằm nền lâu): đã lấy lại được thì dựng máy chụp mới cho sạch; quá hai giây chưa lấy lại cũng dựng mới
 if(bake&&bake.gone&&(bake.again||(performance.now()-bake.gone>2000&&lostGL(bake)))){try{bake.r.dispose()}catch(e){}bake=null}
 if(bake)return bake;const c=document.createElement('canvas'),r=new T.WebGLRenderer({canvas:c,antialias:true,alpha:true});r.outputEncoding=T.sRGBEncoding;r.setClearColor(0,0);
 c.addEventListener('webglcontextlost',e=>{e.preventDefault();if(bake&&bake.c==c)bake.gone=performance.now()});c.addEventListener('webglcontextrestored',()=>{if(bake&&bake.c==c)bake.again=1});
 const scene=new T.Scene();W3.rig(scene);const cam=new T.OrthographicCamera(-1,1,1,-1,.1,100),out=document.createElement('canvas');
 const sg=new T.CanvasTexture(Object.assign(document.createElement('canvas'),{width:64,height:64}));{const x=sg.image.getContext('2d'),g=x.createRadialGradient(32,32,2,32,32,31);g.addColorStop(0,'rgba(74,53,38,.34)');g.addColorStop(1,'rgba(74,53,38,0)');x.fillStyle=g;x.fillRect(0,0,64,64)}
 const blob=new T.Mesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({map:sg,transparent:true,depthWrite:false}));blob.rotation.x=-Math.PI/2;scene.add(blob);
 return bake={r,c,scene,cam,out,blob}}
// snap dựng vật trong phòng chụp và vẽ ra khung của máy chụp (cạnh R điểm ảnh, trả về R); shot nén khung ấy thành ảnh PNG; paint vẽ thẳng sang một khung vẽ trên trang
const lostGL=S=>{try{return S.r.getContext().isContextLost()}catch(e){return true}};
function snap(obj,{px=160,yaw=16,pitch=24,pad=.06,shadow=true,box=null,keep=false,frame=null}={}){
 const S=studio(),R=Math.min(1024,px*2);
 // Máy chụp đang mất bộ xử lý hình thì không chụp (ảnh sẽ trống): báo lỗi để nơi gọi dùng hình phẳng, lần sau gọi lại sẽ thử chụp tiếp
 if(lostGL(S)){if(!S.gone)S.gone=performance.now();if(!keep)W3.free(obj);throw new Error('lost')}
 if(S.c.width!=R){S.r.setSize(R,R,false)}
 S.scene.add(obj);obj.updateMatrixWorld(true);const b=box||new T.Box3().setFromObject(obj),ctr=b.getCenter(new T.Vector3());
 S.blob.visible=shadow;if(shadow){const w=Math.max(b.max.x-b.min.x,b.max.z-b.min.z)*1.25;S.blob.scale.set(w,w,1);S.blob.position.set(ctr.x,b.min.y+.004,ctr.z)}
 const dir=new T.Vector3(Math.sin(yaw*D)*Math.cos(pitch*D),Math.sin(pitch*D),Math.cos(yaw*D)*Math.cos(pitch*D));
 S.cam.position.copy(ctr).addScaledVector(dir,40);S.cam.up.set(0,1,0);S.cam.lookAt(ctr);S.cam.updateMatrixWorld(true);
 // Khung vừa khít: chiếu tám góc hộp lên mặt phẳng máy quay
 const inv=S.cam.matrixWorldInverse.copy(S.cam.matrixWorld).invert(),p=new T.Vector3();let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;
 const bb=shadow?b.clone().expandByVector(new T.Vector3((b.max.x-b.min.x)*.1,0,(b.max.z-b.min.z)*.1)):b;
 for(let i=0;i<8;i++){p.set(i&1?bb.max.x:bb.min.x,i&2?bb.max.y:bb.min.y,i&4?bb.max.z:bb.min.z).applyMatrix4(inv);x0=Math.min(x0,p.x);x1=Math.max(x1,p.x);y0=Math.min(y0,p.y);y1=Math.max(y1,p.y)}
 let h=Math.max(x1-x0,y1-y0)*(.5+pad),cx=(x0+x1)/2,cy=(y0+y1)/2;if(frame){p.set(...frame.at).applyMatrix4(inv);cx=p.x;cy=p.y;h=frame.h}S.cam.left=cx-h;S.cam.right=cx+h;S.cam.top=cy+h;S.cam.bottom=cy-h;S.cam.updateProjectionMatrix();
 S.r.render(S.scene,S.cam);S.scene.remove(obj);if(!keep)W3.free(obj);return R}
const shotBytes=(obj,o={})=>{const R=snap(obj,o),S=bake,{px=160}=o;
 S.out.width=S.out.height=px;const x=S.out.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(S.c,0,0,R,R,0,0,px,px);
 const d=S.out.toDataURL('image/png'),bin=atob(d.slice(d.indexOf(',')+1)),u=new Uint8Array(bin.length);for(let i=0;i<u.length;i++)u[i]=bin.charCodeAt(i);
 if(lostGL(S))throw new Error('lost');return u};
const pngUrl=b=>URL.createObjectURL(new Blob([b],{type:'image/png'}));
W3.shot=(obj,o)=>pngUrl(shotBytes(obj,o));
// Vẽ thẳng vật vào khung vẽ cv đang hiện trên trang (cái bánh bé đang trang trí): không phải nén thành ảnh PNG rồi giải nén lại sau mỗi lần chạm.
// Vẽ xong thì nhả lưới khỏi máy chụp; vật vẫn dùng lại được cho lần vẽ sau.
W3.paint=(cv,obj,o={})=>{const R=snap(obj,{...o,px:cv.width}),x=cv.getContext('2d');x.clearRect(0,0,cv.width,cv.height);x.imageSmoothingQuality='high';x.drawImage(bake.c,0,0,R,R,0,0,cv.width,cv.height)};
// Tia đi từ máy chụp qua điểm (nx, ny) trong khung cố định, nx và ny từ -1 đến 1
W3.frameRay=(frame,nx,ny,yaw=0,pitch=24)=>{const dir=new T.Vector3(Math.sin(yaw*D)*Math.cos(pitch*D),Math.sin(pitch*D),Math.cos(yaw*D)*Math.cos(pitch*D)),right=new T.Vector3(Math.cos(yaw*D),0,-Math.sin(yaw*D)),up=new T.Vector3().crossVectors(dir,right);
 const o=new T.Vector3(...frame.at).addScaledVector(right,nx*frame.h).addScaledVector(up,ny*frame.h).addScaledVector(dir,30);ray.set(o,dir.clone().negate());return ray};
// ===== Kho hình của máy =====
// Nặn một hình nhỏ lần đầu mất vài tới vài chục mili giây (máy phải đọc ảnh từ bộ xử lý hình về rồi nén PNG), và trước đây lần mở game nào cũng nặn lại từ đầu.
// Giờ hình đã nặn được giữ trong máy (IndexedDB "tiem-banh-hinh") dưới dạng byte PNG; lần mở sau đọc cả kho một lượt rồi dùng lại, không nặn nữa.
// Hình chỉ đúng với đúng bộ mã đã nặn ra nó, nên kho mang "dấu bản": dấu khác là bỏ cả kho rồi giữ lại từ đầu. Dấu lấy từ mã ?h= trên các thẻ script (bản web),
// thiếu mã đó thì lấy sha256 nội dung từng file script, đọc lại từ bộ nhớ đệm của trình duyệt chứ không tải thêm gì.
// Không lấy được dấu (khung của Claude: máy chủ ở đó không cho trình duyệt giữ file mã, đo ngày 29/12/2026), máy không cho dùng IndexedDB,
// hay kho lỗi giữa chừng thì kho tắt và game nặn hình như cũ.
const KHO={st:'',db:null,rd:false,wr:false,busy:false,up:null,wipe:false,timer:0,mem:new Map(),put:new Map(),del:[],hit:0,made:0,skip:0,size:0,
 MAXN:700,MAXB:12e6,OLD:60,
 day:()=>Math.floor(Date.now()/864e5),
 key:k=>(typeof LANG=='string'?LANG:'')+'|'+k,
 // Các file script của chính game: từ boot.js tới game.js theo thứ tự trong trang (trang chứa game có thể chèn thêm script của nó ở ngoài khoảng này)
 mine(){const ss=[...document.scripts].filter(s=>s.src).map(s=>new URL(s.src,location.href)),nm=u=>u.pathname.split('/').pop(),a=ss.findIndex(u=>nm(u)=='boot.js'),b=ss.findIndex(u=>nm(u)=='game.js');
  return a<0||b<a?[]:ss.slice(a,b+1)},
 async stamp(){const ss=KHO.mine(),nm=u=>u.pathname.split('/').pop(),own=ss.filter(u=>u.origin==location.origin);if(own.length<10)return'';
  const hs=own.map(u=>(/^[0-9a-f]{8,64}$/.exec(u.searchParams.get('h')||'')||[])[0]);let parts;
  if(hs.every(Boolean))parts=own.map((u,i)=>nm(u)+':'+hs[i]);
  else{if(!window.crypto||!crypto.subtle)return'';const hex=b=>[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('');
   const one=async u=>{const r=await fetch(u.href,{cache:'only-if-cached',mode:'same-origin'});if(!r.ok)throw new Error('cache');
    return nm(u)+':'+hex(await crypto.subtle.digest('SHA-256',await r.arrayBuffer())).slice(0,20)};
   // hỏi thử một file trước: nơi nào bộ nhớ đệm không giữ file mã thì dừng luôn, khỏi hỏi hỏng cả loạt
   const first=await one(own[0]);parts=[first,...await Promise.all(own.slice(1).map(one))]}
  // thư viện 3D và phông chữ lấy từ nơi khác thì ghi địa chỉ (trong địa chỉ có số bản)
  const css=[...document.querySelectorAll('link[rel=stylesheet][href]')].map(l=>new URL(l.href,location.href)).filter(u=>u.origin!=location.origin||nm(u)=='fonts.css').map(u=>u.origin!=location.origin?u.href:nm(u)+':'+(u.searchParams.get('h')||''));
  return[...parts,...ss.filter(u=>u.origin!=location.origin).map(u=>u.href),...css].join('|')},
 open(){return new Promise(res=>{let done=false;const fin=d=>{if(!done){done=true;res(d)}else if(d)try{d.close()}catch(e){}};setTimeout(()=>fin(null),2500);
  try{const q=indexedDB.open('tiem-banh-hinh',1);q.onupgradeneeded=()=>{try{q.result.createObjectStore('h')}catch(e){}};q.onsuccess=()=>{const d=q.result;
   // kho có mà thiếu ngăn chứa (hỏng dở): bỏ đi, lần mở sau dựng lại
   if(!d.objectStoreNames.contains('h')){try{d.close();indexedDB.deleteDatabase('tiem-banh-hinh')}catch(e){}return fin(null)}
   d.onversionchange=()=>{try{d.close()}catch(e){}KHO.wr=false};fin(d)};q.onerror=q.onblocked=()=>fin(null)}catch(e){fin(null)}})},
 load(db){return new Promise(res=>{try{const tx=db.transaction('h'),s=tx.objectStore('h'),a=s.getAllKeys(),b=s.getAll();tx.oncomplete=()=>res(a.result&&b.result?[a.result,b.result]:null);tx.onerror=tx.onabort=()=>res(null)}catch(e){res(null)}})},
 // Mở kho: gọi một lần lúc mở game. Xong (dù được hay không) thì lời hứa trả về; không bao giờ báo lỗi ra ngoài.
 start(){return KHO.up||(KHO.up=(async()=>{const ok=await KHO.begin();KHO.busy=false;if(!ok)KHO.put.clear();return ok})())},
 async begin(){KHO.busy=true;try{if(typeof indexedDB=='undefined')return false;
   const[st,got]=await Promise.all([KHO.stamp().catch(()=>''),KHO.open().then(db=>db?KHO.load(db).then(r=>[db,r]):null)]);
   if(!st||!got||!got[1]){if(got&&got[0])try{got[0].close()}catch(e){}return false}
   const[db,[keys,vals]]=got,day=KHO.day(),at=keys.indexOf('@'),meta=at<0?null:vals[at],all=[];let tot=0;
   KHO.st=st;KHO.db=db;
   if(meta&&meta.st===st){
    for(let i=0;i<keys.length;i++){const k=keys[i],v=vals[i];if(i==at)continue;
     if(typeof k!='string'||!v||!(v.b instanceof ArrayBuffer)||v.b.byteLength<120||!(v.d>day-KHO.OLD)){KHO.del.push(k);continue}all.push([k,v]);tot+=v.b.byteLength}
    // kho đầy: bỏ bớt những hình lâu chưa dùng nhất
    if(all.length>KHO.MAXN||tot>KHO.MAXB){all.sort((p,q)=>q[1].d-p[1].d);while(all.length>KHO.MAXN||tot>KHO.MAXB){const[k,v]=all.pop();tot-=v.b.byteLength;KHO.del.push(k)}}
    for(const[k,v]of all)KHO.mem.set(k,{b:v.b,d:v.d})}
   else KHO.wipe=true;
   for(const k of[...KHO.put.keys()])if(KHO.mem.has(k))KHO.put.delete(k);   // hình vừa nặn trong lúc chờ mà kho đã có sẵn: khỏi ghi lại
   KHO.size=tot;KHO.rd=KHO.wr=true;if(KHO.put.size||KHO.del.length||KHO.wipe)KHO.kick();return true}catch(e){return false}},
 // Lấy hình kho đang giữ; không có thì trả về ''. again = hình còn có thể bị hỏi lại (ảnh dùng tạm) nên giữ byte trong bộ nhớ
 take(key,again){if(!KHO.rd)return'';const k=KHO.key(key),r=KHO.mem.get(k);if(!r||!r.b)return'';const u=pngUrl(r.b),day=KHO.day();KHO.hit++;
  if(r.d<day-6){r.d=day;if(KHO.wr){KHO.put.set(k,{b:r.b,d:day});KHO.kick()}}   // ghi lại ngày dùng, mỗi tuần một lần là đủ để biết hình nào còn dùng
  if(!again)r.b=null;return u},
 // Nặn hình thật, rồi xếp hàng chờ ghi vào kho. Không giữ: ảnh trống (máy chụp trục trặc), ảnh có chữ vẽ lúc phông chưa về, ảnh nặn lúc trang đang ẩn
 // (có máy vẽ sai khi thẻ nằm nền), ảnh nơi gọi bảo không giữ.
 make(key,f,o,nokeep){const m0=W3.miss,px=(o&&o.px)||160,b=shotBytes(f(),o);KHO.made++;
  if(!nokeep&&(KHO.wr||KHO.busy)&&W3.miss==m0&&b.length>=px*px/50+150&&!document.hidden){KHO.put.set(KHO.key(key),{b:b.buffer,d:KHO.day()});KHO.kick()}else if(!nokeep)KHO.skip++;
  return pngUrl(b)},
 kick(){if(KHO.timer||!KHO.wr)return;KHO.timer=1;const run=()=>{KHO.timer=0;KHO.flush()};window.requestIdleCallback?requestIdleCallback(run,{timeout:4000}):setTimeout(run,900)},
 // Ghi các hình đang chờ, mỗi đợt tối đa 24 hình để không làm giật cảnh đang chuyển động (all: ghi hết, dùng lúc trang bị ẩn).
 // Trong cùng một giao dịch: xem dấu bản của kho, khác dấu của mình (kho của bản khác, hay thẻ khác vừa đổi) thì bỏ hết rồi mới ghi.
 flush(all){if(!KHO.wr||!KHO.db||(!KHO.put.size&&!KHO.del.length&&!KHO.wipe))return;const put=[],del=KHO.del.splice(0);
  for(const e of KHO.put){put.push(e);KHO.put.delete(e[0]);if(!all&&put.length>=24)break}
  const stop=()=>{KHO.wr=false;KHO.put.clear()};
  try{const tx=KHO.db.transaction('h','readwrite'),s=tx.objectStore('h'),g=s.get('@');tx.onabort=tx.onerror=stop;
   g.onsuccess=()=>{try{const m=g.result;if(!m||m.st!==KHO.st||KHO.wipe){s.clear();s.put({st:KHO.st,at:Date.now()},'@');KHO.wipe=false}else for(const k of del)s.delete(k);
    for(const[k,v]of put)s.put(v,k)}catch(e){try{tx.abort()}catch(e2){}}};
   if(KHO.put.size)KHO.kick()}catch(e){stop()}}};
try{document.addEventListener('visibilitychange',()=>{if(document.hidden)KHO.flush(true)})}catch(e){}
W3.miss=0;
W3.picUp=()=>KHO.start();
// Số liệu của kho hình, cho bài thử và lúc cần xem trên máy thật (gõ W3.pic() ở bảng lệnh của trình duyệt)
W3.pic=()=>({on:KHO.rd,wr:KHO.wr,st:KHO.st,kept:KHO.mem.size,bytes:KHO.size,hit:KHO.hit,made:KHO.made,skip:KHO.skip,wait:KHO.put.size});
// Ảnh của một món có tên; chụp một lần rồi dùng lại
W3.url=(key,f,o)=>{let u=urls.get(key);if(!u){u=KHO.take(key,0);if(!u)try{u=KHO.make(key,f,o)}catch(e){u=''}urls.set(key,u)}return u};
// Ảnh dùng tạm (bánh đang trang trí): chỉ giữ một số ảnh mới nhất, ảnh cũ thì nhả bộ nhớ. keep = hình này đáng giữ trong kho của máy (bánh trên kệ)
W3.tmp=(key,f,o,keep)=>{let u=tmps.get(key);if(u){tmps.delete(key);tmps.set(key,u);return u}u=keep?KHO.take(key,1):'';if(!u)try{u=KHO.make(key,f,o,!keep)}catch(e){u=''}tmps.set(key,u);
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
