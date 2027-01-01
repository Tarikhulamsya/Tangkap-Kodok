const CHARS=['Chio','Najma','Abu','Salma','Caca'];
// kostum profesi: [id,nama,harga,baju,celana,sepatu]; 5 = Astronot yang sudah ada
const JOBS=[[7,'Pemadam',450,'#b3261e','#8f1d17','#181818'],[8,'Polisi',400,'#7a5c3e','#4b3827','#111111'],[9,'Tentara',400,'#55683a','#46552f','#2b2418'],[10,'Petani',200,'#3f6d8a','#5b4a33','#2a2a22'],[11,'Dokter',350,'#f4f6f8','#3c4a5c','#222222'],[12,'Pekerja',300,'#3b5f8f','#3a4254','#8a5a22'],[13,'Nelayan',250,'#2f7f86','#294b59','#d8b21a']];
for(const j of JOBS)SHOP.push(['outfit',j[0],j[1],j[2]]);
const add=(p,g,m,x,y,z,...s)=>mesh(p,g,m,x,y,z,...s),lathe=a=>new THREE.LatheGeometry(a.map(v=>new THREE.Vector2(...v)),24),tube=(p,m,r,pts)=>add(p,new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(v=>new THREE.Vector3(...v))),14,r,8),m,0,0,0),half=(r,th)=>new THREE.SphereGeometry(r,24,12,0,6.2832,0,th);
function recolor(g,from,to){g.traverse(o=>{const c=o.material&&o.material.color;if(c&&c.getHex&&from.includes(c.getHex()))c.set(to)})}
const mk14=makeChar;makeChar=()=>{const real=S.c,ch=real.char,job=JOBS.find(j=>j[0]==real.outfit),plain=real.outfit==0,c={...real,char:ch==0||ch==2?0:1};
 if(job)Object.assign(c,{outfit:99,hat:0,shirt:job[3],pants:job[4],shoes:job[5]});
 else if(ch==3&&plain)Object.assign(c,{outfit:99,shirt:'#ff7fb4',pants:'#7a4a78',shoes:'#fff0f6'});
 else if(ch==4&&plain)Object.assign(c,{outfit:99,shirt:'#ece8f6',pants:'#cfc8e4',shoes:'#6a5a80'});
 S.c=c;const g=mk14();S.c=real;const t=g.torso,h=g.head,P=add;g.sway=[];
 if(ch>2)h.children.forEach(o=>{if(o.type=='Group')o.visible=false});
 if(ch==2){t.scale.set(1.3,1,1.4);h.scale.set(1.1,1,1.04);P(t,ball(.17,24),c.shirt,0,.12,.05,1.15,1,.95);for(const x of[-.2,.2])P(h,ball(.1),0xf2bd98,x,-.1,.2,1,.85,.7);
  for(let i=0;i<16;i++){const a=i*2.4,r=.05+i*.012;P(h,ball(.075,10),0x191411,Math.cos(a)*r,.33-r*.35,Math.sin(a)*r-.03)}
  P(t,new THREE.TorusGeometry(.1,.035,10,20),0xd9362c,0,.4,0).rotation.x=1.5708;P(t,new THREE.ConeGeometry(.08,.14,4),0xd9362c,0,.31,.16).rotation.x=3.14;
  g.limbs[0].scale.set(1.3,1,1.3);g.limbs[2].scale.set(1.3,1,1.3)}
 if(ch==3){const pink=M(job?job[3]:'#ff7fb4',{side:THREE.DoubleSide});if(!job&&!real.hat){P(h,new THREE.SphereGeometry(.4,32,20,2.25,4.93,0,2.3),pink,0,.02,-.02);P(h,new THREE.TorusGeometry(.33,.03,10,32),0xffd0e2,0,-.01,.17)}
  for(const s of[-1,1]){const e=P(h,new THREE.ConeGeometry(.11,.2,20),0xff7fb4,s*.23,.42,-.02);e.rotation.z=-s*.45;P(h,new THREE.ConeGeometry(.06,.13,16),0xffd0e2,s*.232,.41,.05).rotation.z=-s*.45}
  if(plain){for(const x of[-.05,.05]){tube(t,0xfff4f8,.009,[[x,.38,.13],[x*1.3,.27,.165],[x*1.2,.17,.17]]);P(t,ball(.022,10),0xfff4f8,x*1.2,.16,.17)}
   P(t,lathe([[.12,0],[.1,.09],[.07,.1]]),0xff65a3,0,.04,.1,1,1,.55);for(const x of[-.035,.035])P(t,ball(.012,8),0x5a2a44,x,.11,.165)}}
 if(ch==4){recolor(g,[0xf2bd98],0xdcd3ec);recolor(g,[0x9a6a45,0xa9774f,0xb8845a],0x16121f);
  for(let i=0;i<22;i++){const a=1.2+i/21*3.9,x=Math.sin(a)*.3,z=Math.cos(a)*.28,s=new THREE.Group();s.position.set(0,.05,0);h.add(s);tube(s,0x16121f,.04,[[x*.6,.27,z*.6],[x*1.1,.02,z*1.1],[x*1.25,-.4,z*1.15-.04],[x*(1+(i%3)*.15),-.75-(i%4)*.08,z*1.1-.05]]);g.sway.push(s)}
  if(plain)P(t,lathe([[.34,-.46],[.24,-.2],[.18,.05],[.15,.3]]),M('#ece8f6',{side:THREE.DoubleSide}),0,0,0,1,1,.85);
  g.wisps=[0,1,2].map(()=>P(t,ball(.035,10),new THREE.MeshBasicMaterial({color:0x9ff7e8,transparent:true,opacity:.75}),0,0,0))}
 if(job)dressJob(g,job[0]);if(real.outfit==5){P(t,box(.17,.11,.05),0xffffff,0,.24,.17);[0xd33,0x3b7,0x36c].forEach((k,i)=>P(t,ball(.018,8),k,-.05+i*.05,.24,.2));P(t,new THREE.TorusGeometry(.14,.03,10,24),0xc9ced6,0,.42,0).rotation.x=1.5708}
 return g};
