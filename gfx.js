S.c.pants??='#34435a';
if(S.s.fov==70)S.s.fov=62;if(S.s.dist==4.5)S.s.dist=4;
const mc0=makeChar;makeChar=()=>{const g=mc0(),t=g.torso,c=S.c,skin=[0xc68a5a,0xd9a577,0xa86f47][c.char],P=(a,col,x,y,z,...s)=>mesh(t,a,col,x,y,z,...s);
 P(ball(.032),skin,0,.79,.185,.8,1.2,1);for(const x of[-.18,.18])P(ball(.04),skin,x,.81,0,.5,1,.7);
 for(let i=-3;i<4;i++)P(ball(.055,8),0x17110d,i*.042,.975-Math.abs(i)*.012,.11,1,.6,1);
 for(const x of[-.11,.11])P(ball(.028,8),0xd9806a,x,.76,.14,1,.6,.4);
 if(c.outfit<3){for(const x of[-.05,.05])P(box(.09,.04,.03),0xf1ead8,x,.57,.11).rotation.z=x*9;for(let i=0;i<3;i++)P(ball(.014,6),0xf1ead8,0,.45-i*.12,.175);P(cyl(.2,.2,.07,16),0x3b2a1a,0,.03,0,1,1,.72)}
 return g};
const an0=animate;animate=(p,move,run,low,catching,t)=>{an0(p,move,run,low,catching,t);const air=p===player&&jy>0,[,a,,b]=p.limbs;
 a.rotation.z+=((air?-.9:-.08)-a.rotation.z)*.2;b.rotation.z+=((air?.9:.08)-b.rotation.z)*.2;
 if(air){p.knees.forEach(k=>k.rotation.x=1.1);p.torso.rotation.x=.2}if(catching)p.torso.rotation.y=Math.sin(swing*7)*.5};
function tex(base,spots,rep){const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d');x.fillStyle=base;x.fillRect(0,0,256,256);
 for(let i=0;i<2600;i++){x.fillStyle=spots[i%spots.length];x.globalAlpha=R(.15,.6);x.beginPath();x.ellipse(R(0,256),R(0,256),R(1,6),R(1,3),R(0,3),0,7);x.fill()}
 const m=new THREE.CanvasTexture(c);m.wrapS=m.wrapT=THREE.RepeatWrapping;m.repeat.set(...rep);m.encoding=THREE.sRGBEncoding;return m}
