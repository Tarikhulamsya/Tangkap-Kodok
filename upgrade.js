S.coin??=0;S.inv??=[];S.own??=[];S.c.acc??=0;S.c.net??=0;S.name??='';
TYPES.push({n:'Kodok Daun',c:0x9be33a,p:18,ch:.9,s:.7},{n:'Bangkong Batu',c:0x7a5a3a,p:25,ch:.85,s:1.6},{n:'Kodok Tomat',c:0xe2452b,p:55,ch:.7,s:.9});
TYPES.forEach((t,i)=>{S.col[i]??=0;S.inv[i]??=0});AREAS[3].amb=.65;AREAS[3].i=.5;
const sp0=spawn;spawn=(t,n)=>{if(t==null){const r=Math.random()-(AREAS[S.area].rare||0);t=r<.02?3:r<.07?2:r<.13?6:r<.21?1:r<.34?5:r<.5?4:0}sp0(t,n)};
const NETS=[{r:3,b:0,c:0xcccccc,s:1},{r:3.5,b:.05,c:0x35c8ff,s:1.2},{r:4,b:.1,c:0xff5ad0,s:1.4},{r:4.6,b:.2,c:0xffd23f,s:1.6}];
makeChar=()=>{const c=S.c,o=c.outfit,g=new THREE.Group(),body=new THREE.Group(),torso=new THREE.Group(),skin=[0xc68a5a,0xd9a577,0xa86f47][c.char];
 const shirt=o==4?'#5fbf3a':o==5?'#e8edf2':c.shirt,pants=o==4||o==5?shirt:c.pants||'#34435a';g.add(body);body.add(torso);torso.position.y=.82;g.torso=torso;g.body=body;g.knees=[];g.elbows=[];g.limbs=[];
 const P=(p,a,m,x,y,z,...s)=>mesh(p,a,m,x,y,z,...s),grp=(p,x,y)=>{const q=new THREE.Group();q.position.set(x,y,0);p.add(q);return q};
 const seg=(p,a,b,l,col)=>{P(p,cyl(a,b,l,12),col,0,-l/2,0);P(p,ball(b,10),col,0,-l,0)};
 P(torso,new THREE.LatheGeometry([[0,0],[.2,0],[.18,.16],[.25,.45],[.2,.56],[.07,.62]].map(v=>new THREE.Vector2(...v)),16),shirt,0,0,0,1,1,.7);
 P(torso,cyl(.07,.08,.12),skin,0,.64,0);P(torso,ball(.18,20),skin,0,.81,0,1,1.12,1);P(torso,ball(.03,8),skin,0,.79,.18);
 for(const x of[-.065,.065]){P(torso,ball(.027,8),0xffffff,x,.84,.16);P(torso,ball(.014,6),0x111111,x,.84,.185);P(torso,box(.08,.018,.02),0x17110d,x,.89,.17)}
 P(torso,box(.08,.018,.02),0x8a3b32,0,.72,.165);P(torso,ball(.19,20),0x17110d,0,.87,-.035,1,.9,1);
 if(c.char==1)P(torso,cyl(.05,.1,.5),0x17110d,0,.63,-.19);if(c.char==2)P(torso,ball(.08),0xdddddd,0,.73,.15,1.4,.4,.5);
 for(const s of[-1,1]){const hip=grp(body,s*.11,.82),knee=grp(hip,0,-.36),sh=grp(torso,s*.28,.49),el=grp(sh,0,-.28);
  seg(hip,.1,.075,.36,pants);seg(knee,.075,.05,.34,o==2?skin:pants);P(knee,ball(.1),c.shoes,0,-.4,.05,.9,.65,1.6);
  P(sh,ball(.085),shirt,0,0,0);seg(sh,.075,.058,.28,shirt);seg(el,.056,.042,.25,o>2?shirt:skin);P(el,ball(.058),skin,0,-.3,0);
  g.limbs.push(hip,sh);g.knees.push(knee);g.elbows.push(el)}
 if(o==1){P(torso,cyl(.27,.22,.4,16),0x75683f,0,.28,0,1,1,.74);P(torso,box(.1,.4,.4),shirt,0,.28,0)}
 if(o==2)P(body,cyl(.22,.3,.34),0x5b3b6e,0,.7,0,1,1,.75);if(o==3)P(torso,cyl(.26,.4,.75),M(shirt,{roughness:.2}),0,.15,0,1,1,.7);
 if(o==4)for(const x of[-.12,.12]){P(torso,ball(.085),shirt,x,1.04,0);P(torso,ball(.04),0x111111,x,1.06,.07)}
 if(o==5){P(torso,ball(.3,20),M(0x9fdcff,{transparent:true,opacity:.3}),0,.83,0);P(torso,box(.34,.45,.2),0x8892a0,0,.3,-.25)}
 if(o==6){P(torso,box(.55,.9,.03),0xd9232f,0,0,-.24).rotation.x=.15;P(torso,ball(.07),0xffd23f,0,.35,.18,1,1,.3)}
 const h=c.hat,y=.99;if(h==1)P(torso,new THREE.ConeGeometry(.45,.23,24),c.hatc,0,1.07,0);
 if(h==2){P(torso,ball(.195),c.hatc,0,.94,0,1,.65,1);P(torso,box(.22,.03,.2),c.hatc,0,.95,.21)}
 if(h==3)for(let i=0;i<8;i++)P(torso,new THREE.ConeGeometry(.06,.16,4),0x4fc23a,Math.cos(i*.785)*.16,y+.04,Math.sin(i*.785)*.16);
 if(h==4){P(torso,cyl(.32,.32,.03),0x4b2c83,0,y,0);P(torso,new THREE.ConeGeometry(.18,.5,16),0x4b2c83,0,1.24,0)}
 if(h==5){P(torso,ball(.21),0x4fae35,0,.94,0,1,.7,1);for(const x of[-.11,.11]){P(torso,ball(.07),0xffffff,x,1.09,.05);P(torso,ball(.035),0x111111,x,1.1,.11)}}
 if(h==6)P(torso,ball(.23,20),M(0xffb000,{metalness:.5,roughness:.25}),0,.93,0,1,.75,1);
 if(c.acc==1)for(const x of[-.075,.075])P(torso,new THREE.TorusGeometry(.055,.012,8,16),0x111111,x,.84,.19);
 if(c.acc==2)for(const s of[-1,1])P(torso,ball(.3),M(0xbff3ff,{transparent:true,opacity:.6}),s*.33,.4,-.27,.9,1.2,.08).rotation.z=-s*.6;
 if(c.bag)P(torso,box(.34,.4,.18),c.bagc,0,.3,-.25);
 const N=NETS[c.net],net=grp(g.elbows[1],0,-.3);P(net,cyl(.022,.022,1.2),0x8a5a2b,0,0,.5).rotation.x=Math.PI/2;
 const head=grp(net,0,0);head.position.z=1.3;head.scale.setScalar(N.s);P(head,new THREE.TorusGeometry(.24,.025,8,20),N.c,0,0,0).rotation.x=Math.PI/2;
 P(head,new THREE.ConeGeometry(.23,.4,14,3,true),new THREE.MeshBasicMaterial({color:N.c,wireframe:true}),0,-.2,0).rotation.x=Math.PI;g.net=net;return g};
