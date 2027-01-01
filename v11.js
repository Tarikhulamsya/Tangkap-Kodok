// Lapisan grafis V11: hanya visual, tidak mengubah gameplay atau data
const TX={};let riceMesh=null,waterN=null,envT=null,envArea=-1,slow=0,frames=0,lowStep=0;
const freshPlayer=!localStorage.getItem('sawah1');
if(freshPlayer){const m=navigator.deviceMemory||4,c=navigator.hardwareConcurrency||4,big=ren.capabilities&&ren.capabilities.maxTextureSize>=8192;
 S.s.quality=m<=3||c<=4?0:(m>=8&&c>=8&&big&&Math.min(screen.width,screen.height)>700?2:1)}
function canvasTex(key,size,draw,rep,srgb){if(!TX[key]){const c=document.createElement('canvas');c.width=c.height=size;draw(c.getContext('2d'),size);const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;if(rep)t.repeat.set(rep,rep);if(srgb)t.encoding=THREE.sRGBEncoding;TX[key]=t}return TX[key]}
const oval=(x,px,py,rx,ry,a,col)=>{x.fillStyle=col;x.beginPath();x.ellipse(px,py,rx,ry,a,0,7);x.fill()};
const leafTex=()=>canvasTex('leaf',256,(x,s)=>{for(let i=0;i<230;i++){const a=R(0,6.28),d=Math.sqrt(Math.random())*s*.42,px=s/2+Math.cos(a)*d,py=s/2+Math.sin(a)*d,g=R(70,150)|0,r=R(0,6);
 oval(x,px,py,R(9,17),R(4,7),r,`rgb(${g*.45|0},${g},${g*.3|0})`);x.strokeStyle='#ffffff30';x.beginPath();x.moveTo(px-Math.cos(r)*10,py-Math.sin(r)*10);x.lineTo(px+Math.cos(r)*10,py+Math.sin(r)*10);x.stroke()}},0,true);
const frondTex=()=>canvasTex('frond',256,(x,s)=>{x.strokeStyle='#7a8a2c';x.lineWidth=5;x.beginPath();x.moveTo(0,s/2);x.lineTo(s,s/2);x.stroke();
 for(let i=6;i<s;i+=8)for(const e of[-1,1]){const l=Math.sin(i/s*3)*105+12,g=R(100,145)|0;x.strokeStyle=`rgb(${g*.4|0},${g},35)`;x.lineWidth=R(4,6);x.beginPath();x.moveTo(i,s/2);x.quadraticCurveTo(i+15,s/2+e*l*.5,i+34,s/2+e*l);x.stroke()}},0,true);
const woodTex=()=>canvasTex('wood',256,(x,s)=>{x.fillStyle='#d8c3a0';x.fillRect(0,0,s,s);for(let i=0;i<220;i++){x.strokeStyle=`rgba(70,40,15,${R(.08,.4)})`;x.lineWidth=R(.5,3);const px=R(0,s);x.beginPath();x.moveTo(px,0);x.bezierCurveTo(px+R(-9,9),s*.3,px+R(-9,9),s*.6,px,s);x.stroke()}for(let i=0;i<7;i++)oval(x,R(0,s),R(0,s),R(3,7),R(8,16),0,'#4a2a1280')},0,true);
const thatchTex=()=>canvasTex('thatch',256,(x,s)=>{x.fillStyle='#8c7040';x.fillRect(0,0,s,s);for(let i=0;i<2400;i++){const px=R(0,s),py=R(0,s),v=R(70,190)|0;x.strokeStyle=`rgb(${v},${v*.78|0},${v*.4|0})`;x.beginPath();x.moveTo(px,py);x.lineTo(px+R(-3,3),py+R(12,30));x.stroke()}for(let y=0;y<s;y+=42){x.fillStyle='#2a1c0a70';x.fillRect(0,y,s,5)}},3,true);
// peta normal untuk riak air dan relief tanah
function normalTex(key,waves,amp,rep){return canvasTex(key,128,(x,s)=>{const w=[];for(let i=0;i<waves;i++)w.push([Math.round(R(1,7))*(i%2?1:-1),Math.round(R(1,7)),R(0,6.28)]);const img=x.createImageData(s,s);
 for(let j=0;j<s;j++)for(let i=0;i<s;i++){let dx=0,dy=0;for(const[a,b,p]of w){const c=Math.cos((a*i+b*j)*6.2832/s+p)*amp/waves;dx+=a*c;dy+=b*c}const l=Math.hypot(dx,dy,1),k=(j*s+i)*4;img.data.set([(-dx/l*.5+.5)*255,(-dy/l*.5+.5)*255,(1/l*.5+.5)*255,255],k)}x.putImageData(img,0,0)},rep)}
