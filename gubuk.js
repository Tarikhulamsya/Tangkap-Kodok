// Gubuk baru: panggung bambu, atap rumbia bertingkat, dinding anyaman. Posisi tiang dan lantai sama dengan versi lama.
const anyam=()=>canvasTex('anyam',128,(x,s)=>{for(let i=0;i<8;i++)for(let j=0;j<8;j++){const h=(i+j)%2,g=x.createLinearGradient(i*16,j*16,i*16+(h?0:16),j*16+(h?16:0));g.addColorStop(0,'#7c5a2a');g.addColorStop(.5,'#d6b474');g.addColorStop(1,'#7c5a2a');x.fillStyle=g;x.fillRect(i*16,j*16,15,15)}},2,true);
function atap(g,w,d,y,h,ridge,mat){const v=[],uv=[],N=10,pt=(side,u,k)=>{const W=w*(1-k)+ridge*k,D=d*(1-k)+.06*k,e=u*2-1,lift=Math.pow(Math.abs(e),4)*.28*(1-k),yy=y+h*Math.pow(k,1.25)+lift+(k==0?Math.sin(u*47)*.04:0);
  return side<2?[e*W,yy,(side?-1:1)*D]:[(side==2?1:-1)*W,yy,e*D]};
 for(let s=0;s<4;s++)for(let i=0;i<N;i++)for(let j=0;j<4;j++){const q=[[i,j],[i+1,j],[i+1,j+1],[i,j],[i+1,j+1],[i,j+1]];for(const[a,b]of q){v.push(...pt(s,a/N,b/4));uv.push(a/N*2,b/4*1.3)}}
 const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(v,3));geo.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));geo.computeVertexNormals();mesh(g,geo,mat)}
function gubuk(cx,cz,scale,tint){const g=new THREE.Group(),kayu=M(tint,{map:woodTex()}),bambu=M(0xb9b35a,{roughness:.5}),tali=M(0x3a2a14),dinding=M(0xffffff,{map:anyam(),side:THREE.DoubleSide}),rumbia=M(0xd8c090,{map:thatchTex(),side:THREE.DoubleSide,roughness:1});
 g.position.set(cx,0,cz);g.scale.set(scale,scale,scale);scene.add(g);const P=(geo,m,x,y,z)=>mesh(g,geo,m,x,y,z);
 const batang=(x,y,z,len,r,axis)=>{const o=P(cyl(r,r*1.08,len,10),bambu,x,y,z);if(axis=='x')o.rotation.z=1.5708;if(axis=='z')o.rotation.x=1.5708;for(let k=-len/2+.35;k<len/2;k+=.6)P(cyl(r*1.22,r*1.22,.035,10),tali,x+(axis=='x'?k:0),y+(axis?0:k),z+(axis=='z'?k:0)).rotation.copy(o.rotation)};
 for(const x of[-2,2])for(const z of[-1.5,1.5]){P(cyl(.24,.3,.18,9),M(0x77746a),x,.09,z);batang(x,1.55,z,2.9,.12)}
 for(let i=0;i<14;i++)P(box(.31,.09,3.7),kayu,-2.08+i*.32,.45,0);
 for(const z of[-1.55,1.55]){batang(0,.34,z,4.5,.09,'x');batang(0,2.78,z,4.7,.09,'x')}for(const x of[-2,2])batang(x,2.78,0,3.6,.08,'z');
 // dinding belakang dengan jendela
 P(box(1.35,2.1,.08),dinding,-1.32,1.6,-1.5);P(box(1.35,2.1,.08),dinding,1.32,1.6,-1.5);P(box(1.3,.75,.08),dinding,0,.9,-1.5);P(box(1.3,.5,.08),dinding,0,2.42,-1.5);
 for(const[w,h,x,y]of[[1.4,.08,0,1.3],[1.4,.08,0,2.17],[.08,.9,-.66,1.73],[.08,.9,.66,1.73],[.05,.85,0,1.73]])P(box(w,h,.14),kayu,x,y,-1.47);
 const daun=P(box(.62,.84,.06),dinding,-1.02,1.73,-1.27);daun.rotation.y=-.75;
 for(const x of[-2,2]){P(box(.07,.75,1.5),dinding,x,.9,-.75);for(let z=0;z<=1.5;z+=.25)batang(x,.86,z,.75,.028);batang(x,1.26,.75,1.6,.05,'z')}
 // atap dua tingkat, bubungan melengkung, tanduk bambu
 atap(g,3.15,2.55,2.72,.85,1.75,rumbia);atap(g,2.05,1.55,3.52,1.05,1.15,rumbia);
 batang(0,4.6,0,2.6,.09,'x');for(const x of[-1.2,1.2])for(const s of[-1,1]){const o=P(cyl(.05,.07,.9,7),bambu,x,4.72,s*.14);o.rotation.x=s*.65}
 for(let i=0;i<3;i++)P(box(1.25,.1,.36),kayu,0,.36-i*.13,2.02+i*.3);
 // lampu, keranjang, cangkul, caping, tanaman merambat
 batang(1.35,2.62,1.75,.35,.015);P(ball(.14,12),M(0xffd27a,{emissive:0xffa530,emissiveIntensity:AREAS[S.area].night?1.2:.25}),1.35,2.32,1.75);for(const y of[2.18,2.46])P(cyl(.1,.1,.05,10),tali,1.35,y,1.75);
 for(const[x,z,r]of[[-1.5,-.9,.36],[-.85,-1.05,.24]]){P(cyl(r,r*.65,r*1.5,14),dinding,x,.5+r*.75,z);P(new THREE.TorusGeometry(r,.035,8,18),tali,x,.5+r*1.5,z).rotation.x=1.5708}
 const pacul=P(cyl(.03,.03,1.7,8),kayu,2.22,.85,.5);pacul.rotation.z=.18;P(box(.08,.34,.3),M(0x55585c,{metalness:.7,roughness:.4}),2.4,.14,.5);
 P(new THREE.ConeGeometry(.38,.18,24),M(0xd8b45a,{map:anyam()}),.95,2.0,-1.38).rotation.x=1.45;
 for(let i=0,n=[24,50,110][S.s.quality];i<n;i++){const s=i%2?2.08:-2.08,k=i/n,l=P(ball(.07,6),M(i%3?0x3f7d2a:0x66a035),s+Math.sin(k*19)*.13,.15+k*2.7,-1.5+Math.cos(k*23)*.14+R(-.05,.05));l.scale.set(1,.45,1.5);l.rotation.y=R(0,6)}
 return g}
const gk0=build;build=()=>{gk0();
 for(const o of scene.children){const p=o.geometry&&o.geometry.parameters;if(o.isMesh&&((!o.isInstancedMesh&&Math.abs(o.position.x-6)<=2.6&&Math.abs(o.position.z-6)<=2.8)||(o.isInstancedMesh&&p&&p.width==.035)))o.visible=false}
 gubuk(6,6,1,0xb08050);if(S.s.quality>1){gubuk(-44,-14,.85,0x8a6a48).rotation.y=1.3;gubuk(43,20,1.15,0xc29466).rotation.y=-1.9}};
build();