function dressJob(g,id){const t=g.torso,h=g.head,P=add,gold=M(0xffd23f,{metalness:.8,roughness:.3}),front=(w,hh,col,x,y,z=.165)=>P(t,box(w,hh,.018),col,x,y,z);
 const helm=col=>{P(h,half(.38,1.35),col,0,.05,0);P(h,new THREE.TorusGeometry(.375,.028,10,32),col,0,.13,0).rotation.x=1.5708},belt=col=>{P(t,cyl(.2,.2,.07,24),col,0,.04,0,1,1,.84);front(.08,.06,gold,0,.04,.172)};
 const vest=col=>P(t,cyl(.175,.21,.3,24,),col,0,.2,0,1,1,.86);
 for(const k of g.knees)P(k,cyl(.085,.08,.14,16),M(JOBS.find(j=>j[0]==id)[5],{roughness:.4}),0,-.17,0);
 if(id==7){helm(0xd7261d);P(h,box(.14,.12,.03),gold,0,.2,.35);for(const y of[.09,.23])P(t,cyl(.19,.2,.03,24),M(0xdfff4f,{emissive:0x556600}),0,y,0,1,1,.86);belt(0x222222);P(t,cyl(.075,.075,.3,16),0xb8bcc2,0,.2,-.24)}
 if(id==8){P(h,cyl(.3,.34,.13,28),0x4b3827,0,.31,0);P(h,cyl(.38,.34,.04,28),0x5a4430,0,.39,0);P(h,ball(.2),0x111111,0,.25,.25,1.2,.14,.9);P(h,ball(.045),gold,0,.32,.335,1,1,.4);belt(0x1a1a1a);front(.06,.07,gold,-.08,.29);for(const s of[-1,1]){front(.08,.07,0x6a4f36,s*.08,.21,.17);P(t,box(.11,.03,.09),gold,s*.17,.38,0)}P(t,box(.07,.11,.07),0x111111,.2,.03,.04)}
 if(id==9){helm(0x4c5c30);for(let i=0;i<14;i++){const a=i*2.4,y=.1+(i%5)*.055;P(t,ball(.04,8),i%2?0x2f3b1e:0x8a7a4a,Math.sin(a)*.17,y,Math.cos(a)*.14,1,.7,.35);P(h,ball(.06,8),i%2?0x2f3b1e:0x8a7a4a,Math.sin(a)*.29,.26+(i%3)*.04,Math.cos(a)*.29,1,.5,1)}vest(0x3d4a28);for(const x of[-.09,0,.09])front(.07,.09,0x6b6a3c,x,.12,.188);belt(0x2b2418)}
 if(id==10){P(h,new THREE.ConeGeometry(.56,.27,36),0xd8b45a,0,.35,0);P(h,new THREE.TorusGeometry(.3,.012,8,32),0x8a5a2b,0,.34,0).rotation.x=1.5708;front(.2,.18,0x5b4a33,0,.15);for(const x of[-.08,.08])front(.035,.2,0x5b4a33,x,.31,.14);tube(t,0xc4412f,.03,[[-.12,.4,.06],[0,.33,.17],[.12,.4,.06]])}
 if(id==11){vest(0xffffff);P(t,cyl(.22,.25,.24,24),0xffffff,0,-.03,0,1,1,.86);front(.07,.3,0x8fc7d8,0,.21,.186);tube(t,0x222831,.012,[[-.07,.4,.1],[-.1,.25,.19],[0,.14,.2],[.1,.25,.19],[.07,.4,.1]]);P(t,cyl(.035,.035,.02,16),M(0xcfd5dc,{metalness:.9}),0,.13,.205).rotation.x=1.5708;P(h,new THREE.TorusGeometry(.31,.015,8,32),0x555b66,0,.17,0).rotation.x=1.3;P(h,cyl(.07,.07,.02,20),M(0xdfe6ee,{metalness:.9}),0,.24,.31).rotation.x=1.5708}
 if(id==12){helm(0xffc400);P(h,box(.06,.05,.6),0xffc400,0,.42,0);vest(0xff6a13);for(const y of[.1,.2])P(t,cyl(.205,.21,.025,24),M(0xeeeeee,{metalness:.6}),0,y,0,1,1,.87);belt(0x6b4a28);for(const x of[-.19,.19])P(t,box(.09,.12,.07),0x8a5a2b,x,0,.06);P(t,cyl(.014,.014,.22,8),0xaab0b8,.23,.02,.08)}
 if(id==13){P(h,half(.36,1.2),0x2f7f86,0,.07,0);P(h,cyl(.47,.47,.025,32),0x3b939a,0,.2,0);vest(0x8a7a52);for(const x of[-.1,.1])front(.08,.08,0x6f6140,x,.14,.188);for(let i=0;i<5;i++)P(t,new THREE.TorusGeometry(.035,.005,6,12),0xe8e2cc,.22,.05+i*.035,-.08);P(t,cyl(.1,.07,.16,14),0xb08a4a,-.25,.03,-.08)}}