function animate(p,move,run,low,catching,t){const L=(o,k,v)=>o[k]+=(v-o[k])*.25;
 p.knees.forEach((k,i)=>{const a=p.limbs[i*2];if(low)a.rotation.x=-.9+a.rotation.x*.4;L(k.rotation,'x',low?1.5:catching?.6:.08+Math.abs(a.rotation.x)*(a.rotation.x>0?1.7:.5))});
 p.elbows.forEach(e=>L(e.rotation,'x',catching?-.3:run?-1.4:-.25));
 L(p.torso.rotation,'x',catching?.7:low?.55:run?.25:move?.06:0);p.torso.rotation.y=move?Math.sin(t*(run?12:7))*.08:0;
 L(p.body.position,'y',low?-.22:catching?-.08:move?Math.abs(Math.sin(t*(run?12:7)))*.05:Math.sin(t*2)*.008)}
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
  if(d<1.8&&jy<1)return dead();if((kl-=dt)<=0){scene.remove(king);king=null;kt=R(30,60)}}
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
function labels(){$('cname').textContent=['Budi','Sari','Pak Tani'][S.c.char];$('aname').textContent=AREAS[S.area].n}
document.querySelectorAll('[data-cy]').forEach(b=>b.onclick=()=>{audio();const[k,d]=b.dataset.cy.split(',');
 if(k=='c'){S.c.char=(S.c.char+ +d+3)%3;scene.remove(player);player=makeChar();scene.add(player)}else{S.area=(S.area+ +d+5)%5;build()}save();labels()});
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
 const p=o.g.position,dx=d.x-p.x,dz=d.z-p.z,m=Math.hypot(dx,dz)>.1,w=m?Math.sin(t*9)*.6:0;p.x+=dx*.15;p.z+=dz*.15;p.y=groundY(p.x,p.z);o.g.rotation.y=d.r;
 const[l,a,r,b]=o.g.limbs;l.rotation.x=w;r.rotation.x=-w;a.rotation.x=-w*.7;b.rotation.x=d.s?-1.5:w*.7;animate(o.g,m,false,false,d.s,t)}};
build();show('menu');
