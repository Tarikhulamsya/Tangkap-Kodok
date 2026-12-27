S.coin??=0;S.inv??=[];S.own??=[];S.c.acc??=0;S.c.net??=0;S.name??='';
TYPES.push({n:'Kodok Daun',c:0x9be33a,p:18,ch:.9,s:.7},{n:'Bangkong Batu',c:0x7a5a3a,p:25,ch:.85,s:1.6},{n:'Kodok Tomat',c:0xe2452b,p:55,ch:.7,s:.9});
TYPES.forEach((t,i)=>{S.col[i]??=0;S.inv[i]??=0});AREAS[3].amb=.65;AREAS[3].i=.5;
const sp0=spawn;spawn=(t,n)=>{if(t==null){const r=Math.random()-(AREAS[S.area].rare||0);t=r<.02?3:r<.07?2:r<.13?6:r<.21?1:r<.34?5:r<.5?4:0}sp0(t,n)};
const NETS=[{r:3,b:0,c:0xcccccc,s:1},{r:3.5,b:.05,c:0x35c8ff,s:1.2},{r:4,b:.1,c:0xff5ad0,s:1.4},{r:4.6,b:.2,c:0xffd23f,s:1.6}];
makeChar=()=>{const c=S.c,o=c.outfit,girl=c.char%2==1,g=new THREE.Group(),body=new THREE.Group(),torso=new THREE.Group(),head=new THREE.Group();
 const skin=0xf2bd98,hair=girl?0x9a6a45:0x191411,shirt=o==4?'#5fbf3a':o==5?'#e8edf2':c.shirt,pants=o==4||o==5?shirt:c.pants||'#34435a';
 g.add(body);body.add(torso);torso.position.y=.55;torso.add(head);head.position.y=.75;Object.assign(g,{torso,body,head,knees:[],elbows:[],limbs:[]});
 const P=(p,a,m,x,y,z,...s)=>mesh(p,a,m,x,y,z,...s),B=(r,n=18)=>ball(r,n),grp=(p,x,y)=>{const q=new THREE.Group();q.position.set(x,y,0);p.add(q);return q},
 cap=(r,th,col)=>new THREE.SphereGeometry(r,28,14,0,6.2832,0,th),lathe=a=>new THREE.LatheGeometry(a.map(v=>new THREE.Vector2(...v)),24);
 P(torso,lathe([[0,0],[.18,0],[.19,.1],[.16,.3],[.11,.4],[0,.42]]),shirt,0,0,0,1,1,.8);
 P(torso,cyl(.07,.08,.1,12),skin,0,.43,0);P(head,B(.33,32),skin,0,0,0,1,.94,.95);
 for(const x of[-.125,.125]){P(head,B(.082),0xffffff,x,.005,.27,1,1.15,.45);P(head,B(.058),0x5a321c,x,-.005,.303,1,1.15,.4);P(head,B(.035),0x0b0705,x,-.005,.323,1,1.15,.3);P(head,B(.017,8),0xffffff,x+.022,.028,.337);
  P(head,box(.11,.018,.02),hair,x,.125,.295).rotation.z=-x*1.2;P(head,B(.055),0xf09a8c,x*1.6,-.09,.25,1,.6,.35);P(head,B(.065),skin,x*2.6,-.02,0,.6,1,.8)}
 P(head,B(.03),skin,0,-.065,.317);P(head,new THREE.TorusGeometry(.05,.013,8,16,3.14),0x9c3d35,0,-.125,.292).rotation.z=3.14159;
 P(head,cap(.345,1.25),hair,0,.015,-.005).rotation.x=-.3;P(head,B(.31),hair,0,.015,-.075,1.08,1,.95);
 if(girl){for(const s of[-1,1]){P(head,B(.14),hair,s*.11,.235,.19,1.15,.55,.75).rotation.z=-s*.55;
   const low=c.hat>0,b=grp(head,s*(low?.33:.25),low?-.1:.31);b.position.z=low?-.16:-.03;P(b,B(.14),hair,0,0,0);for(let i=0;i<3;i++)P(b,new THREE.TorusGeometry(.11-i*.025,.018,8,20),0xb8845a,0,.02+i*.04,0).rotation.x=1.57;P(b,new THREE.TorusGeometry(.1,.022,8,20),0x222222,0,-.1,0).rotation.x=1.57}}
 else for(let i=0;i<7;i++){const x=(i-3)*.075,t=P(head,B(.085),hair,x,.25-Math.abs(x)*.25,.21-Math.abs(x)*.2,.7,.5,1.35);t.rotation.set(.45,x*1.5,-.5)}
 for(const s of[1,-1]){const hip=grp(body,s*.095,.55),knee=grp(hip,0,-.24),sh=grp(torso,s*.19,.33),el=grp(sh,0,-.19);
  P(hip,cyl(.085,.072,.25,14),pants,0,-.12,0);P(knee,cyl(.063,.052,.2,14),o>2?pants:skin,0,-.1,0);P(knee,B(.063),o>2?pants:skin,0,0,0);
  P(knee,B(.095),c.shoes,0,-.23,.035,.95,.75,1.4);P(knee,box(.17,.035,.25),0xf5f0e6,0,-.29,.035);
  P(sh,B(.072),shirt,0,0,0);P(sh,cyl(.068,.055,.19,14),shirt,0,-.095,0);P(el,cyl(.046,.038,.17,12),o>2?shirt:skin,0,-.085,0);P(el,B(.058),skin,0,-.2,0,1,1.1,.85);
  g.limbs.push(hip,sh);g.knees.push(knee);g.elbows.push(el)}
 P(body,cyl(.18,.165,.11,20),pants,0,.57,0,1,1,.8);
 if(o==0){P(torso,box(.2,.17,.03),pants,0,.14,.148);for(const x of[-.09,.09]){P(torso,box(.04,.2,.025),pants,x,.3,.13).rotation.x=-.22;P(torso,B(.018,8),0xffd23f,x,.22,.166)}}
 if(o==1){P(torso,cyl(.17,.2,.28,24),0x8a7a45,0,.19,0,1,1,.86);P(torso,box(.07,.27,.02),shirt,0,.2,.166)}
 if(o==2){for(let i=-3;i<4;i++)P(torso,box(.012,.28,.01),0x3b2a1a,i*.043,.2,.152);P(torso,cyl(.197,.197,.06,24),0xb5452f,0,.07,0,1,1,.82)}
 if(o==3)P(torso,cyl(.17,.27,.48,24),M(shirt,{roughness:.2}),0,.14,0,1,1,.85);
 if(o==4)for(const x of[-.15,.15]){P(head,B(.1),shirt,x,.34,0);P(head,B(.045),0x111111,x,.36,.085)}
 if(o==5){P(head,B(.48,28),M(0x9fdcff,{transparent:true,opacity:.22}),0,.03,0);P(torso,box(.28,.32,.14),0x8892a0,0,.22,-.2)}
 if(o==6)P(torso,box(.36,.6,.025),0xd9232f,0,.05,-.19).rotation.x=.25;
 const h=c.hat;if(h==1){P(head,new THREE.ConeGeometry(.53,.25,32),c.hatc,0,.34,0);P(head,new THREE.TorusGeometry(.19,.016,8,28),0x8a5a2b,0,.375,0).rotation.x=1.57}
 if(h==2){P(head,cap(.365,1.2),c.hatc,0,.05,0);P(head,B(.17),c.hatc,0,.18,.34,1.2,.13,1)}
 if(h==3)for(let i=0;i<8;i++)P(head,new THREE.ConeGeometry(.07,.2,5),0x4fc23a,Math.cos(i*.785)*.2,.34,Math.sin(i*.785)*.2);
 if(h==4){P(head,cyl(.45,.45,.03,28),0x4b2c83,0,.27,0);P(head,new THREE.ConeGeometry(.27,.55,24),0x4b2c83,0,.54,0)}
 if(h==5){P(head,cap(.375,1.2),0x4fae35,0,.04,0);for(const x of[-.17,.17]){P(head,B(.09),0xffffff,x,.4,.08);P(head,B(.045),0x111111,x,.41,.16)}}
 if(h==6)P(head,cap(.375,1.35),M(0xffb000,{metalness:.5,roughness:.25}),0,.04,0);
 if(c.acc==1)for(const x of[-.125,.125])P(head,new THREE.TorusGeometry(.092,.012,8,24),0x111111,x,.005,.335);
 if(c.acc==2)for(const s of[-1,1])P(torso,B(.25),M(0xbff3ff,{transparent:true,opacity:.6}),s*.27,.3,-.22,.9,1.2,.08).rotation.z=-s*.6;
 if(c.bag){P(torso,box(.27,.29,.14),c.bagc,0,.2,-.21);P(torso,box(.2,.11,.04),0x3a2a1c,0,.15,-.29)}
 const N=NETS[c.net],net=grp(g.elbows[1],0,-.2);P(net,cyl(.018,.018,.85),0x8a5a2b,0,0,.3).rotation.x=1.5708;
 const hd=grp(net,0,0);hd.position.z=.85;hd.scale.setScalar(N.s);P(hd,new THREE.TorusGeometry(.2,.022,8,24),N.c,0,0,0).rotation.x=1.5708;
 P(hd,new THREE.ConeGeometry(.19,.32,14,4,true),new THREE.MeshBasicMaterial({color:N.c,wireframe:true}),0,-.16,0).rotation.x=3.14159;g.net=net;return g};
