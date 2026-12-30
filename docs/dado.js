// Dado de 20 caras en 3D, dibujado en un canvas. La vista es ortográfica: cada cara es un triángulo
// y su grabado se proyecta con una transformación afín exacta.
const Dado=(()=>{
  const F=(1+Math.sqrt(5))/2,R0=Math.hypot(1,F),V=[];
  for(const a of[1,-1])for(const b of[F,-F])V.push([0,a,b],[a,b,0],[b,0,a]);
  const res=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],pt=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],cruz=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],uni=a=>{const l=Math.hypot(...a);return a.map(x=>x/l)};
  const C=[];
  for(let i=0;i<12;i++)for(let j=i+1;j<12;j++)for(let k=j+1;k<12;k++){const d=(a,b)=>Math.abs(Math.hypot(...res(V[a],V[b]))-2)<.01;if(!d(i,j)||!d(j,k)||!d(i,k))continue;
    let v=[i,j,k];const n=cruz(res(V[j],V[i]),res(V[k],V[i])),m=[0,1,2].map(x=>V[i][x]+V[j][x]+V[k][x]);if(pt(n,m)<0)v=[i,k,j];C.push({v,n:uni(m)})}
  // Como en un dado real, las caras opuestas suman 21.
  const orden=[20,8,14,2,11,17,5,12,3,6];let q=0;for(const c of C){if(c.num)continue;c.num=orden[q++];C.find(o=>pt(o.n,c.n)<-.99).num=21-c.num}
  const mul=(A,B)=>A.map(f=>[0,1,2].map(j=>f[0]*B[0][j]+f[1]*B[1][j]+f[2]*B[2][j])),apl=(M,v)=>M.map(f=>pt(f,v));
  const giro=(e,t)=>{const[x,y,z]=uni(e),c=Math.cos(t),s=Math.sin(t),k=1-c;return[[c+x*x*k,x*y*k-z*s,x*z*k+y*s],[y*x*k+z*s,c+y*y*k,y*z*k-x*s],[z*x*k-y*s,z*y*k+x*s,c+z*z*k]]};
  // Orientación final: la cara mira al jugador, derecha, con una leve inclinación para que se vea el volumen.
  const frente=n=>{const c=C.find(c=>c.num===n),m=[0,1,2].map(x=>(V[c.v[0]][x]+V[c.v[1]][x]+V[c.v[2]][x])/3),u=uni(res(V[c.v[0]],m));return[cruz(u,c.n),u,c.n]};
  const PIEL={amatista:{osc:[24,6,48],med:[104,44,160],luz:[214,160,255],filo:'#f0d79a',base:'#2a0f4a',brillo:'255,255,255',logo:'',tinta:t=>PIEL.rubi.tinta(t),hondo:'rgba(0,0,0,.7)',alto:'rgba(255,255,255,.35)',veta:'255,255,255',halo:'170,90,255'},turquesa:{osc:[2,34,40],med:[22,122,134],luz:[150,240,236],filo:'#f0d79a',base:'#0a3a42',brillo:'255,255,255',logo:'',tinta:t=>PIEL.rubi.tinta(t),hondo:'rgba(0,0,0,.7)',alto:'rgba(255,255,255,.35)',veta:'255,255,255',halo:'60,220,220'},zafiro:{osc:[4,16,52],med:[24,82,176],luz:[140,200,255],filo:'#f0d79a',base:'#0a1f52',brillo:'255,255,255',logo:'',tinta:t=>PIEL.rubi.tinta(t),hondo:'rgba(0,0,0,.7)',alto:'rgba(255,255,255,.35)',veta:'255,255,255',halo:'70,150,255'},granate:{osc:[40,4,14],med:[150,28,52],luz:[255,130,140],filo:'#f0d79a',base:'#46091a',brillo:'255,255,255',logo:'',tinta:t=>PIEL.rubi.tinta(t),hondo:'rgba(0,0,0,.7)',alto:'rgba(255,255,255,.35)',veta:'255,255,255',halo:'255,70,90'},esmeraldo:{osc:[0,24,16],med:[18,112,80],luz:[130,240,190],filo:'#f0d79a',base:'#06301f',brillo:'255,255,255',logo:'',tinta:t=>PIEL.rubi.tinta(t),hondo:'rgba(0,0,0,.7)',alto:'rgba(255,255,255,.35)',veta:'255,255,255',halo:'60,230,160'},brezo:{osc:[24,16,40],med:[104,74,146],luz:[214,190,250],filo:'#f0d79a',base:'#2a1c44',brillo:'255,255,255',logo:'',tinta:t=>PIEL.rubi.tinta(t),hondo:'rgba(0,0,0,.7)',alto:'rgba(255,255,255,.35)',veta:'255,255,255',halo:'180,140,240'},rubi:{osc:[44,2,8],med:[176,14,26],luz:[255,92,78],filo:'#f3b46a',base:'#4a0810',brillo:'255,214,200',logo:'dado-oro.webp',tinta:t=>{const g=t.createLinearGradient(0,150,0,430);g.addColorStop(0,'#ffeab0');g.addColorStop(.5,'#e9b04e');g.addColorStop(1,'#c98a2c');return g},hondo:'rgba(50,0,5,.85)',alto:'rgba(255,190,170,.45)',veta:'255,150,120',halo:'255,40,40'},
    marfil:{osc:[104,82,60],med:[214,194,160],luz:[255,250,236],filo:'#fff6e0',base:'#7d664b',brillo:'255,255,255',logo:'dado-tinta.webp',tinta:()=>'#5a0d13',hondo:'rgba(255,250,235,.8)',alto:'rgba(70,40,20,.45)',veta:'120,84,50',halo:'255,214,150'},
    esmeralda:{osc:[0,20,12],med:[14,104,56],luz:[120,235,160],filo:'#e9c877',base:'#06301c',brillo:'214,255,226',logo:'dado-tipazas-oro.webp',caja:[240,156,.4627],tinta:t=>PIEL.rubi.tinta(t),hondo:'rgba(0,28,14,.85)',alto:'rgba(170,255,200,.4)',veta:'150,255,190',halo:'60,220,120'},
    acero:{osc:[10,22,42],med:[46,88,140],luz:[176,214,252],filo:'#e3eefb',base:'#12263f',brillo:'226,240,255',logo:'dado-legacy-plata.webp',sombra:.5,tinta:t=>{const g=t.createLinearGradient(0,150,0,430);g.addColorStop(0,'#fff');g.addColorStop(.5,'#d9e5f2');g.addColorStop(1,'#a9bfd6');return g},hondo:'rgba(6,16,34,.85)',alto:'rgba(190,220,255,.45)',veta:'190,220,255',halo:'90,160,240'},
    hielo:{osc:[128,146,170],med:[222,231,241],luz:[255,255,255],filo:'#ffffff',base:'#7d90a8',brillo:'255,255,255',logo:'dado-legacy-tinta.webp',sombra:.5,tinta:()=>'#1a2333',hondo:'rgba(255,255,255,.85)',alto:'rgba(30,45,70,.45)',veta:'90,125,170',halo:'200,225,255'},
    musgo:{osc:[8,18,6],med:[62,94,44],luz:[196,232,150],filo:'#e6cf94',base:'#1c2c14',brillo:'238,255,210',logo:'dado-oro.webp',tinta:t=>PIEL.rubi.tinta(t),hondo:'rgba(10,20,4,.85)',alto:'rgba(214,240,170,.4)',veta:'170,210,120',halo:'150,210,90'},
    bronce:{osc:[44,22,6],med:[176,112,48],luz:[255,222,150],filo:'#ffe3a6',base:'#4a2a0e',brillo:'255,240,206',logo:'dado-vikingo-tinta.webp',tinta:()=>'#2a1406',hondo:'rgba(255,226,166,.7)',alto:'rgba(50,24,6,.5)',veta:'90,48,14',halo:'255,190,100'},
    hueso:{osc:[96,88,64],med:[212,204,172],luz:[255,253,238],filo:'#fffbe6',base:'#6f6a4c',brillo:'255,255,255',logo:'dado-tipazas-tinta.webp',caja:[240,156,.4627],tinta:()=>'#0b4a2b',hondo:'rgba(255,252,236,.8)',alto:'rgba(30,50,30,.45)',veta:'70,104,70',halo:'230,240,170'}};
  PIEL.acero0={...PIEL.acero,logo:''};PIEL.hielo0={...PIEL.hielo,logo:''};PIEL.bronce0={...PIEL.bronce,logo:''};PIEL.perla={...PIEL.marfil,logo:'',tinta:()=>'#14306e'};PIEL.plata={...PIEL.hielo,logo:''};PIEL.oro={...PIEL.bronce,osc:[84,52,10],med:[224,168,66],luz:[255,238,176],base:'#6a4412',logo:''};
  const T=512,AL=T*Math.sqrt(3)/2,tex={};
  const triangulo=(t,m)=>{const x=T/2,y=AL*2/3,e=1-m;t.beginPath();[[T/2,0],[0,AL],[T,AL]].forEach(([a,b],i)=>t[i?'lineTo':'moveTo'](x+(a-x)*e,y+(b-y)*e));t.closePath()};
  function graba(t,P,pinta){t.save();t.shadowColor=P.alto;t.shadowOffsetX=3;t.shadowOffsetY=4;t.shadowBlur=1;pinta();t.restore();t.save();t.globalCompositeOperation='destination-over';t.shadowColor=P.hondo;t.shadowOffsetX=-3;t.shadowOffsetY=-4;t.shadowBlur=2;pinta();t.restore()}
  async function texturas(piel){if(tex[piel])return tex[piel];const P=PIEL[piel],im=new Image();im.src=P.logo;await Promise.all([im.decode().catch(()=>{}),document.fonts.load('100px Bevan').catch(()=>{})]);
    let s=piel.length*97;const al=()=>(s=(s*16807)%2147483647)/2147483647,o={};
    for(let n=1;n<=20;n++){const capa=()=>{const c=document.createElement('canvas');c.width=T;c.height=Math.ceil(AL);return c},c=capa(),t=c.getContext('2d'),g=capa(),u=g.getContext('2d');
      triangulo(t,0);t.save();t.clip();for(let i=0;i<5;i++){t.beginPath();let x=al()*T,y=al()*AL;t.moveTo(x,y);t.bezierCurveTo(x+al()*300-150,y+al()*300-150,x+al()*400-200,y+al()*300-150,x+al()*500-250,y+al()*400-200);t.strokeStyle='rgba('+P.veta+','+(.05+al()*.1)+')';t.lineWidth=2+al()*22;t.lineCap='round';t.stroke()}t.restore();
      const tinta=P.tinta(u);u.fillStyle=u.strokeStyle=tinta;u.textAlign='center';
      if(n===20&&im.naturalWidth){u.save();triangulo(u,.135);u.clip();const[w,arr,cen]=P.caja||[250,140,.4835],h=w*im.naturalHeight/im.naturalWidth;graba(u,P,()=>u.drawImage(im,T/2-w*cen,arr,w,h));u.restore()}
      else graba(u,P,()=>{u.font='176px Bevan,serif';u.fillText(n,T/2,AL*.665+62);if(n===6||n===9)u.fillRect(T/2-52,AL*.665+82,104,13)});
      graba(u,P,()=>{triangulo(u,.115);u.lineWidth=5;u.lineJoin='round';u.stroke()});
      t.drawImage(g,0,0);o[n]=c}
    return tex[piel]=o}
  const mez=(a,b,k)=>a.map((x,i)=>x+(b[i]-x)*k),rgb=c=>'rgb('+c.map(x=>Math.max(0,Math.min(255,x|0))).join()+')';
  function crea(cv,piel,luzAbajo){const P=PIEL[piel],g=cv.getContext('2d'),sg=luzAbajo?-1:1,L=uni([-.42*sg,.62*sg,.66]),Hv=uni([L[0],L[1],L[2]+1]);let X=null,M=null,vivo=0,lado=0,fino=1;
    const inc=mul(giro([1,0,0],-.13*sg),giro([0,1,0],.15*sg));
    function mide(){const d=Math.min(2.5,devicePixelRatio||1)*fino,w=Math.round(cv.clientWidth*d);if(w&&w!==lado){cv.width=cv.height=lado=w}}
    function pinta(salto=0,resplandor=0){if(!M||!lado)return;const W=lado,S=W*.415*(1+salto*.1)/R0,cx=W/2,cy=W/2;g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,W,W);
      // Sombra en la mesa: más lejos y difusa mientras el dado está en el aire.
      const os=+cv.dataset.sombra||P.sombra||1,sx=cx+sg*W*(.03+salto*.05),sy=cy+sg*W*(.045+salto*.07),r=W*(.43+salto*.05);let q=g.createRadialGradient(sx,sy,W*.2,sx,sy,r);q.addColorStop(0,'rgba(0,0,0,'+(.75-salto*.35)*os+')');q.addColorStop(.75,'rgba(0,0,0,'+(.5-salto*.25)*os+')');q.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=q;g.fillRect(0,0,W,W);
      if(resplandor>0){q=g.createRadialGradient(cx,cy,W*.3,cx,cy,W*.5);q.addColorStop(0,'rgba(255,200,96,'+.8*resplandor+')');q.addColorStop(1,'rgba(255,200,96,0)');g.fillStyle=q;g.fillRect(0,0,W,W)}
      const p=V.map(v=>{const a=apl(M,v);return[cx+S*a[0],cy-S*a[1]]}),caras=C.map(c=>({c,n:apl(M,c.n)})).filter(o=>o.n[2]>.01).sort((a,b)=>a.n[2]-b.n[2]);
      g.lineJoin='round';
      const sil=new Path2D();for(const{c}of caras){const t=new Path2D();c.v.forEach((v,i)=>t[i?'lineTo':'moveTo'](...p[v]));t.closePath();sil.addPath(t)}
      g.fillStyle=g.strokeStyle=P.base;g.lineWidth=W*.022;g.stroke(sil);g.fill(sil);
      for(const{c,n}of caras){const[a,b,d]=c.v.map(v=>p[v]),mx=(a[0]+b[0]+d[0])/3,my=(a[1]+b[1]+d[1])/3,df=Math.max(0,pt(n,L)),es=Math.max(0,pt(n,Hv))**22,k=.12+.88*df;
        const col=mez(mez(P.osc,P.med,Math.min(1,k*1.25)),P.luz,Math.min(1,es*.5+Math.max(0,df-.82)*1.1)),l=W*.17,e=.94;
        q=g.createLinearGradient(mx+L[0]*l,my-L[1]*l,mx-L[0]*l,my+L[1]*l);q.addColorStop(0,rgb(mez(col,P.luz,.24)));q.addColorStop(.5,rgb(col));q.addColorStop(1,rgb(mez(col,P.osc,.42)));
        g.beginPath();[a,b,d].forEach((z,i)=>g[i?'lineTo':'moveTo'](mx+(z[0]-mx)*e,my+(z[1]-my)*e));g.closePath();g.fillStyle=g.strokeStyle=q;g.lineWidth=W*.012;g.fill();g.stroke();
        const cm=[(b[0]+d[0])/2,(b[1]+d[1])/2],m=[(d[0]-b[0])/T,(d[1]-b[1])/T,-(a[0]-cm[0])/AL,-(a[1]-cm[1])/AL];
        g.save();g.globalAlpha=Math.min(1,.25+n[2]*.95);g.setTransform(...m,b[0]-m[2]*AL,b[1]-m[3]*AL);if(X)g.drawImage(X[c.num],0,0);g.restore()}
      // Aristas pulidas: brillan las que miran a la luz.
      const ar=new Map();for(const{c,n}of caras)c.v.forEach((v,i)=>{const w=c.v[(i+1)%3],k=Math.min(v,w)*12+Math.max(v,w);(ar.get(k)||ar.set(k,[]).get(k)).push(n)});
      for(const[k,ns]of ar){const a=p[k/12|0],b=p[k%12],n=uni(ns.reduce((s,x)=>s.map((y,i)=>y+x[i]),[0,0,0])),br=Math.max(0,pt(n,Hv))**6;g.beginPath();g.moveTo(...a);g.lineTo(...b);g.lineCap='round';g.strokeStyle=P.filo;g.globalAlpha=(ns.length<2?.25:.16)+.75*br;g.lineWidth=W*(.004+.004*br);g.stroke()}g.globalAlpha=1;
      // Reflejo suave de la lámpara y luz que atraviesa por el lado contrario.
      g.save();g.clip(sil);g.globalCompositeOperation='screen';q=g.createRadialGradient(cx+L[0]*W*.42,cy-L[1]*W*.42,0,cx+L[0]*W*.42,cy-L[1]*W*.42,W*.42);q.addColorStop(0,'rgba('+P.brillo+',.42)');q.addColorStop(.35,'rgba('+P.brillo+',.12)');q.addColorStop(1,'rgba('+P.brillo+',0)');g.fillStyle=q;g.fillRect(0,0,W,W);
      q=g.createRadialGradient(cx-L[0]*W*.5,cy+L[1]*W*.5,0,cx-L[0]*W*.5,cy+L[1]*W*.5,W*.34);q.addColorStop(0,'rgba('+P.halo+',.4)');q.addColorStop(1,'rgba('+P.halo+',0)');g.fillStyle=q;g.fillRect(0,0,W,W);g.restore()}
    const api={
      async pon(n){const v=++vivo;M=mul(inc,frente(n));fino=1;mide();X=X||await texturas(piel);if(v===vivo)pinta()},
      // El resultado ya viene decidido: la animación solo termina en esa cara.
      rueda(n,ms=1500){const v=++vivo,fin=mul(inc,frente(n)),e1=uni([Math.random()-.5,Math.random()+.4,Math.random()-.5]),e2=uni([1,Math.random()-.5,Math.random()*.6]),t1=11+Math.random()*4,t2=8+Math.random()*4;let antes=0,lentos=0;const nitido=()=>{fino=1;mide()};nitido();
        return new Promise(ok=>{const t0=performance.now();let hecho=false;const listo=()=>{if(!hecho){hecho=true;ok()}};
          const cuadro=ahora=>{if(v!==vivo)return listo();if(antes&&ahora-antes>30&&++lentos===3&&fino===1){fino=.5;mide()}antes=ahora;const t=Math.min(1,Math.max(0,(ahora-t0)/ms)),r=1-t,f=r*r*r,h=r*r;M=mul(mul(giro(e1,t1*f),giro(e2,t2*h*r)),fin);const salto=t<.62?Math.abs(Math.cos(t/.62*Math.PI*1.5))*(1-t/.62):0;pinta(salto);if(t<1)requestAnimationFrame(cuadro);else{M=fin;nitido();pinta();listo()}};
          if(ms<=0){M=fin;pinta();listo()}else{requestAnimationFrame(cuadro);setTimeout(()=>{if(v===vivo&&!hecho){M=fin;nitido();pinta();listo()}},ms+400)}})},
      brilla(ms=900){const v=vivo,t0=performance.now();const c=a=>{if(v!==vivo)return;const t=Math.min(1,Math.max(0,(a-t0)/ms));pinta(0,Math.sin(Math.min(1,t*1.6)*Math.PI/2)*.8);if(t<1)requestAnimationFrame(c)};requestAnimationFrame(c)},
      ajusta(){mide();pinta()}};
    return api}
  return{crea,caras:C.map(c=>c.num)}})();
