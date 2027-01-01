let ready=false,db,uid,R_,slot,mapNo=0,mapArea=-1,isHost=false,hostId,members={},slots={},pdata={},netK=null,kLife=0,kWait=30,lastSent='',online=true,offset=0,joining=false,cloud='',netErr='';
const MAX=10,STALE=30000,rr=p=>R_.child(p),fail=e=>say('Firebase: '+(e.code||e.message)),quiet=()=>{};
const now=()=>Date.now()+offset,fresh=s=>s&&now()-s.t<STALE,stamp=()=>({u:uid,t:firebase.database.ServerValue.TIMESTAMP});
const live=()=>new Set(Object.values(slots).filter(fresh).map(s=>s.u));
async function login(){if(uid)return;if(!window.firebase)throw Error('SDK gagal dimuat');firebase.apps.length||firebase.initializeApp(FB_CONFIG);db=firebase.database();
 uid=(await new Promise((ok,no)=>{const off=firebase.auth().onAuthStateChanged(u=>{off();u?ok(u):firebase.auth().signInAnonymously().then(c=>ok(c.user),no)})})).uid;
 const c=(await db.ref('users/'+uid).once('value')).val();
 if(c&&!S.coin&&!S.own.length&&!S.inv.some(n=>n)&&!S.col.some(n=>n)){S.coin=c.coin||0;S.own=Object.values(c.own||{});S.inv=TYPES.map((t,i)=>(c.inv||{})[i]||0);S.col=TYPES.map((t,i)=>(c.col||{})[i]||0);save()}
 ready=true;
 db.ref('.info/serverTimeOffset').on('value',s=>offset=s.val()||0);
 db.ref('.info/connected').on('value',s=>{const was=online;online=!!s.val();if(R_&&!was&&online)join(true)})}
setInterval(()=>{if(!uid||!ready)return;const d={name:S.name,coin:S.coin,inv:S.inv,own:S.own,col:S.col,c:S.c},j=JSON.stringify(d);if(j!=cloud){cloud=j;db.ref('users/'+uid).set(d).catch(fail)}},8000);
setInterval(()=>{if(R_)rr('slots/'+slot).set(stamp()).catch(()=>join(true))},10000);
const clearFrogs=()=>{frogs.forEach(f=>scene.remove(f));frogs.length=0};
function addFrog(id,d){const n=frogs.length;sp0(d.t,false);const f=frogs.splice(n,1)[0];f.fid=id;f.d=d;f.wait=1e9;f.position.set(d.x,groundY(d.x,d.z),d.z);frogs.push(f)}
function newFrog(){const r=Math.random(),t=r<.02?3:r<.07?2:r<.13?6:r<.21?1:r<.34?5:r<.5?4:0;rr('frogs').push({t,x:+R(-33,33).toFixed(1),z:+R(-33,33).toFixed(1)}).catch(fail)}
leave=async function(){const r=R_;if(!r)return;R_=null;['slots','members','players','frogs','claims','king','meta/host','meta/area'].forEach(p=>r.child(p).off());Object.keys(others).forEach(drop);isHost=false;
 await Promise.all(['players/'+uid,'members/'+uid,'slots/'+slot].map(p=>{r.child(p).onDisconnect().cancel();return r.child(p).remove().catch(quiet)}))};
// Ambil satu slot: peta lama dulu (reconnect), lalu nomor terkecil
async function findSlot(again){const old=(await db.ref('active/'+uid).once('value')).val();
 if(old)await db.ref('rooms/'+old.r+'/slots/'+old.s).remove().catch(quiet);
 const pref=again&&mapArea==S.area?mapNo:0,order=function*(){if(pref)yield pref;for(let n=1;n<10000;n++)if(n!=pref)yield n};
 for(const n of order()){const r=db.ref('rooms/'+S.area+'-'+n),sl=(await r.child('slots').once('value')).val()||{};
  for(let s=0;s<MAX;s++){if(fresh(sl[s])&&sl[s].u!=uid)continue;
   try{await db.ref('active/'+uid).set({r:S.area+'-'+n,s:''+s});
    const res=await r.child('slots/'+s).transaction(c=>c&&c.u!=uid&&fresh(c)?undefined:stamp(),undefined,false);
    if(res.committed)return{r,n,s:''+s,empty:!Object.values(sl).some(x=>x.u!=uid&&fresh(x))}}catch(e){if(!/permission/i.test(e.code||e.message))throw e}}}
 throw Error('Tidak ada slot (cek Rules)')}