let rings=[],ringT=0;
const bl0=build;build=()=>{bl0();const A=AREAS[S.area],q=S.s.quality;ren.toneMappingExposure=1.08;
 const T={[0x4b3722]:['#54402a',['#2e2014','#6d5537','#3d2d1c'],[14,14]],[0x46682c]:['#4c7030',['#2f5220','#77903c','#60802e'],[50,50]],[0x7b5c35]:['#80633a',['#5a4125','#a0845a','#5d7a2c'],[1,30]],[0x71552f]:['#765b34',['#523b21','#97794f','#5d7a2c'],[30,1]],[0x8b6338]:['#8b6338',['#5e3f20','#ab8050'],[2,2]]};
 const hit=[];scene.traverse(n=>{const col=n.material&&n.material.color;if(col&&col.getHex&&T[col.getHex()])hit.push([n,T[col.getHex()]])});
 for(const[n,a]of hit){const m=tex(...a);n.material.map=n.material.bumpMap=m;n.material.bumpScale=.08;n.material.color.set(0xffffff);n.material.needsUpdate=true}
 const sheet=mesh(scene,new THREE.PlaneGeometry(72,72),M(0x6f8f86,{transparent:true,opacity:.28,roughness:.05,metalness:.7}),0,.035,0);sheet.rotation.x=-Math.PI/2;sheet.castShadow=false;
 const dome=new THREE.Mesh(new THREE.SphereGeometry(300,24,12),new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,fog:false,uniforms:{a:{value:new THREE.Color(A.sky)},b:{value:new THREE.Color(A.sky).multiplyScalar(.55)}},vertexShader:'varying float h;void main(){h=normalize(position).y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'uniform vec3 a,b;varying float h;void main(){gl_FragColor=vec4(mix(a,b,smoothstep(0.,.6,h)),1.);}'}));dome.renderOrder=-1;scene.add(dome);
 const n=[250,700,1500][q],grass=new THREE.InstancedMesh(new THREE.ConeGeometry(.07,.28,4),M(0x5f8f2e),n),d=new THREE.Object3D();
 for(let i=0;i<n;i++){const line=12*Math.floor(R(-3,4)),u=R(-36,36),e=(i%2?.55:-.55)+R(-.08,.08);d.position.set(i%4<2?line+e:u,.38,i%4<2?u:line+e);d.scale.setScalar(R(.5,1.2));d.updateMatrix();grass.setMatrixAt(i,d.matrix)}scene.add(grass);
 // pondok: dinding anyaman, lis atap, tangga; pohon pisang
 mesh(scene,box(4,1.3,.1),M(0xffffff,{map:tex('#b99a63',['#8a6c3c','#dcc391'],[3,1])}),6,1.75,4.45);
 mesh(scene,new THREE.ConeGeometry(4.35,.7,4,1,true),M(0x7d6030,{side:THREE.DoubleSide}),6,3.2,6).rotation.y=Math.PI/4;
 for(let i=0;i<3;i++)mesh(scene,box(1.2,.12,.35),0x6b4a28,6,.38-i*.13,8.1+i*.3);
 for(const[x,z]of[[1,1.5],[11,1.5],[-13,14],[25,-10]]){mesh(scene,cyl(.13,.18,2.2),0x6f8a3a,x,1.1,z);for(let i=0;i<7;i++){const a=i*.9,l=mesh(scene,ball(.5,10),M(0x4f9a35,{side:THREE.DoubleSide}),x+Math.cos(a)*.8,2.3+(i%3)*.15,z+Math.sin(a)*.8,1.9,.07,.65);l.rotation.set(0,-a,-.35)}}
 rings=[];for(let i=0;i<[4,8,12][q];i++){const r=mesh(scene,new THREE.RingGeometry(.8,1,24),new THREE.MeshBasicMaterial({color:0xdff6ff,transparent:true,opacity:0,depthWrite:false}),0,.08,0);r.rotation.x=-Math.PI/2;r.castShadow=false;r.life=0;rings.push(r)}};
let prevP={x:0,z:0},face=0;
const up0=update;update=dt=>{up0(dt);const moved=Math.hypot(pos.x-prevP.x,pos.z-prevP.z)>.01;prevP={x:pos.x,z:pos.z};
 const d=Math.atan2(Math.sin(player.rotation.y-face),Math.cos(player.rotation.y-face));face+=d*Math.min(1,dt*12);player.rotation.y=face;
 if((ringT-=dt)<=0&&moved&&jy<=0&&!onBund(pos.x,pos.z)){ringT=.22;const r=rings.find(r=>r.life<=0);if(r){r.life=1;r.position.set(pos.x,.08,pos.z)}}
 for(const r of rings){r.life-=dt*1.1;r.scale.setScalar(.25+(1-r.life)*1.1);r.material.opacity=Math.max(0,r.life)*.6}};
// ===== Toko bergambar =====
for(const[k,v,n]of[['outfit',0,'Kaos'],['outfit',1,'Rompi'],['outfit',2,'Baju Petani'],['outfit',3,'Jas Hujan'],['hat',0,'Tanpa Topi'],['hat',1,'Caping'],['hat',2,'Topi'],['shoes','#3a2a1c','Sepatu Cokelat'],['pants','#34435a','Celana Biru'],['acc',0,'Tanpa Aksesori'],['net',0,'Jaring Kayu']])SHOP.push([k,v,n,0]);
SHOP.push(['pants','#6b4f2f','Celana Cokelat',60],['pants','#1f1f24','Celana Hitam',80],['pants','#c9b27a','Celana Krem',80],['pants','#b83a57','Celana Merah',100]);
const TABS={outfit:'Baju & Kostum',pants:'Celana',hat:'Topi',shoes:'Sepatu',acc:'Aksesori',net:'Jaring'},thumbs={};
let tab='outfit',trial=null,pv,thumbR,spin=0,auto=true,pvChar,pvScene,pvCam;
const owned=i=>!i[3]||S.own.includes(i[0]+i[1]);
function dress(look){const real=S.c;S.c=look;const g=makeChar();S.c=real;g.net.visible=true;return g}
function drop3(g){g.traverse(n=>{n.geometry&&n.geometry.dispose();n.material&&n.material.dispose()})}
function studio(){const s=new THREE.Scene();s.add(new THREE.HemisphereLight(0xffffff,0x55442a,1));const l=new THREE.DirectionalLight(0xfff0d0,.9);l.position.set(2,4,3);s.add(l);return s}
function renderer(w,h){const r=new THREE.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});r.outputEncoding=THREE.sRGBEncoding;r.setSize(w,h);return r}
function thumb(i){const key=i[0]+i[1];if(thumbs[key])return thumbs[key];thumbR||=renderer(160,160);const s=studio(),g=dress({...DEF.c,pants:'#34435a',acc:0,net:0,[i[0]]:i[1]}),cam2=new THREE.PerspectiveCamera(30,1,.1,30),y={hat:1.75,shoes:.2,pants:.5,net:1}[i[0]]??1.1,z={hat:2,shoes:1.8,pants:2.6,net:5.5}[i[0]]??3.8;
 g.rotation.y=i[0]=='net'?-1:.35;s.add(g);cam2.position.set(0,y+.15,z);cam2.lookAt(0,y,0);thumbR.render(s,cam2);thumbs[key]=thumbR.domElement.toDataURL();drop3(g);return thumbs[key]}