const inHut=(x=pos.x,z=pos.z)=>Math.abs(x-6)<2.3&&Math.abs(z-6)<1.8;
function animate(p,move,run,low,catching,t){const L=(o,k,v)=>o[k]+=(v-o[k])*.22,[,a,,b]=p.limbs,air=p===player&&jy>0,happy=p.cheer>0,
  fear=king&&Math.hypot(king.position.x-p.position.x,king.position.z-p.position.z)<12,hide=!move&&inHut(p.position.x,p.position.z);
 if(happy)p.cheer-=.02;
 p.knees.forEach((k,i)=>{const h=p.limbs[i*2];if(low||hide)h.rotation.x=-1;L(k.rotation,'x',low||hide?1.6:air?1.1:catching?.6:.05+Math.max(0,h.rotation.x)*1.5+Math.max(0,-h.rotation.x)*.3)});
 p.elbows.forEach(e=>L(e.rotation,'x',happy?-.2:hide?-1.8:run?-1.3:-.2));
 if(happy){a.rotation.x=b.rotation.x=-2.7}else if(fear&&move){a.rotation.x=-2.4+Math.sin(t*16)*.6;b.rotation.x=-2.4-Math.sin(t*16)*.6}
 L(a.rotation,'z',happy||air?.8:fear?.7:.14+Math.sin(t*2)*.02);L(b.rotation,'z',happy||air?-.8:fear?-.7:-.14-Math.sin(t*2)*.02);
 L(p.torso.rotation,'x',catching?.65:low||hide?.45:run?.22:move?.07:0);p.torso.rotation.y=catching?Math.sin(swing*7)*.5:move?Math.sin(t*9)*.09:0;
 p.head.rotation.y=fear?Math.sin(t*5)*.45:move?0:Math.sin(t*.7)*.3;p.head.rotation.z=move?0:Math.sin(t*1.3)*.05;p.head.rotation.x=catching?-.3:0;
 L(p.body.position,'y',low||hide?-.2:happy?Math.abs(Math.sin(t*9))*.18:move?Math.abs(Math.sin(t*9))*.04:Math.sin(t*2)*.01)}