join=async function(again){if(joining)return;joining=true;
 try{S.name=$('nm').value.trim().slice(0,12)||'Pemain';save();await leave();netErr='Mencari peta...';clearFrogs();await login();
  const f=await findSlot(again),r=f.r;slot=f.s;mapNo=f.n;mapArea=S.area;
  await r.child('members/'+uid).set(slot);
  for(const p of['players/'+uid,'members/'+uid,'slots/'+slot])await r.child(p).onDisconnect().remove();
  if(state=='menu'||document.hidden){for(const p of['members/'+uid,'slots/'+slot])await r.child(p).remove();return}
  R_=r;netErr='';hostId=undefined;members={};slots={};pdata={};netK=null;lastSent='';kWait=R(25,45);clearFrogs();
  rr('slots').on('value',s=>{slots=s.val()||{};sync();claimHost()});
  rr('members').on('value',s=>{members=s.val()||{};claimHost()});
  rr('meta/host').on('value',s=>{hostId=s.val();if(hostId==uid&&!isHost){kLife=20;}isHost=hostId==uid;claimHost()});
    rr('players').on('value',s=>{pdata=s.val()||{};sync()});
  rr('frogs').on('value',s=>{const all=s.val()||{};for(let i=frogs.length;i--;){const g=frogs[i];if(!all[g.fid]){scene.remove(g);frogs.splice(i,1)}else g.d=all[g.fid]}
   for(const id in all)if(!frogs.some(g=>g.fid==id))addFrog(id,all[id])});
  rr('claims').on('value',s=>{if(isHost)for(const i in s.val()||{})rr('frogs/'+i).remove().then(()=>rr('claims/'+i).remove()).catch(quiet)});
  rr('king').on('value',s=>{netK=s.val()});say(`Masuk ke ${AREAS[S.area].n}, peta ${mapNo}`)
 }catch(e){netErr='Gagal terhubung, main sendiri: '+(e.code||e.message);say(netErr);if(!frogs.length)for(let i=0;i<14;i++)spawn()}finally{joining=false}};
const num=(v,m)=>Math.min(m,Math.max(0,v|0));
function safe(d){const c={...DEF.c,...d.c};c.char=num(c.char,4);c.net=num(c.net,3);c.outfit=num(c.outfit,13);c.hat=num(c.hat,6);return{...d,c}}
function sync(){const a=live();for(const i in others)if(!pdata[i]||!a.has(i))drop(i);
 for(const i in pdata){if(i==uid||!a.has(i))continue;const d=safe(pdata[i]),o=others[i]||={d,k:d.k,dead:d.dead};if(d.k>o.k)say(d.n+' menangkap kodok');if(d.dead&&!o.dead)say(d.n+' ditelan Raja Kodok!');Object.assign(o,{d,k:d.k,dead:d.dead,seen:Date.now()})}}