// ===== hewan: posisi mengikuti jam bersama sehingga sama di semua pemain =====
const cowTex=()=>canvasTex('cow',256,x=>{x.fillStyle='#f3efe6';x.fillRect(0,0,256,256);for(let i=0;i<16;i++)oval(x,R(0,256),R(0,256),R(14,40),R(10,28),R(0,3),'#2b221d')},0,true);
function beast(cow){const g=new THREE.Group(),coat=cow?M(0xffffff,{map:cowTex(),roughness:.9}):M(0xd9c6a3,{roughness:1}),dark=cow?0x2b221d:0x6b543a,P=add;g.legs=[];
 P(g,lathe([[0,-.55],[.22,-.5],[.33,-.25],[.3,.1],[.34,.35],[.2,.52],[0,.56]]),coat,0,.72,0).rotation.x=1.5708;
 const neck=P(g,cyl(.13,.2,.42,16),coat,0,.9,.5);neck.rotation.x=.75;const hd=new THREE.Group();hd.position.set(0,1.08,.68);g.add(hd);g.hd=hd;
 P(hd,ball(.18,20),coat,0,0,0,1,1,1.15);P(hd,ball(.12,16),cow?0xe8a39a:0xc2a47c,0,-.06,.19,1.15,.85,1);
 for(const s of[-1,1]){P(hd,ball(.035,10),0xffffff,s*.11,.05,.15);P(hd,ball(.022,8),0x120a06,s*.12,.05,.178);P(hd,ball(.016,8),0x3a1c16,s*.05,-.05,.305);P(hd,ball(.09,12),dark,s*.23,.03,-.02,1,.35,.6).rotation.z=-s*.3;
  tube(hd,0xe9dfc4,cow?.035:.028,cow?[[s*.1,.14,0],[s*.24,.2,.02],[s*.27,.33,.08]]:[[s*.07,.15,0],[s*.13,.3,-.1],[s*.17,.25,-.24]]);
  for(const z of[-.33,.33]){const l=new THREE.Group();l.position.set(s*.2,.6,z);g.add(l);P(l,cyl(.085,.055,.52,12),coat,0,-.26,0);P(l,cyl(.065,.075,.09,12),0x241a14,0,-.55,0);g.legs.push(l)}}
 tube(g,dark,.025,cow?[[0,.9,-.52],[0,.65,-.7],[0,.3,-.66]]:[[0,.85,-.52],[0,1,-.64]]);
 if(cow){P(g,ball(.15,16),0xe8a39a,0,.43,-.18,1,.65,1.2);P(g,ball(.07),0xffc93f,0,.78,.6)}else P(hd,new THREE.ConeGeometry(.05,.17,8),0xefe6d2,0,-.2,.14).rotation.x=3.14;
 g.scale.setScalar(cow?1.35:.95);return g}
