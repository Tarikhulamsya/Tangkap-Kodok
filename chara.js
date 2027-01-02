// V15: model karakter baru mengikuti gambar konsep (Chio, Najma, Abu, Salma, Caca)
const xM=(c,o={})=>M(c,{roughness:.8,side:THREE.DoubleSide,...o});
function xGrid(p,mat,nu,nv,fn,skip){const v=[],uv=[],ix=[],n=nu+1;for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){v.push(...fn(i/nu*6.2832,j/nv,i/nu));uv.push(i/nu,1-j/nv)}
 for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const a=j*n+i,q=[a,a+n,a+1,a+1,a+n,a+n+1];if(skip){const k=a*3,m=(a+n+1)*3;if(skip((v[k]+v[m])/2,(v[k+1]+v[m+1])/2,(v[k+2]+v[m+2])/2))continue}ix.push(...q)}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(v,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(ix);g.computeVertexNormals();return mesh(p,g,mat)}
// bentuk berputar dengan profil [y,rx,rz] dan lipatan kain
function xBody(p,mat,pro,fold=0,nf=9,gap=0){const s=pro.length-1;return xGrid(p,mat,40,s*5,(a,t)=>{const f=Math.min(s-1,Math.floor(t*s)),k=t*s-f,A=pro[f],B=pro[f+1],L=i=>A[i]+(B[i]-A[i])*k,w=1+fold*Math.sin(a*nf+t*5)*t+fold*.4*Math.sin(t*38+a*2);return[Math.sin(a)*L(1)*w,L(0),Math.cos(a)*L(2)*w]},gap?(x,y,z)=>z>0&&Math.abs(x)<gap:null)}
const xCap=(p,mat,len,r0,r1,fold=0)=>xBody(p,mat,[[.02,.001,.001],[0,r0*.8,r0*.8],[-len*.25,r0*1.04,r0*1.04],[-len*.7,(r0+r1)/2,(r0+r1)/2],[-len,r1,r1],[-len-r1*.6,.001,.001]],fold,5);
function xLock(p,mat,r,pts){const curve=new THREE.CatmullRomCurve3(pts.map(v=>new THREE.Vector3(...v))),g=new THREE.TubeGeometry(curve,14,r,7),q=g.attributes&&g.attributes.position;
 if(q&&curve.getPointAt)for(let i=0;i<=14;i++){const c=curve.getPointAt(i/14),k=1-.88*Math.pow(i/14,1.6);for(let j=0;j<8;j++){const n=i*8+j;q.setXYZ(n,c.x+(q.getX(n)-c.x)*k,c.y+(q.getY(n)-c.y)*k,c.z+(q.getZ(n)-c.z)*k)}}return mesh(p,g,mat)}
const xTex=(key,draw)=>canvasTex('x'+key,256,draw,0,true),xE=(x,px,py,rx,ry,col,a=0,b=7)=>{x.fillStyle=col;x.beginPath();x.ellipse(px,py,rx,ry,0,a,b);x.fill()};
const xEye=iris=>xTex('eye'+iris,x=>{xE(x,128,134,100,116,'#241008');xE(x,128,140,90,104,'#fff9f4');xE(x,128,146,74,90,iris);xE(x,128,146,45,60,'#0d0503');xE(x,128,204,40,18,'#d9975a66');xE(x,160,104,25,28,'#fff');xE(x,96,184,11,11,'#fff');x.strokeStyle='#1c0b05';x.lineWidth=20;x.lineCap='round';x.beginPath();x.ellipse(128,134,100,112,0,3.45,5.97);x.stroke()});
const xMouth=k=>xTex('m'+k,x=>{x.strokeStyle='#8a2f2a';x.lineWidth=13;x.lineCap='round';
 if(k==1){x.fillStyle='#7c1f22';x.beginPath();x.moveTo(50,92);x.quadraticCurveTo(128,112,206,92);x.quadraticCurveTo(195,205,128,205);x.quadraticCurveTo(61,205,50,92);x.fill();x.fillStyle='#fff';x.fillRect(70,99,116,24);xE(x,128,180,40,20,'#e8737a')}
 else if(k==2){xE(x,128,135,32,44,'#7c1f22');xE(x,128,160,20,15,'#e8737a')}else{x.beginPath();x.moveTo(70,k==3?135:112);x.quadraticCurveTo(128,k==3?128:170,186,k==3?135:112);x.stroke()}});