function ribbon(v,col,pts,width,c0,c1){for(let i=0;i<pts.length-1;i++){const t=i/(pts.length-1),u=(i+1)/(pts.length-1),[a,b]=[pts[i],pts[i+1]],nx=-(b[2]-a[2]),nz=b[0]-a[0],l=Math.hypot(nx,nz)||1,w=width*(1-t*.75),q=width*(1-u*.75);
 const P=(p,d)=>[p[0]+nx/l*d,p[1],p[2]+nz/l*d],C=k=>c0.map((c,n)=>c+(c1[n]-c)*k);for(const[p,k]of[[P(a,-w),t],[P(a,w),t],[P(b,q),u],[P(a,-w),t],[P(b,q),u],[P(b,-q),u]]){v.push(...p);col.push(...C(k))}}}
function riceGeo(){const v=[],c=[],ripe=S.area==1,lo=ripe?[.16,.2,.03]:[.04,.16,.015],hi=ripe?[.75,.52,.08]:[.3,.6,.07],n=[7,9,12][S.s.quality];
 for(let i=0;i<n;i++){const a=i*2.4,dx=Math.cos(a),dz=Math.sin(a),h=R(.45,.85),r=R(.18,.42);ribbon(v,c,[[dx*.03,0,dz*.03],[dx*r*.3,h*.6,dz*r*.3],[dx*r*.65,h*.92,dz*r*.65],[dx*r,h*R(.7,.95),dz*r]],.022,lo,hi);
  if(i%4==0){const pts=[[0,0,0],[dx*.06,h*.85,dz*.06],[dx*.17,h*.95,dz*.17],[dx*.26,h*.78,dz*.26]];ribbon(v,c,pts,.007,lo,hi);for(let j=0;j<5;j++){const x=dx*(.16+j*.024)+R(-.02,.02),z=dz*(.16+j*.024)+R(-.02,.02),y=h*(.96-j*.042);ribbon(v,c,[[x,y,z],[x+dx*.018,y-.055,z+dz*.018]],.014,[.55,.4,.05],[.85,.65,.15])}}}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(v,3));g.setAttribute('color',new THREE.Float32BufferAttribute(c,3));g.computeVertexNormals();return g}
function sky(){if(envArea==S.area)return envT;const A=AREAS[S.area],c=document.createElement('canvas');c.width=256;c.height=128;const x=c.getContext('2d'),hex=n=>'#'+n.toString(16).padStart(6,'0');
 x.fillStyle=hex(A.sky);x.fillRect(0,0,256,128);x.fillStyle=A.night?'#0c1c22':'#4a5a2a';x.fillRect(0,68,256,60);for(let i=0;i<40;i++)oval(x,R(0,256),R(5,55),R(8,30),R(3,8),0,A.night?'#ffffff12':'#ffffff45');oval(x,70,S.area==1?52:24,9,9,0,A.night?'#dfe8ff':'#fff6d0');
 const t=new THREE.CanvasTexture(c);t.mapping=THREE.EquirectangularReflectionMapping;t.encoding=THREE.sRGBEncoding;const p=new THREE.PMREMGenerator(ren);if(envT)envT.dispose();envT=p.fromEquirectangular(t).texture;p.dispose();t.dispose();envArea=S.area;return envT}
function foliage(tex,cards,geo){const m=M(0xffffff,{map:tex,alphaTest:.45,side:THREE.DoubleSide,roughness:.75});
 m.onBeforeCompile=s=>{s.uniforms.uT=wind;s.vertexShader='uniform float uT;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\ntransformed.x+=sin(uT*1.3+instanceMatrix[3].x+instanceMatrix[3].z)*.07*uv.x;')};
 const im=new THREE.InstancedMesh(geo,m,cards.length),d=new THREE.Object3D(),col=new THREE.Color();
 cards.forEach((c,i)=>{d.position.set(...c.p);d.rotation.set(...c.r);d.scale.set(c.s,c.s,c.s);d.updateMatrix();im.setMatrixAt(i,d.matrix);const k=R(.72,1.1);im.setColorAt(i,col.setRGB(k*R(.9,1.1),k,k*.85))});
 im.castShadow=S.s.quality>0;im.frustumCulled=false;scene.add(im)}