let herd=[],bits=[],prevTotal=0,push=null,cool=3,mount=null,splash=0;
const netTime=()=>(Date.now()+(typeof offset=='number'?offset:0))/1000;
const path=(a,t)=>{const p=t*a.v+a.f;return[a.cx+Math.sin(p)*a.rx,a.cz+Math.sin(p*1.7+a.f)*a.rz]};
const a14=build;build=()=>{a14();bits=[];mount=null;herd=[];S.c.ride=0;const q=S.s.quality,seed=S.area*1.7;
 for(let i=0;i<[3,4,5][q];i++){const cow=i%2==1,a={cow,g:beast(cow),cx:[-18,18,-16,20,0][i],cz:[-18,-16,18,18,-26][i],rx:9+i,rz:7,v:cow?.07:.11,f:seed+i*2.1,mode:0};const[x,z]=path(a,netTime());a.g.position.set(x,0,z);scene.add(a.g);herd.push(a)}};
function burst(x,y,z,color,n,up){if(S.s.quality==0)n=Math.ceil(n/2);const m=new THREE.MeshBasicMaterial({color,transparent:true});for(let i=0;i<n;i++){const o=new THREE.Mesh(ball(.05,6),m);o.position.set(x,y,z);o.v=[R(-2,2),R(1,up),R(-2,2)];o.life=.8;scene.add(o);bits.push(o)}}
function tryMount(){const frogNear=frogs.some(f=>Math.hypot(f.position.x-pos.x,f.position.z-pos.z)<2.6),a=herd.find(a=>!a.cow&&Math.hypot(a.g.position.x-pos.x,a.g.position.z-pos.z)<2);
 if(!S.c.ride&&a&&!frogNear){mount=a;S.c.ride=1;tone(520,.3,.3,'sawtooth',430);say('Naik kambing! Tangkap kodok untuk turun (atau tekan X)');return true}return false}