function claimHost(){if(!R_||hostId===undefined||members[uid]==null||(hostId&&members[hostId]!=null&&live().has(hostId)))return;rr('meta/host').set(uid).catch(quiet)}
setInterval(()=>{if(!R_)return;if(state=='menu')return leave();
 sync();claimHost();
 const d={n:S.name,x:+pos.x.toFixed(1),z:+pos.z.toFixed(1),r:+player.rotation.y.toFixed(1),c:S.c,k:total,s:swing>0?1:0,dead:state=='end'?1:0},j=JSON.stringify(d);
 if(j!=lastSent){lastSent=j;rr('players/'+uid).set(d).catch(fail)}
 if(!isHost)return;
 const a=live(),alive=[d,...Object.entries(pdata).filter(([i])=>i!=uid&&a.has(i)).map(e=>e[1])].filter(p=>!p.dead&&!inHut(p.x,p.z));
 if(frogs.length<14)newFrog();
 for(const f of frogs){const near=alive.find(p=>Math.hypot(p.x-f.d.x,p.z-f.d.z)<2.5);if(Math.random()<(near?.12:.025)){const g=near?Math.atan2(f.d.x-near.x,f.d.z-near.z):R(0,6.28),l=R(1,3);
  rr('frogs/'+f.fid).update({x:+clamp(f.d.x+Math.sin(g)*l,-34,34).toFixed(1),z:+clamp(f.d.z+Math.cos(g)*l,-34,34).toFixed(1)}).catch(quiet)}}
 if(netK&&!alive.length){kWait=R(30,60);rr('king').remove()}
 else if(!netK){if((kWait-=.25)<=0&&alive.length){kLife=30;rr('king').set({x:R(-30,30),z:-34}).catch(fail)}}
 else if((kLife-=.25)<=0){kWait=R(30,60);rr('king').remove()}
 else if(alive.length&&kLife<27){const dist=p=>Math.hypot(p.x-netK.x,p.z-netK.z),p=alive.sort((x,y)=>dist(x)-dist(y))[0],l=dist(p)||1,v=Math.min(.9,l);
  rr('king').set({x:+(netK.x+(p.x-netK.x)/l*v).toFixed(2),z:+(netK.z+(p.z-netK.z)/l*v).toFixed(2)}).catch(fail)}},250);
const u1=update;update=dt=>{if(R_){kt=1e9;kl=1e9;
  if(netK&&!king){king=makeKing();king.position.set(netK.x,0,netK.z);tone(90,1.2,.6,'sawtooth',50)}if(!netK&&king){scene.remove(king);king=null}}
 u1(dt);if(!R_){if(netErr)$('mis').textContent=netErr;return}
 for(const f of frogs){const dx=f.d.x-f.position.x,dz=f.d.z-f.position.z,l=Math.hypot(dx,dz);if(l>.05){f.position.x+=dx*.12;f.position.z+=dz*.12;f.position.y=groundY(f.position.x,f.position.z)+Math.min(1,l)*.5;f.rotation.y=Math.atan2(dx,dz)}}
 if(king&&netK){king.position.x+=(netK.x-king.position.x)*.15;king.position.z+=(netK.z-king.position.z)*.15}
 $('mis').innerHTML=`${AREAS[S.area].n}, peta ${mapNo} (${Object.keys(others).length+1}/10)<br>${online?'● online':'○ menyambung ulang...'}<br>`;
 [S.name+' (kamu)',...Object.values(others).map(o=>o.d.n)].forEach(n=>$('mis').append(n,document.createElement('br')))};
const g1=grab;grab=()=>{if(!R_)return g1();if(tryMount())return;if(swing>0)return;swing=.45;const fx=-Math.sin(yaw),fz=-Math.cos(yaw);let best,bd=netOn?NETS[S.c.net].r:1.8;
 for(const f of frogs){const dx=f.position.x-pos.x,dz=f.position.z-pos.z,l=Math.hypot(dx,dz);if(l<bd&&(l<.9||(dx*fx+dz*fz)/l>.4)){best=f;bd=l}}
 if(!best)return say('Tidak ada kodok dalam jangkauan');const t=best.d.t,r=R_;if(Math.random()>TYPES[t].ch+NETS[S.c.net].b)return say('Kodok lolos!');
 r.child('claims/'+best.fid).set(uid).then(()=>{S.inv[t]++;S.col[t]++;total++;save();say(TYPES[t].n+' tertangkap!');r.child('frogs/'+best.fid).remove().catch(quiet)}).catch(()=>say('Gagal: kodok sudah diambil atau terlalu jauh'))};
document.addEventListener('visibilitychange',()=>{if(document.hidden)leave();else if(uid&&state!='menu')join(true)});