let king=null,kt=30,kl=0,beep=0,total=0;
const warn=document.createElement('div');warn.id='warn';warn.className='box';$('hud').append(warn);
const map=document.createElement('canvas');map.id='map';map.width=map.height=150;$('hud').append(map);
function makeKing(){const n=frogs.length;sp0(0,false);const k=frogs.splice(n,1)[0];k.scale.setScalar(6);
 for(let i=0;i<7;i++)mesh(k,new THREE.ConeGeometry(.035,.14,4),M(0xffd23f,{emissive:0x997700}),Math.cos(i*.9)*.09,.45,.2+Math.sin(i*.9)*.09);
 const a=R(0,6.28);k.position.set(clamp(pos.x+Math.cos(a)*26,-36,36),0,clamp(pos.z+Math.sin(a)*26,-36,36));return k}
const u0=update;update=dt=>{u0(dt);const t=performance.now()/1000,[a,,b]=player.limbs;
 animate(player,Math.abs(a.rotation.x)>.01||Math.abs(b.rotation.x)>.01,(keys.ShiftLeft||keys.ShiftRight)&&!tired,keys.crouch,swing>0,t);
 for(const f of frogs){const j=f.jt>0?f.jt/.55:0;f.rotation.x=j?(.5-j)*.9:0;f.scale.z=TYPES[f.type].s*(1+Math.sin(j*3.14)*.35)}
 let w='';
 if(!king){if((kt-=dt)<=0){king=makeKing();kl=30;tone(90,1.2,.6,'sawtooth',50)}}
 else{const p=king.position,dx=pos.x-p.x,dz=pos.z-p.z,d=Math.hypot(dx,dz),v=kl>27?0:3.8;p.x+=dx/(d||1)*v*dt;p.z+=dz/(d||1)*v*dt;p.y=Math.abs(Math.sin(t*5))*1.2;king.rotation.y=Math.atan2(dx,dz);
  w=d<10?'BAHAYA! Raja Kodok dekat, LARI!':'Raja Kodok muncul!';if((beep-=dt)<=0){beep=clamp(d/20,.2,1.2);tone(440,.15,.4,'square',220)}
  if(d<1.8&&jy<1&&!inHut())return dead();if((kl-=dt)<=0){scene.remove(king);king=null;kt=R(30,60)}}
 warn.textContent=w;warn.style.display=w?'block':'none';
 $('stat').innerHTML=`Koin ${S.coin}<br>Tangkapan ${total}<br>Stamina<div class="bar"><i style="width:${stam}%"></i></div>`;
 $('mis').innerHTML=window.roomCode?`Room ${roomCode}<br>Pemain ${Object.keys(others).length+1}`:'Main sendiri';drawMap()};
