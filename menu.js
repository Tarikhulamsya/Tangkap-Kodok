if(!S.ref){S.ref=1;S.c.hat=0;S.c.bag=0;save()}
function renderSell(){const el=$('sl');el.innerHTML=`<p>Koin: <b>${S.coin}</b></p>`;const g=document.createElement('div');g.className='cards';el.append(g);
 TYPES.forEach((t,i)=>{if(!S.inv[i])return;const c=document.createElement('div');c.className='card';c.innerHTML=`<i style="background:#${t.c.toString(16).padStart(6,'0')}"></i><b>${t.n}</b><small>${S.inv[i]} ekor, @${t.p} koin</small>`;
  btn(c,'Jual '+t.p*S.inv[i],()=>{S.coin+=t.p*S.inv[i];S.inv[i]=0;save();tone(880,.2,.3);renderSell()});g.append(c)});
 if(!S.inv.some(n=>n))el.insertAdjacentHTML('beforeend','<p>Belum ada kodok untuk dijual.</p>')}
function menuUI(){for(const[id,n,cur,pick]of[['who',CHARS,S.c.char,i=>{S.c.char=i;scene.remove(player);player=makeChar();scene.add(player)}],['where',AREAS.map(a=>a.n),S.area,i=>{S.area=i;build()}]]){
 const el=$(id);el.innerHTML='';n.forEach((name,i)=>{const b=document.createElement('button');b.textContent=name;b.className=i==cur?'sel':'';
  if(id=='where')b.style.background=`linear-gradient(#${AREAS[i].sky.toString(16).padStart(6,'0')} 45%,#4f7a2a 46%,#23461c)`;
  b.onclick=()=>{audio();pick(i);save();menuUI()};el.append(b)})}
 const w=$('wear');w.innerHTML='';for(const it of SHOP.filter(i=>i[0]=='outfit'&&owned(i))){const b=document.createElement('button');b.textContent=it[2];b.className=S.c.outfit===it[1]?'sel':'';b.onclick=()=>{audio();S.c.outfit=it[1];save();scene.remove(player);player=makeChar();scene.add(player);menuUI()};w.append(b)}
 $('adesc').textContent=AREAS[S.area].d}
function renderBag(){const el=$('bl'),N=['Kayu','Biru','Pelangi','Emas'],card=(col,a,b)=>`<div class="card"><i style="background:${col}"></i><b>${a}</b><small>${b}</small></div>`;
 el.innerHTML=`<p>Perlengkapan</p><div class="cards">${card('#ffd23f','Koin',S.coin)}${card('#8a5a2b','Jaring '+N[S.c.net],netOn?'Dipakai':'Disimpan')}${card(S.c.bagc,'Tas',S.c.bag?'Dipakai':'Tidak dipakai')}</div><p>Koleksi kodok</p><div class="cards">${TYPES.map((t,i)=>card(S.col[i]?'#'+t.c.toString(16).padStart(6,'0'):'#555',S.col[i]?t.n:'Belum ditemukan',`Ditangkap ${S.col[i]}, di tas ${S.inv[i]}`)).join('')}</div>`}
$('mbtn').onclick=()=>pause();
const sh2=show;show=id=>{sh2(id);if(id=='sell')renderSell();if(id=='bag')renderBag();if(id=='menu')menuUI()};
show('menu');