const xFlower=()=>xTex('flw',x=>{x.fillStyle='#3f6fbf';x.fillRect(0,0,256,256);for(let i=0;i<16;i++){const px=(i%4)*64+(i>>2&1)*32+16,py=(i>>2)*64+30;for(let j=0;j<5;j++)xE(x,px+Math.cos(j*1.26)*11,py+Math.sin(j*1.26)*11,9,9,'#fff');xE(x,px,py,6,6,'#ffc93f')}});
const xPlaid=()=>xTex('plaid',x=>{x.fillStyle='#b8252b';x.fillRect(0,0,256,256);for(let i=0;i<256;i+=42){x.fillStyle='#4a0a0e90';x.fillRect(i,0,15,256);x.fillRect(0,i,256,15);x.fillStyle='#ffffff70';x.fillRect(i+26,0,3,256);x.fillRect(0,i+26,256,3)}});
const xFrog=()=>xTex('frg',x=>{xE(x,128,150,82,66,'#52b043');for(const p of[80,176]){xE(x,p,88,34,34,'#52b043');xE(x,p,86,20,20,'#fff');xE(x,p,88,10,10,'#111')}x.strokeStyle='#184d12';x.lineWidth=9;x.beginPath();x.arc(128,140,40,.3,2.84);x.stroke()});
makeChar=()=>{const c=S.c,ch=c.char,o=c.outfit,job=JOBS.find(j=>j[0]==o),sig=o==0,girl=ch==1||ch==3||ch==4,fat=ch==2?1.38:1,g=new THREE.Group(),body=new THREE.Group(),torso=new THREE.Group(),head=new THREE.Group();
 g.add(body);body.add(torso);torso.position.y=.55;torso.add(head);head.position.y=.74;Object.assign(g,{torso,body,head,knees:[],elbows:[],limbs:[],sway:[],eyes:[],brows:[],ch});
 const sc=ch==4?0xe6dcea:ch==2?0xd9925f:0xf0b48a,skin=xM(sc,{emissive:ch==4?0x2a2438:0x3a170a,roughness:.65}),P=mesh,B=(r)=>ball(r,20);
 const col=job?job[3]:o==4?'#5fbf3a':o==5?'#e8edf2':sig?['#2f62c9','#f5c518','#f2f0ec','#ff78ad','#eeeaf6'][ch]:c.shirt,legC=job?job[4]:o==4||o==5?col:sig?['#23242a','#f0b48a','#6b4a30','#2b2c3a','#eeeaf6'][ch]:c.pants||'#34435a';
 const cloth=xM(col),inner=xM('#f6f4ef'),pants=ch==1&&sig?skin:xM(legC),long=!(sig&&(ch==0||ch==2)||o==0&&ch==2),hair=xM(ch==1?0x3a2418:0x17100d,{roughness:.42,metalness:.15,emissive:0x0c0605});
 // badan
 const chest=[[.43,.06,.055],[.4,.135,.1],[.32,.17,.125],[.18,.15*fat,.12*fat],[.06,.165*fat,.135*fat],[-.02,.16*fat,.125*fat]],wide=k=>chest.map(([y,x,z])=>[y,x*k,z*k]);
 const open=sig&&(ch==0||ch==1||ch==2);xBody(torso,open?inner:cloth,chest,.012);
 if(open)xBody(torso,ch==2?xM('#55703c'):cloth,wide(1.09),.025,11,.055*fat);
 if(open){for(const s of[-1,1]){xLock(torso,xM(ch==2?'#3f5429':'#ffffff'),.007,[[s*.062*fat,.4,.115],[s*.07*fat,.2,.15*fat],[s*.065*fat,0,.15*fat]]);P(torso,box(.07,.07,.018),ch==2?xM('#48602f'):cloth,s*.105*fat,.09,.14*fat)}}
 if(sig&&ch==0){P(torso,new THREE.PlaneGeometry(.1,.1),new THREE.MeshBasicMaterial({map:xFrog(),transparent:true}),0,.22,.135).castShadow=false}
 P(torso,cyl(.06,.07,.1,20),skin,0,.44,0);if(!sig||ch==3)P(torso,new THREE.TorusGeometry(.085,.022,10,28),cloth,0,.41,0).rotation.x=1.5708;
 if(ch==0&&sig)P(torso,B(.12),cloth,0,.34,-.12,1.15,.8,.55);
 if(ch==3&&sig){xBody(torso,xM('#f264a0'),[[.13,.07,.001],[.1,.1,.02],[-.01,.13,.015]]).position.z=.125;for(const s of[-1,1]){xLock(torso,inner,.008,[[s*.045,.4,.11],[s*.06,.29,.16],[s*.05,.2,.16]]);P(torso,B(.016),inner,s*.05,.19,.16)}}
 if(ch==2){const pl=xM('#ffffff',{map:xPlaid()});P(torso,new THREE.TorusGeometry(.13,.062,14,36),pl,0,.42,.01,1,1,1).rotation.x=1.45;xBody(torso,pl,[[.4,.055,.028],[.22,.06,.025],[.07,.07,.022]],.05,4).position.set(.085,0,.2)}
 // kaki dan sepatu
 const shoeA=sig?['#2458c8','#f58fb8','#c62a2e','#f58fb8',0][ch]:c.shoes;
 for(const s of[1,-1]){const hip=new THREE.Group(),knee=new THREE.Group(),sh=new THREE.Group(),el=new THREE.Group();body.add(hip);hip.add(knee);torso.add(sh);sh.add(el);
  hip.position.set(s*.09*fat,.55,0);knee.position.y=-.24;sh.position.set(s*(.17*fat+.015),.33,0);el.position.y=-.18;
  const lw=fat*(ch==3?.88:1),bare=!long;xCap(hip,pants,.23,.082*lw,.066*lw,.03);xCap(knee,bare?skin:pants,.2,.06*lw,.043*lw,bare?0:.02);
  if(ch==4&&sig){P(knee,B(.07),skin,0,-.26,.04,.85,.5,1.5)}else{const m=xM(job?job[5]:shoeA||'#eee'),white=xM('#f7f5f0');P(knee,B(.09),m,0,-.225,.035,1,.8,1.45);P(knee,B(.07),white,0,-.235,.115,1.05,.7,1);P(knee,B(.095),white,0,-.272,.04,1.05,.28,1.55);P(knee,cyl(.06,.068,.07,20),white,0,-.18,0);for(let i=0;i<3;i++)P(knee,box(.07,.012,.012),white,0,-.16-i*.022,.1+i*.035)}
  const arm=ch==2&&sig?inner:cloth,short=ch==2&&sig;xCap(sh,arm,.18,.068*fat,.052*fat,.035);xCap(el,short?skin:arm,.16,.05*fat,.036*fat,short?0:.04);if(!short)P(el,new THREE.TorusGeometry(.038,.013,8,20),cloth,0,-.16,0).rotation.x=1.5708;
  P(el,B(.046),skin,0,-.205,0,1,1.15,.72);for(let i=0;i<3;i++)xLock(el,skin,.015,[[(i-1)*.025,-.22,.008],[(i-1)*.03,-.26,.014],[(i-1)*.03,-.28,.03]]);xLock(el,skin,.017,[[-s*.03,-.2,.012],[-s*.055,-.23,.03],[-s*.052,-.25,.045]]);
  g.limbs.push(hip,sh);g.knees.push(knee);g.elbows.push(el)}
 xBody(body,xM(ch==1&&sig?'#3f6fbf':legC),[[.64,.15*fat,.118*fat],[.56,.165*fat,.128*fat],[.49,.12*fat,.09*fat]]);
 if(sig&&ch==1)xBody(body,xM('#ffffff',{map:xFlower()}),[[.63,.155,.122],[.5,.2,.165],[.3,.25,.21],[.12,.3,.25]],.07,11);
 if(sig&&ch==4)xBody(torso,cloth,[[.18,.15,.12],[.02,.18,.15],[-.2,.25,.21],[-.44,.34,.3]],.1,12);
 if(sig&&(ch==0||ch==2))for(const s of[-1,1])P(g.limbs[s>0?0:2],box(.045,.1,.09),pants,s*.075*fat,-.15,0);
 // kepala: pipi dan dagu dibentuk
 const R0=.31,wx=ny=>ny<0?1-(ch==2?.04:.2)*ny*ny+(ch==2?.2:.07)*Math.exp(-Math.pow((ny+.35)/.3,2)):1,surf=(x,y)=>{const ny=y/(R0*.95),nx=x/(R0*wx(ny));return R0*.93*Math.sqrt(Math.max(.02,1-nx*nx-ny*ny))};
 xGrid(head,skin,48,32,(a,t)=>{const ny=Math.cos(t*Math.PI),r=Math.sin(t*Math.PI);return[Math.sin(a)*r*R0*wx(ny),ny*R0*.95,Math.cos(a)*r*R0*.93]});
 const decal=(x,y,w,h,map)=>{const geo=new THREE.PlaneGeometry(w,h,8,8),q=geo.attributes.position,z=surf(x,y);if(q.getX)for(let i=0;i<q.count;i++)q.setZ(i,surf(x+q.getX(i),y+q.getY(i))-z);const m=P(head,geo,new THREE.MeshBasicMaterial({map,transparent:true,depthWrite:false}),x,y,z+.007);m.castShadow=m.receiveShadow=false;return m};
 const iris=ch==4?'#4a1822':ch==1?'#7a4520':'#5a2f16';
 for(const s of[-1,1]){g.eyes.push(decal(s*.105,-.015,.115,.135,xEye(iris)));
  const br=xLock(head,hair,.011,[[-.05,0,-.004],[0,.018,.006],[.05,.004,-.006]]);br.position.set(s*.112,.083,surf(s*.112,.083)+.006);br.rotation.y=s*.38;g.brows.push(br);
  decal(s*.18,-.1,.1,.065,xTex('blush'+ch,x=>{for(let i=8;i;i--)xE(x,128,128,i*15,i*15,ch==4?'#a2628a14':'#f0606018')}));
  if(ch!=1&&ch!=3){P(head,B(.062),skin,s*R0*.99,-.03,-.01,.45,1,.75);P(head,B(.03),xM(0xd8876a),s*(R0+.018),-.035,.005,.35,1,.7)}}
 P(head,B(.032),skin,0,-.075,surf(0,-.075)-.002,1,.8,.85);g.mouth=decal(0,-.155,.14,.1,xMouth(0));
 // rambut, hijab, hoodie
 const hood=(m,rx,face)=>xGrid(head,m,56,36,(a,t)=>{const y=Math.cos(t*2.5),r=Math.sin(t*2.5),w=1+.025*Math.sin(a*7+t*9);return[Math.sin(a)*r*rx*w,y*rx*.98+.02,Math.cos(a)*r*rx*.96*w-.012]},(x,y,z)=>z>0&&(x*x)/(face*face)+Math.pow((y+.04)/.27,2)<1);
 const scalp=()=>xGrid(head,hair,48,18,(a,t)=>{const th=t*(Math.cos(a)>.35?.95:2.05),w=1+.02*Math.sin(a*23);return[Math.sin(a)*Math.sin(th)*.335*w,Math.cos(th)*.33+.012,Math.cos(a)*Math.sin(th)*.322*w-.008]});
 const bangs=(n,low,sweep)=>{for(let i=0;i<n;i++){const u=i/(n-1)-.5;xLock(head,hair,.042,[[u*.22-sweep*.06,.33,.07],[u*.42,.26,.24],[u*.5+sweep*.05,low+Math.abs(u)*.02+(i%2)*.025,surf(u*.5,low)+.028]])}};
 if(ch==1){const h=xM(o==0?'#e8dcc8':col,{roughness:.9});hood(h,.355,.245);P(head,new THREE.TorusGeometry(.25,.022,10,44),h,0,-.035,.235,.98,1.08,1);xBody(torso,h,[[.56,.12,.11],[.45,.18,.15],[.34,.22,.18],[.24,.17,.17]],.08,9);xLock(head,hair,.02,[[-.2,.13,.25],[0,.215,.29],[.2,.13,.25]])}
 else{scalp();
  if(ch==0){bangs(9,.14,1);for(let i=0;i<22;i++){const a=i*2.4,r=.1+(i%5)*.045,x=Math.sin(a)*r,z=Math.cos(a)*r*.9-.03,y=Math.sqrt(.115-r*r)+.005;xLock(head,hair,.048,[[x*.7,y-.04,z*.7],[x,y+.04,z],[x*1.35+.04,y+(i%3)*.025,z*1.3+.03]])}}
  if(ch==2)for(let i=0;i<90;i++){const y=1-i/89*.8,r=Math.sqrt(1-y*y),a=i*2.4,x=Math.sin(a)*r*.33,z=Math.cos(a)*r*.32;if(z>.16&&y<.75)continue;const k=P(head,new THREE.TorusGeometry(.036,.018,7,12,4.8),hair,x,y*.33+.015,z);k.rotation.set(i*1.7,a,i*.9)}
  if(ch==3){bangs(11,.115,0);for(const s of[-1,1])for(let i=0;i<4;i++)xLock(head,hair,.04,[[s*.27,.12,.08-i*.05],[s*.31,-.14,.14-i*.06],[s*(.2+i*.03),-.44,.16-i*.07]])}
  if(ch==4){bangs(6,.06,-1);for(let i=0;i<30;i++){const a=1.05+i/29*4.18,x=Math.sin(a),z=Math.cos(a),lock=new THREE.Group();head.add(lock);xLock(lock,hair,.052,[[x*.14,.31,z*.14],[x*.33,.09,z*.31],[x*(.35+(i%3)*.04),-.35,z*.31-.04],[x*(.33+(i%4)*.05),-.74-(i%5)*.06,z*.27-.04]]);g.sway.push(lock)}}}
 if(ch==3){const h=sig?cloth:xM('#ff78ad');if(!c.hat&&!job){hood(h,.39,.265);P(head,new THREE.TorusGeometry(.272,.032,10,44),h,0,-.03,.235,1,1.04,1)}
  for(const s of[-1,1]){const ear=(r,hh,m,z)=>{const e=P(head,new THREE.ConeGeometry(r,hh,24),m,s*.25,.4,z,1,1,.55);e.rotation.z=-s*.5};ear(.105,.2,h,0);ear(.062,.13,xM('#ffd3e4'),.045)}}
 if(sig&&(ch==1||ch==3)){const bag=xM(ch==1?'#f07a8c':'#ffd9e8');xLock(torso,bag,.012,[[.15,.41,.05],[.01,.24,.17],[-.17,.08,.1]]);P(torso,B(.085),bag,-.19,.03,.09,1,.85,.55);
  if(ch==1)for(let i=0;i<5;i++)P(torso,B(.018),inner,-.19+Math.cos(i*1.26)*.028,.03+Math.sin(i*1.26)*.028,.14);else for(const s of[-1,1]){P(torso,new THREE.ConeGeometry(.028,.05,12),bag,-.19+s*.05,.105,.09);P(torso,B(.009),xM('#3a2030'),-.19+s*.025,.04,.14)}}
 if(ch==4)g.wisps=[0,1,2,3].map(()=>P(torso,ball(.028,12),new THREE.MeshBasicMaterial({color:0x9ff7e8,transparent:true,opacity:.7,blending:THREE.AdditiveBlending}),0,0,0));
 // kostum
 if(!sig&&!job){const white=xM('#f4f1ea');P(torso,box(.014,.34,.012),white,0,.18,.15*fat);for(let i=0;i<4;i++)P(torso,B(.014),xM('#d8b45a',{metalness:.6}),.028,.32-i*.085,.146*fat);for(const s of[-1,1]){const k=P(torso,box(.08,.035,.02),white,s*.045,.39,.125*fat);k.rotation.z=s*.6;P(torso,box(.075,.07,.015),cloth,s*.09*fat,.08,.148*fat)}}
 if(o==1)xBody(torso,xM('#8a7a45'),wide(1.14),.02,9,.05);if(o==2)for(let i=-3;i<4;i++)xLock(torso,xM('#3b2a1a'),.005,[[i*.035,.38,.12],[i*.043*fat,.2,.155*fat],[i*.04*fat,0,.16*fat]]);
 if(o==3)xBody(torso,xM(col,{roughness:.2}),[[.42,.14,.11],[.25,.2*fat,.16*fat],[-.18,.27*fat,.23*fat]],.06);
 if(o==4)for(const s of[-1,1]){P(head,B(.095),cloth,s*.16,.34,0);P(head,B(.045),xM('#111'),s*.16,.36,.075)}
 if(o==5){P(head,ball(.47,32),xM(0x9fdcff,{transparent:true,opacity:.18,depthWrite:false}),0,.03,0);P(torso,box(.24,.3,.13),xM('#8892a0'),0,.22,-.2);P(torso,box(.14,.09,.03),white0(),0,.24,.15*fat)}
 if(o==6)xBody(torso,xM('#d9232f'),[[.4,.15,.01],[.05,.24,.03],[-.35,.3,.04]],.15,8).position.z=-.17;
 if(job)dressJob(g,job[0]);
 const h=job?0:c.hat,top=.25+(ch==1||ch==3?.04:0);if(h==1){P(head,new THREE.ConeGeometry(.56,.26,40),xM(c.hatc,{map:anyam()}),0,top+.11,0)}
 if(h>1){const m=xM(['','','#2f62c9','#4fc23a','#4b2c83','#4fae35','#ffb000'][h]);xGrid(head,m,36,12,(a,t)=>[Math.sin(a)*Math.sin(t*1.25)*.38,Math.cos(t*1.25)*.34+.05,Math.cos(a)*Math.sin(t*1.25)*.37]);
  if(h==2)P(head,B(.17),m,0,.17,.35,1.2,.12,1);if(h==3)for(let i=0;i<8;i++)P(head,new THREE.ConeGeometry(.06,.18,5),m,Math.cos(i*.785)*.2,.38,Math.sin(i*.785)*.2);if(h==4){P(head,cyl(.46,.46,.025,36),m,0,.25,0);P(head,new THREE.ConeGeometry(.24,.5,28),m,0,.6,0)}if(h==5)for(const s of[-1,1])P(head,B(.085),xM('#fff'),s*.16,.4,.1)}
 if(c.acc==1)for(const s of[-1,1])P(head,new THREE.TorusGeometry(.078,.008,8,30),xM('#1a1a1a'),s*.108,-.015,surf(s*.108,0)+.035);
 if(c.acc==2)for(const s of[-1,1])P(torso,B(.25),xM(0xbff3ff,{transparent:true,opacity:.55}),s*.27,.3,-.23,.9,1.2,.08).rotation.z=-s*.6;
 if(c.bag&&!sig){P(torso,B(.14),xM(c.bagc),0,.2,-.18,1,1.1,.6)}
 const N=NETS[c.net],net=new THREE.Group();g.elbows[1].add(net);net.position.y=-.22;P(net,cyl(.016,.018,.8,10),xM(0x8a5a2b),0,0,.28).rotation.x=1.5708;const hd=new THREE.Group();net.add(hd);hd.position.z=.8;hd.scale.setScalar(N.s);
 P(hd,new THREE.TorusGeometry(.19,.018,8,28),xM(N.c),0,0,0).rotation.x=1.5708;P(hd,new THREE.ConeGeometry(.18,.3,16,4,true),new THREE.MeshBasicMaterial({color:N.c,wireframe:true}),0,-.15,0).rotation.x=3.14159;g.net=net;return g};