const g14=grab;grab=()=>{if(!tryMount())g14()};
const act14=act;act=k=>{if(k=='KeyX'&&S.c.ride){S.c.ride=0;return say('Turun dari kambing')}act14(k)};
function ridePose(g){const[a,,b]=g.limbs;a.rotation.set(-1.25,0,.55);b.rotation.set(-1.25,0,-.55);g.knees.forEach(k=>k.rotation.x=1.3);g.body.position.y=.42}
function alive(g,t){g.sway&&g.sway.forEach((s,i)=>s.rotation.z=Math.sin(t*2+i*.6)*.06);g.wisps&&g.wisps.forEach((w,i)=>w.position.set(Math.cos(t*1.6+i*2.1)*.5,.4+Math.sin(t*3+i)*.18,Math.sin(t*1.6+i*2.1)*.4))}
const u14=update;update=dt=>{u14(dt);const t=netTime();
 if(total>prevTotal){burst(pos.x,1.3,pos.z,0xffe45c,18,4);burst(pos.x,1.1,pos.z,0x9dff6a,10,3);if(S.c.ride){S.c.ride=0;say('Kodok tertangkap, kamu turun dari kambing')}}prevTotal=total;
 if((splash-=dt)<=0&&jy<=0&&(keys.ShiftLeft||keys.ShiftRight||S.c.ride)&&Math.hypot(player.position.x-(update.x||0),player.position.z-(update.z||0))>.03){splash=.16;const wet=!onBund(pos.x,pos.z);burst(pos.x,.15,pos.z,wet?0xbfe9ff:0xb59a6a,wet?7:4,wet?2.6:1.6)}update.x=pos.x;update.z=pos.z;
 cool-=dt;for(const a of herd){const p=a.g.position;let[x,z]=path(a,t),fast=0;const d=Math.hypot(p.x-pos.x,p.z-pos.z);
  if(a==mount&&S.c.ride){p.set(pos.x,pos.y+Math.abs(Math.sin(t*11))*.05,pos.z);a.g.rotation.y=player.rotation.y;fast=1}else{
   if(a.cow){if(!a.mode&&d<5&&cool<=0&&!inHut()){a.mode=1.6;cool=8;tone(130,.9,.5,'sawtooth',90);say('Awas, sapi menyeruduk!')}
    if(a.mode>0){a.mode-=dt;x=pos.x;z=pos.z;fast=1;if(d<1.4&&!inHut()){a.mode=0;push={x:(pos.x-p.x)/(d||1),z:(pos.z-p.z)/(d||1),t:.45};vy=4.5;jy=Math.max(jy,.01);stam=Math.max(0,stam-35);S.c.ride=0;burst(pos.x,.6,pos.z,0xd8c08a,22,3);burst(pos.x,1.4,pos.z,0xffffff,8,3);tone(80,.35,.8,'square',40);document.body.animate&&document.body.animate([{transform:'translate(8px,-5px)'},{transform:'translate(-7px,4px)'},{transform:'none'}],{duration:350})}}}
   const dx=x-p.x,dz=z-p.z,l=Math.hypot(dx,dz),step=Math.min(l,(fast?5.2:1.6)*dt);if(l>.05){p.x+=dx/l*step;p.z+=dz/l*step;a.g.rotation.y=Math.atan2(dx,dz)}p.y=groundY(p.x,p.z)}
  const w=Math.sin(t*(fast?13:5))*(fast?.7:.35);a.g.legs.forEach((l,i)=>l.rotation.x=(i==0||i==3?w:-w));a.g.hd.rotation.x=a.mode>0?.6:Math.sin(t*.9+a.f)*.15}
 if(push){push.t-=dt;const nx=clamp(pos.x+push.x*11*dt,-39,39),nz=clamp(pos.z+push.z*11*dt,-39,39);if(!hit(nx,nz)){pos.x=nx;pos.z=nz}player.body.rotation.z=push.t*2.5;if(push.t<=0){push=null;player.body.rotation.z=0}}
 for(let i=bits.length;i--;){const o=bits[i];o.life-=dt;o.v[1]-=9*dt;o.position.x+=o.v[0]*dt;o.position.y+=o.v[1]*dt;o.position.z+=o.v[2]*dt;o.scale.setScalar(Math.max(.1,o.life));if(o.life<=0){scene.remove(o);o.geometry.dispose();bits.splice(i,1)}}
 if(S.c.ride)ridePose(player)};
const cm14=camera;camera=(dt,t)=>{cm14(dt,t);alive(player,t);
 const name=state=='menu'?($('nm').value.trim()||S.name):S.name;if(name&&(!player.tag||player.tag.n!==name||player.tag.parent!==player)){player.tag&&player.remove(player.tag);player.tag=tag(name.slice(0,12));player.tag.n=name;player.add(player.tag)}
 for(const i in others){const o=others[i];if(!o.g)continue;const c=o.d.c||{},key=[c.char,c.outfit,c.hat].join();o.g.key??=key;if(o.g.key!==key){scene.remove(o.g);o.g=null;continue}alive(o.g,t);
  if(c.ride){if(!o.g.goat){o.g.goat=beast(false);o.g.add(o.g.goat)}ridePose(o.g)}else if(o.g.goat){o.g.remove(o.g.goat);o.g.goat=null}}};
build();