function dead(){state='end';S.best=Math.max(S.best,lscore);save();$('etitle').textContent='GAME OVER';$('etext').textContent=`Kamu ditelan Raja Kodok. Tangkapan: ${total}. Kodok di inventaris tetap aman.`;tone(200,1,.6,'sawtooth',40);show('end');document.exitPointerLock&&document.exitPointerLock()}
function drawMap(){const c=map.getContext('2d'),q=(x,z,col,r)=>{c.fillStyle=col;c.beginPath();c.arc((x+40)*150/80,(z+40)*150/80,r,0,7);c.fill()};
 c.clearRect(0,0,150,150);q(6,6,'#b98a4a',6);frogs.forEach(f=>q(f.position.x,f.position.z,'#9be33a',2.5));
 Object.values(others).forEach(o=>q(o.d.x,o.d.z,'#4bb8ff',4));q(pos.x,pos.z,'#fff',4.5);if(king)q(king.position.x,king.position.z,'#ff2020',7)}
finish=()=>{};
const s0=start;start=()=>{s0();timeLeft=1e9;king=null;kt=R(25,45);total=0;keys.crouch=0;join();say('Tangkap kodok, jual di Toko. Awas Raja Kodok!')};
const g0=grab;grab=()=>{const n=jar.length;g0();if(jar.length>n){S.inv[jar.pop()]++;total++;save()}};
const a0=act;act=k=>{if(['KeyF','KeyC','KeyR'].includes(k))return;if(k=='KeyX'){keys.crouch=!keys.crouch;return}a0(k)};
const b0=build;build=()=>{b0();items.forEach(b=>b.visible=false)};
const SHOP=[['outfit',4,'Kostum Kodok',300],['outfit',5,'Kostum Astronot',600],['outfit',6,'Kostum Superhero',500],['hat',3,'Mahkota Daun',80],['hat',4,'Topi Penyihir',150],['hat',5,'Topi Kodok',120],['hat',6,'Helm Emas',350],['acc',1,'Kacamata',60],['acc',2,'Sayap Capung',400],['shoes','#ff4fa3','Sepatu Pink',70],['shoes','#31e0d0','Sepatu Neon',90],['net',1,'Jaring Biru',150],['net',2,'Jaring Pelangi',400],['net',3,'Jaring Emas',900]];
function btn(el,text,fn){const b=document.createElement('button');b.textContent=text;b.onclick=fn;el.append(b,' ')}
function renderShop(el){el.innerHTML=`<h2>Koin: ${S.coin}</h2><p>Inventaris kodok (ketuk untuk menjual)</p>`;
 TYPES.forEach((t,i)=>{if(S.inv[i])btn(el,`${t.n} x${S.inv[i]}: jual ${t.p*S.inv[i]}`,()=>{S.coin+=t.p*S.inv[i];S.inv[i]=0;save();tone(880,.2,.3);renderShop(el)})});
 el.insertAdjacentHTML('beforeend','<p>Toko</p>');
 SHOP.forEach(([k,v,n,p])=>{const id=k+v,own=S.own.includes(id),on=S.c[k]===v;btn(el,`${n}: ${on?'dipakai (lepas)':own?'pakai':p+' koin'}`,()=>{
  if(!own){if(S.coin<p)return tone(120,.2,.3);S.coin-=p;S.own.push(id)}S.c[k]=on?DEF.c[k]??0:v;save();scene.remove(player);player=makeChar();scene.add(player);renderShop(el)})})}
