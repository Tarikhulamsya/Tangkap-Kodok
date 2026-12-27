const al0=build;build=()=>{al0();const q=S.s.quality,d=new THREE.Object3D(),col=new THREE.Color(),mx=new THREE.Matrix4();
 const inst=(geo,mat,n,fn)=>{const m=new THREE.InstancedMesh(geo,M(mat),n);for(let i=0;i<n;i++){d.rotation.set(0,0,0);d.scale.set(1,1,1);fn(i);d.updateMatrix();m.setMatrixAt(i,d.matrix)}m.castShadow=q>1;m.receiveShadow=true;m.frustumCulled=false;scene.add(m);return m};
 const noise=(x,z)=>Math.sin(x*.21+z*.13)+Math.sin(x*.07-z*.29);
 scene.children.forEach(o=>{const p=o.geometry&&o.geometry.parameters;
  // pematang: tepi membulat dan tidak lurus
  if(p&&(p.width==1.3||p.depth==1.3)&&p.height==.34){const along=p.width==1.3,g=new THREE.BoxGeometry(p.width,.34,p.depth,along?8:150,2,along?150:8),v=g.attributes.position;
   for(let i=0;i<v.count;i++){const x=v.getX(i),z=v.getZ(i),u=along?x:z,l=along?z:x,e=Math.min(1,Math.abs(u)/.65),w=u*(1+.16*Math.sin(l*2.1)+.09*Math.sin(l*5.7));
    if(v.getY(i)>0)v.setY(i,.17-Math.pow(e,4)*.17+Math.sin(l*3.3+u*7)*.018);along?v.setX(i,w):v.setZ(i,w)}g.computeVertexNormals();o.geometry.dispose();o.geometry=g}
  // padi: tinggi, kemiringan, dan warna beragam per rumpun
  if(o.isInstancedMesh&&o.count>2000){for(let i=0;i<o.count;i++){o.getMatrixAt(i,mx);mx.decompose(d.position,d.quaternion,d.scale);const k=noise(d.position.x,d.position.z);
     d.scale.y*=1+k*.13+R(-.2,.2);d.rotation.set(R(-.14,.14),R(0,6.28),R(-.14,.14));d.updateMatrix();o.setMatrixAt(i,d.matrix);o.setColorAt(i,col.setHSL(.2+k*.025+R(-.02,.02),.45,.72+R(-.12,.16)))}
   o.instanceMatrix&&(o.instanceMatrix.needsUpdate=true)}});
 const edge=()=>{const s=Math.random()<.5?-1:1,u=R(-40,40),e=R(37.5,41)*s;return Math.random()<.5?[u,e]:[e,u]};
 // lumpur basah dan tanah kering
 for(const[c,y,r]of[[0x35271a,.004,.25],[0x8b7047,.006,.8]])inst(new THREE.CircleGeometry(1,11),c,[40,90,150][q],()=>{d.position.set(R(-35,35),y,R(-35,35));d.rotation.set(-1.5708,0,R(0,6));d.scale.set(R(.5,1.8),R(.3,1),1)}).material.roughness=r;
 inst(new THREE.DodecahedronGeometry(.3,1),0x8f8b7e,[60,130,200][q],i=>{const z=i%2?1.45:-1.45;d.position.set(i<80?R(-36,36):edge()[0],.08,i<80?z+R(-.1,.1):edge()[1]);d.rotation.set(R(0,3),R(0,3),0);d.scale.set(R(.5,1.1),R(.3,.7),R(.5,1))});
 inst(new THREE.IcosahedronGeometry(.6,1),0x4d7f2c,[80,180,300][q],()=>{const[x,z]=edge();d.position.set(x,R(.1,.4),z);d.scale.set(R(.6,1.5),R(.5,1.1),R(.6,1.5))});
 // rumpun bambu
 const cl=[];for(let i=0;i<[8,14,20][q];i++){const a=i*2.4;cl.push([Math.cos(a)*41,Math.sin(a)*41])}
 const stem=[];cl.forEach(([x,z])=>{for(let j=0;j<7;j++)stem.push([x+R(-.9,.9),z+R(-.9,.9),R(3.5,6)])});
 inst(cyl(.07,.09,1,7),0x8da83f,stem.length,i=>{const[x,z,h]=stem[i];d.position.set(x,h/2,z);d.scale.set(1,h,1)});
 inst(cyl(.1,.1,.06,7),0x5f7528,stem.length*4,i=>{const[x,z,h]=stem[i>>2];d.position.set(x,h*(i%4+1)/5,z)});
 inst(new THREE.SphereGeometry(.35,6,4),0x6f9c30,stem.length*7,i=>{const[x,z,h]=stem[i%stem.length];d.position.set(x+R(-.8,.8),h+R(-1.2,.3),z+R(-.8,.8));d.rotation.set(R(-.5,.5),R(0,6),R(-.6,.6));d.scale.set(1.5,.08,.28)});
 // pagar kayu
 inst(cyl(.08,.1,1.1,7),0x7a5a35,41,i=>{d.position.set(-40+i*2,.5,-39.6);d.rotation.z=R(-.08,.08)});
 for(const y of[.5,.85])mesh(scene,box(80,.09,.07),0x8a6a42,0,y,-39.6);
 // pondok: atap ijuk, lantai papan, pagar samping, tikar, keranjang
 inst(box(.035,.75,.035),0xb8934c,[180,380,600][q],i=>{const s=i%4,u=R(-1,1),k=R(.05,.9),r=2.85*(1-k)+.05,x=s<2?u*r:(s==2?r:-r),z=s<2?(s?-r:r):u*r;d.position.set(6+x,2.97+k*1.72,6+z);d.rotation.set(s<2?(s?1:-1):0,0,s>1?(s==2?1:-1):0)});
 for(let i=0;i<10;i++)mesh(scene,box(.47,.04,3.95),i%2?0x96703f:0x855f35,3.75+i*.5,.515,6);
 for(const x of[3.95,8.05]){mesh(scene,box(.08,.08,3),0x6b4a28,x,1.3,6);for(let z=4.8;z<7.4;z+=.5)mesh(scene,cyl(.035,.035,.8,6),0x8da83f,x,.9,z)}
 mesh(scene,box(2.4,.03,1.8),0xc9a968,5.8,.55,5.7);mesh(scene,cyl(.32,.22,.45,12),0xa77b3f,7.4,.76,4.9)};
build();