function frond(){const g=new THREE.PlaneGeometry(3.6,1.3,8,2),p=g.attributes.position;for(let i=0;i<p.count;i++){const u=(p.getX(i)+1.8)/3.6,w=p.getY(i);p.setXYZ(i,u*3.6,u*1.3-u*u*2.6-Math.abs(w)*.35,w)}g.computeVertexNormals();return g}
function upgradeScene(){const A=AREAS[S.area],q=S.s.quality,env=sky(),crowns=[],fronds=[],hide=[];riceMesh=null;
 const wet=A.rain;waterN=normalTex('ripple',7,.09,14);
 scene.traverse(o=>{const g=o.geometry,m=o.material;if(!g||!m)return;const p=g.parameters||{},hex=m.color&&m.color.getHex&&m.color.getHex();
  if(o.isInstancedMesh&&o.count>2000){riceMesh=o;g.dispose();o.geometry=riceGeo();m.color.set(0xffffff);m.vertexColors=true;m.roughness=wet?.45:.8;m.needsUpdate=true;return}
  if(g.type=='IcosahedronGeometry'&&!o.isInstancedMesh&&p.radius>=1.2){hide.push(o);const r=p.radius;for(let i=0;i<[14,24,36][q];i++){const a=R(0,6.28),e=Math.acos(R(-.7,1)),d=r*R(.45,.95);crowns.push({p:[o.position.x+Math.sin(e)*Math.cos(a)*d,o.position.y+Math.cos(e)*d*.75,o.position.z+Math.sin(e)*Math.sin(a)*d],r:[R(-.9,.9),R(0,6.28),R(-.9,.9)],s:r*R(.65,1)})}return}
  if(g.type=='ConeGeometry'&&p.height==3.4){hide.push(o);const j=fronds.length,a=j*.9;const top=o.position;fronds.push({p:[top.x-Math.cos(a)*1.4,top.y,top.z-Math.sin(a)*1.4],r:[0,-a,R(-.1,.2)],s:R(.85,1.15)});return}
  // air: pantulan langit dan riak
  if(m.transparent&&p.width>=72){m.envMap=env;m.envMapIntensity=1.3;m.normalMap=waterN;m.normalScale.set(.5,.5);m.roughness=.04;m.metalness=.85;m.opacity=p.height<5?.82:wet?.5:.38;m.color.set(A.night?0x35586a:0x6f8a78);m.needsUpdate=true;return}
  if(p.width==73&&p.height==73){m.normalMap=normalTex('mud',14,.14,18);m.normalScale.set(.9,.9);m.envMap=env;m.envMapIntensity=wet?.8:.25;m.roughness=wet?.2:.55;m.needsUpdate=true;return}
  if(m.map||o.isInstancedMesh)return;
  if([0x6b4a28,0x8b6338,0x96703f,0x855f35,0x8a6a42,0x7a5a35,0x7a5430,0x6e5231].includes(hex)){m.map=woodTex();m.bumpMap=m.map;m.bumpScale=.03;m.color.offsetHSL(0,0,.08);m.needsUpdate=true}
  else if(hex==0x9a7a3c||hex==0x7d6030){m.map=thatchTex();m.bumpMap=m.map;m.bumpScale=.1;m.color.set(0xffffff);m.needsUpdate=true}});
 hide.forEach(o=>o.visible=false);
 if(crowns.length)foliage(leafTex(),crowns,new THREE.PlaneGeometry(1.5,1.5));if(fronds.length)foliage(frondTex(),fronds,frond());
 // cahaya per area
 ren.toneMappingExposure=[1.05,1.08,1.05,1.35,1][S.area];if(A.night){scene.add(new THREE.HemisphereLight(0x7f9cff,0x26301c,.45));scene.fog.density=.018}
 if(S.area==1)scene.add(new THREE.HemisphereLight(0xffb070,0x30261a,.2));if(sun&&q==2){sun.shadow.radius=3}}
const v11b=build;build=()=>{v11b();try{upgradeScene()}catch(e){console.warn('Grafis V11 gagal:',e)}};
const v11u=update;update=dt=>{v11u(dt);if(S.manualQ||lowStep>2)return;slow+=dt;if(++frames<150)return;
 if(slow/frames>.038){lowStep++;if(lowStep==1)ren.setPixelRatio(1);else if(lowStep==2&&riceMesh)riceMesh.count=Math.floor(riceMesh.count*.6);else ren.shadowMap.enabled=false,sun.castShadow=false}slow=frames=0};
const v11c=camera;camera=(dt,t)=>{v11c(dt,t);if(waterN){waterN.offset.x=t*.015;waterN.offset.y=t*.022}};
$('slist').addEventListener('click',e=>{if(e.target.textContent.startsWith('Grafis ')){S.manualQ=1;save()}});
build();
