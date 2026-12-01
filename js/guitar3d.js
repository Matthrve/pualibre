/* PúaLibre · guitarra eléctrica 3D (Three.js r128) */
/* ---------- guitarra 3D ---------- */
(function(){
  const $=s=>document.querySelector(s),{pluck,audio,COL}=window.PL||{};if(!pluck)return;
  const T=window.THREE,canvas=$('#g3d');if(!T)return;
  let R;try{R=new T.WebGLRenderer({canvas,antialias:true,alpha:true})}catch(e){return}
  R.setPixelRatio(Math.min(2,devicePixelRatio||1));R.outputEncoding=T.sRGBEncoding;R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=1;
  const scene=new T.Scene(),camera=new T.PerspectiveCamera(32,1,.1,500);camera.position.set(0,0,62);
  const env=new T.Scene();const box=(c,x,y,z,w,h,d)=>{const m=new T.Mesh(new T.BoxGeometry(w,h,d),new T.MeshBasicMaterial({color:c}));m.position.set(x,y,z);env.add(m)};
  env.background=new T.Color('#05050a');box('#ffffff',0,30,0,18,1,5);box('#101a55',-30,0,0,1,30,30);box('#3a0a28',30,0,0,1,30,30);box('#3a1806',0,0,-30,20,6,1);box('#ffffff',-10,8,30,8,1.5,1);box('#ffffff',12,-4,30,4,8,1);
  const pm=new T.PMREMGenerator(R);scene.environment=pm.fromScene(env,.04).texture;
  scene.add(new T.AmbientLight('#ffffff',.06));
  const key=new T.DirectionalLight('#fff1e0',.9);key.position.set(10,20,30);scene.add(key);
  const blue=new T.SpotLight('#4a63ff',1.5,140,.6,.5);blue.position.set(-40,25,25);scene.add(blue);
  const mag=new T.SpotLight('#ff3aa8',.9,140,.6,.5);mag.position.set(40,-20,25);scene.add(mag);
  const rim=new T.PointLight('#ff8a3d',1.4,80);rim.position.set(0,0,-18);scene.add(rim);
  const M={body:new T.MeshPhysicalMaterial({color:'#b0101f',metalness:.1,roughness:.42,clearcoat:1,clearcoatRoughness:.05,envMapIntensity:.7}),
    guard:new T.MeshPhysicalMaterial({color:'#16161a',roughness:.3,clearcoat:.8,envMapIntensity:.6}),
    chrome:new T.MeshStandardMaterial({color:'#f2f2f2',metalness:1,roughness:.16}),
    maple:new T.MeshPhysicalMaterial({color:'#b77a35',roughness:.5,clearcoat:.5,envMapIntensity:.4}),
    rose:new T.MeshStandardMaterial({color:'#3a2114',roughness:.75}),
    cream:new T.MeshStandardMaterial({color:'#1c1c20',roughness:.45,envMapIntensity:.5}),
    pearl:new T.MeshStandardMaterial({color:'#ffffff',roughness:.2,metalness:.2}),
    dark:new T.MeshStandardMaterial({color:'#222',roughness:.5}),
    str:new T.MeshStandardMaterial({color:'#e8e8e8',metalness:1,roughness:.22,emissive:'#000'})};
  Object.values(M).forEach(m=>m.color&&m.color.convertSRGBToLinear());
  const gtrG=new T.Group(),inner=new T.Group();gtrG.add(inner);scene.add(gtrG);
  const ext=(shape,depth,mat,z,bev)=>{const g=new T.ExtrudeGeometry(shape,{depth,bevelEnabled:!!bev,bevelThickness:bev||0,bevelSize:bev?bev*1.2:0,bevelSegments:6,curveSegments:48});const m=new T.Mesh(g,mat);m.position.z=z;inner.add(m);return m};
  const bs=new T.Shape();bs.moveTo(-9,0);bs.bezierCurveTo(-9,-4.6,-6,-6.9,-2,-6.4);bs.bezierCurveTo(1,-6,2.2,-4.2,4,-4.1);bs.bezierCurveTo(6,-4,8.3,-5.6,10,-4.9);bs.bezierCurveTo(11.1,-4.4,10.6,-2.6,8.6,-2.05);bs.lineTo(8.6,2.05);
  bs.bezierCurveTo(10.6,2.6,12.2,3.7,11.8,4.9);bs.bezierCurveTo(11.3,6.1,9,5.7,7.5,4.7);bs.bezierCurveTo(5.5,3.7,3,4.5,1.5,5.5);bs.bezierCurveTo(-1,7.1,-6,7.3,-8,4.6);bs.bezierCurveTo(-9.2,3,-9,1.5,-9,0);
  ext(bs,1.5,M.body,-.75,.28);
  const gs=new T.Shape();gs.moveTo(-5.4,.6);gs.splineThru([new T.Vector2(-4.2,-2.6),new T.Vector2(-.5,-3.6),new T.Vector2(4,-3.2),new T.Vector2(7.2,-1.8),new T.Vector2(8.5,-1.4)]);gs.lineTo(8.5,1.4);gs.splineThru([new T.Vector2(7.4,3.1),new T.Vector2(4,3.6),new T.Vector2(.5,4.6),new T.Vector2(-3.2,4.1),new T.Vector2(-5.4,.6)]);
  ext(gs,.08,M.guard,1.03);
  const add=(geo,mat,x,y,z,rx,ry,rz)=>{const m=new T.Mesh(geo,mat);m.position.set(x,y,z);if(rx)m.rotation.x=rx;if(ry)m.rotation.y=ry;if(rz)m.rotation.z=rz;inner.add(m);return m};
  [[7.3,0],[4.9,0],[2.1,.12]].forEach(([x,r])=>{add(new T.BoxGeometry(.75,2.9,.32),M.cream,x,0,1.25,0,0,r);for(let i=0;i<6;i++)add(new T.CylinderGeometry(.07,.07,.06,10),M.chrome,x+Math.sin(r)*(i-2.5)*.42*-1,(i-2.5)*.42,1.43,Math.PI/2)});
  add(new T.BoxGeometry(1.7,3.2,.22),M.chrome,-.4,0,1.18);for(let i=0;i<6;i++)add(new T.BoxGeometry(.5,.34,.28),M.chrome,-.1+(i%2)*.15,-1.05+i*.42,1.38);
  [[-1.2,-2.9],[-2.7,-2.4],[-4,-1.6]].forEach(([x,y])=>add(new T.CylinderGeometry(.48,.52,.5,24),M.cream,x,y,1.33,Math.PI/2));
  add(new T.BoxGeometry(.9,.18,.12),M.chrome,1.2,-3.3,1.15,0,0,.5);
  const S=22,fx=f=>S-S*(1-Math.pow(2,-f/12)),wAt=x=>.83+(.27)*(S-x)/(S-6.2);
  const tz=(x0,x1,w0,w1)=>{const s=new T.Shape();s.moveTo(x0,-w0);s.lineTo(x1,-w1);s.lineTo(x1,w1);s.lineTo(x0,w0);s.closePath();return s};
  ext(tz(7.6,22.1,1.12,.86),.55,M.maple,.65);ext(tz(6.2,22,1.1,.83),.26,M.rose,1.2);
  for(let f=1;f<=21;f++){const x=fx(f);add(new T.BoxGeometry(.07,wAt(x)*2,.09),M.chrome,x,0,1.5)}
  const inl=(x,y)=>add(new T.CylinderGeometry(.13,.13,.03,20),M.pearl,x,y,1.465,Math.PI/2);
  [3,5,7,9,15,17,19,21].forEach(f=>inl((fx(f)+fx(f-1))/2,0));inl((fx(12)+fx(11))/2,.45);inl((fx(12)+fx(11))/2,-.45);
  add(new T.BoxGeometry(.18,1.72,.3),M.cream,22.05,0,1.55);
  const hs=new T.Shape();hs.moveTo(22,-.83);hs.splineThru([new T.Vector2(24.5,-.95),new T.Vector2(27.5,-1.3),new T.Vector2(29.6,-1)]);hs.splineThru([new T.Vector2(30,.2),new T.Vector2(28.8,1.85),new T.Vector2(26.8,2.1),new T.Vector2(24.6,1.45),new T.Vector2(22.6,.95)]);hs.lineTo(22,.83);
  ext(hs,.45,M.maple,.85,.08);
  const yb=s=>-1.05+(6-s)*.42,yn=s=>-.7+(6-s)*.28,post=s=>{const i=6-s,x=23.3+i*1.08;return[x,.62+i*.21]};
  for(let s=1;s<=6;s++){const [px,py]=post(s);add(new T.CylinderGeometry(.13,.13,.42,14),M.chrome,px,py,1.5,Math.PI/2);add(new T.CylinderGeometry(.24,.24,.08,20),M.chrome,px,py,1.32,Math.PI/2);
    add(new T.BoxGeometry(.32,.75,.18),M.chrome,px,py+.62,1.1);add(new T.CylinderGeometry(.28,.28,.14,20),M.cream,px,py+1.12,1.1)}
  const cyl=(a,b,r,mat)=>{const d=new T.Vector3().subVectors(b,a),len=d.length(),m=new T.Mesh(new T.CylinderGeometry(r,r,len,10,1),mat);m.position.copy(a).addScaledVector(d,.5);m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize());inner.add(m);return m};
  const strings={},hits=[];
  for(let s=1;s<=6;s++){const r=[.016,.02,.026,.032,.038,.045][s-1],mat=M.str.clone(),a=new T.Vector3(-.1,yb(s),1.6),b=new T.Vector3(22.05,yn(s),1.72),[px,py]=post(s);
    const m=cyl(a,b,r,mat);cyl(b,new T.Vector3(px,py,1.62),r,mat);const h=cyl(a,b,.22,new T.MeshBasicMaterial({visible:false}));h.userData.s=s;hits.push(h);strings[s]={m,mat,amp:0}}
  inner.position.set(-10.5,0,0);inner.traverse(o=>{if(o.isMesh)o.castShadow=false});
  const pg=new T.BufferGeometry(),pn=420,pos=new Float32Array(pn*3);for(let i=0;i<pn;i++){pos[i*3]=(Math.random()-.5)*90;pos[i*3+1]=(Math.random()-.5)*60;pos[i*3+2]=(Math.random()-.5)*40}
  pg.setAttribute('position',new T.BufferAttribute(pos,3));const pts=new T.Points(pg,new T.PointsMaterial({color:'#ffd9b0',size:.18,transparent:true,opacity:.55,blending:T.AdditiveBlending,depthWrite:false}));scene.add(pts);
  const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;let W=1,H=1,wide=true;
  function size(){if(!canvas.clientWidth)return;W=canvas.clientWidth;H=canvas.clientHeight;R.setSize(W,H,false);camera.aspect=W/H;camera.updateProjectionMatrix();wide=W>900;
    gtrG.position.set(wide?15:0,wide?-1:-13,0);const s=wide?Math.min(1.05,W/1650):Math.min(.95,W/560);gtrG.scale.setScalar(s)}
  new ResizeObserver(size).observe(canvas);size();
  const ray=new T.Raycaster(),ptr=new T.Vector2(),look={x:0,y:0};let down=false,lastS=null,hoverS=null,t0=performance.now(),seen=false;
  const pick=e=>{const r=canvas.getBoundingClientRect();ptr.set((e.clientX-r.left)/r.width*2-1,-((e.clientY-r.top)/r.height)*2+1);ray.setFromCamera(ptr,camera);const h=ray.intersectObjects(hits)[0];return h?h.object.userData.s:null};
  window.__g3pluck=s=>{if(strings[s])strings[s].amp=1};
  const strike=s=>{pluck(s,0);if(!seen){seen=true;$('#chip').style.opacity=0}};
  canvas.addEventListener('pointermove',e=>{const r=canvas.getBoundingClientRect();look.x=(e.clientX-r.left)/r.width-.5;look.y=(e.clientY-r.top)/r.height-.5;const s=pick(e);hoverS=s;canvas.style.cursor=s?'pointer':'default';if(down&&s&&s!==lastS){strike(s);lastS=s}});
  canvas.addEventListener('pointerdown',e=>{audio();const s=pick(e);if(s){down=true;lastS=s;strike(s);canvas.setPointerCapture(e.pointerId)}});
  canvas.addEventListener('pointerup',()=>{down=false;lastS=null});canvas.addEventListener('pointerleave',()=>{hoverS=null});
  let vis=true;new IntersectionObserver(es=>{vis=es[0].isIntersecting}).observe(canvas);
  const rot={x:0,y:0};
  function loop(){requestAnimationFrame(loop);if(!vis)return;const t=(performance.now()-t0)/1000,intro=Math.min(1,t/1.8),e=1-Math.pow(1-intro,3),sc=Math.min(1,scrollY/innerHeight);
    const ty=(reduce?0:Math.sin(t*.35)*.22)+look.x*.5+sc*.9,tx=-.55+look.y*.3-sc*.25;rot.y+=(ty-rot.y)*.06;rot.x+=(tx-rot.x)*.06;
    gtrG.rotation.set(rot.x,rot.y+(1-e)*1.6,.62+(wide?0:.2));gtrG.position.z=(1-e)*-30;
    for(const s in strings){const q=strings[s];q.amp*=.955;const k=1+q.amp*2.4+(hoverS==s?.6:0);q.m.scale.set(k,1,k);q.mat.emissive.set(q.amp>.02?COL[s]:'#000');q.mat.emissiveIntensity=q.amp*1.6}
    if(!reduce){const p=pg.attributes.position.array;for(let i=0;i<pn;i++){p[i*3+1]+=.012;if(p[i*3+1]>30)p[i*3+1]=-30}pg.attributes.position.needsUpdate=true}
    R.render(scene,camera)}
  loop();
})();