function preview(){if(!pv){pv=renderer(240,300);pvScene=studio();pvCam=new THREE.PerspectiveCamera(32,.8,.1,30);pvCam.position.set(0,1.25,4.3);pvCam.lookAt(0,1,0);
  const e=pv.domElement;e.style.cssText='position:static;touch-action:none;background:#ffffff18;border-radius:12px;flex:none';let x=null;
  e.onpointerdown=ev=>{x=ev.clientX;auto=false;e.setPointerCapture(ev.pointerId)};e.onpointermove=ev=>{if(x!=null){spin+=(ev.clientX-x)*.015;x=ev.clientX}};e.onpointerup=e.onpointercancel=()=>x=null}
 if(pvChar){pvScene.remove(pvChar);drop3(pvChar)}pvChar=dress(trial);pvScene.add(pvChar);return pv.domElement}
(function turn(){requestAnimationFrame(turn);if(!pv||!pv.domElement.isConnected||!pv.domElement.closest('.screen.on'))return;if(auto)spin+=.008;pvChar.rotation.y=spin;pv.render(pvScene,pvCam)})();
function wear(i){if(!owned(i)){if(S.coin<i[3])return say('Koin kurang'),false;S.coin-=i[3];S.own.push(i[0]+i[1])}S.c[i[0]]=i[1];trial={...S.c,...trial,[i[0]]:i[1]};save();scene.remove(player);player=makeChar();scene.add(player);return true}
renderShop=el=>{trial||={...S.c};el.innerHTML=`<h2>Koin: ${S.coin}</h2>`;const add=(p,tag,cls,text,fn)=>{const e=document.createElement(tag);e.className=cls;if(text)e.textContent=text;if(fn)e.onclick=fn;p.append(e);return e},again=()=>renderShop(el);
 TYPES.forEach((t,i)=>{if(S.inv[i])btn(el,`Jual ${t.n} x${S.inv[i]}: +${t.p*S.inv[i]}`,()=>{S.coin+=t.p*S.inv[i];S.inv[i]=0;save();tone(880,.2,.3);again()})});
 const wrap=add(el,'div','shopw'),left=add(wrap,'div','shopl'),right=add(wrap,'div','shopr');left.append(preview());
 const views=add(left,'div','row');for(const[n,a]of[['Depan',0],['Samping',Math.PI/2],['Belakang',Math.PI]])btn(views,n,()=>{auto=false;spin=a});btn(views,'Reset',()=>{trial={...S.c};again()});
 const tabs=add(right,'div','row');for(const k in TABS)add(tabs,'button',k==tab?'sel':'',TABS[k],()=>{tab=k;again()});
 const grid=add(right,'div','cards');for(const i of SHOP.filter(i=>i[0]==tab)){const has=owned(i),on=S.c[i[0]]===i[1],c=add(grid,'div','card'+(trial[i[0]]===i[1]?' try':'')),im=add(c,'img','');im.src=thumb(i);im.alt=i[2];
  c.onclick=()=>{trial={...trial,[i[0]]:i[1]};again()};add(c,'b','',i[2]);add(c,'small','',has?'Dimiliki':i[3]+' koin');
  add(c,'button',on?'':'main',on?'Dipakai':has?'Pakai':'Beli',e=>{e.stopPropagation();wear(i);again()})}};
const qs=document.createElement('div');qs.className='row';['Rendah','Sedang','Tinggi'].forEach((n,i)=>btn(qs,'Grafis '+n,()=>{S.s.quality=i;save();resize();if(state=='menu')build();else say('Berlaku penuh pada permainan berikutnya')}));$('slist').prepend(qs);
const gi=[...$('slist').querySelectorAll?.('input')||[]][6];if(gi)gi.parentNode.style.display='none';
document.head?.insertAdjacentHTML('beforeend',`<style>#shop,#inv{background:var(--pn);justify-content:flex-start}.shopw{display:flex;gap:12px;flex-wrap:wrap;width:100%}.shopl{display:grid;gap:6px;justify-items:center;align-content:start}.shopr{flex:1;min-width:260px}
.cards{display:grid;grid-template-columns:repeat(auto-fill,minmax(110px,1fr));gap:8px;margin-top:8px}.card{display:grid;gap:3px;padding:6px;background:#ffffff14;border:2px solid transparent;border-radius:10px;text-align:center}.card.try{border-color:var(--ac)}.card img{width:100%;aspect-ratio:1}</style>`);
const sh1=show;show=id=>{trial=null;sh1(id)};
build();
