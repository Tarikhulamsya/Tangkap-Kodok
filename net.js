let db,uid,R_,slot,isHost=false,hostId,members={},pdata={},netK=null,kLife=0,kWait=30,lastSent='',lastAt=0,online=true,joining=false,cloud='',creating=false;
const rr=p=>R_.child(p),fail=e=>say('Firebase: '+(e.code||e.message));
async function login(){if(uid)return;if(!window.firebase)throw Error('SDK gagal dimuat');firebase.apps.length||firebase.initializeApp(FB_CONFIG);db=firebase.database();
 uid=(await new Promise((ok,no)=>{const off=firebase.auth().onAuthStateChanged(u=>{off();u?ok(u):firebase.auth().signInAnonymously().then(c=>ok(c.user),no)})})).uid;
 const c=(await db.ref('users/'+uid).once('value')).val();
 if(c&&!S.coin&&!S.own.length){S.coin=c.coin||0;S.own=Object.values(c.own||{});S.inv=TYPES.map((t,i)=>(c.inv||{})[i]||0);S.col=TYPES.map((t,i)=>(c.col||{})[i]||0);save()}
 db.ref('.info/connected').on('value',s=>{const was=online;online=!!s.val();if(R_&&!was&&online)join()})}
setInterval(()=>{if(!uid)return;const d={name:S.name,coin:S.coin,inv:S.inv,own:S.own,col:S.col,c:S.c},j=JSON.stringify(d);if(j!=cloud){cloud=j;db.ref('users/'+uid).set(d).catch(fail)}},8000);
const clearFrogs=()=>{frogs.forEach(f=>scene.remove(f));frogs.length=0};
function addFrog(id,d){const n=frogs.length;sp0(d.t,false);const f=frogs.splice(n,1)[0];f.fid=id;f.d=d;f.wait=1e9;f.position.set(d.x,groundY(d.x,d.z),d.z);frogs.push(f)}
function newFrog(){const r=Math.random(),t=r<.02?3:r<.07?2:r<.13?6:r<.21?1:r<.34?5:r<.5?4:0;rr('frogs').push({t,x:+R(-33,33).toFixed(1),z:+R(-33,33).toFixed(1)}).catch(fail)}
leave=async function(close){const r=R_;if(!r)return;R_=null;window.roomCode='';['players','frogs','claims','king','members','meta/host'].forEach(p=>r.child(p).off());Object.keys(others).forEach(drop);
 try{for(const p of['players/'+uid,'members/'+uid,'slots/'+slot])await r.child(p).onDisconnect().cancel();
 if(close&&isHost&&Object.keys(members).length<2)for(const p of['frogs','claims','king','meta/area','meta/host'])await r.child(p).remove();
 await r.child('players/'+uid).remove();await r.child('members/'+uid).remove();await r.child('slots/'+slot).remove()}catch(e){fail(e)}isHost=false};
let netErr='';
join=async function(){if(joining)return;joining=true;const make=creating;creating=false;
 try{const code=$('rm').value.toUpperCase().replace(/[^A-Z0-9]/g,'');S.name=$('nm').value.trim().slice(0,12)||'Pemain';save();await leave();if(!code)return;await login();
  const r=db.ref('rooms/'+code),meta=(await r.child('meta').once('value')).val();
  if(!meta&&!make)return say('Room tidak ditemukan. Cek kode atau Buat Room');
  slot=null;for(let i=0;i<6&&slot===null;i++)try{await r.child('slots/'+i).set(uid);slot=''+i}catch(e){}
  if(slot===null)return say('Room penuh (maks 6) atau Rules belum dipasang');
  await r.child('members/'+uid).set(slot);
  for(const p of['players/','members/'])await r.child(p+uid).onDisconnect().remove();await r.child('slots/'+slot).onDisconnect().remove();
  if(meta&&meta.area!=null&&meta.area!==S.area){S.area=meta.area;build()}
  R_=r;window.roomCode=code;netErr='';hostId=undefined;isHost=false;members={};lastSent='';netK=null;kWait=R(25,45);clearFrogs();
  rr('members').on('value',s=>{members=s.val()||{};claimHost()});
  rr('meta/host').on('value',s=>{hostId=s.val();if(hostId==uid&&!isHost)kLife=20;isHost=hostId==uid;claimHost()});
  rr('players').on('value',s=>{const all=s.val()||{};for(const i in others)if(!all[i])drop(i);
   for(const i in all){if(i==uid)continue;const d=all[i],o=others[i]||={d,k:d.k,dead:d.dead};if(d.k>o.k)say(d.n+' menangkap kodok');if(d.dead&&!o.dead)say(d.n+' ditelan Raja Kodok!');Object.assign(o,{d,k:d.k,dead:d.dead,seen:Date.now()})}pdata=all});
  rr('frogs').on('value',s=>{const all=s.val()||{};for(let i=frogs.length;i--;){const f=frogs[i];if(!all[f.fid]){scene.remove(f);frogs.splice(i,1)}else f.d=all[f.fid]}
   for(const id in all)if(!frogs.some(f=>f.fid==id))addFrog(id,all[id])});
  rr('claims').on('value',s=>{if(isHost)for(const i in s.val()||{})if(frogs.some(f=>f.fid==i))rr('frogs/'+i).remove().catch(()=>{})});
  rr('king').on('value',s=>{netK=s.val()});say('Terhubung ke room '+code)
 }catch(e){netErr='Gagal terhubung: '+(e.code||e.message);say(netErr)}finally{joining=false}};