const white0=()=>xM('#ffffff');
function xFace(g,t,mood){if(!g.eyes)return;const phase=(t+g.ch*.9)%3.8,blink=phase<.13||(mood==1&&g.ch==3);g.eyes.forEach((e,i)=>e.scale.y=blink&&(g.ch!=3||phase<.13||i)?.08:1);
 const k=mood==1?1:mood==2?2:mood==3?3:(t%9>6.5&&g.ch!=4?1:0);if(g.mk!==k){g.mk=k;g.mouth.material.map=xMouth(k)}
 g.brows.forEach((b,i)=>{b.position.y=.083+(mood==2?.028:mood==1?.012:0);b.rotation.z=mood==3?(i?.2:-.2):0});
 g.torso.scale.y=1+Math.sin(t*2.2)*.008;if(g.ch==4){g.torso.position.y=.55+Math.sin(t*2)*.025}}
const cm15=camera;camera=(dt,t)=>{cm15(dt,t);const menu=state=='menu',mood=g=>g.cheer>0?1:king&&Math.hypot(king.position.x-g.position.x,king.position.z-g.position.z)<12?2:0;
 xFace(player,t,menu?0:swing>0?3:mood(player));
 if(menu){player.net.visible=false;const[,a,,b]=player.limbs;a.rotation.set(0,0,.2+Math.sin(t*1.6)*.03);b.rotation.set(0,0,-.2-Math.sin(t*1.6)*.03);player.head.rotation.z=Math.sin(t*.9)*.05;
  player.rotation.y=Math.sin(t*.5)*.55;const p=innerHeight>innerWidth;cam.position.set(6,1.65,p?13:12.4);cam.lookAt(6,p?.65:.82,9)}
 for(const i in others)others[i].g&&xFace(others[i].g,t,mood(others[i].g))};
build();