inv=()=>renderShop($('ilist'));
const sh0=show;show=id=>{sh0(id);$('best').textContent=`Koin ${S.coin}`;if(id=='shop')renderShop($('slist2'));if(id=='pick')labels()};
function labels(){$('cname').textContent=['Chio','Najma'][S.c.char];$('aname').textContent=AREAS[S.area].n}
document.querySelectorAll('[data-cy]').forEach(b=>b.onclick=()=>{audio();const[k,d]=b.dataset.cy.split(',');
 if(k=='c'){S.c.char=(S.c.char+ +d+2)%2;scene.remove(player);player=makeChar();scene.add(player)}else{S.area=(S.area+ +d+5)%5;build()}save();labels()});
$('nm').value=S.name;
const others={},myId=Math.random().toString(36).slice(2,10);let es,url;
function join(){const r=$('rm').value.toUpperCase().replace(/[^A-Z0-9]/g,'');S.name=$('nm').value.trim().slice(0,12)||'Pemain';save();leave();if(!r)return;
 if(!window.DB_URL)return say('Multiplayer belum diatur di config.js');window.roomCode=r;url=`${DB_URL.replace(/\/$/,'')}/rooms/${r}/players`;es=new EventSource(url+'.json');
 const on=e=>{const{path,data}=JSON.parse(e.data),id=path.split('/')[1],set=(i,d)=>{if(i==myId)return;if(!d){drop(i);return}const o=others[i]||={d,k:d.k};if(d.k>o.k)say(`${d.n} menangkap kodok`);Object.assign(o,{d,k:d.k,seen:Date.now()})};
  if(id)set(id,data);else for(const i in data||{})set(i,data[i])};
 es.addEventListener('put',on);es.addEventListener('patch',on);es.onerror=()=>say('Koneksi room bermasalah')}
function drop(i){const o=others[i];if(o&&o.g)scene.remove(o.g);delete others[i]}
function leave(){if(!es)return;es.close();es=null;fetch(`${url}/${myId}.json`,{method:'DELETE',keepalive:true});Object.keys(others).forEach(drop);window.roomCode=''}
addEventListener('pagehide',leave);
setInterval(()=>{if(!es)return;if(state=='menu')return leave();fetch(`${url}/${myId}.json`,{method:'PUT',body:JSON.stringify({n:S.name,x:+pos.x.toFixed(2),z:+pos.z.toFixed(2),r:+player.rotation.y.toFixed(2),c:S.c,k:total,s:swing>0?1:0})}).catch(()=>{})},200);
function tag(n){const c=document.createElement('canvas');c.width=256;c.height=64;const x=c.getContext('2d');x.font='bold 36px sans-serif';x.textAlign='center';x.fillStyle='#fff';x.strokeStyle='#000';x.lineWidth=5;x.strokeText(n,128,44);x.fillText(n,128,44);const s=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(c)}));s.scale.set(2,.5,1);s.position.y=2.4;return s}
const c0=camera;camera=(dt,t)=>{c0(dt,t);for(const i in others){const o=others[i],d=o.d;if(Date.now()-o.seen>8000){drop(i);continue}
 if(!o.g||o.g.parent!==scene){const mine=S.c;S.c={...DEF.c,...d.c};o.g=makeChar();S.c=mine;o.g.add(tag(String(d.n).slice(0,12)));o.g.position.set(d.x,0,d.z);scene.add(o.g)}
 if(d.k>(o.g.k0??d.k))o.g.cheer=1;o.g.k0=d.k;const p=o.g.position,dx=d.x-p.x,dz=d.z-p.z,m=Math.hypot(dx,dz)>.1,w=m?Math.sin(t*9)*.6:0;p.x+=dx*.15;p.z+=dz*.15;p.y=groundY(p.x,p.z);o.g.rotation.y=d.r;
 const[l,a,r,b]=o.g.limbs;l.rotation.x=w;r.rotation.x=-w;a.rotation.x=-w*.7;b.rotation.x=d.s?-1.5:w*.7;animate(o.g,m,false,false,d.s,t)}};
build();show('menu');

let gait=0,gp={x:0,z:0},kt0=0;
const ch0=update;update=dt=>{ch0(dt);const m=Math.hypot(pos.x-gp.x,pos.z-gp.z);gp={x:pos.x,z:pos.z};
 if(total>kt0)player.cheer=1;kt0=total;
 if(m>.01&&jy<=0){gait+=Math.min(m,.3)*5.5;const w=Math.sin(gait)*.75,[l,a,r,b]=player.limbs;l.rotation.x=w;r.rotation.x=-w;if(!player.cheer||player.cheer<=0){a.rotation.x=-w*.7;if(swing<=0)b.rotation.x=w*.5}}};