async function claimHost(){if(!R_||hostId===undefined||members[uid]==null||(hostId&&members[hostId]!=null))return;try{await rr('meta/host').set(uid);await rr('meta/area').set(S.area)}catch(e){}}
setInterval(()=>{if(!R_)return;if(state=='menu')return leave(true);
 for(const i in others)others[i].seen=Date.now();
 const d={n:S.name,x:+pos.x.toFixed(1),z:+pos.z.toFixed(1),r:+player.rotation.y.toFixed(1),c:S.c,k:total,s:swing>0?1:0,dead:state=='end'?1:0},j=JSON.stringify(d);
 if(j!=lastSent){lastSent=j;rr('players/'+uid).set(d).catch(fail)}
 if(!isHost)return;
 const alive=[d,...Object.entries(pdata).filter(([i])=>i!=uid).map(e=>e[1])].filter(p=>!p.dead);
 if(frogs.length<14)newFrog();
 for(const f of frogs){const near=alive.find(p=>Math.hypot(p.x-f.d.x,p.z-f.d.z)<2.5);if(Math.random()<(near?.12:.025)){const a=near?Math.atan2(f.d.x-near.x,f.d.z-near.z):R(0,6.28),l=R(1,3);
  rr('frogs/'+f.fid).update({x:+clamp(f.d.x+Math.sin(a)*l,-34,34).toFixed(1),z:+clamp(f.d.z+Math.cos(a)*l,-34,34).toFixed(1)}).catch(fail)}}
 if(!netK){if((kWait-=.25)<=0&&alive.length){kLife=30;rr('king').set({x:R(-30,30),z:-34}).catch(fail)}}
 else if((kLife-=.25)<=0){kWait=R(30,60);rr('king').remove()}
 else if(alive.length&&kLife<27){const dist=p=>Math.hypot(p.x-netK.x,p.z-netK.z),p=alive.sort((a,b)=>dist(a)-dist(b))[0],l=dist(p)||1,v=Math.min(.9,l);
  rr('king').set({x:+(netK.x+(p.x-netK.x)/l*v).toFixed(2),z:+(netK.z+(p.z-netK.z)/l*v).toFixed(2)}).catch(fail)}},250);
const u1=update;update=dt=>{if(R_){kt=1e9;kl=1e9;
  if(netK&&!king){king=makeKing();king.position.set(netK.x,0,netK.z);tone(90,1.2,.6,'sawtooth',50)}if(!netK&&king){scene.remove(king);king=null}}
 u1(dt);if(!R_){if(netErr)$('mis').textContent=netErr;return}
 for(const f of frogs){const dx=f.d.x-f.position.x,dz=f.d.z-f.position.z,l=Math.hypot(dx,dz);if(l>.05){f.position.x+=dx*.12;f.position.z+=dz*.12;f.position.y=groundY(f.position.x,f.position.z)+Math.min(1,l)*.5;f.rotation.y=Math.atan2(dx,dz)}}
 if(king&&netK){king.position.x+=(netK.x-king.position.x)*.15;king.position.z+=(netK.z-king.position.z)*.15}
 $('mis').innerHTML=`Room ${roomCode} ${online?'● online':'○ terputus'}<br>`;
 [S.name+' (kamu)',...Object.values(others).map(o=>o.d.n)].forEach(n=>$('mis').append(n,document.createElement('br')))};
const g1=grab;grab=()=>{if(!R_)return g1();if(swing>0)return;swing=.45;const fx=-Math.sin(yaw),fz=-Math.cos(yaw);let best,bd=netOn?NETS[S.c.net].r:1.8;
 for(const f of frogs){const dx=f.position.x-pos.x,dz=f.position.z-pos.z,l=Math.hypot(dx,dz);if(l<bd&&(l<.9||(dx*fx+dz*fz)/l>.4)){best=f;bd=l}}
 if(!best)return say('Tidak ada kodok dalam jangkauan');const t=best.d.t,r=R_;if(Math.random()>TYPES[t].ch+NETS[S.c.net].b)return say('Kodok lolos!');
 r.child('claims/'+best.fid).set(uid).then(()=>{S.inv[t]++;S.col[t]++;total++;save();say(TYPES[t].n+' tertangkap!');r.child('frogs/'+best.fid).remove().catch(()=>{})}).catch(()=>say('Sudah diambil pemain lain'))};
document.addEventListener('visibilitychange',()=>{if(document.hidden)leave();else if(uid&&state!='menu')join()});
const mk=document.createElement('button');mk.textContent='Buat Room';mk.onclick=()=>{audio();$('rm').value=Math.random().toString(36).slice(2,8).toUpperCase();creating=true;start()};$('pick').lastElementChild.prepend(mk);
