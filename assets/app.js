if(window.renderMathInElement)renderMathInElement(document.body,{delimiters:[{left:'\\[',right:'\\]',display:true},{left:'\\(',right:'\\)',display:false}],throwOnError:false});
const DUMMY={value:'',textContent:'',innerHTML:'',style:{},dataset:{},classList:{add(){},remove(){},toggle(){},contains(){return false}},setAttribute(){},getContext(){return null},querySelector(){return DUMMY},querySelectorAll(){return []},addEventListener(){},getAttribute(){return null}};
const $=i=>document.getElementById(i)||DUMMY,num=i=>+$(i).value,R=Math.random,k=8.617e-5,q=1.602e-19;
let paused=matchMedia('(prefers-reduced-motion:reduce)').matches,C={},t=0;
const pb=$('pause');const setP=()=>{pb.setAttribute('aria-pressed',paused);pb.textContent=paused?'Play animations':'Pause animations'};setP();pb.onclick=()=>{paused=!paused;setP()};
const sci=v=>v.toExponential(1);
const M={Ge:[0.66,1.04e19,6e18],Si:[1.12,2.8e19,1.04e19],C:[5.5,2e19,1e19]};
const ni=(m,T)=>{const[E,a,b]=M[m];return Math.sqrt(a*b)*Math.pow(T/300,1.5)*Math.exp(-E/(2*k*T))};
const sims=[];
function sim(id,h,draw){if(!document.getElementById(id))return;const c=$(id),x=c.getContext('2d'),d=Math.min(devicePixelRatio||1,2)*2;c.width=360*d;c.height=h*d;x.scale(d,d);const s={c,x,h,draw,on:false};sims.push(s);new IntersectionObserver(e=>s.on=e[0].isIntersecting).observe(c)}
function txt(x,s,a,b,col,al){x.fillStyle=col||C.ink;x.font='11px system-ui';x.textAlign=al||'left';x.fillText(s,a,b)}
function el(x,a,b,hole,r){x.shadowColor=hole?C.h:C.e;x.shadowBlur=14;x.beginPath();x.arc(a,b,r||3.5,0,7);if(hole){x.strokeStyle=C.h;x.lineWidth=1.5;x.stroke()}else{x.fillStyle=C.e;x.fill()}x.shadowBlur=0}
function box(x,a,b,w,h,col,al){x.globalAlpha=al??1;x.fillStyle=col;x.fillRect(a,b,w,h);x.globalAlpha=1}
function line(x,p,col,w){x.beginPath();p.forEach((v,i)=>i?x.lineTo(...v):x.moveTo(...v));x.strokeStyle=col||C.ink;x.lineWidth=w||1.5;if(col&&col!==C.line){x.shadowColor=col;x.shadowBlur=10}x.stroke();x.shadowBlur=0}
const mk=n=>Array.from({length:n},()=>({x:R(),y:R(),vx:R()-.5,vy:R()-.5}));
const wob=(p,dt)=>{p.x=(p.x+p.vx*dt*.3+1)%1;p.y=(p.y+p.vy*dt*.3+1)%1};

// 1 bands
const e1=mk(40);
sim('c1',220,(x,dt)=>{const m=$('mat').value,T=num('T'),E=M[m][0],n=ni(m,T),gap=Math.min(25+E*40,110);
const top=60,bot=top+gap;box(x,20,15,320,top-15,C.e,.12);box(x,20,bot,320,45,C.h,.15);
txt(x,'Conduction band',24,27);txt(x,'Valence band',24,bot+57);txt(x,'Band gap '+E+' eV',180,(top+bot)/2+4,C.mute,'center');
for(let i=0;i<32;i++)el(x,32+i*9.7,bot+10,false,3),el(x,32+i*9.7,bot+26,false,3);
const c=n<1?0:Math.max(0,Math.min(40,Math.round((Math.log10(n)-4)*3.2)));
for(let i=0;i<c;i++){const p=e1[i];wob(p,dt);el(x,25+p.x*310,32+p.y*22);const hx=32+((i*13)%32)*9.7;box(x,hx-4,bot+6,8,8,C.card);el(x,hx,bot+10,true,3)}
$('o1').textContent=`T = ${T} K   kT = ${(k*T).toFixed(4)} eV\nn_i ≈ ${n<1e-3?'essentially zero':sci(n)+' per cm³'}`});

// 2 doping
let dt2='n';document.querySelectorAll('[data-d]').forEach(b=>b.onclick=()=>{dt2=b.dataset.d;document.querySelectorAll('[data-d]').forEach(o=>o.setAttribute('aria-pressed',o===b))});
const e2=mk(24);
sim('c2',210,(x,dt)=>{const e=num('dop'),N=10**e,n0=ni($('dm').value,300),maj=N/2+Math.sqrt(N*N/4+n0*n0),mino=n0*n0/maj,c=(e-12)*3;
const dop=new Set([9,20,34]);for(let r=0;r<5;r++)for(let i=0;i<9;i++){const a=30+i*37.5,b=25+r*40,id=r*9+i;if(i<8)line(x,[[a+12,b],[a+25,b]],C.line);if(r<4)line(x,[[a,b+12],[a,b+28]],C.line);const d=dop.has(id);x.beginPath();x.arc(a,b,11,0,7);x.fillStyle=d?C.acc:C.line;x.fill();const hm=$('dm').value;txt(x,d?(hm==='GaAs'?(dt2==='n'?'D+':'A−'):dt2==='n'?'P+':'B−'):hm==='GaAs'?((r+i)%2?'As':'Ga'):hm,a,b+4,d?C.card:C.ink,'center')}
for(let i=0;i<c;i++){const p=e2[i];wob(p,dt);el(x,20+p.x*320,12+p.y*185,dt2==='p',4.5)}
const ef=k*300*Math.log(maj/n0);
$('dv').textContent=e;$('o2').textContent=`Majority (${dt2==='n'?'electrons':'holes'}): ${sci(maj)} cm⁻³\nMinority: ${sci(mino)} cm⁻³\nFermi level: ${ef.toFixed(3)} eV ${dt2==='n'?'above':'below'} mid-gap`});

// 3 junction
const e3=mk(36),h3=mk(36);
sim('c3',280,(x,dt)=>{const V=num('V'),NA=1e17,ND=1e16,VT=.02585,Vb=VT*Math.log(NA*ND/1e20),eps=11.7*8.854e-14;
const W=Math.sqrt(2*eps*Math.max(Vb-V,.02)/q*(1/NA+1/ND))*1e4,px=Math.min(W*70,220),xp=px/11,xn=px-xp,l=180-xp,r=180+xn;
box(x,10,20,170,90,C.h,.12);box(x,180,20,170,90,C.e,.12);box(x,l,20,px,90,C.card);
for(let y=32;y<110;y+=18){for(let a=l+4;a<180;a+=7)txt(x,'−',a,y,C.h);for(let a=186;a<r;a+=22)txt(x,'+',a,y,C.e)}
txt(x,'p-type',14,14);txt(x,'n-type',346,14,C.ink,'right');txt(x,'depletion',180,14,C.mute,'center');
for(let i=0;i<36;i++){const a=e3[i],b=h3[i];wob(a,dt);wob(b,dt);el(x,r+a.x*(346-r),25+a.y*80);el(x,14+b.x*Math.max(l-18,1),25+b.y*80,true)}
if(V>.4){const c=Math.round((V-.4)*40);for(let i=0;i<c;i++){const f=(t*.4+i/c)%1;el(x,r+10-f*(px+60),30+(i*23)%75);el(x,l-10+f*(px+60),38+(i*31)%70,true)}}
const drop=Math.max(Vb-V,0)*22,y0=165;const pts=[];for(let a=10;a<=350;a+=4){let f=a<l?0:a>r?1:(a-l)/px;f=f<xp/px?f*f*px/xp:1-(1-f)**2*px/xn;pts.push([a,y0+drop*f])}
line(x,pts,C.e,2);txt(x,'Electron energy: barrier = q(V_bi − V)',14,150,C.mute);
const I=Math.exp(V/VT)-1;$('vv').textContent=V.toFixed(2);
$('o3').textContent=`V_bi = ${Vb.toFixed(3)} V   barrier = ${(Vb-V).toFixed(3)} eV\nW = ${W.toFixed(3)} µm\nI / I_s = ${Math.abs(I)<1000?I.toFixed(2):sci(I)}  (ideal diode)`});

// 4 point contact
sim('c4',230,(x)=>{const s=num('em');box(x,30,110,300,80,C.e,.15);box(x,30,190,300,8,C.acc);txt(x,'n-type germanium',40,180);txt(x,'base contact',320,214,C.mute,'right');
x.beginPath();x.moveTo(130,20);x.lineTo(230,20);x.lineTo(180,108);x.closePath();x.fillStyle=C.line;x.fill();txt(x,'plastic wedge',180,36,C.ink,'center');
line(x,[[40,30],[122,20],[174,110]],C.acc,3);line(x,[[320,30],[238,20],[186,110]],C.acc,3);txt(x,'Emitter (+)',30,48);txt(x,'Collector (−)',330,48,C.ink,'right');
for(let i=0;i<s*2;i++){const f=(t*.35+i/(s*2))%1,a=174+f*12+Math.sin(f*Math.PI)*(i%5-2)*7,b=112+Math.sin(f*Math.PI)*(14+(i%4)*9);el(x,a,b,true)}
for(let i=0;i<8;i++){const f=(t*.15+i/8)%1;el(x,60+(i*67)%240,186-f*50)}});

// 5 BJT
const e5=mk(60);
sim('c5',250,(x)=>{const v=num('vbe')/1000,b=num('beta'),Ic=1e-14*Math.exp(v/.02585),out=9-Ic*2000,sat=out<.2,I=sat?8.8/2000:Ic;
box(x,10,30,140,110,C.e,.2);box(x,150,30,40,110,C.h,.22);box(x,190,30,160,110,C.e,.1);
txt(x,'Emitter n+',16,22);txt(x,'Base p',170,22,C.ink,'center');txt(x,'Collector n',344,22,C.ink,'right');
const c=Math.max(1,Math.min(60,Math.round(I*1000*14)));for(let i=0;i<c;i++){const f=(t*.25+i/c)%1;el(x,15+f*330,38+e5[i].y*92+Math.sin(t*3+i)*3)}
const hc=Math.max(1,Math.round(c/b*12));for(let i=0;i<hc;i++){const f=(t*.2+i/hc)%1;el(x,170+(i%3-1)*8-f*(i%2?50:0),140-f*80,true)}
line(x,[[170,140],[170,160]]);txt(x,'base terminal supplies holes',170,174,C.mute,'center');
txt(x,'Output voltage',10,196);box(x,10,204,340,14,C.line);box(x,10,204,340*Math.max(out,.2)/9,14,C.acc);
$('o5').textContent=`I_C = ${(I*1000).toFixed(3)} mA   I_B = ${sat?'(saturated: β no longer applies)':(I/b*1e6).toFixed(2)+' µA'}\nV_out = ${Math.max(out,.2).toFixed(2)} V\n${sat?'Saturated: a closed switch':'g_m = '+(I/.02585*1000).toFixed(1)+' mS   A_v ≈ −'+(I/.02585*2000).toFixed(0)}`});

// 6 ni vs T
sim('c6',210,(x)=>{const T=num('T6'),X=v=>40+(v-250)/250*300,Y=v=>180-(Math.log10(v)-6)/11*170;
line(x,[[40,10],[40,180],[345,180]],C.mute,1);for(let e=6;e<=16;e+=2)txt(x,'1e'+e,36,Y(10**e)+4,C.mute,'right');for(let v=250;v<=500;v+=50)txt(x,v+' K',X(v),196,C.mute,'center');
for(const[m,col]of[['Ge',C.h],['Si',C.e]]){const p=[];for(let v=250;v<=500;v+=5)p.push([X(v),Y(ni(m,v))]);line(x,p,col,2);x.beginPath();x.arc(X(T),Y(ni(m,T)),4,0,7);x.fillStyle=col;x.fill();txt(x,m,344,Y(ni(m,500))-6,col,'right')}
x.setLineDash([4,4]);line(x,[[40,Y(1e15)],[345,Y(1e15)]],C.acc,1);x.setLineDash([]);txt(x,'typical light doping 1e15',46,Y(1e15)-4,C.acc);
$('tv').textContent=T;$('o6').textContent=`n_i  Ge: ${sci(ni('Ge',T))}   Si: ${sci(ni('Si',T))} cm⁻³`});

// 7 radio
sim('c7',330,(x)=>{const m=num('m')/100,au=a=>Math.cos(a*.045-t*2);
const rows=[['1. Antenna (RF)',a=>(1+m*au(a))*Math.cos(a*1.1-t*6)*.35],['2. Intermediate frequency',a=>(1+m*au(a))*Math.cos(a*.45-t*4)*.35],['3. Amplified',a=>(1+m*au(a))*Math.cos(a*.45-t*4)*.5],['4. Rectified by diode',a=>Math.max(0,(1+m*au(a))*Math.cos(a*.45-t*4))*.5],['5. Filtered: audio',a=>m*au(a)*.5]];
rows.forEach(([n,f],i)=>{const y=40+i*64;txt(x,n,10,y-26);const p=[];for(let a=0;a<=340;a+=1)p.push([10+a,y-f(a)*28]);line(x,p,i===4?C.acc:C.e,i===4?2.5:1)})});

// 8 MOSFET
sim('c8',210,(x)=>{const g=num('vg'),d=num('vd'),ov=g-.7,I=ov<=0?0:d<ov?ov*d-d*d/2:ov*ov/2,mode=ov<=0?'Cutoff (off)':d<ov?'Triode (linear)':'Saturation';
box(x,20,90,320,100,C.h,.15);box(x,30,90,80,45,C.e,.3);box(x,250,90,80,45,C.e,.3);box(x,110,78,140,12,C.acc,.45);box(x,110,52,140,26,C.line);
txt(x,'Source n+',70,118,C.ink,'center');txt(x,'Drain n+',290,118,C.ink,'center');txt(x,'Gate',180,69,C.ink,'center');txt(x,'thin layer under gate: SiO₂ oxide',180,46,C.mute,'center');txt(x,'p-type silicon',180,178,C.ink,'center');
if(ov>0){const a=Math.min(ov*7,16),b=a*Math.max(0,1-d/ov);x.beginPath();x.moveTo(110,90);x.lineTo(250,90);x.lineTo(250,90+b);x.lineTo(110,90+a);x.fillStyle=C.e;x.globalAlpha=.45;x.fill();x.globalAlpha=1;
if(I>0){for(let i=0;i<10;i++){const f=(t*(.1+I*.4)+i/10)%1;el(x,100+f*160,94,false,3)}}}
$('o8').textContent=`${mode}\nI_D = ${I.toFixed(3)} mA`});

// logic
let A=0,B=0;const logic=()=>{$('o9').textContent=`NAND = ${1-(A&B)}\nSum  = ${A^B}\nCarry = ${A&B}\n${A} + ${B} = ${A&B}${A^B} in binary`};
for(const id of['A','B'])$(id).onclick=e=>{const v=id==='A'?(A^=1):(B^=1);e.target.textContent=id+' = '+v;e.target.setAttribute('aria-pressed',!!v);logic()};logic();

let last=0;function loop(now){const dt=Math.min((now-last)/1000,.05);last=now;if(!paused)t+=dt;
const s=getComputedStyle(document.documentElement);for(const n of['ink','mute','line','card','e','h','acc'])C[n]=s.getPropertyValue('--'+n).trim();
for(const m of sims)if(m.on){m.x.clearRect(0,0,360,m.h);m.draw(m.x,paused?0:dt)}requestAnimationFrame(loop)}requestAnimationFrame(loop);

// 10 CPU vs GPU
sim('c10',190,(x)=>{const u=(t%9);[[10,4,.12,'CPU: 4 cores'],[190,64,.7,'GPU: 64 lanes']].forEach(([ox,w,d,n])=>{const done=Math.min(192,Math.floor(u/d)*w);txt(x,n,ox,14);for(let i=0;i<192;i++)box(x,ox+(i%16)*10,24+Math.floor(i/16)*12,8,10,i<done?C.e:i<done+w?C.acc:C.line);txt(x,done+' / 192 done',ox,182,C.mute)})});

// 11 MAC grid
const W=[[2,0,1],[1,3,0],[0,1,2]],X=[1,2,3];
sim('c11',190,(x)=>{const s=Math.floor(t*1.2)%11,r=Math.floor(s/3),c=s%3;txt(x,'weights W',70,18);txt(x,'input x',210,18);txt(x,'output y',290,18);
const acc=[0,0,0];for(let i=0;i<3;i++)for(let j=0;j<3;j++){const k=i*3+j,on=k===s;if(k<=s)acc[i]+=W[i][j]*X[j];box(x,50+j*40,30+i*45,34,34,on?C.acc:k<s?C.e:C.line,on?1:.5);txt(x,W[i][j],67+j*40,51+i*45,C.ink,'center')}
for(let j=0;j<3;j++){box(x,215,30+j*45,30,34,s<9&&c===j?C.acc:C.line);txt(x,X[j],230,51+j*45,C.ink,'center');box(x,295,30+j*45,40,34,C.line);txt(x,acc[j],315,51+j*45,C.ink,'center')}
$('o11').textContent=s<9?`MAC ${s+1} of 9: add ${W[r][c]} × ${X[c]} to y[${r}]`:'Done: y = [5, 7, 8]. Hardware does many of these at once.'});

// 11 data center
let net=false;$('view').onclick=e=>{net=!net;e.target.setAttribute('aria-pressed',net);e.target.textContent=net?'Show: power and cooling':'Show: request path'};
sim('c12',200,(x)=>{const n=net?['Grid','Substation','UPS','Rack PSU','Chip <1 V']:['You','Network','Server','GPU rack','Answer'];
n.forEach((s,i)=>{const a=8+i*72;box(x,a,60,56,46,C.line);txt(x,s,a+28,87,C.ink,'center');if(i<4)line(x,[[a+56,83],[a+72,83]],C.mute)});
for(let i=0;i<8;i++){const f=(t*.15+i/8)%1;el(x,36+f*288,52,false,4)}
if(net){line(x,[[322,106],[322,160],[60,160]],C.h,3);line(x,[[60,174],[290,174],[290,106]],C.e,3);for(let i=0;i<6;i++){const f=(t*.2+i/6)%1;el(x,322-f*262,160,true);el(x,60+f*230,174)}txt(x,'warm coolant out, cool coolant back',190,194,C.mute,'center')}
else{for(let i=0;i<24;i++){const a=60+(i%12)*21,b=130+Math.floor(i/12)*22,on=(Math.floor(t*6)+i*5)%7<3;box(x,a,b,16,16,on?C.acc:C.line)}txt(x,'GPUs sharing the work',180,194,C.mute,'center')}
$('o12').textContent=net?'Electricity flows in; the same energy must leave as heat.':'Your words become tokens, GPUs multiply matrices, one new token comes back, repeat.'});

// 12 power
sim('c13',170,(x)=>{const v=num('vdd'),f=num('fq'),P=.03*2e11*1e-16*v*v*f*1e9;
txt(x,'Switching power',10,18);box(x,10,26,340,22,C.line);box(x,10,26,Math.min(340,P/2600*340),22,C.h);
txt(x,'Capacitor charging and discharging',10,76,C.mute);const p=[];for(let a=0;a<=340;a+=2){const ph=(a/340*3+t*f*.3)%1,y=ph<.5?1-Math.exp(-ph*12):Math.exp(-(ph-.5)*12);p.push([10+a,160-y*v*60])}line(x,p,C.e,2);
$('o13').textContent=`V_DD = ${v.toFixed(2)} V, f = ${f.toFixed(1)} GHz\nSwitching power ≈ ${P.toFixed(0)} W\nEnergy per switching cycle: ${(1e-16*v*v*1e15).toFixed(3)} fJ`});

// 13 MZI
sim('c14',170,(x)=>{const ph=num('phi')*Math.PI/180,T=Math.cos(ph/2)**2;
line(x,[[10,85],[70,85],[110,40],[240,40],[280,85],[350,85]],C.line,6);line(x,[[70,85],[110,130],[240,130],[280,85]],C.line,6);
const wave=(a0,a1,y,amp,off)=>{const p=[];for(let a=a0;a<=a1;a+=2)p.push([a,y+Math.sin(a*.2-t*5+off)*amp]);line(x,p,C.h,1.5)};
wave(10,70,85,14,0);wave(110,240,40,10,0);wave(110,240,130,10,ph);wave(280,350,85,14*Math.sqrt(T),ph/2+(Math.cos(ph/2)<0?Math.PI:0));
box(x,145,115,60,30,C.acc,.3);txt(x,'phase shifter',175,160,C.mute,'center');txt(x,'in',20,64);txt(x,'out',330,64);
$('o14').textContent=`Δφ = ${num('phi')}°   output / input = ${T.toFixed(2)}`});

Object.assign(M,{GaAs:[1.42,4.7e17,9e18],SiC:[3.26,1.7e19,2.5e19],GaN:[3.4,2.3e18,4.6e19]});
const INFO={Ge:['Germanium',3900,'First transistors'],Si:['Silicon',1400,'Most computer chips'],GaAs:['Gallium arsenide',8500,'Fast radio chips, infrared LEDs'],SiC:['Silicon carbide (4H)',900,'EV power electronics'],GaN:['Gallium nitride',1000,'Chargers, blue LEDs'],C:['Diamond',2200,'Research: high power']};
for(const id of['mat','wm','cm','dm']){const e=$(id),v=e.value||'Si';e.innerHTML=Object.keys(INFO).filter(k=>id!=='dm'&&id!=='wm'||(id==='dm'?['Si','Ge']:['Si','Ge','GaAs']).includes(k)).map(k=>`<option value="${k}">${INFO[k][0]}</option>`).join('');e.value=INFO[v]?v:'Si'}
const EL={5:['Boron',[2,3]],14:['Silicon',[2,8,4]],15:['Phosphorus',[2,8,5]],31:['Gallium',[2,8,18,3]],32:['Germanium',[2,8,18,4]],33:['Arsenic',[2,8,18,5]]};
sim('x1',220,x=>{const z=$('atom').value,[n,sh]=EL[z];el(x,180,110,true,13);txt(x,'+'+z,180,114,C.ink,'center');sh.forEach((c,i)=>{const r=30+i*22,last=i===sh.length-1;x.beginPath();x.arc(180,110,r,0,7);x.strokeStyle=C.line;x.stroke();for(let k=0;k<c;k++){const a=t*(1.2-i*.25)+k*6.283/c;x.globalAlpha=last?1:.4;el(x,180+r*Math.cos(a),110+r*Math.sin(a),false,last?5:2.5);x.globalAlpha=1}});
const v=sh[sh.length-1];$('xo1').textContent=`${n}: ${v} outer (valence) electrons.\n${v==4?'Four bonds exactly: a semiconductor host.':v==5?'One spare: donates an electron (n-type).':'One short: makes a hole (p-type).'}\nSimplified shell picture; real electrons are not tiny planets.`});
const w=mk(80);let wx=0;
const fmt=a=>a>=1?a.toPrecision(3)+' A':a>=1e-3?(a*1e3).toPrecision(3)+' mA':(a*1e6).toPrecision(3)+' µA';
sim('x2',130,(x,dt)=>{const m=$('wm').value,e=num('wn'),E=num('we'),mu=INFO[m][1],v=mu*E,I=q*10**e*v*1e-4;$('wnv').textContent=e;wx+=dt*v/1.5e6;
box(x,20,30,320,70,C.e,.1);const c=(e-12)*13;for(let i=0;i<c;i++){const p=w[i];el(x,20+((p.x-wx)%1+1)%1*320,36+p.y*58,false,3)}
txt(x,'−',8,70);txt(x,'+',346,70);txt(x,'electrons drift toward + (current points the other way)',180,120,C.mute,'center');box(x,20,8,320,8,C.line);box(x,20,8,Math.min(1,Math.log10(1+I*1000)/4)*320,8,C.acc);
$('xo2').textContent=`Current I = q × n × μ × E × area\n  q = 1.6e-19 C  (charge of one electron)\n  n = 1e${e} per cm³  (free electrons; "1e16" means 1 followed by 16 zeros)\n  μ = ${mu} cm²/V·s  (mobility: how easily they move)\n  E = ${E} V/cm  (electric field: the push)\n  area = 1e-4 cm²  (size of the bar's cross-section)\n= ${fmt(I)}\nDrift speed ≈ ${(v/100).toPrecision(3)} m/s${I>1?'\\n⚠ Over 1 A in a bar this small would overheat. The lab ignores heat.':''}`});
sim('x3',170,x=>{const m=$('cm').value,T=num('ct'),keys=['Ge','Si','GaAs','SiC','GaN','C'];keys.forEach((k,i)=>{const h=M[k][0]*22;box(x,22+i*55,135-h,34,h,k===m?C.acc:C.line);txt(x,k==='C'?'Diam.':k,39+i*55,150,C.ink,'center');txt(x,M[k][0]+' eV',39+i*55,129-h,C.mute,'center')});txt(x,'Band gap',10,166,C.mute);
const n=ni(m,T),wl=1240/M[m][0];$('xo3').textContent=`${INFO[m][0]}: ${INFO[m][2]}\nn_i at ${T} K ≈ ${n<1e-30?'practically zero':sci(n)+' per cm³'}\nLight with energy equal to the gap: ${wl.toFixed(0)} nm (${wl>750?'infrared':wl>380?'visible':'ultraviolet'})\nElectron mobility ≈ ${INFO[m][1]} cm²/V·s`});
sim('x4',170,x=>{const T=num('ft'),p=[];for(let a=0;a<=320;a+=2){const E=(a-160)/320;p.push([20+a,140-120/(1+Math.exp(E/(k*T)))])}line(x,[[20,140],[340,140]],C.mute,1);line(x,[[180,15],[180,140]],C.line,1);line(x,p,C.e,2.5);txt(x,'100%',20,16,C.mute);txt(x,'Fermi level',184,150,C.mute);txt(x,'energy →',340,165,C.mute,'right');
$('xo4').textContent=`At ${T} K, the chance of a seat 0.1 eV above E_F is ${(100/(1+Math.exp(.1/(k*T)))).toPrecision(2)}%`});
const bit={a:5,b:3},add=()=>{const s=bit.a+bit.b;for(const r of['a','b'])$('r'+r).innerHTML=`<span>${r.toUpperCase()}</span><span></span>`+[8,4,2,1].map(v=>`<button data-r="${r}" data-v="${v}" aria-pressed="${!!(bit[r]&v)}">${bit[r]&v?1:0}</button>`).join('');
$('rs').innerHTML='<span>Sum</span>'+[16,8,4,2,1].map(v=>`<i class="${s&v?'on':''}">${s&v?1:0}</i>`).join('');$('xo5').textContent=`${bit.a} + ${bit.b} = ${s}`};
document.addEventListener('click',e=>{const b=e.target.closest('[data-r]');if(b){bit[b.dataset.r]^=+b.dataset.v;add()}});add();
const hall=()=>{const mw=num('rk')*num('kw')*num('pu')/1000,g=mw*8760/1000;$('xo6').textContent=`${num('rk')} racks × ${num('kw')} kW × PUE ${num('pu')}\n= ${mw.toFixed(1)} MW from the grid\n= ${g.toFixed(0)} GWh per year\n≈ ${Math.round(g*1e6/10500).toLocaleString('en-US')} homes`};['rk','kw','pu'].forEach(i=>$(i).oninput=hall);hall();
let score=0;document.querySelectorAll('.qz').forEach(d=>d.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||d.dataset.done)return;d.dataset.done=1;const ok=b.dataset.ok==='1';score+=ok;b.className=ok?'right':'wrong';d.querySelector('[data-ok="1"]').className='right';$('score').textContent=`Score: ${score} of ${document.querySelectorAll('.qz[data-done]').length} answered`}));
// ===== shared behaviours =====
const R0=document.documentElement,save=(a,b)=>{try{localStorage.setItem(a,b)}catch(e){}};
const label=()=>{$('theme').textContent=R0.dataset.theme==='dark'?'☀️ Light':'🌙 Dark';$('level').textContent=document.body.classList.contains('easy')?'📐 Show full math':'🙂 Easy mode'};
$('theme').onclick=()=>{R0.dataset.theme=R0.dataset.theme==='dark'?'light':'dark';save('theme',R0.dataset.theme);label()};
$('level').onclick=()=>{const at=[...document.querySelectorAll('h2,h3')].filter(h=>h.offsetParent&&h.getBoundingClientRect().top<120).pop();document.body.classList.toggle('easy');save('level',document.body.classList.contains('easy')?'easy':'full');label();if(at)at.scrollIntoView()};
try{if(localStorage.getItem('level')==='full')document.body.classList.remove('easy')}catch(e){}label();
addEventListener('scroll',()=>{$('bar').style.width=100*scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)+'%'},{passive:true});
const seenKey=()=>location.pathname.split('/').slice(-3).join('/');
const getSeen=()=>{try{return JSON.parse(localStorage.getItem('seen')||'[]')}catch(e){return[]}};
if(document.body.dataset.lesson){const pg=document.querySelector('.pager');if(pg)new IntersectionObserver(es=>{if(es[0].isIntersecting){const s=new Set(getSeen());s.add(document.body.dataset.lesson);save('seen',JSON.stringify([...s]))}}).observe(pg)}
getSeen().forEach(k=>document.querySelectorAll(`[data-k="${k}"]`).forEach(a=>a.classList.add('seen')));
const rv2=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');rv2.unobserve(e.target)}}));document.querySelectorAll('.reveal').forEach(n=>rv2.observe(n));
function arrow(x,a,b,c,d,col,w){x.strokeStyle=x.fillStyle=col||C.ink;x.lineWidth=w||1.6;x.beginPath();x.moveTo(a,b);x.lineTo(c,d);x.stroke();const t=Math.atan2(d-b,c-a);x.beginPath();x.moveTo(c,d);x.lineTo(c-7*Math.cos(t-.4),d-7*Math.sin(t-.4));x.lineTo(c-7*Math.cos(t+.4),d-7*Math.sin(t+.4));x.closePath();x.fill()}
function loopPt(u,x0,y0,x1,y1){const w=x1-x0,h=y1-y0,P=2*(w+h);let d=((u%1)+1)%1*P;if(d<w)return[x0+d,y1];d-=w;if(d<h)return[x1,y1-d];d-=h;if(d<w)return[x1-d,y0];d-=w;return[x0,y0+d]}
function bat(x,cx,cy,flip){x.strokeStyle=C.ink;x.lineWidth=3;const[a,b]=flip?[14,6]:[6,14];x.beginPath();x.moveTo(cx-a,cy-7);x.lineTo(cx+a,cy-7);x.moveTo(cx-b,cy+7);x.lineTo(cx+b,cy+7);x.stroke();txt(x,flip?'−':'+',cx+22,cy-3,C.h);txt(x,flip?'+':'−',cx+22,cy+14,C.e)}

// ===== 0. electric field =====
let tp={x:260,y:100};
(()=>{const c=document.getElementById('f1');if(!c)return;const mv=e=>{const r=c.getBoundingClientRect();tp={x:(e.clientX-r.left)/r.width*360,y:(e.clientY-r.top)/r.height*220}};c.addEventListener('pointermove',mv);c.addEventListener('pointerdown',mv);c.style.touchAction='none'})();
sim('f1',220,x=>{const Q=num('fq1'),sx=110,sy=110;
for(let gx=20;gx<360;gx+=40)for(let gy=20;gy<220;gy+=40){const dx=gx-sx,dy=gy-sy,r=Math.hypot(dx,dy);if(r<22)continue;const f=Math.abs(Q)*2600/(r*r),L=Math.min(26,f*2.4+3),a=Math.atan2(dy,dx)+(Q<0?Math.PI:0);x.globalAlpha=.55;arrow(x,gx-Math.cos(a)*L/2,gy-Math.sin(a)*L/2,gx+Math.cos(a)*L/2,gy+Math.sin(a)*L/2,C.mute,1.2);x.globalAlpha=1}
x.shadowColor=Q>0?C.h:C.e;x.shadowBlur=16;x.beginPath();x.arc(sx,sy,15,0,7);x.fillStyle=Q>0?C.h:C.e;x.fill();x.shadowBlur=0;txt(x,Q>0?'+':Q<0?'−':'0',sx,sy+4,'#fff','center');
const dx=tp.x-sx,dy=tp.y-sy,r=Math.max(20,Math.hypot(dx,dy)),ru=r/40,E=Math.abs(Q)/(ru*ru),a=Math.atan2(dy,dx)+(Q<0?Math.PI:0),L=Math.min(70,E*14);
x.beginPath();x.arc(tp.x,tp.y,6,0,7);x.fillStyle=C.h;x.fill();txt(x,'+',tp.x,tp.y+4,'#fff','center');if(Q)arrow(x,tp.x,tp.y,tp.x+Math.cos(a)*L,tp.y+Math.sin(a)*L,C.acc,3);
txt(x,'drag the red test charge around',180,214,C.mute,'center');
$('fo1').textContent=Q===0?'No charge in the middle, so no push anywhere.':`Distance ${ru.toFixed(1)} units → push strength ${E.toFixed(2)} (${Q>0?'away from':'toward'} the middle charge)\nDouble the distance and the push drops to a quarter.`});
// 0. circuit
sim('v1',200,(x,dt)=>{const V=num('vb'),Rr=num('rb2'),I=V/Rr,x0=50,y0=45,x1=310,y1=160;
x.strokeStyle=C.mute;x.lineWidth=3;x.strokeRect(x0,y0,x1-x0,y1-y0);box(x,x0-24,y0+30,48,56,C.card);bat(x,x0,(y0+y1)/2,false);
x.beginPath();x.moveTo(x1,y0+18);for(let k=0;k<6;k++)x.lineTo(x1+(k%2?-9:9),y0+28+k*14);x.lineTo(x1,y1-18);x.strokeStyle=C.acc;x.lineWidth=4;x.stroke();box(x,x1-4,y0+22,8,90,C.card);
const n=26;for(let i=0;i<n;i++){const[a,b]=loopPt(i/n+t*I*.05,x0,y0,x1,y1);el(x,a,b,false,3)}
txt(x,V+' V battery',x0,y0-12);txt(x,Rr+' Ω resistor',x1,y0-12,C.ink,'right');txt(x,'electrons travel this way ↻',180,y1+22,C.mute,'center');txt(x,'(conventional current is drawn the opposite way)',180,y1+37,C.mute,'center');
$('vo1').textContent=`Current I = V ÷ R = ${V} ÷ ${Rr} = ${I.toFixed(2)} A (${(I*1000).toFixed(0)} mA)\nHeat in the resistor = V × I = ${(V*I).toFixed(2)} watts`});
// 1. bands splitting
sim('b1',210,x=>{const n=num('na'),w=Math.min(42,4+n*3.2);[[60,'upper level (empty)'],[140,'lower level (full)']].forEach(([y,l])=>{const h=n>1?w:0;for(let i=0;i<n;i++){const o=n>1?-h+2*h*i/(n-1):0;line(x,[[180+o-9,y],[180+o+9,y]],C.e,2)}if(n>3)box(x,180-h-10,y-6,2*h+20,12,C.e,.14);txt(x,l,20,y+4,C.mute)});
txt(x,'gap',300,104,C.acc);arrow(x,296,70,296,130,C.acc,1);arrow(x,296,130,296,70,C.acc,1);
$('bo1').textContent=`${n} atom${n>1?'s':''} → each original level becomes ${n} nearly identical levels.\n${n>6?'They blur into a continuous band. The gap in between stays.':'Add more atoms and watch the levels spread out and merge.'}`});
// 3. LED loop
let ledFwd=true;$('ledflip').onclick=()=>{ledFwd=!ledFwd};
sim('led1',190,x=>{const x0=50,y0=50,x1=310,y1=150;x.strokeStyle=C.mute;x.lineWidth=3;x.strokeRect(x0,y0,x1-x0,y1-y0);box(x,x0-24,80,48,40,C.card);bat(x,x0,100,!ledFwd);
box(x,160,y0-14,40,28,C.card);x.strokeStyle=C.ink;x.lineWidth=2.5;x.beginPath();x.moveTo(166,y0-11);x.lineTo(166,y0+11);x.lineTo(190,y0);x.closePath();x.moveTo(192,y0-11);x.lineTo(192,y0+11);x.stroke();
if(ledFwd){x.shadowColor=C.acc;x.shadowBlur=30;x.beginPath();x.arc(180,y0,13,0,7);x.fillStyle=C.acc;x.globalAlpha=.55+.25*Math.sin(t*6);x.fill();x.globalAlpha=1;x.shadowBlur=0;for(let i=0;i<22;i++){const[a,b]=loopPt(i/22+t*.08,x0,y0,x1,y1);el(x,a,b,false,3)}}else{for(let i=0;i<22;i++){const[a,b]=loopPt(i/22,x0,y0,x1,y1);el(x,a+Math.sin(t*8+i)*1.2,b,false,3)}txt(x,'✗ blocked',180,y0-24,C.h,'center')}
txt(x,'LED (a diode that glows)',180,y0+30,C.mute,'center');
$('ledo').textContent=ledFwd?'Forward direction: the junction barrier is lowered, electrons flow, the LED lights.':'Reversed: the barrier grows taller. Almost nothing flows, so the LED stays dark.'});
// 5. valve analogy
sim('val',200,(x,dt)=>{const c=num('valc'),F=c*5;box(x,10,30,70,120,C.e,.25);txt(x,'tank (the battery)',45,22,C.mute,'center');box(x,80,90,230,22,C.line);box(x,310,86,40,30,C.e,.1);
box(x,175,60,14,Math.max(2,30-c*3),C.ink);box(x,150,34,64,10,C.ink);line(x,[[182,44],[182,60]],C.ink,3);txt(x,'valve',182,28,C.ink,'center');
for(let i=0;i<Math.round(c*1.6);i++){const f=(t*.4+i/(c*1.6))%1;el(x,182+(i%3-1)*3,0+f*58,false,2.4)}
const n=Math.round(F/2.5);for(let i=0;i<n;i++){const f=(t*.5+i/n)%1;el(x,82+f*226,101,false,3.2)}
txt(x,'tiny control flow',182,172,C.mute,'center');txt(x,'big flow ×50',330,140,C.acc,'right');
$('valo').textContent=`Control: ${c}  →  main flow: ${F}  (50× bigger)\nThe extra energy comes from the tank, not from your hand.`});
// 5. amplifier
sim('amp',230,x=>{const a=num('ain'),g=num('agn');const Y=(v,c0)=>c0-v*14,p=[],q=[];let clip=false;for(let k=0;k<=320;k+=2){const s=Math.sin(k/320*Math.PI*4-t*2)*a;p.push([20+k,Y(s,52)]);let o=4.5-g*s;if(o>9){o=9;clip=true}if(o<0){o=0;clip=true}q.push([20+k,205-o*12.5])}
line(x,[[20,52],[340,52]],C.line,1);line(x,[[20,205-4.5*12.5],[340,205-4.5*12.5]],C.line,1);line(x,[[20,205],[340,205]],C.h,1);line(x,[[20,205-9*12.5],[340,205-9*12.5]],C.h,1);
line(x,p,C.e,2);line(x,q,C.acc,2.5);txt(x,'input (small)',22,16,C.e);txt(x,'output (big, upside-down)',22,100,C.acc);txt(x,'0 V',342,208,C.h,'right');txt(x,'9 V battery',342,95,C.h,'right');
$('ampo').textContent=`Input swings ±${a} V → output wants to swing ±${(a*g).toFixed(1)} V (gain ${g}, flipped)\n${clip?'⚠ Clipped: the output cannot go beyond the battery (0–9 V). The wave gets squashed.':'The output is a bigger copy of the input, flipped.'}`});
// 6. crystal pulling
sim('czo',230,x=>{const sp=num('pull'),si=$('czm').value==='Si',len=Math.min(130,(t*sp*3)%170);box(x,110,150,140,60,C.h,.18);x.strokeStyle=C.mute;x.lineWidth=2;x.strokeRect(110,150,140,60);box(x,115,158,130,48,si?C.acc:C.e,.35);
for(let i=0;i<5;i++){x.beginPath();x.arc(100,160+i*10,8,-1.2,1.2);x.strokeStyle=C.h;x.lineWidth=2;x.stroke();x.beginPath();x.arc(260,160+i*10,8,1.9,4.4);x.stroke()}
box(x,174,10,12,60,C.mute);box(x,168,70,24,Math.min(80,len*.6+4),C.ink,.6);box(x,169,70,22,4,C.mute);const top=Math.max(70,158-len);box(x,170,top,20,158-top,C.ink,.55);for(let i=0;i<10;i++){const yy=top+((i*14+t*40)%Math.max(1,158-top));line(x,[[172+((i*7)%14),yy],[188,yy]],C.mute,1)}
line(x,[[180,0],[180,top]],C.mute,2);arrow(x,215,100,215,40,C.acc,2);txt(x,'slowly pulled up',222,50,C.acc);arrow(x,142,30,170,30,C.mute,1.4);txt(x,'rotating',100,28,C.mute);txt(x,si?'molten silicon 1414 °C':'molten germanium 938 °C',180,226,C.mute,'center');txt(x,'seed crystal',200,18,C.mute);
$('czoo').textContent=`Pull speed ${sp}/10. Crystal grows as it is pulled. Slow and steady keeps the atoms in perfect rows.`});
// 8. binary + gates (DOM)
document.querySelectorAll('.binlab').forEach(L=>{let v=5;const o=L.querySelector('.bo'),bs=L.querySelector('.bb'),n=L.querySelector('input');const r=()=>{bs.innerHTML=[128,64,32,16,8,4,2,1].map(p=>`<button data-p="${p}" aria-pressed="${!!(v&p)}">${v&p?1:0}<small>${p}</small></button>`).join('');o.textContent=`${[128,64,32,16,8,4,2,1].filter(p=>v&p).join(' + ')||'0'} = ${v}`;n.value=v};bs.onclick=e=>{const b=e.target.closest('button');if(b){v^=+b.dataset.p;r()}};n.oninput=()=>{v=Math.max(0,Math.min(255,+n.value||0));r()};r()});
document.querySelectorAll('.gatelab').forEach(L=>{const G={AND:(a,b)=>a&b,OR:(a,b)=>a|b,NOT:a=>1-a,NAND:(a,b)=>1-(a&b),NOR:(a,b)=>1-(a|b),XOR:(a,b)=>a^b};let A=0,B=0,g='AND';const s=L.querySelector('select'),o=L.querySelector('.go2');s.onchange=()=>{g=s.value;r()};L.querySelectorAll('[data-in]').forEach(b=>b.onclick=()=>{b.dataset.in==='A'?A^=1:B^=1;r()});
const r=()=>{L.querySelectorAll('[data-in]').forEach(b=>{const v=b.dataset.in==='A'?A:B;b.textContent=b.dataset.in+' = '+v;b.setAttribute('aria-pressed',!!v)});L.querySelector('[data-in=B]').style.display=g==='NOT'?'none':'';const out=G[g](A,B);const rows=g==='NOT'?[[0],[1]]:[[0,0],[0,1],[1,0],[1,1]];o.innerHTML=`<div class="lamp ${out?'on':''}">${out}</div><table><tr>${g==='NOT'?'<th>A':'<th>A<th>B'}<th>Out</tr>${rows.map(q=>`<tr class="${q[0]===A&&(g==='NOT'||q[1]===B)?'cur':''}">${q.map(z=>'<td>'+z).join('')}<td>${G[g](...q)}</tr>`).join('')}</table>`};r()});
// M1 reliability
const rel=()=>{const n=Math.pow(10,num('rn')),k=num('rj'),c=3*n,P=Math.exp(-c*Math.pow(10,-k));$('relo').textContent=`${Math.round(n).toLocaleString('en-US')} parts, about ${Math.round(c).toLocaleString('en-US')} hand-made connections.\nEach connection fails once in 10^${k} ≈ ${Math.pow(10,k).toLocaleString('en-US',{maximumFractionDigits:0})} tries.\nChance EVERY connection works: ${(P*100).toFixed(P<.01?3:1)}%`;$('relb').style.width=P*100+'%'};['rn','rj'].forEach(i=>$(i).oninput=rel);rel();
// M3 fab stepper
const FAB=['Start with a polished silicon wafer, a thin disc cut from one perfect crystal.','Heat it in oxygen: a thin glassy layer of silicon dioxide (SiO₂) grows on top. It is an insulator.','Coat it with photoresist, a light-sensitive goo, spun thin and even.','Shine light through a mask (a stencil of the circuit). Where light lands, the resist changes.','Develop it, like a photo: the changed resist washes away, leaving openings in the pattern.','Etch: acid or plasma removes the oxide only where the resist is gone. Windows reach the silicon.','Dope: shoot in phosphorus atoms (ion implantation). They enter the silicon only through the windows, making n-type regions.','Strip the resist and lay down metal. Metal fills the windows and forms wires. Repeat many times for many layers.','Cut the wafer into dice. Each die is tested, mounted in a package with pins, and sealed.'];
let fabS=0,fabAuto=false;$('fabn').onclick=()=>{fabAuto=false;fabS=Math.min(8,fabS+1)};$('fabp').onclick=()=>{fabAuto=false;fabS=Math.max(0,fabS-1)};$('faba').onclick=()=>{fabAuto=!fabAuto};
sim('fab',240,x=>{if(fabAuto)fabS=Math.floor(t/2.4)%9;const s=fabS,W=[[100,140],[220,260]],win=(a,b,y,h,c,al)=>{let p=20;for(const[w0,w1]of W){if(w0>p)box(x,p,y,w0-p,h,c,al);p=w1}if(p<340)box(x,p,y,340-p,h,c,al)};
if(s<8){box(x,20,150,320,55,C.mute,.4);txt(x,'silicon',30,198,C.ink);
if(s>=6)W.forEach(([a,b])=>box(x,a,150,b-a,18,C.e,.65));
if(s>=1&&s<5)box(x,20,135,320,15,C.h,.5);else if(s>=5)win(0,0,135,15,C.h,.5);
if(s>=1&&s<5)txt(x,'SiO₂',330,146,C.ink,'right');
if(s>=2&&s<=3)box(x,20,120,320,15,C.acc,.85);if(s>=4&&s<7)win(0,0,120,15,C.acc,.85);if(s===3){box(x,20,70,320,8,C.ink);W.forEach(([a,b])=>{for(let k=a+8;k<b;k+=14)arrow(x,k,40,k,112,C.acc,1.4)});txt(x,'light',30,36,C.acc);txt(x,'mask',330,66,C.ink,'right')}
if(s===6)W.forEach(([a,b])=>{for(let k=a+8;k<b;k+=14)arrow(x,k,95,k,146,C.e,1.6)});
if(s===7){W.forEach(([a,b])=>box(x,a-4,126,b-a+8,24,C.ink,.85));line(x,[[140,126],[140,110],[220,110],[220,126]],C.ink,5)}
}else{x.beginPath();x.arc(110,115,85,0,7);x.strokeStyle=C.mute;x.lineWidth=2;x.stroke();for(let i=-5;i<5;i++)for(let j=-5;j<5;j++){const a=110+i*16,b=115+j*16;if(Math.hypot(a+8-110,b+8-115)<82)box(x,a+1,b+1,14,14,C.e,.35)}box(x,230,70,80,80,C.card);x.strokeStyle=C.ink;x.lineWidth=2;x.strokeRect(238,78,64,64);box(x,252,92,36,36,C.mute,.6);for(let k=0;k<5;k++){line(x,[[246+k*12,78],[246+k*12,68]],C.ink,2);line(x,[[246+k*12,142],[246+k*12,152]],C.ink,2)}txt(x,'one die in its package',270,170,C.mute,'center')}
txt(x,`Step ${s+1} of 9`,10,16,C.acc);$('fabo').textContent=FAB[s]});
// M3 yield
(()=>{let sd=7;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647,P=[];for(let i=0;i<600;i++){const r=150*Math.sqrt(rnd()),a=rnd()*6.283;P.push([r*Math.cos(a),r*Math.sin(a)])}
sim('yld',230,x=>{const A=num('ya'),D=num('yd')/100,s=Math.sqrt(A),nd=Math.round(D*706.9),K=.7,cx=115,cy=115;x.beginPath();x.arc(cx,cy,105,0,7);x.strokeStyle=C.mute;x.lineWidth=2;x.stroke();
const bad=new Set(),def=P.slice(0,nd);def.forEach(([a,b])=>bad.add(Math.floor(a/s)+','+Math.floor(b/s)));let tot=0,ok=0;const lo=Math.ceil(-150/s)-1,hi=Math.ceil(150/s);
for(let i=lo;i<hi;i++)for(let j=lo;j<hi;j++){const X=i*s,Y=j*s;if([[X,Y],[X+s,Y],[X,Y+s],[X+s,Y+s]].every(([a,b])=>Math.hypot(a,b)<=150)){tot++;const g=!bad.has(i+','+j);if(g)ok++;x.globalAlpha=.5;x.fillStyle=g?C.e:C.h;x.fillRect(cx+X*K*.7*1,cy+Y*K*.7,Math.max(.6,s*K*.7-(s>6?1:0)),Math.max(.6,s*K*.7-(s>6?1:0)))}}x.globalAlpha=1;
def.forEach(([a,b])=>{x.fillStyle=C.ink;x.fillRect(cx+a*K*.7-1,cy+b*K*.7-1,2.4,2.4)});
txt(x,`${tot} dice`,240,50);txt(x,`${ok} good`,240,72,C.e);txt(x,`${tot-ok} ruined`,240,94,C.h);txt(x,`${tot?Math.round(100*ok/tot):0}% yield`,240,126,C.acc);
$('yldo').textContent=`Die ${A} mm² (${s.toFixed(1)} mm wide), ${nd} random defects on the wafer.\nSimple model: yield ≈ e^(−area × defect density) = ${(100*Math.exp(-A/100*D)).toFixed(0)}%. Big chips lose more.`})})();
// M6 Moore
const MO=[[1971,2300,'4004'],[1974,6000,'8080'],[1978,29000,'8086'],[1982,134000,'286'],[1985,275000,'386'],[1989,1.2e6,'486'],[1993,3.1e6,'Pentium'],[2000,42e6,'Pentium 4'],[2006,291e6,'Core 2'],[2010,1.17e9,'Core i7'],[2013,1e9,'A7'],[2017,4.3e9,'A11'],[2020,16e9,'M1'],[2022,80e9,'H100'],[2024,208e9,'B200'],[2026,336e9,'Rubin']];
sim('moore',250,x=>{const T=num('mt'),yr=num('my'),X=v=>40+(v-1970)/58*300,Y=v=>215-(Math.log10(v)-3)/9.7*195;line(x,[[40,10],[40,215],[345,215]],C.mute,1);for(let e=3;e<=12;e+=3){txt(x,'1e'+e,36,Y(10**e)+4,C.mute,'right');line(x,[[40,Y(10**e)],[345,Y(10**e)]],C.line,.5)}for(let y=1970;y<=2030;y+=10)txt(x,y,X(y),230,C.mute,'center');
const p=[];for(let y=1971;y<=2028;y+=1)p.push([X(y),Y(2300*Math.pow(2,(y-1971)/T))]);line(x,p,C.acc,2);MO.forEach(([a,b,n],i)=>{el(x,X(a),Y(b),false,3.2);if([0,2,5,7,8,14,15].includes(i))txt(x,n,X(a)+(i>10?-5:5),Y(b)+(i>10?-8:14),C.mute,i>10?'right':'left')});
const pr=2300*Math.pow(2,(yr-1971)/T);x.beginPath();x.arc(X(yr),Y(pr),5,0,7);x.strokeStyle=C.acc;x.lineWidth=2;x.stroke();
const nr=MO.reduce((a,b)=>Math.abs(b[0]-yr)<Math.abs(a[0]-yr)?b:a);const f=v=>v>=1e9?(v/1e9).toFixed(1)+' billion':v>=1e6?(v/1e6).toFixed(1)+' million':Math.round(v).toLocaleString('en-US');
$('moo').textContent=`Doubling every ${T} years from the 4004 (2,300 in 1971):\nin ${yr} a chip would have about ${f(pr)} transistors.\nNearest real chip: ${nr[2]} (${nr[0]}) with about ${f(nr[1])}.`});
// M7 CPU stepper
(()=>{const L=document.querySelector('.cpu');if(!L)return;const P=[['LOAD 5','Put the number 5 into register A',a=>5],['ADD 3','Add 3 to register A',a=>a+3],['ADD 4','Add 4 to register A',a=>a+4],['SHOW A','Send register A to the display',a=>a]];let pc=0,ph=0,A=0,ir='—',disp='',done=false;const r=()=>{L.querySelector('.prog').innerHTML=P.map((p,i)=>`<li class="${i===pc&&!done?'cur':''}">${i}: ${p[0]}</li>`).join('');L.querySelector('.regs').innerHTML=`<div>PC<b>${pc}</b></div><div>IR<b>${ir}</b></div><div>A<b>${A}</b></div><div>Display<b>${disp||'·'}</b></div>`;L.querySelectorAll('.ph span').forEach((s,i)=>s.classList.toggle('on',!done&&i===ph));L.querySelector('.say').textContent=done?'Program finished. The chip did the sum 5 + 3 + 4 = 12 by repeating three tiny steps over and over.':['Next: FETCH. Read the instruction stored at address '+pc+'.','Next: DECODE. Work out what the instruction means.','Next: EXECUTE. Do it, then move PC to the next address.'][ph]};
L.querySelector('.nx').onclick=()=>{if(done)return;if(ph===0){ir=P[pc][0]}if(ph===2){A=P[pc][2](A);if(pc===3)disp=A;pc++;if(pc>=P.length){done=true;pc=P.length-1}}ph=(ph+1)%3;r()};L.querySelector('.rs').onclick=()=>{pc=0;ph=0;A=0;ir='—';disp='';done=false;r()};r()})();
// M5 tree + tabs
document.querySelectorAll('.tree').forEach(T=>{const o=T.parentElement.querySelector('.tinfo');T.querySelectorAll('[data-info]').forEach(b=>b.onclick=()=>{T.querySelectorAll('[data-info]').forEach(z=>z.setAttribute('aria-pressed',z===b));o.innerHTML=b.dataset.info})});
document.querySelectorAll('.tabs').forEach(T=>{const p=T.parentElement.querySelectorAll('.tabpane');T.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>{T.querySelectorAll('button').forEach(z=>z.setAttribute('aria-pressed',z===b));p.forEach((q,j)=>q.style.display=i===j?'':'none')});p.forEach((q,j)=>q.style.display=j?'none':'');T.querySelector('button').setAttribute('aria-pressed',true)});
label();
// slow electrons, fast push
let drOn=false,drT0=0;const drB=document.getElementById('drsw');if(drB)drB.onclick=()=>{drOn=!drOn;drT0=t;drB.textContent=drOn?'Open the switch':'Close the switch'};
sim('dr',170,x=>{const L=30,R=330,Y=85,H=28,W=R-L-28,n=15,age=drOn?t-drT0:0,front=drOn?Math.min(age*420,R-L):0;
x.strokeStyle=C.mute;x.lineWidth=2.5;x.strokeRect(L,Y-H,R-L,2*H);
for(let i=0;i<n;i++){const b=(i+.5)*W/n,start=b/420,moved=Math.max(0,age-start)*14,px=L+14+((b+moved)%W),py=Y+Math.sin(i*7+t*3)*9,go=drOn&&age>start;el(x,px,py,false,go?4:3);}
if(drOn){x.shadowColor=C.acc;x.shadowBlur=18;x.strokeStyle=C.acc;x.lineWidth=3;x.beginPath();x.moveTo(L+front,Y-H-6);x.lineTo(L+front,Y+H+6);x.stroke();x.shadowBlur=0;txt(x,'the push',Math.min(L+front,R-30),Y-H-12,C.acc,'center')}
txt(x,'− end (battery)',L,Y+H+22,C.mute,'left');txt(x,'+ end (battery)',R,Y+H+22,C.mute,'right');
$('dro').textContent=!drOn?'Switch is open. Electrons jiggle in place. Close the switch.':(front<R-L?'The push is racing along the wire. Electrons it has reached start moving.':'The push has crossed the whole wire (in real life: nearly the speed of light).')+'\nEach electron itself only creeps along, about a millimeter per second.'});
// wire lab: surface charges, field, bulb, length and shape
let wOn=false,wT0=0;const wB=document.getElementById('wsw');if(wB)wB.onclick=()=>{wOn=!wOn;wT0=t;wB.textContent=wOn?'Open the switch':'Close the switch'};
const WMAT={copper:{name:'Copper',col:'#d9822b',n:8.5,rho:1},silver:{name:'Silver',col:'#cfd8e3',n:5.9,rho:.95},gold:{name:'Gold',col:'#f2c230',n:5.9,rho:1.45},aluminum:{name:'Aluminum',col:'#9fb0c4',n:18.1,rho:1.58},iron:{name:'Iron',col:'#6f7f95',n:17,rho:5.8},nichrome:{name:'Nichrome (heater wire)',col:'#e0503f',n:9,rho:65}};
function wirePath(L,shape){const Y=105,P=[[40,Y]];
 if(shape==='bend'){P.push([70,Y],[70,Y-38],[130,Y-38],[130,Y])}
 else if(shape==='twist'){const x0=70,w=70,lp=3,c=w/(2*Math.PI*lp),r=16;for(let k=0;k<=lp*24;k++){const a=k/24*2*Math.PI;P.push([x0+c*a-r*Math.sin(a),Y-r*(1-Math.cos(a))])}}
 P.push([160,Y]);const n=L-1;if(n>0){const x0=170,x1=300,dx=(x1-x0)/(2*n);for(let k=0;k<2*n;k++)P.push([x0+dx*(k+.5),k%2?Y:Y-34])}
 P.push([320,Y]);return P}
function polyCum(P){const c=[0];for(let i=1;i<P.length;i++)c.push(c[i-1]+Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]));return c}
function polyAt(P,c,s){const T=c[c.length-1];s=((s%T)+T)%T;let i=1;while(i<c.length-1&&c[i]<s)i++;const f=(s-c[i-1])/((c[i]-c[i-1])||1),a=P[i-1],b=P[i],d=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return[a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f,(b[0]-a[0])/d,(b[1]-a[1])/d]}
let WS={on:false,ramp:0,I:0,b:0};
sim('wr',345,x=>{const L=num('wlen'),shape=document.getElementById('wshape').value,mk=document.getElementById('wmat').value,MT=WMAT[mk];
const top=wirePath(L,shape),loop=top.concat([[320,255],[40,255],[40,105]]),cum=polyCum(loop),Lt=polyCum(top).pop(),Tot=cum[cum.length-1];
const lf=Lt/280,Rw=3*lf*MT.rho,Rb=1,Rbulb=10,I=9/(Rbulb+Rw+Rb),I0=9/14,age=wOn?t-wT0:0,ramp=wOn?1-Math.exp(-age*6):0;
const dropTop=I*Rw,vA=9,vB=9-dropTop,vC=vB-I*Rbulb,K1=Lt+50,K2=Lt+100,K3=Lt+150,K4=Lt+430;
const V=s=>{if(s<Lt)return vA-dropTop*s/Lt;if(s<K1)return vB;if(s<K2)return vB-I*Rbulb*(s-K1)/50;if(s<K3)return vC;if(s<K4)return vC-I*Rb*(s-K3)/280;return 0};
// colourful backdrop
let g=x.createLinearGradient(0,0,360,345);g.addColorStop(0,'rgba(70,120,255,.14)');g.addColorStop(.5,'rgba(160,90,255,.07)');g.addColorStop(1,'rgba(255,140,60,.14)');x.fillStyle=g;x.beginPath();x.roundRect?x.roundRect(2,2,356,341,14):x.rect(2,2,356,341);x.fill();
// wire body in the colour of the metal
x.lineJoin='round';x.lineCap='round';const wp=()=>{x.beginPath();loop.forEach((p,i)=>i?x.lineTo(p[0],p[1]):x.moveTo(p[0],p[1]))};
x.strokeStyle='rgba(0,0,0,.45)';x.lineWidth=11;wp();x.stroke();x.strokeStyle=MT.col;x.lineWidth=7.5;wp();x.stroke();x.strokeStyle='rgba(255,255,255,.28)';x.lineWidth=2;wp();x.stroke();
// surface charges as coloured discs
if(ramp>.02){x.font='bold 11px system-ui';x.textAlign='center';for(let s=6;s<K4;s+=16){if(s>K1-4&&s<K3+4)continue;const q=(V(s)-4.5)/4.5*ramp,[px,py,tx,ty]=polyAt(loop,cum,s);if(Math.abs(q)<.08)continue;const cx=px-ty*13,cy=py+tx*13;x.globalAlpha=Math.min(1,.3+Math.abs(q));x.beginPath();x.arc(cx,cy,5,0,7);x.fillStyle=q>0?'#ef476f':'#118ab2';x.fill();x.fillStyle='#fff';x.fillText(q>0?'+':'−',cx,cy+4)}x.globalAlpha=1;
for(let i=1;i<top.length-1;i++){const a=top[i-1],b=top[i],c2=top[i+1],u=[b[0]-a[0],b[1]-a[1]],v=[c2[0]-b[0],c2[1]-b[1]],cs=(u[0]*v[0]+u[1]*v[1])/((Math.hypot(...u)*Math.hypot(...v))||1);if(cs<.2&&Math.hypot(...u)>6&&Math.hypot(...v)>6){[-7,7].forEach(o=>{x.beginPath();x.arc(b[0]+o,b[1]-14,4.5,0,7);x.fillStyle='#ef476f';x.fill();x.fillStyle='#fff';x.fillText('+',b[0]+o,b[1]-10)})}}}
// field arrows
if(ramp>.05){for(let s=20;s<K4;s+=34){if(s>K1-5&&s<K3+5)continue;const E=s<Lt?dropTop/Lt:I*Rb/280,len=Math.min(26,Math.max(4,E*1800))*ramp,[px,py,tx,ty]=polyAt(loop,cum,s);x.shadowColor='#ffd166';x.shadowBlur=8;arrow(x,px-tx*len/2,py-ty*len/2,px+tx*len/2,py+ty*len/2,'#ffd166',2.2);x.shadowBlur=0}}
// electrons: bigger blue balls with a minus sign; more of them for denser metals
const nE=Math.round(26*MT.n/8.5),dens=nE/Tot,drift=wOn?Math.max(0,age-.15)*I*60*(8.5/MT.n)**.5:0;x.font='bold 10px system-ui';x.textAlign='center';
for(let i=0;i<nE;i++){const s=i/nE*Tot-drift,[px,py]=polyAt(loop,cum,s);if(px<62&&py>150&&py<210)continue;if(px>296&&py>150&&py<210)continue;
x.shadowColor='#3aa0ff';x.shadowBlur=9;x.beginPath();x.arc(px,py,4.6,0,7);x.fillStyle='#2f7bff';x.fill();x.shadowBlur=0;x.strokeStyle='#bfe0ff';x.lineWidth=1;x.stroke();x.fillStyle='#fff';x.fillText('−',px,py+3.6)}
// battery
x.fillStyle=C.card;x.strokeStyle=C.mute;x.lineWidth=1.5;x.beginPath();x.rect(20,152,40,56);x.fill();x.stroke();
x.lineCap='butt';x.strokeStyle='#ef476f';x.lineWidth=4;x.beginPath();x.moveTo(26,168);x.lineTo(54,168);x.stroke();x.strokeStyle='#118ab2';x.lineWidth=7;x.beginPath();x.moveTo(33,190);x.lineTo(47,190);x.stroke();x.lineCap='round';
x.font='bold 15px system-ui';x.textAlign='left';x.fillStyle='#ef476f';x.fillText('+',66,172);x.fillStyle='#118ab2';x.fillText('−',66,196);txt(x,'9 V battery',50,226,C.mute,'left');
// bulb with glow
const b=wOn?Math.min(1,(I/I0)**2)*ramp:0,bx=320,by=180;
if(b>.02){const rg=x.createRadialGradient(bx,by,6,bx,by,24+75*b);rg.addColorStop(0,'rgba(255,230,120,'+(.85*b)+')');rg.addColorStop(.5,'rgba(255,170,40,'+(.35*b)+')');rg.addColorStop(1,'rgba(255,140,0,0)');x.fillStyle=rg;x.beginPath();x.arc(bx,by,24+75*b,0,7);x.fill();
for(let k=0;k<14;k++){const a=k/14*6.283+t*.3,r1=30,r2=30+22*b;x.strokeStyle='rgba(255,215,90,'+(.8*b)+')';x.lineWidth=2;x.beginPath();x.moveTo(bx+Math.cos(a)*r1,by+Math.sin(a)*r1);x.lineTo(bx+Math.cos(a)*r2,by+Math.sin(a)*r2);x.stroke()}}
x.beginPath();x.arc(bx,by,24,0,7);const bg=x.createRadialGradient(bx-6,by-6,2,bx,by,24);bg.addColorStop(0,b>.02?'rgba(255,250,200,'+(.5+.5*b)+')':'rgba(220,235,255,.35)');bg.addColorStop(1,b>.02?'rgba(255,190,60,'+(.35+.55*b)+')':'rgba(150,170,200,.25)');x.fillStyle=C.card;x.fill();x.fillStyle=bg;x.fill();x.strokeStyle=C.ink;x.lineWidth=2.2;x.stroke();
x.strokeStyle=b>.05?'rgb(255,'+Math.round(150+105*b)+','+Math.round(40+150*b)+')':C.mute;x.lineWidth=2.4;x.beginPath();x.moveTo(bx-9,by+14);x.lineTo(bx-9,by-2);x.lineTo(bx-4,by+6);x.lineTo(bx,by-6);x.lineTo(bx+4,by+6);x.lineTo(bx+9,by-2);x.lineTo(bx+9,by+14);x.stroke();
txt(x,'bulb',288,184,C.mute,'right');
// brightness meter
txt(x,'Bulb brightness',20,296,C.ink,'left');const bgd=x.createLinearGradient(110,0,330,0);bgd.addColorStop(0,'#5b4a8a');bgd.addColorStop(.5,'#ff9f1c');bgd.addColorStop(1,'#fff3a0');box(x,110,286,190,12,C.line);x.fillStyle=bgd;x.fillRect(110,286,190*b,12);x.strokeStyle=C.mute;x.lineWidth=1;x.strokeRect(110,286,190,12);txt(x,Math.round(100*b/Math.max(ramp,.01))*(wOn?1:0)+'%',346,297,C.ink,'right');
// legend
x.fillStyle='#2f7bff';x.beginPath();x.arc(20,324,4.6,0,7);x.fill();txt(x,'electron (−)',28,327,C.mute);x.fillStyle='#ef476f';x.beginPath();x.arc(105,324,4.6,0,7);x.fill();txt(x,'extra +',113,327,C.mute);x.fillStyle='#118ab2';x.beginPath();x.arc(165,324,4.6,0,7);x.fill();txt(x,'extra −',173,327,C.mute);arrow(x,225,324,250,324,'#ffd166',2);txt(x,'push on electrons',256,327,C.mute);
// material chip
x.fillStyle=C.card;x.strokeStyle=MT.col;x.lineWidth=2.5;x.beginPath();x.roundRect?x.roundRect(14,12,332,52,10):x.rect(14,12,332,52);x.fill();x.stroke();
x.fillStyle=MT.col;x.beginPath();x.arc(34,38,11,0,7);x.fill();x.strokeStyle='rgba(0,0,0,.4)';x.lineWidth=1;x.stroke();
txt(x,'Wire: '+MT.name,54,32,C.ink,'left');txt(x,'Free electrons: '+(MT.n/8.5).toFixed(2)+'× copper  |  resistivity '+MT.rho.toFixed(2)+'× copper',54,48,C.mute,'left');
const electT=MT.n*1e28*1e-8*2*lf,persec=I/1.602e-19,tot=Lt;
WS={on:wOn,ramp,I,b};const E=dropTop/Lt,E0=I0*3/280,ex=v=>{const e=Math.floor(Math.log10(v));return (v/10**e).toFixed(1)+'×10'+String(e).replace(/\d/g,d=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[d])};
const pre=`Wire: ${MT.name}  |  about ${ex(MT.n*1e28)} free electrons in every m³ of the metal\nIn this wire (top section, ${(2*lf).toFixed(1)} m of thin 0.01 mm² wire): about ${ex(electT)} free electrons available to flow\nLength ×${lf.toFixed(1)}  |  wire resistance ${Rw.toFixed(1)} Ω  |  bulb resistance ${Rbulb} Ω`;
const note=MT.n>9?'\nNote: more free electrons does not mean better. Collisions slow them down, and this metal has '+(MT.rho>1?MT.rho.toFixed(1)+'× the resistance of copper.':'about the same resistance as copper.'):(MT.rho>3?'\nNote: this metal makes the electrons collide a lot ('+MT.rho.toFixed(0)+'× the resistance of copper), so it heats up and robs the bulb.':'');
$('wo').textContent=!wOn?'Switch is open. The wire is neutral: no extra charges, no field, no current. Close the switch.\n'+pre:(ramp<.95?'Charges are settling onto the wire surface...\n':'')+pre+`\nCurrent ${I.toFixed(2)} A  |  about ${ex(persec)} electrons pass the bulb every second\nBulb brightness: ${Math.round(100*b/Math.max(ramp,.01))}%  |  push on each electron in the wire: ${Math.round(100*E/E0)}% of the short straight copper wire`+note});

// zoom into the filament
sim('fil',200,x=>{const on=WS.on,r=WS.ramp,I=WS.I,b=WS.b,X0=40,X1=320,Y0=55,Y1=145,W=X1-X0;
x.fillStyle=C.card;x.strokeStyle=C.mute;x.lineWidth=2;x.beginPath();x.rect(X0-10,Y0-14,W+20,Y1-Y0+28);x.fill();x.stroke();
if(b>.02){x.shadowColor=C.acc;x.shadowBlur=40*b;x.fillStyle=C.acc;x.globalAlpha=.16*b+.04;x.fillRect(X0-10,Y0-14,W+20,Y1-Y0+28);x.globalAlpha=1;x.shadowBlur=0}
const cols=9,rows=4,amp=on?1+6*Math.sqrt(b):0,cx=c=>X0+(c+.5)*W/cols,cy=q=>Y0+(q+.5)*(Y1-Y0)/rows;
for(let q=0;q<rows;q++)for(let c=0;c<cols;c++){const ph=c*1.7+q*2.3,ax=cx(c)+Math.sin(t*(8+b*14)+ph)*amp,ay=cy(q)+Math.cos(t*(9+b*14)+ph*1.3)*amp;x.beginPath();x.arc(ax,ay,8,0,7);x.fillStyle=on&&b>.05?C.acc:C.mute;x.globalAlpha=on&&b>.05?.35+.65*b:.5;x.fill();x.globalAlpha=1;x.strokeStyle=C.ink;x.lineWidth=1;x.stroke()}
const nE=12,drift=on?Math.max(0,r)*t*I*90:0;for(let i=0;i<nE;i++){const px=X0+((i/nE*W+drift)%W),q=i%rows,py=cy(q)+(((i*37)%5)-2)*3+Math.sin(px*.45+i)*11*(on?1:0);if(!on){el(x,X0+(i+.5)*W/nE,Y0+8+(i%rows)*20,false,2.6);continue}el(x,px,py,false,3);for(let c=0;c<cols;c++)if(Math.abs(px-cx(c))<4&&Math.abs(py-cy(q))<14){x.beginPath();x.arc(px,py,7,0,7);x.fillStyle='#fff';x.globalAlpha=.55;x.fill();x.globalAlpha=1}}
if(b>.1){for(let k=0;k<14;k++){const px=X0+((k*53)%W)+8,up=k%2?1:-1,d=((t*55+k*17)%48),py=(up<0?Y0-14:Y1+14)+up*d;x.globalAlpha=Math.max(0,1-d/48)*b;x.fillStyle=C.acc;x.beginPath();x.arc(px,py,2.4,0,7);x.fill();x.globalAlpha=1}}
arrow(x,X0,170,X0+110,170,C.e,1.8);txt(x,'electrons drift this way',X0+118,174,C.mute,'left');txt(x,'zoomed-in tungsten filament (atoms are the big circles)',180,22,C.mute,'center');
$('filo').textContent=!on?'Switch is open. The atoms sit still and cool. Close the switch in the wire lab above.':'1. The field pushes the electrons through the filament.\n2. They crash into the atoms again and again (white flashes).\n3. Each crash shakes the atom. Shaking atoms are heat: '+(b>.5?'the filament is white-hot, roughly 2,500 °C.':'the filament is warming up.')+'\n4. Hot atoms give off light, which is why a very hot object glows.'});

// ===== learning aids =====
document.querySelectorAll('.quiz').forEach(qz=>{const sc=qz.querySelector('script');if(!sc)return;let Q;try{Q=JSON.parse(sc.textContent)}catch(e){return}let i=0,score=0;
const shuf=a=>{a=a.slice();for(let k=a.length-1;k>0;k--){const j=Math.floor(Math.random()*(k+1));[a[k],a[j]]=[a[j],a[k]]}return a};
const show=()=>{if(i>=Q.length){qz.innerHTML=`<div class="qres"><b>You got ${score} of ${Q.length}.</b><p>${score===Q.length?'Perfect. Move on to the next lesson.':'Re-read the parts you missed, then try again.'}</p><button class="btn">Try again</button></div>`;qz.querySelector('button').onclick=()=>{i=0;score=0;show()};return}
const[q,opts,ans,exp]=Q[i],o=shuf(opts.map((t,k)=>({t,ok:k===ans})));qz.innerHTML=`<p class="qn">Question ${i+1} of ${Q.length}</p><p class="qq"></p><div class="qo"></div><p class="qe"></p><button class="btn qnext" hidden>${i+1<Q.length?'Next question':'See result'}</button>`;qz.querySelector('.qq').textContent=q;
const box=qz.querySelector('.qo'),ex=qz.querySelector('.qe'),nx=qz.querySelector('.qnext');o.forEach(op=>{const b=document.createElement('button');b.className='btn';b.textContent=op.t;b.onclick=()=>{if(box.dataset.done)return;box.dataset.done=1;box.querySelectorAll('button').forEach((z,k)=>{z.disabled=true;if(o[k].ok)z.classList.add('good')});if(op.ok){score++}else b.classList.add('bad');ex.textContent=(op.ok?'Correct. ':'Not quite. ')+exp;nx.hidden=false};box.appendChild(b)});nx.onclick=()=>{i++;show()}};show()});
const pr=document.getElementById('print');if(pr)pr.onclick=()=>print();
const gs=document.getElementById('gsearch');if(gs){const rows=[...document.querySelectorAll('.gl')],cnt=document.getElementById('gcount'),f=()=>{const q=gs.value.trim().toLowerCase();let n=0;rows.forEach(r=>{const ok=!q||r.dataset.t.includes(q);r.hidden=!ok;if(ok)n++});cnt.textContent=n+' of '+rows.length+' words'};gs.oninput=f;f()}
const tf=document.getElementById('tfilters');if(tf){tf.querySelectorAll('button').forEach(b=>b.onclick=()=>{const on=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',on);const act=new Set([...tf.querySelectorAll('button[aria-pressed=true]')].map(z=>z.dataset.f));document.querySelectorAll('#tl li').forEach(li=>li.hidden=!act.has(li.dataset.f))})}
const hp=document.getElementById('homeprog');if(hp){const keys=JSON.parse(hp.dataset.keys),seen=new Set(getSeen()),n=keys.filter(k=>seen.has(k[0])).length,nxt=keys.find(k=>!seen.has(k[0]));hp.querySelector('.pbar i').style.width=100*n/keys.length+'%';hp.querySelector('.ptxt').textContent=n+' of '+keys.length+' lessons finished';const a=hp.querySelector('a');if(nxt){a.href=nxt[0];a.textContent=(n?'Continue: ':'Start: ')+nxt[1]+' →'}else{a.removeAttribute('href');a.textContent='You finished every lesson 🎉'}}
document.querySelectorAll('[data-prog]').forEach(c=>{const ks=[...c.querySelectorAll('a[data-k]')],n=ks.filter(a=>a.classList.contains('seen')).length,p=c.querySelector('.ptxt');if(p)p.textContent=n+' of '+ks.length+' lessons finished'});
// ===== round 3: labs and deeper animations =====
function zig(x,a,b,c,d,col){const L=Math.hypot(c-a,d-b),ux=(c-a)/L,uy=(d-b)/L,nx=-uy,ny=ux,s=12,n=7;x.strokeStyle=col||C.ink;x.lineWidth=2;x.beginPath();x.moveTo(a,b);const p0=(L-s*n/1)/2;let q=[a+ux*(L/2-30),b+uy*(L/2-30)];x.lineTo(q[0],q[1]);for(let i=0;i<n;i++){const f=(i+.5)/n*60;x.lineTo(q[0]+ux*f+nx*(i%2?6:-6),q[1]+uy*f+ny*(i%2?6:-6))}x.lineTo(a+ux*(L/2+30),b+uy*(L/2+30));x.lineTo(c,d);x.stroke()}
// voltmeter lab
sim('vm',222,x=>{const V=num('vmV'),r=[num('vmr1'),num('vmr2'),num('vmr3')],I=V/(r[0]+r[1]+r[2]),vA=V,vB=V-I*r[0],vC=vB-I*r[1],vD=0,N={A:[50,62,vA],B:[300,62,vB],C:[300,162,vC],D:[50,162,vD]};
x.strokeStyle=C.mute;x.lineWidth=2.5;x.beginPath();x.moveTo(50,162);x.lineTo(50,62);x.lineTo(300,62);x.lineTo(300,162);x.lineTo(50,162);x.stroke();
x.fillStyle=C.card;x.fillRect(35,98,30,30);bat(x,50,113,false);zig(x,100,62,250,62);zig(x,300,85,300,140);zig(x,250,162,100,162);
txt(x,'R1',175,50,C.mute,'center');txt(x,'R2',318,115,C.mute,'left');txt(x,'R3',175,184,C.mute,'center');
const rp=$('vmp').value,bp=$('vmq').value;
for(const k in N){const[px,py,v]=N[k];x.beginPath();x.arc(px,py,7,0,7);x.fillStyle=k===rp?C.h:k===bp?C.ink:C.acc;x.fill();
const hh=v/V*34||0;box(x,px+(px<100?-34:18),py+(py<100?-hh-4:4),9,Math.max(hh,1),C.acc,.8);
txt(x,k+'  '+v.toFixed(1)+' V',px+(px<100?-34:-14),py+(py<100?-42:34),C.ink,px<100?'left':'right')}
txt(x,'bar = electrical height above the bottom-left wire',180,216,C.mute,'center');
const vr=N[rp][2],vb=N[bp][2];$('vmo').textContent=`Red probe on ${rp} (${vr.toFixed(2)} V), black probe on ${bp} (${vb.toFixed(2)} V)\nThe meter reads ${(vr-vb).toFixed(2)} V  (red minus black)\nCurrent around the loop: ${(I*1000).toFixed(0)} mA`});
// materials
sim('mats',190,x=>{const T=num('matT'),si=4e-4*ni('Si',T)/ni('Si',300),cu=5.96e7/(1+.0039*(T-293)),gl=1e-12*Math.exp(.03*(T-300)),dop=220,rows=[['Copper',cu,C.h],['Silicon + a little phosphorus',dop,C.acc],['Pure silicon',si,C.e],['Glass',gl,C.mute]];
rows.forEach(([n,v,c],i)=>{const y=22+i*40,w=Math.max(2,(Math.log10(v)+14)/22*230);txt(x,n,10,y-5,C.ink);box(x,10,y,w,16,c);txt(x,v.toExponential(1)+' S/m',w+16,y+12,C.mute)});
for(let e=-12;e<=8;e+=4)txt(x,'1e'+e,10+(e+14)/22*230,184,C.mute,'center');
$('mato').textContent=`At ${T} K: pure silicon conducts ${(si/gl).toExponential(0)}× better than glass but ${(cu/si).toExponential(0)}× worse than copper.\nMix in one atom in a million and silicon jumps to ${(dop/si).toExponential(0)}× its pure value. That control is the whole point.\n(Round numbers for teaching. Real values depend on the sample.)`});
// p-n build up
sim('pb',215,x=>{const s=num('pbt')/100,d=1-Math.exp(-3.2*s),w=4+66*d,J=190;box(x,15,20,J-15,90,C.h,.12);box(x,J,20,345-J,90,C.e,.12);box(x,J-w,20,2*w,90,C.card);
txt(x,'p side (holes)',20,14);txt(x,'n side (electrons)',340,14,C.ink,'right');
for(let i=0;i<14;i++){const a=22+(i*43)%(J-w-28),b=30+(i*29)%72;if(a<J-w-6)el(x,a+Math.sin(t*2+i)*3,b+Math.cos(t*2+i)*3,true,4)}
for(let i=0;i<14;i++){const a=J+w+8+(i*47)%(330-J-w),b=30+(i*31)%72;if(a<335)el(x,a+Math.sin(t*2+i)*3,b+Math.cos(t*2+i*2)*3,false,4)}
if(d>.1){x.font='bold 12px system-ui';x.textAlign='center';for(let y=36;y<108;y+=20){x.fillStyle=C.h;x.fillText('−',J-w/2,y);x.fillStyle=C.e;x.fillText('+',J+w/2,y)}}
const nc=Math.round(8*(1-d));for(let i=0;i<nc;i++){const f=(t*.5+i/Math.max(nc,1))%1;el(x,J+30-f*60,35+(i*17)%65,false,3.5);el(x,J-30+f*60,45+(i*23)%55,true,3.5)}
const dif=1-d;arrow(x,100,150,100+dif*70,150,C.acc,3);txt(x,'diffusion pushes carriers across',20,142,C.ink);
if(d>.03)arrow(x,260,175,260-d*70,175,C.h,3);txt(x,'built-in field pushes them back',340,167,C.ink,'right');
txt(x,s<.05?'Just joined':d>.95?'Balanced: no more net flow':'Wall growing',180,205,C.mute,'center');
$('pbo').textContent=`Depletion wall: ${(d*100).toFixed(0)}% of final width\nDiffusion: ${(dif*100).toFixed(0)}%   Field push-back: ${(d*100).toFixed(0)}%\n${d>.95?'The two pushes cancel. This is the equilibrium junction.':'Carriers still cross, leaving fixed ions that build the wall.'}`});
// chip zoom
sim('zm',200,x=>{const z=Math.round(num('zmv')),N=[['Phone','15 cm'],['The chip','1 cm'],['One block of the chip','1 mm'],['Wires and transistors','1 µm'],['One transistor','50 nm'],['Atoms of silicon','0.5 nm']];
const cx=180,cy=90;
if(z===0){x.strokeStyle=C.ink;x.lineWidth=2.5;x.strokeRect(130,15,100,150);x.fillStyle=C.card;x.fillRect(130,15,100,150);box(x,155,50,50,50,C.acc,.8);txt(x,'chip',180,80,C.card,'center')}
else if(z===1){box(x,90,20,180,140,C.line);[[100,30,80,60,'CPU'],[190,30,70,60,'GPU'],[100,100,100,50,'Memory'],[210,100,50,50,'I/O']].forEach(([a,b,w,h,n])=>{box(x,a,b,w,h,C.acc,.6);txt(x,n,a+w/2,b+h/2+4,C.card,'center')})}
else if(z===2){for(let r=0;r<8;r++)for(let c=0;c<14;c++){const w=8+((r*7+c*3)%3)*6;box(x,40+c*20,20+r*18,w,12,(r+c)%3?C.e:C.acc,.7)}txt(x,'each little block is a logic gate',180,185,C.mute,'center')}
else if(z===3){for(let i=0;i<6;i++)box(x,30,20+i*24,300,6,i%2?C.acc:C.h,.5+.07*i);for(let i=0;i<5;i++)box(x,50+i*60,20,6,130,C.mute,.6);for(let i=0;i<10;i++)box(x,40+i*30,150,12,24,C.e,.8);txt(x,'wires on top, transistors at the bottom',180,195,C.mute,'center')}
else if(z===4){box(x,50,120,260,40,C.line);box(x,70,100,60,22,C.e,.8);box(x,230,100,60,22,C.e,.8);box(x,150,70,60,50,C.ink,.8);box(x,150,118,60,3,C.acc);txt(x,'source',100,95,C.ink,'center');txt(x,'drain',260,95,C.ink,'center');txt(x,'gate',180,64,C.ink,'center');txt(x,'channel',180,145,C.card,'center');txt(x,'thin insulator',270,128,C.mute,'right')}
else{for(let r=0;r<7;r++)for(let c=0;c<12;c++){x.beginPath();x.arc(45+c*24+(r%2)*12,28+r*22,6,0,7);x.fillStyle=C.acc;x.fill()}box(x,60,70,240,6,C.h,.35);txt(x,'the gate insulator is only a few atoms thick',180,190,C.mute,'center')}
txt(x,'Zoom '+z+' of 5: '+N[z][0],10,14,C.ink);txt(x,'width of view ≈ '+N[z][1],350,14,C.acc,'right');
$('zmo').textContent=['Where it starts: a chip is one small part on the circuit board.','Under the lid is a die with large blocks. One cm wide, tens of billions of transistors.','Zoom to the millimeter and the blocks break into small logic gates.','At a micrometer you see layers of copper wire stacked above the transistors.','At 50 nanometers we reach one transistor: source, drain and gate.','Zoom in once more and you can count atoms. The insulator under the gate is just a few of them thick.'][z]});
// power calculator
(function(){const b=document.getElementById('pcbox');if(!b)return;const f=()=>{const g=i=>+document.getElementById(i).value,N=g('pcN')*1e9,fr=g('pcf')*1e9,V=g('pcv'),a=g('pca')/100,Cc=g('pcc')*1e-15,chips=Math.round(10**g('pcm')),PUE=g('pcu'),price=g('pck'),P=a*N*Cc*V*V*fr,MW=P*chips*PUE/1e6,GWh=MW*8.76,cost=GWh*1000*price/1000;
const set=(i,v)=>document.getElementById(i).textContent=v;set('pcNv',g('pcN'));set('pcfv',g('pcf'));set('pcvv',V.toFixed(2));set('pcav',g('pca'));set('pccv',g('pcc').toFixed(2));set('pcmv',chips.toLocaleString());set('pcuv',PUE.toFixed(2));set('pckv',price.toFixed(2));
const half=a*N*Cc*(V/2)**2*fr;document.getElementById('pco').textContent=`One chip: ${P.toFixed(0)} W   (P = α · N · C · V² · f)\n${chips.toLocaleString()} chips with PUE ${PUE.toFixed(2)}: ${MW.toFixed(1)} MW from the grid\nOver a year: ${GWh.toFixed(0)} GWh, about $${cost.toFixed(1)} million at $${price.toFixed(2)} per kWh\nRoughly the average electricity use of ${Math.round(MW*1e6/1200).toLocaleString()} US homes\nIf the voltage were halved (same everything else): ${half.toFixed(0)} W per chip, a quarter\nNote: a teaching model. Real chips also leak current and vary by workload.`};b.querySelectorAll('input').forEach(i=>i.oninput=f);f()})();
// crossbar
(function(){const b=document.getElementById('xb');if(!b)return;const g=b.querySelector('.xbg'),o=b.querySelector('.out'),W=[[1,2,0,3],[2,0,1,1],[0,3,2,1],[3,1,1,0]],Vin=[1,2,0,3];
function draw(){g.innerHTML='';const tb=document.createElement('table');tb.className='xbt';const hd=document.createElement('tr');hd.innerHTML='<th>Input volts</th><th colspan=4>Resistor grid (tap to change its conductance 0 to 3)</th>';tb.appendChild(hd);
for(let i=0;i<4;i++){const r=document.createElement('tr'),th=document.createElement('td'),s=document.createElement('select');for(let v=0;v<4;v++){const op=document.createElement('option');op.textContent=v+' V';op.value=v;if(v===Vin[i])op.selected=true;s.appendChild(op)}s.onchange=()=>{Vin[i]=+s.value;calc()};th.appendChild(s);r.appendChild(th);
for(let j=0;j<4;j++){const td=document.createElement('td'),bt=document.createElement('button');bt.className='btn';bt.textContent=W[i][j];bt.setAttribute('aria-label','conductance row '+(i+1)+' column '+(j+1));bt.onclick=()=>{W[i][j]=(W[i][j]+1)%4;bt.textContent=W[i][j];calc()};td.appendChild(bt);r.appendChild(td)}tb.appendChild(r)}
const ro=document.createElement('tr');ro.innerHTML='<td><b>Output current</b></td>'+[0,1,2,3].map(j=>'<td class="xo" id="xo'+j+'"></td>').join('');tb.appendChild(ro);g.appendChild(tb);calc()}
function calc(){const out=[0,1,2,3].map(j=>Vin.reduce((s,v,i)=>s+v*W[i][j],0));out.forEach((v,j)=>document.getElementById('xo'+j).textContent=v);const m=out.indexOf(Math.max(...out));o.textContent=`Each column adds up the currents from its resistors: I = V₁·G₁ + V₂·G₂ + V₃·G₃ + V₄·G₄.\nThat is one column of a matrix multiplication, done by Ohm's law and Kirchhoff's law with no arithmetic circuit.\nLargest output: column ${m+1} (${out[m]}).`}
draw()})();
// CMOS inverter
let cmIn=0,cmV=5,cmT=0;const cmb=document.getElementById('cmin');if(cmb)cmb.onclick=()=>{cmIn^=1;cmT=t;cmb.textContent='Input = '+cmIn+' (tap to flip)'};
sim('cmos',240,(x,dt)=>{const target=cmIn?0:1;cmV+=(target-cmV)*Math.min(1,dt*5);const sw=Math.abs(target-cmV)>.04,on=(a)=>a?C.e:C.mute;
x.strokeStyle=C.ink;x.lineWidth=2.5;x.beginPath();x.moveTo(150,22);x.lineTo(150,200);x.stroke();
txt(x,'Supply (1)',150,14,C.h,'center');txt(x,'Ground (0)',150,217,C.acc,'center');
// PMOS
const pOn=!cmIn,nOn=!!cmIn;x.fillStyle=C.card;x.fillRect(130,45,40,50);x.strokeStyle=pOn?C.e:C.mute;x.lineWidth=3;x.strokeRect(130,45,40,50);
if(pOn){x.beginPath();x.moveTo(150,45);x.lineTo(150,95);x.stroke()}txt(x,'PMOS',112,66,C.ink,'right');txt(x,pOn?'ON: a wire':'OFF: a gap',112,82,pOn?C.e:C.mute,'right');
x.fillRect(130,130,40,50);x.strokeStyle=nOn?C.e:C.mute;x.strokeRect(130,130,40,50);if(nOn){x.beginPath();x.moveTo(150,130);x.lineTo(150,180);x.stroke()}txt(x,'NMOS',112,151,C.ink,'right');txt(x,nOn?'ON: a wire':'OFF: a gap',112,167,nOn?C.e:C.mute,'right');
// output node and load capacitor
x.strokeStyle=C.ink;x.beginPath();x.moveTo(150,112);x.lineTo(250,112);x.stroke();txt(x,'Output',200,104,C.ink,'center');
x.lineWidth=3;x.beginPath();x.moveTo(250,112);x.lineTo(250,122);x.moveTo(238,122);x.lineTo(262,122);x.moveTo(238,130);x.lineTo(262,130);x.moveTo(250,130);x.lineTo(250,200);x.stroke();
box(x,238,122,24,8,C.e,cmV);txt(x,'next gate (a tiny capacitor)',350,160,C.mute,'right');
txt(x,'Input '+cmIn,40,112,C.ink,'center');x.strokeStyle=C.mute;x.lineWidth=1;x.beginPath();x.moveTo(60,112);x.lineTo(120,112);x.lineTo(120,70);x.moveTo(120,112);x.lineTo(120,155);x.stroke();
if(sw){for(let i=0;i<4;i++){const f=(t*1.6+i/4)%1;if(cmIn===0)el(x,150-0,22+f*90,false,3.5);else el(x,250,122+f*70,false,3.5)}}
txt(x,sw?'Switching: charge flows. This costs energy.':'Steady: no path from supply to ground.',180,236,sw?C.h:C.e,'center');
$('cmosO').textContent=`Input ${cmIn}  →  Output ${cmIn?0:1}  (the gate flips the bit)\n${sw?'The output is changing, so charge moves into or out of the next gate.':'Nothing is changing, so almost no current flows. One transistor is always off.'}`});
// BJT base thickness
sim('bj',215,(x)=>{const Wm=num('bjw')/10,bw=10+Wm*36,e0=20,e1=140,b1=e1+bw,c1=340,al=1/Math.cosh(Wm/1),beta=al/(1-al+1e-9);
box(x,e0,30,e1-e0,100,C.e,.18);box(x,e1,30,bw,100,C.h,.22);box(x,b1,30,c1-b1,100,C.e,.18);txt(x,'Emitter (n)',e0+4,24);txt(x,'Base (p)',e1+bw/2,24,C.ink,'center');txt(x,'Collector (n)',c1,24,C.ink,'right');
x.strokeStyle=C.mute;x.lineWidth=1.5;x.setLineDash([4,3]);x.strokeRect(e1,30,bw,100);x.setLineDash([]);
for(let i=0;i<20;i++){const f=(t*.35+i/20)%1,pass=i/20<al,y=38+(i*37)%84,xm=e0+8+f*(c1-e0-16);
if(pass)el(x,xm,y,false,3.5);else{const stop=e1+((i*13)%100)/100*bw;if(xm<stop)el(x,xm,y,false,3.5);else{x.globalAlpha=Math.max(0,1-(xm-stop)/20);el(x,stop,y+(f*20),false,3.5);x.globalAlpha=1}}}
txt(x,'some recombine in the base',e1+bw/2,148,C.h,'center');if(Wm>1)txt(x,'thick base: many get lost',e1+bw/2,162,C.h,'center');
box(x,20,176,320*al,10,C.acc,.9);txt(x,(al*100).toFixed(0)+'% reach the collector',180,205,C.ink,'center');
$('bjo').textContent=`Base thickness ${Wm.toFixed(1)} µm  →  ${(al*100).toFixed(1)}% reach the collector\nCurrent gain β ≈ ${beta>1000?'>1000':beta.toFixed(0)}  (collector current ÷ base current)\nThin base: nearly all get through. Thick base: they recombine and the transistor stops amplifying.`});
// matrix multiply
sim('mx',230,x=>{const A=[[1,2,0,1],[0,1,3,1],[2,0,1,2],[1,1,0,3]],B=[[1,0,2,1],[2,1,0,0],[0,3,1,2],[1,1,1,0]],k=Math.floor(t/.9)%16,ci=Math.floor(k/4),cj=k%4,ph=(t/.9)%1;
const draw=(M,ox,oy,name,hr,hc)=>{txt(x,name,ox+32,oy-6,C.mute,'center');for(let i=0;i<4;i++)for(let j=0;j<4;j++){const h=(hr!==null&&i===hr)||(hc!==null&&j===hc);box(x,ox+j*18,oy+i*18,16,16,h?C.acc:C.line,h?.8:1);txt(x,M[i][j],ox+j*18+8,oy+i*18+12,h?C.card:C.ink,'center')}};
const C2=A.map((r,i)=>B[0].map((_,j)=>r.reduce((s,v,m)=>s+v*B[m][j],0)));
draw(A,20,30,'A (inputs)',ci,null);txt(x,'×',100,66,C.ink,'center');draw(B,112,30,'B (weights)',null,cj);txt(x,'=',196,66,C.ink,'center');
txt(x,'C (result)',250,24,C.mute,'center');for(let i=0;i<4;i++)for(let j=0;j<4;j++){const done=i*4+j<k,cur=i===ci&&j===cj;box(x,218+j*18,30+i*18,16,16,cur?C.acc:done?C.e:C.line,cur?.9:done?.5:1);if(done||cur)txt(x,C2[i][j],218+j*18+8,42+i*18,cur?C.card:C.ink,'center')}
const m=[0,1,2,3].map(q=>A[ci][q]*B[q][cj]);txt(x,`C[${ci+1}][${cj+1}] = `+m.map((v,q)=>`${A[ci][q]}×${B[q][cj]}`).join(' + ')+' = '+m.reduce((a,b)=>a+b),180,135,C.ink,'center');
txt(x,'A CPU does these 64 multiplies one or a few at a time.',180,165,C.mute,'center');txt(x,'A tensor core does all 16 results at once.',180,182,C.acc,'center');
box(x,20,196,320,18,C.line);box(x,20,196,320*(k+ph)/16,18,C.e,.7);txt(x,'GPU: the whole block in one step',180,209,C.ink,'center')});
// data center power and cooling
sim('dc',225,x=>{const P=num('dcp'),over=(P-1)/P,fl=(a,b,c,d,n,col,sp)=>{for(let i=0;i<n;i++){const f=(t*sp+i/n)%1;x.beginPath();x.arc(a+(c-a)*f,b+(d-b)*f,3,0,7);x.fillStyle=col;x.fill()}};
const bx=(a,b,w,h,n,col)=>{box(x,a,b,w,h,col||C.line);x.strokeStyle=C.mute;x.lineWidth=1;x.strokeRect(a,b,w,h);txt(x,n,a+w/2,b+h/2+4,C.ink,'center')};
bx(10,30,50,30,'Grid');bx(80,30,60,30,'Transf.');bx(160,30,50,30,'Backup');bx(230,30,50,30,'Rails');bx(295,22,58,46,'Chips',C.acc);
[[60,45,80,45],[140,45,160,45],[210,45,230,45],[280,45,295,45]].forEach(a=>{arrow(x,...a,C.h,1.6);fl(a[0],a[1],a[2],a[3],2,C.h,.8)});
txt(x,'Electricity in',10,20,C.h);txt(x,'Heat out',10,125,C.e);
bx(295,100,58,36,'Cold plate',C.e);bx(160,100,60,36,'Chiller');bx(70,100,60,36,'Outside air');
arrow(x,324,68,324,100,C.e,1.6);fl(324,68,324,100,2,C.e,.7);arrow(x,295,118,220,118,C.e,1.6);fl(295,118,220,118,3,C.e,.7);arrow(x,160,118,130,118,C.e,1.6);fl(160,118,130,118,3,C.e,.7);
const w=320*over*(1.0);txt(x,'Where the building\'s power goes (PUE '+P.toFixed(2)+')',180,170,C.ink,'center');box(x,20,178,320,18,C.line);box(x,20,178,320*(1-over),18,C.acc,.8);box(x,20+320*(1-over),178,320*over,18,C.h,.7);
txt(x,'computers '+((1-over)*100).toFixed(0)+'%',24,191,C.card);txt(x,'cooling and losses '+(over*100).toFixed(0)+'%',336,191,C.ink,'right');
$('dco').textContent=`PUE ${P.toFixed(2)} means ${(P-1).toFixed(2)} W of overhead for every 1 W that reaches the computers.\nAt 100 MW total, ${((1-over)*100).toFixed(0)} MW does useful computing and ${(over*100).toFixed(0)} MW cools and delivers.\nEvery watt of electricity into the chips leaves as heat, which is why the cooling loop is so big.`});
// ===== battery chemistry lab =====
const CE={Q:0,f:1,on:false,ev:[],acc:0,drift:0};
(function(){const sw=document.getElementById('cesw'),rs=document.getElementById('cerst');if(sw)sw.onclick=()=>{CE.on=!CE.on;sw.textContent=CE.on?'Open the switch':'Close the switch'};if(rs)rs.onclick=()=>{CE.Q=0;CE.f=1;CE.ev=[];CE.on=false;CE.drift=0;if(sw)sw.textContent='Close the switch'}})();
const CT={zn:{name:'Zinc–copper cell',V0:1.1,kp:3,shape:'ion',lion:'2+',rion:'2+',lname:'zinc plate',rname:'copper plate',an:'sulfate ions',wall:'porous wall',lcol:[170,175,215],rcol:[40,150,230],fade:true,lc:'#b388ff',rs:'#2ec4b6',re:'#d9822b',pc:'#aab4c0',qc:'#d9822b',
 leq:'Zn → Zn²⁺ + 2e⁻   (zinc loses electrons)',req:'Cu²⁺ + 2e⁻ → Cu   (copper ions gain them)'},
 aaa:{name:'AAA alkaline battery',V0:1.5,kp:20,shape:'pill',lion:'ZnO',rion:'MnO₂',lname:'zinc powder',rname:'MnO₂ + graphite',an:'hydroxide ions',wall:'paper separator',lcol:[190,190,190],rcol:[90,80,70],fade:false,lc:'#e0e0e0',rs:'#4a4038',re:'#8b7d6b',pc:'#9aa3ad',qc:'#4a4038',
 leq:'Zn + 2OH⁻ → ZnO + H₂O + 2e⁻   (zinc loses electrons)',req:'2MnO₂ + H₂O + 2e⁻ → Mn₂O₃ + 2OH⁻   (MnO₂ gains them)'}};
sim('cell',352,(x,dt)=>{const T=CT[document.getElementById('cetype').value],spd=num('cespd'),on=CE.on,st=Math.min(dt,.05);
if(st>0){const P=T.kp*CE.f*(1-CE.Q);CE.Q+=(P-(on?CE.Q:0))*st;CE.Q=Math.max(0,Math.min(1,CE.Q));CE.f=Math.max(0,CE.f-.008*P*st*(on?spd:1));CE.acc+=P*3*st;while(CE.acc>=1){CE.acc-=1;CE.ev.push({a:t,y:R()})}CE.ev=CE.ev.filter(e=>t-e.a<1.4);CE.drift+=(on?CE.Q:0)*80*st}
const Q=CE.Q,f=CE.f,I=on?Q:0,Iref=T.kp/(T.kp+1),b=on?Math.min(1,(I/Iref)**2):0,V=T.V0*Q;
let g=x.createLinearGradient(0,0,360,352);g.addColorStop(0,'rgba(70,120,255,.12)');g.addColorStop(1,'rgba(255,140,60,.12)');x.fillStyle=g;x.beginPath();x.roundRect?x.roundRect(2,2,356,348,14):x.rect(2,2,356,348);x.fill();
// beaker and liquids
const rc=T.rcol,lc=T.lcol;x.fillStyle='rgba('+lc+','+.22+')';x.fillRect(20,112,160,208);x.fillStyle='rgba('+rc+','+(T.fade?.1+.3*f:.3)+')';x.fillRect(180,112,160,208);
x.strokeStyle=C.mute;x.lineWidth=2.5;x.beginPath();x.moveTo(20,100);x.lineTo(20,320);x.lineTo(340,320);x.lineTo(340,100);x.stroke();x.setLineDash([5,4]);x.lineWidth=2;x.beginPath();x.moveTo(180,112);x.lineTo(180,320);x.stroke();x.setLineDash([]);
// plates
const zw=6+16*f,cw=6+16*(1-f);x.fillStyle=T.pc;x.strokeStyle='rgba(0,0,0,.5)';x.lineWidth=1.5;x.fillRect(75-zw/2,100,zw,190);x.strokeRect(75-zw/2,100,zw,190);x.fillStyle=T.qc;x.fillRect(285-cw/2,100,cw,190);x.strokeRect(285-cw/2,100,cw,190);
txt(x,T.lname,75,337,C.ink,'center');txt(x,T.rname,285,337,C.ink,'center');txt(x,T.wall,180,337,C.mute,'center');
// resting ions (products on the left, reactants on the right)
const ion=(px,py,col,lab)=>{x.fillStyle=col;if(T.shape==='ion'){x.beginPath();x.arc(px,py,7,0,7);x.fill();txt(x,lab,px,py+3,'#111','center')}else{x.beginPath();x.roundRect?x.roundRect(px-14,py-7,28,14,4):x.rect(px-14,py-7,28,14);x.fill();x.font='bold 8px system-ui';x.textAlign='center';x.fillStyle=col==='#e0e0e0'?'#111':'#fff';x.fillText(lab,px,py+3)}};
const nl=Math.round(12*(1-f)),nr=Math.round(12*f);for(let i=0;i<nl;i++)ion(102+((i*47)%62)+Math.sin(t*1.3+i)*2,135+((i*37)%150)+Math.cos(t*1.1+i)*2,T.lc,T.lion);for(let i=0;i<nr;i++)ion(212+((i*43)%62)+Math.sin(t*1.2+i)*2,135+((i*31)%150)+Math.cos(t*1.4+i)*2,T.rs,T.rion);
// reaction events
for(const e of CE.ev){const u=(t-e.a)/1.4,y=130+e.y*150;x.globalAlpha=1-u*u;ion(75+zw/2+8+u*30,y,T.lc,T.lion);const ux=285-cw/2-8-(1-u)*34;ion(ux,y,u>.8?T.re:T.rs,T.rion);x.globalAlpha=1}
// anions carrying current through the liquid
for(let i=0;i<8;i++){const ax=on?340-14-((i*26+CE.drift*.8)%(300-110))*(1)-0:300-i*20,px=(on?(300-((i*24+CE.drift*.9)%190)):(300-i*22)),py=140+((i*41)%140);x.fillStyle='#ffd166';x.fillRect(px-5,py-5,10,10);txt(x,'−',px,py+3,'#111','center')}
txt(x,T.an+' drift this way ←',180,128,C.mute,'center');
// wire
x.lineJoin='round';x.lineCap='round';const wire=(pts)=>{x.beginPath();pts.forEach((p,i)=>i?x.lineTo(p[0],p[1]):x.moveTo(p[0],p[1]));x.stroke()};
const sw1=[[75,100],[75,60],[112,60]],sw2=[[128,60],[285,60],[285,100]];x.strokeStyle='rgba(0,0,0,.45)';x.lineWidth=8;wire(sw1);wire(sw2);x.strokeStyle='#b08968';x.lineWidth=5;wire(sw1);wire(sw2);
if(on){x.beginPath();x.moveTo(112,60);x.lineTo(128,60);x.strokeStyle='#b08968';x.stroke()}else{x.beginPath();x.moveTo(112,60);x.lineTo(124,46);x.strokeStyle=C.ink;x.lineWidth=3;x.stroke()}
x.fillStyle=C.ink;x.beginPath();x.arc(112,60,3.5,0,7);x.arc(128,60,3.5,0,7);x.fill();txt(x,'switch',120,82,C.mute,'center');
// surface charges along the wire
const Pp=[[75,265],[75,60],[285,60],[285,265]],cum=polyCum(Pp),Tl=cum[cum.length-1];
x.font='bold 10px system-ui';x.textAlign='center';for(let u=0;u<=1.001;u+=.07){const s=205+u*210,q=(.5-u)*2*Q;if(Math.abs(q)<.12)continue;if(u>.38&&u<.62)continue;const[px,py]=polyAt(Pp,cum,s);x.globalAlpha=Math.min(1,.3+Math.abs(q));x.beginPath();x.arc(px,py-13,5,0,7);x.fillStyle=q>0?'#ef476f':'#118ab2';x.fill();x.fillStyle='#fff';x.fillText(q>0?'+':'−',px,py-9.5)}x.globalAlpha=1;
if(on){for(let s=235;s<400;s+=40){if(s>330&&s<370)continue;const[px,py]=polyAt(Pp,cum,s),len=22*Q;x.shadowColor='#ffd166';x.shadowBlur=6;arrow(x,px-len/2,py,px+len/2,py,'#ffd166',2);x.shadowBlur=0}}
// electrons
x.font='bold 9px system-ui';const nE=20;for(let i=0;i<nE;i++){const s=(i/nE*Tl+CE.drift)%Tl,[px,py]=polyAt(Pp,cum,s),jx=on?0:Math.sin(t*3+i)*1.2,fade=Math.min(1,s/16,(Tl-s)/16);if(!on&&py<62&&px>108&&px<132)continue;x.globalAlpha=fade;x.shadowColor='#3aa0ff';x.shadowBlur=8;x.beginPath();x.arc(px+jx,py,4.3,0,7);x.fillStyle='#2f7bff';x.fill();x.shadowBlur=0;x.fillStyle='#fff';x.fillText('−',px+jx,py+3.3)}x.globalAlpha=1;
// terminal badges
x.globalAlpha=.3+.7*Q;x.beginPath();x.arc(75,40,10,0,7);x.fillStyle='#118ab2';x.fill();x.beginPath();x.arc(285,40,10,0,7);x.fillStyle='#ef476f';x.fill();x.globalAlpha=1;x.font='bold 13px system-ui';x.fillStyle='#fff';x.textAlign='center';x.fillText('−',75,45);x.fillText('+',285,45);
// bulb
const bx=200,by=60;if(b>.02){const rg=x.createRadialGradient(bx,by,4,bx,by,18+50*b);rg.addColorStop(0,'rgba(255,230,120,'+.85*b+')');rg.addColorStop(1,'rgba(255,140,0,0)');x.fillStyle=rg;x.beginPath();x.arc(bx,by,18+50*b,0,7);x.fill()}
x.beginPath();x.arc(bx,by,14,0,7);x.fillStyle=C.card;x.fill();x.fillStyle=b>.02?'rgba(255,215,90,'+(.3+.7*b)+')':'rgba(150,170,200,.25)';x.fill();x.strokeStyle=C.ink;x.lineWidth=2;x.stroke();txt(x,'bulb',bx,by+30,C.mute,'center');
// gauges
txt(x,'Terminal voltage',12,14,C.mute,'left');x.font='bold 15px system-ui';x.fillStyle=C.ink;x.textAlign='left';x.fillText(V.toFixed(2)+' V',12,32);
txt(x,'Chemical fuel left',348,14,C.mute,'right');box(x,208,19,140,10,C.line);const fg=x.createLinearGradient(208,0,348,0);fg.addColorStop(0,'#ef476f');fg.addColorStop(.5,'#ffd166');fg.addColorStop(1,'#06d6a0');x.fillStyle=fg;x.fillRect(208,19,140*f,10);x.strokeStyle=C.mute;x.lineWidth=1;x.strokeRect(208,19,140,10);
const dead=f<.06;
$('cello').textContent=T.name+'\nNegative end: '+T.leq+'\nPositive end: '+T.req+'\n\n'+(!on?(Q<.95?'The reactions are running for a moment and the terminals are charging up...':'Switch open. The reactions ran for a moment and then stopped. The charge on the terminals now pushes back as hard as the chemistry pulls, so nothing flows. Voltage = '+V.toFixed(2)+' V.'):(dead?'The fuel is gone. The reactions can no longer keep up, so the voltage collapses and the bulb goes dark. The battery still has all its electrons. It has run out of chemical energy.':'Current is flowing. Electrons leaving the negative end are replaced by the zinc reaction, and electrons arriving at the positive end are used up by the other reaction. Fuel left: '+Math.round(f*100)+'%.'))});
// ===== round 4: p-n bias lab, generator, AC and rectifier =====
const BS={h:[],e:[],lk:[],fl:[],lkAcc:0,drift:0,init:false};
sim('bias',335,(x,dt)=>{const V=num('bsv')/100,Vb=.7,bar=Math.max(.02,Vb-V),s=Math.sqrt(bar/Vb),hw=Math.min(78,8+30*s),xL=180-hw,xR=180+hw,fwd=V>.02,rev=V<-.02,pc=Math.min(1,Math.exp((V-.7)/.18)),st=Math.min(dt,.05);
if(!BS.init){BS.init=true;for(let i=0;i<9;i++){BS.h.push({x:30+R()*110,y:55+R()*80,c:false});BS.e.push({x:225+R()*110,y:55+R()*80,c:false})}}
const vd=18+70*Math.max(0,V)/.7;
for(const h of BS.h){h.y+=(R()-.5)*60*st;h.y=Math.max(50,Math.min(135,h.y));if(h.c){h.x+=60*st;if(h.x>xR+8+h.k){BS.fl.push({x:h.x,y:h.y,a:t});h.x=26+R()*20;h.c=false}}else{h.x+=(R()-.5)*50*st;if(fwd)h.x+=vd*st;if(rev&&h.x>xL-55)h.x-=40*Math.min(1,-V/1.5)*st;h.x=Math.max(24,h.x);if(h.x>xL-5){if(fwd&&R()<.15+.85*pc){h.c=true;h.k=R()*45}else h.x=xL-6-R()*3}}}
for(const e of BS.e){e.y+=(R()-.5)*60*st;e.y=Math.max(50,Math.min(135,e.y));if(e.c){e.x-=60*st;if(e.x<xL-8-e.k){BS.fl.push({x:e.x,y:e.y,a:t});e.x=334-R()*20;e.c=false}}else{e.x+=(R()-.5)*50*st;if(fwd)e.x-=vd*st;if(rev&&e.x<xR+55)e.x+=40*Math.min(1,-V/1.5)*st;e.x=Math.min(336,e.x);if(e.x<xR+5){if(fwd&&R()<.15+.85*pc){e.c=true;e.k=R()*45}else e.x=xR+6+R()*3}}}
if(rev){BS.lkAcc+=st*1.1;while(BS.lkAcc>=1){BS.lkAcc-=1;BS.lk.push({a:t,y:60+R()*70,d:R()<.5?1:-1})}}BS.lk=BS.lk.filter(l=>t-l.a<.9);BS.fl=BS.fl.filter(f=>t-f.a<.6);
if(fwd)BS.drift+=Math.sqrt(pc)*110*st;
// backdrop
let g=x.createLinearGradient(0,0,360,335);g.addColorStop(0,'rgba(239,71,111,.10)');g.addColorStop(1,'rgba(17,138,178,.12)');x.fillStyle=g;x.beginPath();x.roundRect?x.roundRect(2,2,356,331,14):x.rect(2,2,356,331);x.fill();
// regions
x.fillStyle='rgba(239,71,111,.14)';x.fillRect(20,40,160,100);x.fillStyle='rgba(47,123,255,.14)';x.fillRect(180,40,160,100);x.fillStyle='rgba(120,120,120,.28)';x.fillRect(xL,40,xR-xL,100);x.strokeStyle=C.mute;x.lineWidth=1.5;x.strokeRect(20,40,320,100);
txt(x,'p-type (holes)',100,32,'#d33d5f','center');txt(x,'n-type (electrons)',260,32,'#2465b8','center');
// fixed ions
x.font='bold 11px system-ui';x.textAlign='center';const nc=Math.max(1,Math.round(hw/14));for(let c=0;c<nc;c++){for(let r=0;r<4;r++){const y=58+r*25,xa=180-7-c*14,xb=180+7+c*14;if(xa>xL){x.beginPath();x.arc(xa,y,5.5,0,7);x.fillStyle='#b5384f';x.fill();x.fillStyle='#fff';x.fillText('−',xa,y+4)}if(xb<xR){x.beginPath();x.arc(xb,y,5.5,0,7);x.fillStyle='#2465b8';x.fill();x.fillStyle='#fff';x.fillText('+',xb,y+4)}}}
txt(x,'the wall (bare fixed ions)',180,154,C.mute,'center');
// carriers
for(const h of BS.h){x.beginPath();x.arc(h.x,h.y,5,0,7);x.strokeStyle='#d33d5f';x.lineWidth=2.2;x.stroke()}for(const e of BS.e){x.beginPath();x.arc(e.x,e.y,4.8,0,7);x.fillStyle='#2f7bff';x.fill()}
for(const l of BS.lk){const u=(t-l.a)/.9,px=l.d>0?xL-20+u*(xR-xL+40):xR+20-u*(xR-xL+40);x.beginPath();x.arc(px,l.y,3.2,0,7);x.fillStyle=l.d>0?'#2f7bff':'#d33d5f';x.shadowColor=x.fillStyle;x.shadowBlur=8;x.fill();x.shadowBlur=0}
for(const f of BS.fl){const u=(t-f.a)/.6;x.strokeStyle='rgba(255,209,102,'+(1-u)+')';x.lineWidth=2;x.beginPath();x.arc(f.x,f.y,4+14*u,0,7);x.stroke()}
// battery and wires
x.strokeStyle='rgba(0,0,0,.4)';x.lineWidth=6;const wr=()=>{x.beginPath();x.moveTo(90,140);x.lineTo(90,190);x.lineTo(168,190);x.moveTo(192,190);x.lineTo(270,190);x.lineTo(270,140);x.stroke()};wr();x.strokeStyle='#b08968';x.lineWidth=3.5;wr();
const pL=V>=-.02;x.lineWidth=4;x.strokeStyle=C.ink;x.beginPath();x.moveTo(170,pL?172:178);x.lineTo(170,pL?208:202);x.moveTo(190,pL?178:172);x.lineTo(190,pL?202:208);x.stroke();
x.font='bold 14px system-ui';x.textAlign='center';x.fillStyle='#ef476f';x.fillText('+',pL?158:202,175);x.fillStyle='#118ab2';x.fillText('−',pL?202:158,175);
if(fwd||rev||true){x.font='bold 10px system-ui';const nE=12,Tl=2*50+180+50;for(let i=0;i<nE;i++){const P=[[90,140],[90,190],[270,190],[270,140]],cum=polyCum(P),T=cum[cum.length-1],sOff=((i/nE*T+BS.drift)%T+T)%T,[px,py]=polyAt(P,cum,sOff);if(px>162&&px<198&&py>180)continue;const fd=Math.min(1,sOff/14,(T-sOff)/14);x.globalAlpha=(fwd?1:.35)*fd;x.shadowColor='#3aa0ff';x.shadowBlur=6;x.beginPath();x.arc(px,py,4,0,7);x.fillStyle='#2f7bff';x.fill();x.shadowBlur=0;x.fillStyle='#fff';x.fillText('−',px,py+3)}x.globalAlpha=1}
const badge=fwd?['FORWARD BIAS','#06d6a0']:rev?['REVERSE BIAS','#ef476f']:['NO BIAS (battery off)',C.mute];x.font='bold 12px system-ui';x.fillStyle=badge[1];x.textAlign='center';x.fillText(badge[0]+'   '+(V>=0?'+':'')+V.toFixed(2)+' V',180,18);
// energy hill
const yB=318,H=Math.min(82,bar*36),y0=yB;x.fillStyle=C.card;x.fillRect(20,222,320,106);x.strokeStyle=C.mute;x.lineWidth=1;x.strokeRect(20,222,320,106);
txt(x,'Energy hill for a hole  (how hard it is to cross)',180,236,C.ink,'center');
const ys=u=>yB-H/(1+Math.exp(-u));x.beginPath();for(let px=24;px<=336;px+=4){const yy=ys((px-180)/(hw*.45));px===24?x.moveTo(px,yy):x.lineTo(px,yy)}x.strokeStyle='#ff9f1c';x.lineWidth=3.5;x.stroke();x.lineTo(336,yB+6);x.lineTo(24,yB+6);x.fillStyle='rgba(255,159,28,.16)';x.fill();
const hy=ys(-9);x.beginPath();x.arc(60,hy-6,5,0,7);x.strokeStyle='#d33d5f';x.lineWidth=2.2;x.stroke();txt(x,'p side',60,252,C.mute,'center');txt(x,'n side',300,252,C.mute,'center');
x.strokeStyle=C.ink;x.lineWidth=1.5;x.beginPath();x.moveTo(250,yB);x.lineTo(250,yB-H);x.stroke();x.textAlign=H>=22?'right':'left';txt(x,'hill '+(bar).toFixed(2)+' V',H>=22?244:258,H>=22?yB-H/2+4:yB-H-8,C.ink,H>=22?'right':'left');
const I=V>.01?1e-12*(Math.exp(V/.0259)-1):0,fmt=v=>v>=1?v.toFixed(2)+' A':v>=1e-3?(v*1e3).toFixed(1)+' mA':v>=1e-6?(v*1e6).toFixed(1)+' µA':(v*1e9).toFixed(1)+' nA';
$('bso').textContent=`Hill height: ${bar.toFixed(2)} V  (0.70 V with no battery)\nWall width: ${Math.round(s*100)}% of the unbiased wall\nCurrent: ${fwd?'about '+fmt(I):rev?'almost zero, a leak of about 1 nA from heat-made carriers':'none'}\n${fwd?'Carriers reach the wall, climb the lowered hill and recombine on the other side. The battery keeps supplying new ones.':rev?'The battery pulls the free carriers away from the wall, so more bare ions are exposed and the wall widens.':'Diffusion pushes carriers across and the wall pushes back. They balance.'}`});
// generator
const GN={th:0,hist:[]};
sim('gen',235,(x,dt)=>{const rev=num('gnw')/100,st=Math.min(dt,.05);GN.th+=rev*2*Math.PI*st;const th=GN.th,cs=Math.cos(th),sn=Math.sin(th),cx=95,cy=118,Rr=38;GN.hist.push([t,cs]);while(GN.hist.length&&t-GN.hist[0][0]>6)GN.hist.shift();
let g=x.createLinearGradient(0,0,360,235);g.addColorStop(0,'rgba(70,120,255,.10)');g.addColorStop(1,'rgba(255,160,60,.12)');x.fillStyle=g;x.fillRect(2,2,356,231);
box(x,10,70,34,96,'#e63946');box(x,146,70,34,96,'#1d70d8');txt(x,'N',27,126,'#fff','center');txt(x,'S',163,126,'#fff','center');
for(let i=0;i<5;i++)arrow(x,52,82+i*18,138,82+i*18,'rgba(120,120,120,.6)',1.2);txt(x,'magnetic field',95,62,C.mute,'center');
x.setLineDash([3,4]);x.strokeStyle=C.mute;x.lineWidth=1;x.beginPath();x.arc(cx,cy,Rr,0,7);x.stroke();x.setLineDash([]);
const ax=cx+Rr*cs,ay=cy-Rr*sn,bx=cx-Rr*cs,by=cy+Rr*sn;x.strokeStyle='#b08968';x.lineWidth=5;x.lineCap='round';x.beginPath();x.moveTo(ax,ay);x.lineTo(bx,by);x.stroke();
const mark=(px,py,out)=>{x.beginPath();x.arc(px,py,9,0,7);x.fillStyle=C.card;x.fill();x.strokeStyle=C.ink;x.lineWidth=1.8;x.stroke();if(out){x.beginPath();x.arc(px,py,2.6,0,7);x.fillStyle=C.ink;x.fill()}else{x.beginPath();x.moveTo(px-4,py-4);x.lineTo(px+4,py+4);x.moveTo(px+4,py-4);x.lineTo(px-4,py+4);x.stroke()}};
mark(ax,ay,cs<0);mark(bx,by,cs>0);arrow(x,ax,ay,ax-sn*24*rev*3,ay-cs*24*rev*3,'#06d6a0',2.4);
txt(x,'coil, seen end-on',cx,200,C.mute,'center');txt(x,'× current into page   • out of page',cx,216,C.mute,'center');
// plot
const px0=205,pw=145,pc=118,amp=48;txt(x,'Voltage the coil makes',px0+pw/2,18,C.ink,'center');x.strokeStyle=C.line;x.lineWidth=1;x.beginPath();x.moveTo(px0,pc);x.lineTo(px0+pw,pc);x.stroke();txt(x,'+',px0-8,pc-amp+6,C.h);txt(x,'−',px0-8,pc+amp,C.e);
x.beginPath();GN.hist.forEach(([tt,v],i)=>{const u=px0+pw-(t-tt)/6*pw,y=pc-amp*v;i?x.lineTo(u,y):x.moveTo(u,y)});x.strokeStyle='#ff9f1c';x.lineWidth=2.5;x.stroke();x.beginPath();x.arc(px0+pw,pc-amp*cs,4.5,0,7);x.fillStyle='#ff9f1c';x.fill();
txt(x,Math.abs(cs)<.12?'push is zero':(cs>0?'push this way →':'push this way ←'),px0+pw/2,198,Math.abs(cs)<.12?C.mute:C.ink,'center');
const bb=cs*cs;if(bb>.02){const rg=x.createRadialGradient(px0+pw/2,214,2,px0+pw/2,214,26);rg.addColorStop(0,'rgba(255,230,120,'+.9*bb+')');rg.addColorStop(1,'rgba(255,150,0,0)');x.fillStyle=rg;x.beginPath();x.arc(px0+pw/2,214,26,0,7);x.fill()}x.beginPath();x.arc(px0+pw/2,214,8,0,7);x.fillStyle=bb>.05?'rgba(255,215,90,'+(.3+.7*bb)+')':'rgba(150,170,200,.3)';x.fill();x.strokeStyle=C.ink;x.lineWidth=1.5;x.stroke();
$('gno').textContent=`The side of the coil moving across the field gets pushed along the wire. When it is moving straight across the field the push is largest. When the sides move along the field the push is zero. Half a turn later each side is moving the opposite way, so the push reverses. One turn is one full cycle of AC.`});
// AC lab
const ACS={t0:0,dr:0,drL:0,Vc:0,h:[]};
sim('ac',420,(x,dt)=>{const mode=+document.getElementById('acm').value,f=num('acf')/100,st=Math.min(dt,.05);if(ACS.m!==mode){ACS.m=mode;ACS.h=[];ACS.Vc=0}ACS.t0+=st;const T0=ACS.t0,v=Math.sin(2*Math.PI*f*T0);let vL,iS,iL;
if(mode===0){vL=v;iS=v;iL=v}else if(mode===1){vL=Math.max(0,v);iS=vL;iL=vL}else if(mode===2){vL=Math.abs(v);iS=v;iL=vL}else{const r=Math.abs(v);if(r>=ACS.Vc)ACS.Vc=r;else ACS.Vc*=Math.exp(-st/2.5);vL=ACS.Vc;iL=vL;iS=r>=ACS.Vc-.002?v:0}
ACS.dr+=iS*70*st;ACS.drL+=iL*70*st;ACS.h.push([T0,v,vL]);const Wd=2.5/f;while(ACS.h.length&&T0-ACS.h[0][0]>Wd+.2)ACS.h.shift();
let g=x.createLinearGradient(0,0,360,420);g.addColorStop(0,'rgba(70,120,255,.10)');g.addColorStop(1,'rgba(255,160,60,.12)');x.fillStyle=g;x.fillRect(2,2,356,416);
const plot=(yc,col,idx,title)=>{txt(x,title,40,yc-44,C.ink,'left');x.strokeStyle=C.line;x.lineWidth=1;x.setLineDash([3,3]);x.beginPath();x.moveTo(40,yc);x.lineTo(345,yc);x.stroke();x.setLineDash([]);x.beginPath();ACS.h.forEach((p,i)=>{const u=40+305-(T0-p[0])/Wd*305,y=yc-32*p[idx];i?x.lineTo(u,y):x.moveTo(u,y)});x.strokeStyle=col;x.lineWidth=2.6;x.stroke();const last=ACS.h[ACS.h.length-1];x.beginPath();x.arc(345,yc-32*last[idx],4.5,0,7);x.fillStyle=col;x.fill();txt(x,'+',30,yc-24,C.h,'right');txt(x,'−',30,yc+32,C.e,'right')};
plot(66,'#2f7bff',1,'Voltage from the wall outlet');plot(156,'#ff9f1c',2,'Voltage across the bulb');
const ok=(on)=>on?'#06d6a0':C.mute,dio=(cx,cy,ang,on)=>{x.save();x.translate(cx,cy);x.rotate(ang);x.fillStyle=ok(on);x.strokeStyle=C.ink;x.lineWidth=1.5;x.beginPath();x.moveTo(-9,-10);x.lineTo(-9,10);x.lineTo(9,0);x.closePath();x.fill();x.stroke();x.beginPath();x.moveTo(9,-10);x.lineTo(9,10);x.lineWidth=3;x.stroke();x.restore()};
const wire=(pts,w)=>{x.lineJoin='round';x.lineCap='round';for(const [c,wd] of [['rgba(0,0,0,.4)',7],['#b08968',4]]){x.strokeStyle=c;x.lineWidth=wd;x.beginPath();pts.forEach((p,i)=>i?x.lineTo(p[0],p[1]):x.moveTo(p[0],p[1]));x.stroke()}};
const src=(cx,cy)=>{x.beginPath();x.arc(cx,cy,16,0,7);x.fillStyle=C.card;x.fill();x.strokeStyle=C.ink;x.lineWidth=2;x.stroke();x.beginPath();for(let i=0;i<=20;i++){const u=-9+i*.9,y=cy-5*Math.sin(i/20*6.283);i?x.lineTo(cx+u,y):x.moveTo(cx+u,y)}x.stroke();txt(x,v>0?'+':'−',cx-24,cy-16,v>0?C.h:C.e,'center');txt(x,v>0?'−':'+',cx-24,cy+22,v>0?C.e:C.h,'center')};
const bulb=(cx,cy,b)=>{b=Math.min(1,b);if(b>.02){const rg=x.createRadialGradient(cx,cy,3,cx,cy,22+30*b);rg.addColorStop(0,'rgba(255,230,120,'+.9*b+')');rg.addColorStop(1,'rgba(255,150,0,0)');x.fillStyle=rg;x.beginPath();x.arc(cx,cy,22+30*b,0,7);x.fill()}x.beginPath();x.arc(cx,cy,15,0,7);x.fillStyle=C.card;x.fill();x.fillStyle=b>.04?'rgba(255,215,90,'+(.3+.7*b)+')':'rgba(150,170,200,.25)';x.fill();x.strokeStyle=C.ink;x.lineWidth=2;x.stroke()};
const elec=(P,drift,n,skip)=>{const cum=polyCum(P),T=cum[cum.length-1];x.font='bold 9px system-ui';x.textAlign='center';for(let i=0;i<n;i++){const s=(((i/n*T-drift)%T)+T)%T,[px,py]=polyAt(P,cum,s);if(skip&&skip(px,py))continue;const fd=Math.min(1,s/12,(T-s)/12);x.globalAlpha=fd;x.shadowColor='#3aa0ff';x.shadowBlur=7;x.beginPath();x.arc(px,py,4.1,0,7);x.fillStyle='#2f7bff';x.fill();x.shadowBlur=0;x.fillStyle='#fff';x.fillText('−',px,py+3.2);x.globalAlpha=1}};
let note;
if(mode<2){const L=[[40,294],[40,252],[320,252],[320,294],[320,326],[320,372],[40,372],[40,326],[40,294]];wire(L.slice(0,4));wire(L.slice(4,8));src(40,310);bulb(320,310,vL*vL);
if(mode===1)dio(180,252,0,v>.03);
elec(L,ACS.dr,22,(px,py)=>(Math.hypot(px-40,py-310)<20)||(Math.hypot(px-320,py-310)<19)||(mode===1&&Math.abs(py-252)<3&&Math.abs(px-180)<12));
txt(x,mode===1?'one diode':'plain wire',180,238,C.mute,'center');txt(x,'AC source',54,352,C.mute,'left');txt(x,'bulb',304,352,C.mute,'right')}
else{const Lx=120,Rx=260,Tx=190,Ty=232,By=372,My=302;const D=[[[Lx,My],[Tx,Ty]],[[Rx,My],[Tx,Ty]],[[190,By],[Lx,My]],[[190,By],[Rx,My]]];
wire([[40,294],[40,218],[300,218],[300,My],[Rx,My]]);wire([[Lx,My],[78,My],[78,326],[40,326]]);
x.strokeStyle='rgba(0,0,0,.4)';x.lineWidth=6;D.forEach(d=>{x.beginPath();x.moveTo(d[0][0],d[0][1]);x.lineTo(d[1][0],d[1][1]);x.stroke()});x.strokeStyle='#b08968';x.lineWidth=3.5;D.forEach(d=>{x.beginPath();x.moveTo(d[0][0],d[0][1]);x.lineTo(d[1][0],d[1][1]);x.stroke()});
const mid=d=>[(d[0][0]+d[1][0])/2,(d[0][1]+d[1][1])/2],ang=d=>Math.atan2(d[1][1]-d[0][1],d[1][0]-d[0][0]),mv=Math.abs(v)>.05;
[[0,v<0],[1,v>0],[2,v>0],[3,v<0]].forEach(([k,on])=>{const m=mid(D[k]);dio(m[0],m[1],ang(D[k]),on&&mv)});
wire([[190,Ty],[190,250],[205,250],[205,354],[190,354],[190,By]]);
if(mode===3){wire([[190,250],[172,250],[172,292]]);wire([[172,312],[172,354],[190,354]]);x.strokeStyle=C.ink;x.lineWidth=3;x.beginPath();x.moveTo(162,292);x.lineTo(182,292);x.moveTo(162,312);x.lineTo(182,312);x.stroke();const lv=ACS.Vc;box(x,164,296,16,12,'#ff9f1c');x.globalAlpha=1-lv;box(x,164,296,16,12,C.card);x.globalAlpha=1}
src(40,310);bulb(205,302,vL*vL);
elec([[40,294],[40,218],[300,218],[300,My],[Rx+8,My]],ACS.dr,12);elec([[Lx-8,My],[78,My],[78,326],[40,326]],ACS.dr,5,(px,py)=>Math.hypot(px-40,py-310)<20);
elec([[190,Ty],[190,250],[205,250],[205,354],[190,354],[190,By]],ACS.drL,10,(px,py)=>Math.hypot(px-205,py-302)<18);
txt(x,'AC in',54,352,C.mute,'left');txt(x,'bulb',214,398,C.mute,'left');if(mode===3)txt(x,'capacitor',170,398,C.mute,'right')}
const note0=['Plain AC: the push flips back and forth. The electrons shuffle one way, then the other. The bulb gets the same heat either way, so it glows.','One diode: only the positive half of each cycle gets through. The bulb is on half the time and gets pulses. The electrons move one way and rest.','Four diodes (a bridge): the diodes steer both halves through the bulb in the same direction. The electrons in the bulb always go one way, even though the ones near the outlet still shuffle.','Bridge and a capacitor: the capacitor fills at each peak and feeds the bulb between peaks. The bulb voltage is much steadier, which is close to DC.'][mode];
$('aco').textContent=note0+'\nShown in slow motion. Real mains flips '+'60 times a second (50 in many countries), far too fast to see.'});
// ===== round 5: vacuum tubes, telephone, mobile, internet labs =====
const tick=(id,f)=>{const e=$(id);if(e&&e.addEventListener)e.addEventListener('input',f)};
const setBtns=(sel,get,set)=>document.querySelectorAll(sel).forEach(b=>b.onclick=()=>{set(b);document.querySelectorAll(sel).forEach(o=>o.setAttribute('aria-pressed',o===b))});

// ---- vacuum tube: diode and triode ----
const TB={pts:[],acc:0,hist:[]};
const tubeI=(vp,vg,tri)=>{const mu=20,e=tri?vp/mu+vg:vp/mu;return e>0?.9*Math.pow(e,1.5):0};
sim('tube',300,(x,dt)=>{const tri=$('tmode').value==='triode',vp=num('tvp'),vg=num('tvg')/10,wig=$('twig').checked,w=wig?.5*Math.sin(t*3.2):0,I=tubeI(vp,vg+w,tri),st=Math.min(dt,.05);
// glass
x.strokeStyle=C.mute;x.lineWidth=2;x.fillStyle=C.card;x.beginPath();x.roundRect(30,18,300,150,[60,60,14,14]);x.fill();x.stroke();
txt(x,'vacuum: nothing but empty space inside',180,34,C.mute,'center');
// cathode (filament glows)
const heat=.55+.15*Math.sin(t*2);box(x,66,70,8,70,`rgba(255,${120+60*heat|0},40,.9)`);txt(x,'hot filament',70,60,C.acc,'center');txt(x,'(cathode)',70,184,C.mute,'center');
// grid
if(tri){x.strokeStyle=C.h;x.lineWidth=2;for(let y=52;y<150;y+=8){x.beginPath();x.moveTo(150,y);x.lineTo(150,y+3);x.stroke()}txt(x,'grid',150,45,C.h,'center');txt(x,vg.toFixed(1)+' V',150,184,C.h,'center')}
// plate
box(x,270,48,8,100,C.line);x.strokeStyle=C.mute;x.strokeRect(270,48,8,100);txt(x,'plate',274,42,C.ink,'center');txt(x,'(anode)',274,184,C.mute,'center');
// cloud and stream
if(!TB.cl){TB.cl=Array.from({length:16},()=>({x:80+R()*18,y:72+R()*66}))}
for(const c of TB.cl){c.x+=(R()-.5)*30*st;c.y+=(R()-.5)*40*st;c.x=Math.max(78,Math.min(100,c.x));c.y=Math.max(70,Math.min(140,c.y));el(x,c.x,c.y,false,2.4)}
TB.acc+=st*I*3.2;while(TB.acc>=1){TB.acc-=1;TB.pts.push({x:100,y:72+R()*66,v:60+vp*.45})}
for(const p of TB.pts){p.x+=p.v*st;if(tri&&p.x>150&&p.x<156)p.x+=0}
TB.pts=TB.pts.filter(p=>p.x<270);for(const p of TB.pts)el(x,p.x,p.y,false,2.4);
if(vp<=0){txt(x,'plate is not positive: electrons are not pulled across',180,110,C.mute,'center')}
// wires and battery labels
txt(x,'+'+vp+' V',274,200,C.acc,'center');
// output meter and scope
txt(x,'Plate current '+I.toFixed(1)+' mA',20,216,C.ink);
TB.hist.push(I);if(TB.hist.length>180)TB.hist.shift();
txt(x,'plate current over time',20,232,C.mute);x.strokeStyle=C.line;x.lineWidth=1;x.strokeRect(20,238,320,56);const mx=Math.max(8,...TB.hist);
line(x,TB.hist.map((v,i)=>[20+i*320/180,292-v/mx*50]),C.acc,1.8);
if(wig){const a=tubeI(vp,vg+.5,tri),b=tubeI(vp,vg-.5,tri),gain=(a-b)*20;$('tubeo').textContent=`Grid wiggles by only ±0.5 V (1 V peak to peak).\nPlate current swings ${(a-b).toFixed(1)} mA peak to peak.\nThrough a 20 kΩ load that is ${gain.toFixed(0)} V peak to peak: gain ≈ ${Math.abs(tri?gain:0).toFixed(0)}×`}
else $('tubeo').textContent=tri?'Make the grid more negative and the current falls. A small voltage on the grid controls a big current.':'A diode: current flows only when the plate is positive. Try a negative plate.'});

// ---- decimal ring counter ----
const RG={n:0,q:0,last:-9};
tick('rpulse',()=>{});
(()=>{const b=$('rpulse');if(b&&b.addEventListener){b.onclick=()=>{RG.q+=1};$('radd7').onclick=()=>{RG.q+=7};$('rrst').onclick=()=>{RG.n=0;RG.q=0}}})();
sim('ring',222,(x,dt)=>{if(RG.q>0&&t-RG.last>.28){RG.q--;RG.n=(RG.n+1)%100;RG.last=t}
const ones=RG.n%10,tens=Math.floor(RG.n/10);
for(let r=0;r<2;r++){const d=r?ones:tens;txt(x,r?'ones ring':'tens ring',14,38+r*70,C.mute);
for(let i=0;i<10;i++){const cx=60+i*27,cy=50+r*70,on=i===d;x.beginPath();x.arc(cx,cy,11,0,7);x.fillStyle=on?C.acc:C.card;if(on){x.shadowColor=C.acc;x.shadowBlur=14}x.fill();x.shadowBlur=0;x.strokeStyle=C.mute;x.lineWidth=1.2;x.stroke();txt(x,i,cx,cy+4,on?'#000':C.mute,'center')}}
const flash=ones===0&&t-RG.last<.4&&RG.n>0;txt(x,flash?'carry!  ones ring wrapped 9 → 0 and nudged the tens ring':'each pulse moves the single lit stage one step along the ring',14,152,flash?C.acc:C.mute);
x.font='700 40px system-ui';x.fillStyle=C.ink;x.textAlign='left';x.fillText(String(RG.n).padStart(2,'0'),14,205);txt(x,'stored number',90,201,C.mute);
$('ringo').textContent=`One digit = 10 flip-flop stages in a ring (20 triode sections in ten twin-triode tubes). Only one stage is "on" at a time. ENIAC used one such ring per decimal digit.`});

// ---- tube reliability ----
(()=>{const f=()=>{const n=Math.pow(10,num('rtn2')),L=Math.pow(10,num('rtl2')),h=L/n;let s=h<1/60?`${(h*3600).toFixed(0)} seconds`:h<1?`${(h*60).toFixed(0)} minutes`:h<48?`${h.toFixed(1)} hours`:`${(h/24).toFixed(1)} days`;
$('relo2').textContent=`${Math.round(n).toLocaleString('en-US')} tubes, each lasting about ${Math.round(L).toLocaleString('en-US')} hours on average.\nSomewhere in the machine, a tube fails about every ${s}.\nA lifetime of ${Math.round(L).toLocaleString('en-US')} h per tube sounds long, but a machine of ${Math.round(n).toLocaleString('en-US')} is only as good as ${s} between faults.`};['rtn2','rtl2'].forEach(i=>tick(i,f));f()})();

// ---- voice on a wire: attenuation and repeaters ----
sim('tel',250,(x,dt)=>{const km=num('tlen'),sp=num('trep'),on=sp>0,att=.2,tot=km*att;let amp=1,pos=0,pts=[],seg=[];const W=300,X0=30;
const nrep=on?Math.floor(km/sp):0,A=d=>Math.pow(10,-att*d/20);
txt(x,'🎤',8,70,C.ink);txt(x,'🔊',326,70,C.ink);
// wire
line(x,[[X0,60],[X0+W,60]],C.mute,2);
// amplitude envelope drawn as waveform
const nb=150;let noise=on?Math.min(.5,.03*Math.sqrt(nrep)):0;
for(let i=0;i<=nb;i++){const d=i/nb*km;let a;if(on){const sinceRep=d-Math.floor(d/sp)*sp;a=A(sinceRep)}else a=A(d);const ph=i*.55-t*6,v=Math.sin(ph)*.6+Math.sin(ph*2.3+1)*.3;pts.push([X0+i/nb*W,60-v*a*34*1.0])}
line(x,pts,C.acc,2);
if(on)for(let r=1;r<=nrep;r++){const px=X0+(r*sp/km)*W;if(px>X0+W)break;x.fillStyle=C.e;x.beginPath();x.moveTo(px-6,70);x.lineTo(px-6,92);x.lineTo(px+8,81);x.fill()}
const rec=on?A(km-nrep*sp):A(km),snr=on?rec/(.02+noise):rec/.02;
txt(x,'0 km',X0,112,C.mute,'center');txt(x,km+' km',X0+W,112,C.mute,'center');
if(on)txt(x,'▶ = repeater (tube amplifier) every '+sp+' km',X0,128,C.e);
// level bar
const lvl=Math.max(0,Math.min(1,on?1-noise*1.2:rec));box(x,30,160,300,16,C.line,.4);box(x,30,160,300*lvl,16,lvl>.5?C.e:lvl>.15?C.acc:C.h);txt(x,'how loud the far end hears it',30,154,C.mute);
const quality=rec*100;
txt(x,on?'level at the end: restored by amplifiers; noise added: '+(noise*100).toFixed(0)+'%':'level at the end: '+(rec>=.01?(rec*100).toFixed(rec<.1?2:0)+'%':'less than 0.01%'),30,200,C.ink);
const verdict=on?(noise<.12?'Clear. The voice is rebuilt many times along the way.':noise<.3?'Audible, but with hiss.':'Too much hiss. Fewer, better amplifiers are needed.'):(rec>.3?'Fine. Short lines need no help.':rec>.02?'Faint. Hard to hear.':'Silent. The voice faded away.');
txt(x,verdict,30,222,rec>.02||on?C.ink:C.h);
txt(x,'(made-up round numbers: 0.2 dB lost per km)',30,242,C.mute);
$('telo').textContent=`${km} km of wire loses ${tot.toFixed(0)} dB. ${on?nrep+' amplifier'+(nrep===1?'':'s')+' along the way.':'No amplifiers.'}`});

// ---- phone call route across the USA ----
const RT=[['San Francisco',50,150,'Your phone line meets the local exchange.'],['Salt Lake City',115,118,'A toll office passes the call on. Tube repeaters boost the voice.'],['Denver',172,142,'A regional centre picks the next trunk with space free.'],['Omaha',226,112,'Another repeater station; another boost.'],['Chicago',276,88,'A big switching centre. The call picks a trunk toward Michigan.'],['Michigan',326,70,'The local exchange rings the right house.']];
const RC={on:false,t0:0,step:0};
(()=>{const b=$('rcall');if(b&&b.addEventListener)b.onclick=()=>{RC.on=true;RC.t0=t}})();
sim('route',215,(x,dt)=>{x.strokeStyle=C.line;x.lineWidth=1;x.setLineDash([3,4]);x.beginPath();x.moveTo(8,100);x.quadraticCurveTo(100,40,200,50);x.quadraticCurveTo(300,40,352,30);x.stroke();x.setLineDash([]);
for(let i=0;i<RT.length-1;i++){line(x,[[RT[i][1],RT[i][2]],[RT[i+1][1],RT[i+1][2]]],C.mute,2);const mx=(RT[i][1]+RT[i+1][1])/2,my=(RT[i][2]+RT[i+1][2])/2;x.fillStyle=C.e;x.beginPath();x.moveTo(mx-4,my-5);x.lineTo(mx-4,my+5);x.lineTo(mx+5,my);x.fill()}
const P=(t-RC.t0)*.5,seg=RC.on?Math.min(RT.length-1,P):-1;
RT.forEach((n,i)=>{const lit=RC.on&&seg>=i-.01;x.beginPath();x.arc(n[1],n[2],7,0,7);x.fillStyle=lit?C.acc:C.card;if(lit){x.shadowColor=C.acc;x.shadowBlur=12}x.fill();x.shadowBlur=0;x.strokeStyle=C.mute;x.stroke();txt(x,n[0],n[1],n[2]+(i%2?-12:20),C.ink,'center')});
if(RC.on&&seg<RT.length-1){const i=Math.floor(seg),f=seg-i,a=RT[i],b=RT[i+1];el(x,a[1]+(b[1]-a[1])*f,a[2]+(b[2]-a[2])*f,false,4.5)}
if(RC.on&&seg>=RT.length-1)RC.on=seg<RT.length-1&&RC.on;
const k=RC.on?Math.min(RT.length-1,Math.floor(seg+.01)):-1;
$('routeo').textContent=k>=0?`${RT[k][0]}: ${RT[k][3]}`:'Press "Make the call" and follow the voice. Dashes show the real distance: roughly 3,400 miles as the crow flies, more by cable.';
if(!RC.on&&RC.t0&&P>=RT.length-1)$('routeo').textContent='Michigan: the phone rings. Every hop was a real wire (or a radio link) that someone had built.'});

// ---- how many wires? ----
(()=>{const f=()=>{const n=Math.round(Math.pow(10,num('hmn'))),d=n*(n-1)/2;$('hmo').textContent=`${n.toLocaleString('en-US')} homes.\nWire every pair directly: ${d.toLocaleString('en-US')} lines.\nWire each home to one exchange: ${n.toLocaleString('en-US')} lines (plus the switch).`};tick('hmn',f);f()})();

// ---- radio wave and antenna size ----
sim('wave',200,(x,dt)=>{const lg=num('wf'),f=Math.pow(10,lg),lam=3e8/f,fmt=v=>v>=1000?(v/1000).toFixed(v>=1e4?0:1)+' km':v>=1?v.toFixed(v>=100?0:1)+' m':v>=.01?(v*100).toFixed(v>=.1?0:1)+' cm':(v*1000).toFixed(1)+' mm';
const ff=f>=1e9?(f/1e9).toFixed(f>=1e10?0:2)+' GHz':f>=1e6?(f/1e6).toFixed(f>=1e8?0:1)+' MHz':(f/1e3).toFixed(0)+' kHz';
const ph=-t*3;const pts=[];for(let i=0;i<=200;i++){const X=20+i*320/200;pts.push([X,60+Math.sin(i/200*Math.PI*2*4+ph)*34])}line(x,pts,C.acc,2.2);
x.strokeStyle=C.mute;x.lineWidth=1;const w4=320/4;x.beginPath();x.moveTo(20,98);x.lineTo(20,106);x.moveTo(20+w4,98);x.lineTo(20+w4,106);x.moveTo(20,102);x.lineTo(20+w4,102);x.stroke();txt(x,'one wavelength = '+fmt(lam),20,120,C.ink,'left');
txt(x,ff,180,18,C.ink,'center');
const L=Math.log10(lam/4),pct=(L+3)/(5.2);box(x,20,148,320,10,C.line,.5);box(x,20,148,320*Math.max(.02,Math.min(1,pct)),10,C.e);
const ant=lam/4;txt(x,'a simple antenna is about a quarter wavelength: '+fmt(ant),20,176,C.ink);
const nm=f<2e6?'AM radio':f<2e8?'FM radio and TV':f<3e9?'mobile phones (GSM, 4G), Wi-Fi 2.4 GHz':f<1e10?'5G mid-band, Wi-Fi 5 GHz':'5G millimetre waves, satellite links';
txt(x,'like: '+nm,20,194,C.mute);
$('waveo').textContent=`f = ${ff}   λ = c / f = ${fmt(lam)}   c = 300,000 km/s`});

// ---- modulation ----
let MOD='am';setBtns('[data-mo]',b=>b.dataset.mo,b=>{MOD=b.dataset.mo});
sim('mod',270,(x,dt)=>{const W=320,X0=20,N=240,msg=u=>.55*Math.sin(u*Math.PI*2*1.5+.6)+.3*Math.sin(u*Math.PI*2*3.5),bits=[1,0,1,1,0,0,1,0];
const rows=[['the message (your voice)',50],['the carrier (a fast radio wave)',130],['what the antenna sends',212]];rows.forEach(r=>txt(x,r[0],X0,r[1]-34,C.mute));
const m=[],c=[],o=[];
for(let i=0;i<=N;i++){const u=i/N,X=X0+u*W;let ms=msg(u);if(MOD==='dig')ms=bits[Math.min(7,Math.floor(u*8))]?.7:-.7;
const cp=u*60+ -t*0;const car=Math.sin(cp*Math.PI*2/ 1);let out;
if(MOD==='am')out=(1+ms)*.6*Math.sin(u*Math.PI*2*30-t*8);
else if(MOD==='fm')out=.8*Math.sin(u*Math.PI*2*30+ms*9*u*0-t*8+9*(function(){let s=0;for(let j=0;j<i;j++)s+=msg(j/N);return s/N*.8})());
else out=.8*Math.sin(u*Math.PI*2*30-t*8+(ms>0?0:Math.PI));
m.push([X,50-ms*28*(MOD==='dig'?.9:1)]);c.push([X,130-Math.sin(u*Math.PI*2*30-t*8)*24]);o.push([X,212-out*28])}
line(x,m,C.e,2);line(x,c,C.mute,1.5);line(x,o,C.acc,2);
const d={am:'AM: the message sets how tall the carrier waves are.',fm:'FM: the message sets how squeezed the carrier waves are.',dig:'Digital: bits 1 0 1 1 0 0 1 0 flip the carrier\'s phase. Phones and Wi-Fi send mostly this.'};
$('modo').textContent=d[MOD]});

// ---- cellular network ----
const HX={ph:{a:0},cur:-1,ho:0,tw:[]};
(()=>{const s=60;for(let r=-2;r<=2;r++)for(let q=-3;q<=3;q++){if(Math.abs(q+r)>3)continue;HX.tw.push({x:180+s*.62*Math.sqrt(3)*(q+r/2),y:140+s*.62*1.5*r,g:((q-r)%3+3)%3,q,r})}})();
sim('hexnet',290,(x,dt)=>{const sp=num('hxs'),col=$('hxcol').checked,S=60*.62,cols=['#e85d75','#4fb3d9','#f0b429'];HX.ph.a+=dt*sp*.1;const a=HX.ph.a;
const px=180+135*Math.sin(a*.9),py=140+70*Math.sin(a*1.7+1);
let best=0,bd=1e9;HX.tw.forEach((tw,i)=>{const d=Math.hypot(tw.x-px,tw.y-py);if(d<bd){bd=d;best=i}});
if(best!==HX.cur){if(HX.cur>=0)HX.ho++;HX.cur=best;HX.flash=t}
HX.tw.forEach((tw,i)=>{x.beginPath();for(let k=0;k<6;k++){const an=Math.PI/180*(60*k+30),X=tw.x+S*Math.cos(an)/ .866*.866*1.0*(1/1)*1.0,Y=tw.y+S*Math.sin(an)*1.0;k?x.lineTo(X,Y):x.moveTo(X,Y)}x.closePath();x.fillStyle=col?cols[tw.g]:C.card;x.globalAlpha=col?.28:1;x.fill();x.globalAlpha=1;x.strokeStyle=i===HX.cur?C.acc:C.line;x.lineWidth=i===HX.cur?2.5:1;x.stroke();
x.fillStyle=C.ink;x.fillRect(tw.x-1.5,tw.y-6,3,10);x.fillRect(tw.x-4,tw.y-8,8,2)});
const T=HX.tw[HX.cur];line(x,[[px,py],[T.x,T.y]],C.acc,2);for(let r=1;r<=3;r++){x.beginPath();x.arc(px,py,((t*14+r*8)%24),0,7);x.strokeStyle=C.acc;x.globalAlpha=1-((t*14+r*8)%24)/24;x.stroke();x.globalAlpha=1}
x.beginPath();x.arc(px,py,6,0,7);x.fillStyle=C.ink;x.fill();txt(x,'📱',px-6,py-8);
if(t-HX.flash<.8&&HX.ho>0)txt(x,'handoff! the call moved to the next tower',180,20,C.acc,'center');
txt(x,col?'same colour = same frequencies, reused far apart':'each hexagon is one tower\'s cell',180,284,C.mute,'center');
$('hxo').textContent=`Connected to tower ${HX.cur+1}.  Handoffs so far: ${HX.ho}.  Your call never drops, because the next tower takes over before the old one fades.`});

// ---- latency calculator ----
(()=>{const f=()=>{const d=num('ldist'),m=$('lroute').value;let km,sp,ex,lbl;
if(m==='fib'){km=d*1.5;sp=2e5;ex=0;lbl='undersea and land fibre (light moves at about 2/3 of c in glass)'}
else if(m==='geo'){km=2*35786*1.04;sp=3e5;ex=0;lbl='one hop via a geostationary satellite 35,786 km up'}
else{km=d*1.1+2*550;sp=3e5;ex=0;lbl='a low-orbit satellite network (about 550 km up), laser links between satellites'}
const one=km/sp*1000+ex+10,rt=2*one;$('lato').textContent=`Route: ${lbl}.\nPath length ≈ ${Math.round(km).toLocaleString('en-US')} km, one-way delay ≈ ${one.toFixed(0)} ms (includes about 10 ms for equipment).\nRound trip (you speak, they hear, they answer, you hear) ≈ ${rt.toFixed(0)} ms.\n${one<150?'Under 150 ms one way: feels like a normal conversation.':'Over 150 ms one way: people start talking over each other.'}`};['ldist','lroute'].forEach(i=>tick(i,f));f();$('lroute').addEventListener&&$('lroute').addEventListener('change',f)})();

// ---- time-sharing ----
const TS={jobs:[],t:0,done:0,wait:0,cur:0,q:0};
function tsInit(){TS.jobs=[3,7,4,2].map((n,i)=>({n,rem:n,fin:null}));TS.t=0;TS.cur=0;TS.q=0;TS.wait=0}
tsInit();
sim('ts',240,(x,dt)=>{const sh=$('tsmode').value==='share',qn=num('tsq')/10,sp=2.2,st=Math.min(dt,.05)*sp;
const alld=TS.jobs.every(j=>j.fin!==null);if(alld){TS.wait+=dt;if(TS.wait>3)tsInit()}else{TS.t+=st;
if(sh){let guard=0;while(TS.jobs[TS.cur].rem<=0&&guard++<5)TS.cur=(TS.cur+1)%4;const j=TS.jobs[TS.cur];if(j.rem>0){const use=Math.min(st,j.rem);j.rem-=use;TS.q+=use;if(j.rem<=1e-6){j.rem=0;j.fin=TS.t;TS.q=0;TS.cur=(TS.cur+1)%4}else if(TS.q>=qn){TS.q=0;TS.cur=(TS.cur+1)%4}}}
else{const j=TS.jobs.find(j=>j.rem>0);if(j){j.rem-=st;if(j.rem<=0){j.rem=0;j.fin=TS.t}}}}
const active=sh?TS.cur:TS.jobs.findIndex(j=>j.rem>0);
TS.jobs.forEach((j,i)=>{const y=34+i*38,on=i===active&&!alld;txt(x,['Ann','Ben','Chi','Dee'][i]+' ('+j.n+' s job)',10,y-8,C.ink);box(x,10,y,230,14,C.line,.5);box(x,10,y,230*(1-j.rem/j.n),14,j.fin!==null?C.e:C.acc);
x.beginPath();x.arc(262,y+7,9,0,7);x.fillStyle=on?C.acc:C.card;if(on){x.shadowColor=C.acc;x.shadowBlur=12}x.fill();x.shadowBlur=0;x.strokeStyle=C.mute;x.stroke();txt(x,j.fin!==null?'done '+j.fin.toFixed(0)+'s':on?'running':'waiting',282,y+11,j.fin!==null?C.e:C.mute)});
txt(x,'🖥 the one big computer is serving: '+(alld?'nobody (all finished)':['Ann','Ben','Chi','Dee'][active]),10,206,C.ink);
const fin=TS.jobs.filter(j=>j.fin!==null).map(j=>j.fin);txt(x,'clock '+TS.t.toFixed(1)+' s'+(fin.length===4?'   average finish '+(fin.reduce((a,b)=>a+b,0)/4).toFixed(1)+' s':''),10,226,C.mute);
$('tso').textContent=sh?'Time-sharing: the computer hops between users so quickly that each feels they have it alone. The short job (Dee) finishes early instead of waiting behind everyone.':'Batch: one job at a time. Dee needs only 2 seconds but waits for Ann, Ben and Chi.'});
(()=>{const s=$('tsmode');s.addEventListener&&s.addEventListener('change',tsInit);tick('tsq',()=>{})})();

// ---- packet switching ----
const PK={n:[[20,130],[100,55],[100,130],[100,205],[190,55],[190,130],[190,205],[270,70],[270,190],[340,130]],e:[[0,1],[0,2],[0,3],[1,4],[1,5],[2,4],[2,5],[3,5],[3,6],[4,7],[5,7],[5,8],[6,8],[7,9],[8,9]],p:[],arr:[],sent:0,t0:0,on:false};
(()=>{const b=$('pksend');if(b&&b.addEventListener)b.onclick=()=>{PK.p=[];PK.arr=[];PK.sent=0;PK.t0=t;PK.on=true}})();
sim('pkt',250,(x,dt)=>{const cut=$('pkfail').checked,msg='LOGIN',st=Math.min(dt,.05);
const dead=e=>cut&&e[0]===5&&e[1]===8;
PK.e.forEach(e=>{line(x,[PK.n[e[0]],PK.n[e[1]]],dead(e)?C.h:C.line,dead(e)?2:1.5);if(dead(e)){const a=PK.n[5],b=PK.n[8];txt(x,'✕ cut',(a[0]+b[0])/2+4,(a[1]+b[1])/2,C.h)}});
PK.n.forEach((n,i)=>{x.beginPath();x.arc(n[0],n[1],i===0||i===9?11:7,0,7);x.fillStyle=i===0?C.e:i===9?C.acc:C.card;x.fill();x.strokeStyle=C.mute;x.lineWidth=1.2;x.stroke()});
txt(x,'you',20,160,C.ink,'center');txt(x,'friend',340,160,C.ink,'center');
if(PK.on&&PK.sent<5&&t-PK.t0>PK.sent*.45){PK.p.push({i:PK.sent,at:0,to:null,f:0,sp:.55+R()*.7});PK.sent++}
for(const p of PK.p){if(p.done)continue;if(p.to===null){const opts=PK.e.filter(e=>!dead(e)&&e[0]===p.at);const e=opts[Math.floor(R()*opts.length)];p.to=e[1];p.f=0}p.f+=st*p.sp*1.5;const a=PK.n[p.at],b=PK.n[p.to],u=Math.min(1,p.f);
const X=a[0]+(b[0]-a[0])*u,Y=a[1]+(b[1]-a[1])*u;x.fillStyle=['#e85d75','#4fb3d9','#f0b429','#5ccf8d','#b78cf0'][p.i];x.fillRect(X-9,Y-8,18,16);txt(x,msg[p.i],X,Y+4,'#000','center');
if(u>=1){p.at=p.to;p.to=null;if(p.at===9){p.done=true;PK.arr.push(p.i)}}}
const got=PK.arr.map(i=>msg[i]).join(' '),sorted=[...PK.arr].sort().map(i=>msg[i]).join('');
$('pko').textContent=PK.arr.length?`Arrived in this order: ${got}\nPut back in order by their numbers: ${PK.arr.length===5?sorted:sorted+'…'}`:'Press "Send LOGIN" to cut the message into five packets and watch each pick its own way.'});

// ---- TCP handshake and retransmit ----
const TC={steps:[['SYN',0,'let us talk'],['SYN-ACK',1,'ok, let us'],['ACK',0,'connected'],['DATA 1',0,''],['ACK 1',1,''],['DATA 2',0,''],['ACK 2',1,''],['DATA 3',0,''],['ACK 3',1,'']],i:0,msg:null,rtx:0,end:0,logs:[]};
sim('tcp',270,(x,dt)=>{const loss=num('tcl')/100,L=40,Rr=320,Y0=48,dy=22;
txt(x,'your phone',L,16,C.ink,'center');txt(x,'server',Rr,16,C.ink,'center');line(x,[[L,24],[L,262]],C.mute,2);line(x,[[Rr,24],[Rr,262]],C.mute,2);
if(TC.i>=TC.steps.length){if(t-TC.end>2.5){TC.i=0;TC.msg=null;TC.rtx=0}}
else{if(!TC.msg){const s=TC.steps[TC.i];TC.msg={t0:t,lost:R()<loss,i:TC.i}}const m=TC.msg,u=(t-m.t0)/.9;
if(u>=1&&!m.lost){TC.i++;TC.msg=null;if(TC.i>=TC.steps.length)TC.end=t}
else if(m.lost&&t-m.t0>1.9){TC.rtx++;TC.msg=null}}
for(let i=0;i<Math.min(TC.i+1,TC.steps.length);i++){const s=TC.steps[i],y=Y0+i*dy,a=s[1]?Rr:L,b=s[1]?L:Rr,cur=TC.msg&&TC.msg.i===i&&i===TC.i;
let p=1,lostNow=false;if(cur){p=Math.min(1,(t-TC.msg.t0)/.9);if(TC.msg.lost){p=Math.min(.55,p);lostNow=true}}else if(i>TC.i)p=0;
if(i<TC.i||cur){const X=a+(b-a)*p,Y=y+14*p;line(x,[[a,y],[X,Y]],cur&&lostNow?C.h:s[0].startsWith('DATA')?C.acc:C.e,2);if(cur&&lostNow&&p>=.55)txt(x,'✕ lost',X,Y-4,C.h,'center');txt(x,s[0],(a+b)/2,y-2,C.ink,'center')}}
if(TC.msg&&TC.msg.lost&&t-TC.msg.t0>.9)txt(x,'no ACK came back… waiting, then sending again',180,258,C.h,'center');
const hs=TC.i<3?'Handshake: agree to talk before any data moves.':TC.i<9?'Sending data in numbered pieces. Each piece must be acknowledged.':'All data delivered and confirmed.';
$('tcpo').textContent=`${hs}\nPackets re-sent so far this run: ${TC.rtx}.  Loss on the link: ${(loss*100).toFixed(0)}%.`});

// ---- protocol layers stepper ----
(()=>{const f=()=>{const n=num('lys'),box=(l,c,inner)=>`<div style="border:2px solid ${c};border-radius:8px;padding:6px 8px;margin:4px 0;background:color-mix(in srgb,${c} 12%,transparent)"><small style="color:${c};font-weight:700">${l}</small>${inner}</div>`;
let s='<div style="font-size:.9rem">"hello, friend!"</div>';if(n>=1)s=box('Application: your message',"var(--e)",'<div>"hello, friend!"</div>');
if(n>=2)s=box('Transport (TCP): which program, which piece, in order','var(--acc)','<div><code>port 443 · piece #17 · checksum</code></div>'+s);
if(n>=3)s=box('Internet (IP): from where to where','var(--h)','<div><code>from 41.58.x.x → to 142.250.x.x</code></div>'+s);
if(n>=4)s=box('Link (Wi-Fi, 4G, fibre): the next hop only','var(--mute)','<div><code>to the router in the next room</code></div>'+s);
$('lyo').innerHTML=n===0?'Slide to wrap your message in envelopes, one per layer.':s};tick('lys',f);f()})();
// ===== round 6: video game labs =====
// ---- playable Pong with the "counters" view ----
const PG={by:.5,l:{y:.5},r:{y:.5},b:{x:.5,y:.5,vx:.55,vy:.2},sl:0,sr:0,hits:0,serve:0,py:.5};
(()=>{const c=$('pong');if(!c||!c.addEventListener)return;const mv=e=>{const r=c.getBoundingClientRect();PG.l.y=Math.max(.08,Math.min(.92,(e.clientY-r.top)/r.height));$('pgy').value=Math.round(PG.l.y*100)};c.addEventListener('pointermove',mv);c.addEventListener('pointerdown',mv);c.style.touchAction='pan-x pinch-zoom';tick('pgy',()=>{PG.l.y=num('pgy')/100})})();
function pgReset(dir){PG.b.x=.5;PG.b.y=.3+R()*.4;PG.b.vx=.5*dir;PG.b.vy=(R()-.5)*.35;PG.hits=0}
sim('pong',250,(x,dt)=>{const W=320,H=200,X0=20,Y0=14,st=Math.min(dt,.04),b=PG.b,ph=.09,show=$('pgshow').checked;
// AI paddle follows the ball, a bit slowly (so you can win)
PG.r.y+=Math.max(-.5*st,Math.min(.5*st,(b.y-PG.r.y)))*.9;
b.x+=b.vx*st*(1+PG.hits*.04);b.y+=b.vy*st*(1+PG.hits*.04);
if(b.y<.02){b.y=.02;b.vy=Math.abs(b.vy)}if(b.y>.98){b.y=.98;b.vy=-Math.abs(b.vy)}
const hit=(p,dir)=>{const off=(b.y-p.y)/ph;if(Math.abs(off)<=1.15){const seg=Math.max(-3.5,Math.min(3.5,Math.round(off*3.5)));b.vx=Math.abs(b.vx)*dir;b.vy=seg*.1;PG.hits++;return true}return false};
if(b.x<.04&&b.vx<0){if(!hit(PG.l,1)&&b.x<-.02){PG.sr++;pgReset(1)}}
if(b.x>.96&&b.vx>0){if(!hit(PG.r,-1)&&b.x>1.02){PG.sl++;pgReset(-1)}}
x.fillStyle='#000';x.fillRect(X0,Y0,W,H);x.strokeStyle=C.line;x.strokeRect(X0,Y0,W,H);
x.fillStyle='#555';for(let y=0;y<H;y+=12)x.fillRect(X0+W/2-1,Y0+y,2,6);
const px=v=>X0+v*W,py=v=>Y0+v*H;x.fillStyle='#fff';
x.fillRect(X0+6,py(PG.l.y-ph),5,ph*2*H);x.fillRect(X0+W-11,py(PG.r.y-ph),5,ph*2*H);x.fillRect(px(b.x)-3,py(b.y)-3,6,6);
x.font='700 22px ui-monospace';x.textAlign='center';x.fillText(PG.sl,X0+W/2-40,Y0+28);x.fillText(PG.sr,X0+W/2+40,Y0+28);
if(show){const row=Math.floor((t*45)%H),sy=Y0+row;x.fillStyle='rgba(80,200,255,.25)';x.fillRect(X0,sy,W,2);const ry=row/H;
const onBall=Math.abs(ry-b.y)<3/H,onL=Math.abs(ry-PG.l.y)<ph,onR=Math.abs(ry-PG.r.y)<ph;
x.fillStyle='rgba(80,200,255,.95)';x.beginPath();x.arc(X0+((t*900)%W),sy+1,3,0,7);x.fill();
if(onBall){x.fillStyle='rgba(255,200,60,.7)';x.fillRect(px(b.x)-3,sy-1,6,3)}
$('pgo').textContent=`Line counter = ${row}.  Does this line cross the ball? ${onBall?'YES, the comparator fires, so a white dot is drawn':'no'}.  Left paddle? ${onL?'yes':'no'}.  Right paddle? ${onR?'yes':'no'}.\nThe screen is never stored. It is re-decided, dot by dot, 60 times a second.`}
else $('pgo').textContent='Move the paddle by dragging on the screen (or use the slider). The side of the paddle you hit with changes the ball\'s angle, as in the original.'});

// ---- racing the beam ----
sim('beam',250,(x,dt)=>{const N=48,pic=y=>{const u=y/N;if(u<.3)return[20+u*300,60,200];if(u<.55)return[250,170-(u-.3)*400,40];if(u<.8)return[40,150+(u-.55)*200,80];return[120,80,40]},sp=num('bmsp'),stop=$('bmstop').checked,ram=128;
if(!BM.init){BM.init=true;BM.p=0;BM.row=[]}BM.p=(BM.p+dt*sp*8)%(N+8);const bl=Math.floor(BM.p),limit=stop?Math.floor(N*.5):N;
const W=200,H=190,X0=20,Y0=10,ch=H/N;x.fillStyle='#000';x.fillRect(X0,Y0,W,H);
if(BM.p<1)BM.row=[];
for(let y=0;y<Math.min(bl,N);y++){const c=y<limit?pic(y):pic(limit-1);if(y<limit)BM.row[y]=c;const cc=BM.row[y]||pic(Math.max(0,limit-1));x.fillStyle=`rgb(${cc[0]|0},${cc[1]|0},${cc[2]|0})`;x.fillRect(X0,Y0+y*ch,W,ch+.5)}
if(bl<N){x.fillStyle='#fff';x.fillRect(X0,Y0+bl*ch,W,1.5);x.beginPath();x.arc(X0+((t*200)%W),Y0+bl*ch+1,3,0,7);x.fillStyle='#8cf';x.fill()}
x.strokeStyle=C.line;x.strokeRect(X0,Y0,W,H);
txt(x,'the beam',236,24,C.ink);txt(x,'paints one',236,38,C.mute);txt(x,'line at a time,',236,52,C.mute);txt(x,'left to right,',236,66,C.mute);txt(x,'top to bottom',236,80,C.mute);
txt(x,'CPU: "set the colour',236,112,C.acc);txt(x,'for the NEXT line"',236,126,C.acc);
txt(x,stop?'⚠ CPU stopped halfway:':'CPU keeping up',236,158,stop?C.h:C.e);txt(x,stop?'the rest repeats one colour':'every line is fresh',236,172,stop?C.h:C.mute);
const full=160*192/8;$('bmo').textContent=`A picture with 160 × 192 dots at 1 bit each would need ${full.toLocaleString('en-US')} bytes. The Atari 2600 had ${ram} bytes of RAM, ${Math.round(full/ram)} times too little.\nSo the processor never stores the picture. It sets the colours line by line, just in time, while the beam is drawing it.`});
const BM={init:false};

// ---- a Spacewar-style flight lab ----
const SW={a:{x:90,y:140,vx:0,vy:-20,ang:-Math.PI/2,alive:1,t:0},b:{x:270,y:140,vx:0,vy:20,ang:Math.PI/2,alive:1,t:0},tp:[],sa:0,sb:0,k:{l:0,r:0,t:0,f:0},cd:0,cdb:0,msg:''};
(()=>{const m={swl:'l',swr:'r',swt:'t',swf:'f'};Object.keys(m).forEach(id=>{const b=$(id);if(!b||!b.addEventListener)return;b.style.touchAction='none';const on=e=>{e.preventDefault();SW.k[m[id]]=1},off=()=>{SW.k[m[id]]=0};b.addEventListener('pointerdown',on);['pointerup','pointerleave','pointercancel'].forEach(ev=>b.addEventListener(ev,off))});
const h=$('swh');if(h&&h.addEventListener)h.onclick=()=>{const s=SW.a;s.x=30+R()*300;s.y=30+R()*220;s.vx=s.vy=0};
addEventListener('keydown',e=>{const k={ArrowLeft:'l',ArrowRight:'r',ArrowUp:'t',' ':'f'}[e.key];if(k&&document.activeElement===document.body&&$('swar').getBoundingClientRect&&inView($('swar'))){SW.k[k]=1;e.preventDefault()}});
addEventListener('keyup',e=>{const k={ArrowLeft:'l',ArrowRight:'r',ArrowUp:'t',' ':'f'}[e.key];if(k)SW.k[k]=0})})();
function inView(c){const r=c.getBoundingClientRect();return r.top<innerHeight&&r.bottom>0}
sim('swar',290,(x,dt)=>{const W=360,H=290,cx=W/2,cy=H/2,st=Math.min(dt,.04),g=$('swg').checked?9000:0;
const step=(s,k,ai)=>{if(!s.alive){s.t-=st;if(s.t<=0){s.alive=1;s.x=ai?300:60;s.y=ai?60:230;s.vx=s.vy=0}return}
if(k.l)s.ang-=3.2*st;if(k.r)s.ang+=3.2*st;if(k.t){s.vx+=Math.cos(s.ang)*70*st;s.vy+=Math.sin(s.ang)*70*st}
const dx=cx-s.x,dy=cy-s.y,r2=Math.max(400,dx*dx+dy*dy),r=Math.sqrt(r2);s.vx+=dx/r*g/r2*st*60;s.vy+=dy/r*g/r2*st*60;
s.x=(s.x+s.vx*st+W)%W;s.y=(s.y+s.vy*st+H)%H;if(Math.hypot(cx-s.x,cy-s.y)<9&&g>0){s.alive=0;s.t=1.5}};
// simple computer opponent
const A=SW.b,P=SW.a;const want=Math.atan2(P.y-A.y,P.x-A.x);let d=((want-A.ang+Math.PI*3)%(Math.PI*2))-Math.PI;const kb={l:d<-.1?1:0,r:d>.1?1:0,t:Math.abs(d)<.4&&Math.hypot(P.x-A.x,P.y-A.y)>90?1:0,f:0};
SW.cd-=st;SW.cdb-=st;
step(SW.a,SW.k,false);step(SW.b,kb,true);
const fire=(s,own)=>{SW.tp.push({x:s.x+Math.cos(s.ang)*10,y:s.y+Math.sin(s.ang)*10,vx:s.vx+Math.cos(s.ang)*160,vy:s.vy+Math.sin(s.ang)*160,l:1.6,o:own})};
if(SW.k.f&&SW.cd<=0&&SW.a.alive){fire(SW.a,'a');SW.cd=.35}if(SW.b.alive&&Math.abs(d)<.15&&SW.cdb<=0&&R()<.5){fire(SW.b,'b');SW.cdb=1.1}
for(const p of SW.tp){p.x=(p.x+p.vx*st+W)%W;p.y=(p.y+p.vy*st+H)%H;p.l-=st;const T=p.o==='a'?SW.b:SW.a;if(T.alive&&Math.hypot(T.x-p.x,T.y-p.y)<9){p.l=0;T.alive=0;T.t=1.5;if(p.o==='a')SW.sa++;else SW.sb++}}
SW.tp=SW.tp.filter(p=>p.l>0);
x.fillStyle='#000';x.fillRect(0,0,W,H);
if(g>0){x.strokeStyle='#fff';x.lineWidth=1.5;x.beginPath();for(let i=0;i<8;i++){const a=i*Math.PI/4;x.moveTo(cx,cy);x.lineTo(cx+Math.cos(a)*7,cy+Math.sin(a)*7)}x.stroke()}
const ship=(s,col,wedge)=>{if(!s.alive)return;x.save();x.translate(s.x,s.y);x.rotate(s.ang);x.strokeStyle=col;x.lineWidth=1.6;x.beginPath();if(wedge){x.moveTo(10,0);x.lineTo(-8,6);x.lineTo(-4,0);x.lineTo(-8,-6)}else{x.moveTo(12,0);x.lineTo(-8,3);x.lineTo(-8,-3)}x.closePath();x.stroke();x.restore()};
ship(SW.a,'#8cf',false);ship(SW.b,'#fc6',true);x.fillStyle='#fff';for(const p of SW.tp)x.fillRect(p.x-1,p.y-1,2,2);
x.font='700 14px ui-monospace';x.textAlign='left';x.fillStyle='#8cf';x.fillText('you '+SW.sa,8,18);x.textAlign='right';x.fillStyle='#fc6';x.fillText('computer '+SW.sb,W-8,18);
$('swo').textContent=g>0?'The star pulls on everything, like a real planet. Fly in a curve and let gravity do the work. Fall into the star and you are lost.':'Gravity is off. With no air or gravity, a ship keeps drifting the way it was going until you thrust again.'});

// ---- then and now calculator ----
(()=>{const E={pong:['Pong arcade (1972)',0,0,0,60,'73 chips of fixed logic and no memory for the picture. The picture is worked out live, dot by dot.'],a2600:['Atari 2600 (1977)',160,192,1,60,'128 bytes of RAM for everything: game state, scores, and the stack.'],nes:['NES (1985)',256,240,8,60,'2 KB of RAM and a few KB of video memory. Tiles and sprites, built by a picture chip.'],ps1:['PlayStation (1994)',320,240,16,30,'2 MB of main RAM and 1 MB of video RAM. First mass-market 3D.'],now:['A 2020s console or PC',3840,2160,32,60,'Many gigabytes of RAM. A GPU with thousands of small processors draws every dot afresh.']};
const f=()=>{const k=$('gera').value,e=E[k];if(!e)return;const px=e[1]*e[2],by=px*e[3]/8,ps=px*e[4];
$('gcmo').textContent=`${e[0]}\n${e[1]?`Screen: ${e[1]} × ${e[2]} = ${px.toLocaleString('en-US')} dots, ${e[4]} frames a second.\nA stored picture would need about ${by>=1e6?(by/1e6).toFixed(1)+' million':Math.round(by).toLocaleString('en-US')} bytes (${e[3]} bits per dot).\nDots to deliver each second: ${ps>=1e6?(ps/1e6).toFixed(0)+' million':ps.toLocaleString('en-US')}.`:'No stored screen at all. No dots are remembered: logic circuits decide the colour of each dot as the TV beam passes.'}\n${e[5]}`};
const s=$('gera');if(s&&s.addEventListener){s.addEventListener('change',f)}f()})();
// ===== round 7: personal computer labs =====
// ---- mouse: two wheels, relative motion ----
const MS={x:90,y:100,px:null,py:null,cx:80,cy:60,wx:0,wy:0,tx:0,ty:0};
(()=>{const c=$('mouse');if(!c||!c.addEventListener)return;c.style.touchAction='none';
const pos=e=>{const r=c.getBoundingClientRect();return[(e.clientX-r.left)/r.width*360,(e.clientY-r.top)/r.height*292]};
const mv=e=>{const[x,y]=pos(e),lift=$('mlift').checked;if(x<170&&x>10&&y>30&&y<280){if(MS.px!==null&&!lift){const dx=x-MS.px,dy=y-MS.py;MS.tx+=dx;MS.ty+=dy;MS.wx+=dx/6;MS.wy+=dy/6;MS.cx=Math.max(4,Math.min(156,MS.cx+dx*.5));MS.cy=Math.max(4,Math.min(116,MS.cy+dy*.5))}MS.x=x;MS.y=y;MS.px=x;MS.py=y}else{MS.px=null}};
c.addEventListener('pointermove',mv);c.addEventListener('pointerdown',mv);c.addEventListener('pointerleave',()=>{MS.px=null});
const r=$('mrst');if(r&&r.addEventListener)r.onclick=()=>{MS.cx=80;MS.cy=60;MS.wx=MS.wy=MS.tx=MS.ty=0}})();
sim('mouse',292,(x,dt)=>{
txt(x,'THE TABLE (move here)',90,20,C.mute);x.strokeStyle=C.line;x.fillStyle=C.card;x.fillRect(10,30,160,250);x.strokeRect(10,30,160,250);
// mouse body
const mx=MS.x,my=MS.y;x.save();x.translate(mx,my);x.fillStyle=C.e;x.globalAlpha=.85;x.fillRect(-12,-16,24,32);x.globalAlpha=1;x.strokeStyle=C.ink;x.strokeRect(-12,-16,24,32);x.fillStyle=C.card;x.fillRect(-9,-13,18,6);x.restore();
// wheels below
x.strokeStyle=C.ink;x.fillStyle=C.card;
const wheel=(cx,cy,ang,lab)=>{x.beginPath();x.arc(cx,cy,22,0,7);x.fill();x.stroke();for(let i=0;i<8;i++){const a=ang+i*Math.PI/4;x.beginPath();x.moveTo(cx,cy);x.lineTo(cx+Math.cos(a)*22,cy+Math.sin(a)*22);x.stroke()}txt(x,lab,cx,cy+38,C.mute)};
wheel(218,60,MS.wx,'wheel A');wheel(218,130,MS.wy,'wheel B');
txt(x,'clicks: '+Math.round(MS.tx/6),300,64,C.acc);txt(x,'clicks: '+Math.round(MS.ty/6),300,134,C.acc);
txt(x,'(left-right)',300,78,C.mute);txt(x,'(up-down)',300,148,C.mute);
// screen
x.fillStyle='#000';x.fillRect(190,194,160,80);x.strokeStyle=C.line;x.strokeRect(190,194,160,80);
const sx=190+MS.cx,sy=194+MS.cy*80/120;x.fillStyle='#fff';x.beginPath();x.moveTo(sx,sy);x.lineTo(sx+8,sy+6);x.lineTo(sx+3,sy+7);x.lineTo(sx,sy+12);x.closePath();x.fill();
txt(x,'the screen cursor',270,288,C.mute);
$('mouo').textContent=`Sideways travel: ${(MS.tx|0)} units, so wheel A turned ${(MS.tx/6).toFixed(0)} clicks.  Up/down travel: ${(MS.ty|0)} units, wheel B turned ${(MS.ty/6).toFixed(0)} clicks.\nThe computer never learns where the mouse is on the table. It only counts clicks and moves the cursor by that many steps. Tick "lift" to pick it up, slide it back, and put it down: the cursor stays put.`});

// ---- Altair 8800 with a real (small) 8080 core ----
const AL={m:new Uint8Array(256),A:0,B:0,C:0,D:0,E:0,H:0,L:0,PC:0,SP:0,Z:0,S:0,CY:0,halt:0,run:0,sw:new Array(16).fill(0),addr:0,bus:[],out:'',cyc:0,tm:null};
const ALP={
add:{n:'Add 2 + 3, keep the answer in memory',b:[0x3E,2,0x06,3,0x80,0x32,0x80,0,0x76]},
cnt:{n:'Count down from 5 (a loop)',b:[0x3E,5,0x3D,0xC2,2,0,0x76]},
mul:{n:'Multiply 4 × 3 by repeated adding',b:[0x3E,0,0x06,3,0x0E,4,0x81,0x05,0xC2,6,0,0x32,0x80,0,0x76]}};
const RN='BCDEHLMA',h2=(v,n)=>v.toString(16).toUpperCase().padStart(n,'0');
function alRd(a,why){a&=0xFFFF;const v=a<256?AL.m[a]:0xFF;AL.bus.push(['READ ',a,v,why]);AL.cyc++;return v}
function alWr(a,v,why){a&=0xFFFF;if(a<256)AL.m[a]=v&255;AL.bus.push(['WRITE',a,v&255,why+(a<256?'':' (no memory here)')]);AL.cyc++}
function alRegGet(r){if(r===6)return alRd((AL.H<<8)|AL.L,'data from HL');return AL[RN[r]]}
function alRegSet(r,v){v&=255;if(r===6)alWr((AL.H<<8)|AL.L,v,'store to HL');else AL[RN[r]]=v}
function alFlags(v){AL.Z=(v&255)===0?1:0;AL.S=(v&128)?1:0}
function alStep(){if(AL.halt)return false;AL.bus=[];const op=alRd(AL.PC,'FETCH opcode');AL.PC=(AL.PC+1)&0xFFFF;
const d8=()=>{const v=alRd(AL.PC,'operand byte');AL.PC=(AL.PC+1)&0xFFFF;return v};
const d16=()=>{const lo=d8(),hi=d8();return lo|(hi<<8)};
if(op===0x00){}
else if(op===0x76){AL.halt=1;AL.run=0}
else if((op&0xC0)===0x40){alRegSet((op>>3)&7,alRegGet(op&7))}
else if((op&0xC7)===0x06){alRegSet((op>>3)&7,d8())}
else if((op&0xC7)===0x04){const r=(op>>3)&7,v=(alRegGet(r)+1)&255;alRegSet(r,v);alFlags(v)}
else if((op&0xC7)===0x05){const r=(op>>3)&7,v=(alRegGet(r)-1)&255;alRegSet(r,v);alFlags(v)}
else if((op&0xF8)===0x80){const s=AL.A+alRegGet(op&7);AL.CY=s>255?1:0;AL.A=s&255;alFlags(AL.A)}
else if((op&0xF8)===0x90){const s=AL.A-alRegGet(op&7);AL.CY=s<0?1:0;AL.A=s&255;alFlags(AL.A)}
else if(op===0xC6){const s=AL.A+d8();AL.CY=s>255?1:0;AL.A=s&255;alFlags(AL.A)}
else if(op===0x21){const v=d16();AL.H=v>>8;AL.L=v&255}
else if(op===0x23){const v=(((AL.H<<8)|AL.L)+1)&0xFFFF;AL.H=v>>8;AL.L=v&255}
else if(op===0x32){const a=d16();alWr(a,AL.A,'STA: store A')}
else if(op===0x3A){const a=d16();AL.A=alRd(a,'LDA: load A')}
else if(op===0xC3){AL.PC=d16()}
else if(op===0xC2){const a=d16();if(!AL.Z)AL.PC=a}
else if(op===0xCA){const a=d16();if(AL.Z)AL.PC=a}
else if(op===0xD3){const p=d8();AL.out+=String.fromCharCode(AL.A>=32&&AL.A<127?AL.A:63)+'';AL.bus.push(['OUT  ',p,AL.A,'to port'])}
else{AL.halt=1;AL.run=0;AL.bus.push(['STOP ',AL.PC-1,op,'opcode this lab does not know'])}
return true}
function alDis(a){const op=a<256?AL.m[a]:255,b1=a+1<256?AL.m[a+1]:255,b2=a+2<256?AL.m[a+2]:255,w=(b2<<8)|b1,R=RN;
if(op===0)return['NOP',1];if(op===0x76)return['HLT',1];
if((op&0xC0)===0x40)return[`MOV ${R[(op>>3)&7]},${R[op&7]}`,1];
if((op&0xC7)===6)return[`MVI ${R[(op>>3)&7]},${h2(b1,2)}H`,2];
if((op&0xC7)===4)return[`INR ${R[(op>>3)&7]}`,1];if((op&0xC7)===5)return[`DCR ${R[(op>>3)&7]}`,1];
if((op&0xF8)===0x80)return[`ADD ${R[op&7]}`,1];if((op&0xF8)===0x90)return[`SUB ${R[op&7]}`,1];
if(op===0xC6)return[`ADI ${h2(b1,2)}H`,2];if(op===0x21)return[`LXI H,${h2(w,4)}H`,3];if(op===0x23)return['INX H',1];
if(op===0x32)return[`STA ${h2(w,4)}H`,3];if(op===0x3A)return[`LDA ${h2(w,4)}H`,3];
if(op===0xC3)return[`JMP ${h2(w,4)}H`,3];if(op===0xC2)return[`JNZ ${h2(w,4)}H`,3];if(op===0xCA)return[`JZ ${h2(w,4)}H`,3];
if(op===0xD3)return[`OUT ${h2(b1,2)}H`,2];return['DB '+h2(op,2)+'H  (not known here)',1]}
function alSwVal(lo,n){let v=0;for(let i=0;i<n;i++)v|=AL.sw[lo+i]<<i;return v}
function alDraw(){const g=id=>document.getElementById(id);if(!g('alo'))return;
const led=(v,n)=>{let s='';for(let i=n-1;i>=0;i--)s+=`<i class="led${(v>>i)&1?' on':''}"></i>${i%4===0&&i?'<b></b>':''}`;return s};
g('alad').innerHTML=led(AL.addr,16);g('aldt').innerHTML=led(AL.addr<256?AL.m[AL.addr]:255,8);
g('alst').innerHTML=`<span class="${AL.halt?'on':''}">HALT</span> <span class="${AL.run?'on':''}">RUN</span>`;
const sw=(lo,n)=>{let s='';for(let i=n-1;i>=0;i--)s+=`<button class="swb${AL.sw[lo+i]?' up':''}" data-i="${lo+i}" aria-label="switch ${lo+i}">${AL.sw[lo+i]?'▲':'▼'}</button>${i%4===0&&i?'<b></b>':''}`;return s};
g('alsw').innerHTML=sw(0,16);
g('alsv').textContent=`Switches read as address ${h2(alSwVal(0,16),4)}H (${alSwVal(0,16)}), low 8 as data ${h2(alSwVal(0,8),2)}H (${alSwVal(0,8)})`;
g('alr').textContent=`A=${h2(AL.A,2)}  B=${h2(AL.B,2)}  C=${h2(AL.C,2)}  H=${h2(AL.H,2)}  L=${h2(AL.L,2)}   PC=${h2(AL.PC,4)}   flags: Zero=${AL.Z} Sign=${AL.S} Carry=${AL.CY}`;
let ls='',a=0;let last=0;for(let q=0;q<256;q++)if(AL.m[q])last=q;for(let n=0;n<24&&a<=Math.min(63,last+3);n++){const[t,l]=alDis(a);let by='';for(let k=0;k<l;k++)by+=h2(AL.m[a+k]||0,2)+' ';ls+=(a===AL.PC?'▶ ':'  ')+h2(a,4)+'  '+by.padEnd(9)+t+'\n';a+=l;if(a>=64)break}
g('allist').textContent=ls;
let bt='';for(const b of AL.bus)bt+=`${b[0]} addr ${h2(b[1],4)}  data ${h2(b[2],2)}  ${b[3]}\n`;g('albus').textContent=bt||'(no bus activity yet. Press SINGLE STEP.)';
g('alout').textContent=AL.out?'Terminal output: '+AL.out:'';
g('alm').textContent=`Memory 0080H = ${h2(AL.m[0x80],2)}H (${AL.m[0x80]})`}
function alLoad(k){AL.m.fill(0);ALP[k].b.forEach((v,i)=>AL.m[i]=v);alReset()}
function alReset(){AL.PC=0;AL.addr=0;AL.halt=0;AL.run=0;AL.A=AL.B=AL.C=AL.D=AL.E=AL.H=AL.L=0;AL.Z=AL.S=AL.CY=0;AL.bus=[];AL.out='';alDraw()}
(()=>{const root=document.getElementById('alo');if(!root||!root.parentNode)return;
const g=id=>document.getElementById(id);
const act=k=>{if(k==='ex'){AL.addr=alSwVal(0,16);AL.PC=AL.addr}else if(k==='exn'){AL.addr=(AL.addr+1)&0xFFFF;AL.PC=AL.addr}else if(k==='dp'){if(AL.addr<256)AL.m[AL.addr]=alSwVal(0,8)}else if(k==='dpn'){AL.addr=(AL.addr+1)&0xFFFF;AL.PC=AL.addr;if(AL.addr<256)AL.m[AL.addr]=alSwVal(0,8)}
else if(k==='rst'){alReset();return}else if(k==='run'){AL.halt=0;AL.run=1}else if(k==='stop'){AL.run=0}else if(k==='ss'){AL.run=0;AL.halt=0;alStep();AL.addr=AL.PC}
alDraw()};
document.getElementById('alsw').addEventListener('click',e=>{const b=e.target.closest('.swb');if(!b)return;const i=+b.dataset.i;AL.sw[i]^=1;alDraw()});
document.querySelectorAll('[data-al]').forEach(b=>b.addEventListener('click',()=>act(b.dataset.al)));
document.querySelectorAll('[data-alp]').forEach(b=>b.addEventListener('click',()=>alLoad(b.dataset.alp)));
const cl=g('alclr');if(cl)cl.onclick=()=>{AL.m.fill(0);alReset()};
setInterval(()=>{if(AL.run&&!AL.halt){const sp=Math.max(1,+g('alsp').value),n=Math.max(1,Math.round(sp/10));for(let i=0;i<n&&AL.run&&!AL.halt;i++)alStep();AL.addr=AL.PC;alDraw()}},100);
alLoad('add')})();

// ---- Apple I address decoder ----
(()=>{const s=document.getElementById('adx');if(!s||!s.addEventListener)return;const o=document.getElementById('ado'),hx=document.getElementById('adh');
const f=()=>{const a=+s.value,b=a.toString(2).padStart(16,'0'),g4=b.replace(/(.{4})/g,'$1 ').trim(),H=a.toString(16).toUpperCase().padStart(4,'0');let who,why;
if(a<0x1000){who='RAM chips (4 KB of dynamic RAM)';why='The top four address lines (A15–A12) are all 0. A decoder chip sees that and switches the RAM on.'}
else if(a>=0xD010&&a<=0xD013){const k=['keyboard data (a key you pressed arrives here)','keyboard control (is a key waiting?)','display data (write a character here to show it)','display control'][a-0xD010];who='PIA chip (the input/output chip): '+k;why='A15–A4 = 1101 0000 0001. That pattern selects the PIA, and the last two address bits pick one of its four registers.'}
else if(a>=0xFF00){who='ROM chip: the 256-byte Woz Monitor program';why='A15–A8 are all 1. So the top 256 bytes belong to the ROM. The processor reads its restart address from FFFC and FFFD, inside this ROM, so the monitor starts at power-on.'}
else{who='Nothing. No chip answers.';why='No decoder output is active, so the data lines just float. A read gives junk and a write is ignored. (Memory can be added later with an expansion card.)'}
hx.textContent='Address '+H+'H';o.textContent=`${H}H = ${g4}\n→ ${who}\n${why}`};
s.addEventListener('input',f);document.querySelectorAll('[data-ad]').forEach(b=>b.addEventListener('click',()=>{s.value=parseInt(b.dataset.ad,16);f()}));f()})();
// ===== round 8: software labs =====
// ---- BASIC tokenizer ----
(()=>{const ta=document.getElementById('tkin');if(!ta||!ta.addEventListener)return;const out=document.getElementById('tkout');
const W="END FOR NEXT DATA INPUT# INPUT DIM READ LET GOTO RUN IF RESTORE GOSUB RETURN REM STOP ON WAIT LOAD SAVE VERIFY DEF POKE PRINT# PRINT CONT LIST CLEAR CMD SYS OPEN CLOSE GET NEW TAB( TO FN SPC( THEN NOT STEP + - * / ^ AND OR > = < SGN INT ABS USR FRE POS SQR RND LOG EXP COS SIN TAN ATN PEEK LEN STR$ VAL ASC CHR$ LEFT$ RIGHT$ MID$ GO".split(' ');
const TK=W.map((k,i)=>[k,128+i]);const nm={};TK.forEach(([k,n])=>nm[n]=k);
const h=v=>v.toString(16).toUpperCase().padStart(2,'0');
function tk(s){const o=[];let i=0,q=0;while(i<s.length){const c=s[i];if(c==='"'){q=!q;o.push(34);i++;continue}if(q||c===' '){o.push(c.charCodeAt(0));i++;continue}
const up=s.slice(i).toUpperCase();let hit=null;for(const[k,n]of TK){if(up.startsWith(k)){hit=[k,n];break}}
if(hit){o.push(hit[1]);i+=hit[0].length;if(hit[0]==='REM'||hit[0]==='DATA'){while(i<s.length){o.push(s.charCodeAt(i));i++}}}else{o.push(c.toUpperCase().charCodeAt(0));i++}}return o}
const f=()=>{const lines=ta.value.split('\n').map(l=>l.trim()).filter(l=>l);let tot=0,txt=0,res='';
for(const l of lines){const m=l.match(/^(\d+)\s*(.*)$/);if(!m){res+=`(ignored, no line number): ${l}\n`;continue}const num=+m[1],body=m[2],b=tk(body);const size=2+2+b.length+1;tot+=size;txt+=l.length+1;
let show='';for(const v of b)show+=v>=128?`[${nm[v]}]`:String.fromCharCode(v);
res+=`Line ${num}\n  you typed:   ${body}  (${body.length} characters)\n  stored as:   ${show}\n  bytes:       ${h(0)} ${h(0)} | ${h(num&255)} ${h(num>>8)} | ${b.map(h).join(' ')} | 00\n  size:        2 (link) + 2 (line number) + ${b.length} + 1 (end) = ${size} bytes\n\n`}
res+=`Whole program: ${tot} bytes stored, against about ${txt} bytes if the text were kept as typed.\nFor scale: the first Altair had 256 bytes of memory and Altair BASIC 4K was made for 4,096.`;out.textContent=res};
ta.addEventListener('input',f);f()})();

// ---- mini spreadsheet ----
(()=>{const g=document.getElementById('shg');if(!g)return;const cols=['A','B','C'],rows=[1,2,3,4,5,6];
const init={A1:'Rent',B1:'800',C1:'=B1/B5',A2:'Food',B2:'300',C2:'=B2/B5',A3:'Phone',B3:'60',C3:'=B3/B5',A4:'Total',B4:'=SUM(B1:B3)',C4:'=B4/B5',A5:'Income',B5:'1500',A6:'Left over',B6:'=B5-B4'};
let h='<table class="xbt"><tr><th></th>'+cols.map(c=>`<th>${c}</th>`).join('')+'</tr>';
for(const r of rows){h+=`<tr><th>${r}</th>`+cols.map(c=>`<td><input class="shi" data-c="${c}${r}" value="${init[c+r]||''}" style="width:92px"></td>`).join('')+'</tr>'}g.innerHTML=h+'</table>';
const inp=()=>{const o={};g.querySelectorAll('.shi').forEach(e=>o[e.dataset.c]=e.value.trim());return o};
const exp=s=>{const o=[];const m=s.match(/^([A-C])([1-6]):([A-C])([1-6])$/);if(!m)return[s];for(let c=m[1].charCodeAt(0);c<=m[3].charCodeAt(0);c++)for(let r=+m[2];r<=+m[4];r++)o.push(String.fromCharCode(c)+r);return o};
const refs=f=>{const o=new Set();(f.match(/[A-C][1-6]:[A-C][1-6]|[A-C][1-6]/g)||[]).forEach(t=>exp(t).forEach(x=>o.add(x)));return[...o]};
const run=(ch)=>{const I=inp(),V={},st=new Set(),ord=[];
const ev=k=>{if(k in V)return V[k];const s=I[k]||'';if(st.has(k))throw new Error('circular reference at '+k);st.add(k);let v;
if(s[0]==='='){let e=s.slice(1).toUpperCase();e=e.replace(/SUM\(([A-C][1-6]:[A-C][1-6])\)/g,(_,r)=>'('+exp(r).map(c=>ev(c)).join('+')+')');e=e.replace(/[A-C][1-6]/g,c=>'('+ev(c)+')');if(!/^[0-9+\-*/().\se]*$/i.test(e))throw new Error('cannot read formula in '+k);v=Function('"use strict";return ('+e+')')();ord.push(k)}
else if(s===''){v=0}else if(!isNaN(+s)){v=+s}else{v=s}st.delete(k);V[k]=v;return v};
let err='';const all=[];for(const r of rows)for(const c of cols)all.push(c+r);
try{all.forEach(ev)}catch(e){err=e.message}
const fmt=(k,v)=>typeof v==='number'?(Number.isInteger(v)?v:(v<1&&k[0]==='C'?(v*100).toFixed(1)+'%':v.toFixed(2))):v;
let t='<table class="xbt"><tr><th></th>'+cols.map(c=>`<th>${c}</th>`).join('')+'</tr>';for(const r of rows){t+=`<tr><th>${r}</th>`+cols.map(c=>`<td style="text-align:right;min-width:92px" class="${(I[c+r]||'')[0]==='='?'xo':''}">${err&&!(c+r in V)?'#ERR':fmt(c+r,V[c+r])}</td>`).join('')+'</tr>'}
document.getElementById('shv').innerHTML=t+'</table>';
let o=err?'Problem: '+err+'\n':'';if(ch){const dep=all.filter(k=>(I[k]||'')[0]==='='&&refs(I[k]).includes(ch));
const seen=new Set([ch]);let fr=[ch];const chain=[];while(fr.length){const n=[];for(const x of fr)for(const k of all)if((I[k]||'')[0]==='='&&!seen.has(k)&&refs(I[k]).includes(x)){seen.add(k);chain.push(k);n.push(k)}fr=n}
o+=`You changed ${ch}. Cells that must be recalculated because they use it, directly or through other cells: ${chain.length?chain.join(', '):'none'}.`}else o+='Edit any cell on the left. Formulas start with =, for example =B1+B2 or =SUM(B1:B3).';
document.getElementById('sho').textContent=o};
g.addEventListener('input',e=>{if(e.target.dataset&&e.target.dataset.c)run(e.target.dataset.c)});run(null)})();

// ---- FAT floppy ----
(()=>{const box=document.getElementById('fatg');if(!box)return;const N=32,base=2,EOF=0xFFF,pal=['#4c9be8','#e8944c','#58b86a','#c06ad8','#d8c34c','#e06666'];
let fat,files,nextId;const init=()=>{fat=new Array(N).fill(0);files=[];nextId=1;[['README.TXT',[2,3]],['EDLIN.COM',[4,5,6]],['GAME.EXE',[7,8,9,10]],['NOTES.DOC',[11]]].forEach(([n,c])=>mk(n,c))};
function mk(n,cl){cl.forEach((c,i)=>fat[c-base]=i<cl.length-1?cl[i+1]:EOF);files.push({n,first:cl[0],col:pal[(files.length+nextId)%pal.length]});nextId++}
const chain=f=>{const o=[];let c=f.first;while(c!==EOF&&o.length<N){o.push(c);c=fat[c-base]}return o};
const sel=document.getElementById('fats');const draw=()=>{const owner={};files.forEach(f=>chain(f).forEach(c=>owner[c]=f));
let h='';for(let i=0;i<N;i++){const c=i+base,f=owner[c];h+=`<span title="cluster ${c}" style="display:inline-block;width:20px;height:20px;margin:1px;border-radius:3px;font-size:8px;line-height:20px;text-align:center;color:#fff;background:${f?f.col:'#555'};opacity:${f?1:.35}">${c}</span>`;if(i%16===15)h+='<br>'}box.innerHTML=h;
const cur=sel.value;sel.innerHTML=files.map(f=>`<option>${f.n}</option>`).join('');if(files.some(f=>f.n===cur))sel.value=cur;
const f=files.find(x=>x.n===sel.value)||files[0];let o='';if(f){const ch=chain(f);o=`Directory entry for ${f.n}: "first cluster = ${f.first}".\n`+ch.map(c=>`FAT[${c}] = ${fat[c-base]===EOF?'end of file':fat[c-base]}`).join('\n')+`\nThe file is read by following ${ch.length} links: ${ch.join(' → ')}.\n`+(ch.some((c,i)=>i&&c!==ch[i-1]+1)?'This file is FRAGMENTED: its pieces are not side by side, so the disk head must jump around.':'This file is in one piece.')}else o='The disk is empty.';
const free=fat.filter(x=>x===0).length;document.getElementById('fato').textContent=o+`\nFree clusters: ${free} of ${N}.`};
sel.addEventListener('change',draw);
document.getElementById('fatd').onclick=()=>{const f=files.find(x=>x.n===sel.value);if(!f)return;chain(f).forEach(c=>fat[c-base]=0);files=files.filter(x=>x!==f);draw()};
document.getElementById('fatn').onclick=()=>{const n=+document.getElementById('fatz').value,free=[];for(let i=0;i<N;i++)if(fat[i]===0)free.push(i+base);if(free.length<n){document.getElementById('fato').textContent='Not enough free clusters.';return}mk('NEW'+nextId+'.DAT',free.slice(0,n));draw();sel.value='NEW'+(nextId-1)+'.DAT';draw()};
document.getElementById('fatr').onclick=()=>{init();draw()};
document.getElementById('fatf').onclick=()=>{let p=base;const old=files.map(f=>({f,ch:chain(f)}));fat.fill(0);old.forEach(({f,ch})=>{const nc=ch.map((_,i)=>p+i);p+=ch.length;nc.forEach((c,i)=>fat[c-base]=i<nc.length-1?nc[i+1]:EOF);f.first=nc[0]});draw()};
init();draw()})();

// ---- window manager ----
const WM={w:[{n:'Notes',x:22,y:34,w:150,h:96,c:0},{n:'Paint',x:96,y:76,w:160,h:110,c:1},{n:'Clock',x:196,y:24,w:128,h:92,c:2}],drag:null,last:'Press on a window, then drag it.',ev:0};
(()=>{const c=$('wm');if(!c||!c.addEventListener)return;c.style.touchAction='none';const pos=e=>{const r=c.getBoundingClientRect();return[(e.clientX-r.left)/r.width*360,(e.clientY-r.top)/r.height*260]};
const top=(x,y)=>{for(let i=WM.w.length-1;i>=0;i--){const w=WM.w[i];if(x>=w.x&&x<=w.x+w.w&&y>=w.y&&y<=w.y+w.h)return i}return -1};
c.addEventListener('pointerdown',e=>{const[x,y]=pos(e);WM.ev++;const i=top(x,y);if(i<0){WM.last=`Event ${WM.ev}: mouse down at (${x|0}, ${y|0}). No window there: the click goes to the desktop.`;return}
const w=WM.w.splice(i,1)[0];WM.w.push(w);const intitle=y<=w.y+14;WM.last=`Event ${WM.ev}: mouse down at (${x|0}, ${y|0}). Hit-test, front to back: topmost window under the point is "${w.n}". `+(i<WM.w.length-1?'It is brought to the front. ':'It was already in front. ')+(intitle?'The click is on the title bar, so start dragging.':'The click is inside the window, so the window\'s own program gets it.');
if(intitle)WM.drag={w,dx:x-w.x,dy:y-w.y};c.setPointerCapture(e.pointerId)});
c.addEventListener('pointermove',e=>{if(!WM.drag)return;const[x,y]=pos(e);WM.drag.w.x=Math.max(0,Math.min(360-40,x-WM.drag.dx));WM.drag.w.y=Math.max(0,Math.min(260-20,y-WM.drag.dy))});
const up=()=>{WM.drag=null};c.addEventListener('pointerup',up);c.addEventListener('pointercancel',up)})();
sim('wm',260,(x,dt)=>{const W=360,H=260;x.fillStyle=C.card;x.fillRect(0,0,W,H);x.fillStyle=C.line;for(let yy=0;yy<H;yy+=4)for(let xx=(yy/4%2)*2;xx<W;xx+=4)x.fillRect(xx,yy,1,1);
const col=['#4c9be8','#e8944c','#58b86a'];
WM.w.forEach((w,i)=>{x.fillStyle='rgba(0,0,0,.35)';x.fillRect(w.x+3,w.y+3,w.w,w.h);x.fillStyle='#fff';x.fillRect(w.x,w.y,w.w,w.h);x.strokeStyle='#000';x.lineWidth=1;x.strokeRect(w.x+.5,w.y+.5,w.w,w.h);
x.fillStyle='#000';for(let k=3;k<11;k+=2)x.fillRect(w.x+1,w.y+k,w.w-1,1);x.fillStyle='#fff';x.fillRect(w.x+w.w/2-34,w.y+1,68,12);x.fillStyle='#000';x.font='11px sans-serif';x.textAlign='center';x.fillText(w.n,w.x+w.w/2,w.y+11);x.strokeRect(w.x+6.5,w.y+3.5,7,7);
x.fillStyle=col[w.c];if(w.c===0){for(let k=0;k<5;k++)x.fillRect(w.x+10,w.y+24+k*12,w.w-30-k*9,3)}else if(w.c===1){x.beginPath();x.arc(w.x+w.w/2,w.y+w.h/2+8,26,0,7);x.fill();x.fillRect(w.x+14,w.y+26,30,18)}else{x.strokeStyle=col[2];x.lineWidth=3;x.beginPath();x.arc(w.x+w.w/2,w.y+w.h/2+8,28,0,7);x.stroke();x.beginPath();x.moveTo(w.x+w.w/2,w.y+w.h/2+8);x.lineTo(w.x+w.w/2+14,w.y+w.h/2-6);x.stroke()}
if($('wmw').checked){x.strokeStyle='#e33';x.lineWidth=1;x.setLineDash([3,3]);x.strokeRect(w.x+.5,w.y+.5,w.w,w.h);x.setLineDash([])}});
// pixel counts: naive repaint of all windows vs only the visible parts
let all=0,vis=0;WM.w.forEach(w=>all+=w.w*w.h);for(let yy=0;yy<H;yy++)for(let xx=0;xx<W;xx++){for(let i=WM.w.length-1;i>=0;i--){const w=WM.w[i];if(xx>=w.x&&xx<w.x+w.w&&yy>=w.y&&yy<w.y+w.h){vis++;break}}}
$('wmo').textContent=WM.last+`\nIf the computer repainted every window in full it would paint ${all.toLocaleString('en-US')} dots. Painting only the parts you can see needs ${vis.toLocaleString('en-US')}. (Atkinson's "regions" were the way to work out those visible shapes quickly.)`});

// ---- scheduler ----
(()=>{const q=document.getElementById('sq');if(!q||!q.addEventListener)return;const f=()=>{const Q=+q.value,batch=document.getElementById('sb').checked;document.getElementById('sqv').textContent=Q;
const jobs=[{n:'Video encode',need:12,c:'#4c9be8'},{n:'Music',need:8,c:'#58b86a'},{n:'Download',need:16,c:'#e8944c'}];const click={n:'Your click',need:1,c:'#e33',arr:2};
const T=[];let t=0,queue=jobs.slice(),sw=0,cur=null,used=0,added=false;const fin={},start={};
const maxT=80;while(t<maxT&&(queue.length||cur||!added)){if(!added&&t>=click.arr){queue.push(click);added=true}
if(cur===null){if(!queue.length){if(!added){T.push(null);t++;continue}break}cur=queue.shift();used=0;if(T.length&&T[T.length-1]&&T[T.length-1].n!==cur.n)sw++;if(!(cur.n in start))start[cur.n]=t}
T.push(cur);cur.need--;used++;t++;if(cur.need<=0){fin[cur.n]=t;cur=null}else if(!batch&&used>=Q){if(added||queue.length){queue.push(cur);cur=null}}}
let bar='';for(const s of T)bar+=s?`<i style="display:inline-block;width:7px;height:22px;background:${s.c}" title="${s.n}"></i>`:'<i style="display:inline-block;width:7px;height:22px;background:#444"></i>';document.getElementById('sgr').innerHTML=bar+'<div style="font-size:11px;opacity:.7">each block = one tick of CPU time</div>';
const r=fin['Your click']-click.arr;document.getElementById('so').textContent=`Finished at tick: Video ${fin['Video encode']}, Music ${fin['Music']}, Download ${fin['Download']}.\nYour click arrived at tick 2 and was answered at tick ${fin['Your click']}: you waited ${r-1} ticks for a 1-tick job.\nSwitches between programs: ${sw}.\n`+(batch?'No multitasking: each job runs to the end, like a 1960s batch machine. The click has to wait for whatever started first.':'Round-robin: each program gets a turn of '+Q+' tick(s), then the next. Shorter turns mean quicker answers to your click but more switches (and each switch costs time in a real machine).')};
q.addEventListener('input',f);document.getElementById('sb').addEventListener('change',f);f()})();

// ---- mini compiler ----
(()=>{const ci=document.getElementById('cin');if(!ci||!ci.addEventListener)return;const f=()=>{const src=ci.value;const fold=document.getElementById('cfold').checked;const o=document.getElementById('cout');
try{const tk=[];const re=/\s*(\d+|[-+*/()])/y;let m,i=0;while(i<src.trim().length){re.lastIndex=i;m=re.exec(src.trim());if(!m)throw new Error('I do not understand the character at position '+(i+1));tk.push(m[1]);i=re.lastIndex}
const pr={'+':1,'-':1,'*':2,'/':2};const out=[],st=[];for(const t of tk){if(/^\d+$/.test(t))out.push(t);else if(t==='(')st.push(t);else if(t===')'){while(st.length&&st[st.length-1]!=='(')out.push(st.pop());if(!st.length)throw new Error('unmatched )');st.pop()}else{while(st.length&&st[st.length-1]!=='('&&pr[st[st.length-1]]>=pr[t])out.push(st.pop());st.push(t)}}
while(st.length){const s=st.pop();if(s==='(')throw new Error('unmatched (');out.push(s)}
const ast=[];for(const t of out){if(/^\d+$/.test(t))ast.push({n:+t});else{const b=ast.pop(),a=ast.pop();if(!a||!b)throw new Error('an operator is missing a number');ast.push({op:t,a,b})}}if(ast.length!==1)throw new Error('the expression is not complete');
const calc=(op,a,b)=>op==='+'?a+b:op==='-'?a-b:op==='*'?a*b:Math.trunc(a/b);
const fd=n=>{if(n.n!==undefined)return n;const a=fd(n.a),b=fd(n.b);if(a.n!==undefined&&b.n!==undefined&&!(n.op==='/'&&b.n===0))return{n:calc(n.op,a.n,b.n)};return{op:n.op,a,b}};
const tree=fold?fd(ast[0]):ast[0];const show=n=>n.n!==undefined?String(n.n):'('+show(n.a)+' '+n.op+' '+show(n.b)+')';
const code=[];const gen=n=>{if(n.n!==undefined){code.push(['PUSH '+n.n,n]);return}gen(n.a);gen(n.b);code.push([{'+':'ADD','-':'SUB','*':'MUL','/':'DIV'}[n.op],n])};gen(tree);
const stack=[];let trace='';for(const[ins]of code){if(ins.startsWith('PUSH'))stack.push(+ins.slice(5));else{const b=stack.pop(),a=stack.pop();if(ins==='DIV'&&b===0)throw new Error('divide by zero at run time');stack.push(calc({ADD:'+',SUB:'-',MUL:'*',DIV:'/'}[ins],a,b))}trace+=`${ins.padEnd(9)}stack: [${stack.join(', ')}]\n`}
o.textContent=`1. Tokens (the lexer):\n   ${tk.join('  ')}\n\n2. Tree (the parser; precedence and brackets decide the shape):\n   ${show(ast[0])}\n\n3. After the optimizer (${fold?'constant folding is ON: sums of known numbers are done now, at compile time':'optimizer off'}):\n   ${show(tree)}\n\n4. Code for a simple stack machine (the code generator), and running it:\n${trace}\nResult: ${stack[0]}.  Instructions: ${code.length}.`}catch(e){o.textContent='Compiler error: '+e.message}};
ci.addEventListener('input',f);document.getElementById('cfold').addEventListener('change',f);f()})();

// ---- Android app launch ----
(()=>{const s=document.getElementById('zst');if(!s||!s.addEventListener)return;const S=[['You tap the app icon','The launcher app (itself just an app) tells the system "start this app". The request travels by Binder, Android\'s inter-process messaging.'],['system_server decides','A big system process (system_server) holds services such as the Activity Manager. It checks that the app exists, is allowed, and is not already running.'],['A request goes to Zygote','system_server writes a message to the Zygote process over a local socket: "start a new process for this app".'],['Zygote forks','Zygote calls fork(). Linux copies the process cheaply. The child shares all of Zygote\'s memory pages (the pre-loaded Android classes and resources) with it and only copies a page if it is written to (copy-on-write).'],['The new process becomes your app','The child sets its identity: its own Linux user ID, its permissions, its SELinux label. It now runs your app\'s code in its own copy of the Android Runtime (ART).'],['The app builds its screen','ActivityThread starts, your Activity\'s onCreate runs, and the app creates its views. Heavy code is already compiled ahead of time or by the JIT.'],['SurfaceFlinger puts it on screen','The app draws into a buffer. SurfaceFlinger, the system compositor, combines buffers from all apps and sends the result to the display.']];
const f=()=>{const i=+s.value,n=+document.getElementById('zn').value;document.getElementById('znv').textContent=n;document.getElementById('zsn').textContent=`Step ${i+1} of ${S.length}: ${S[i][0]}`;document.getElementById('zdt').textContent=S[i][1];
const shared=60,priv=15;document.getElementById('zmem').textContent=`Illustrative round numbers (not measurements): the shared pre-loaded part is about ${shared} MB and each app\'s own part about ${priv} MB.\nIf every app loaded its own copy: ${n} × (${shared}+${priv}) = ${n*(shared+priv)} MB.\nWith Zygote forking and copy-on-write: ${shared} + ${n} × ${priv} = ${shared+n*priv} MB.\nSaved: ${n*(shared+priv)-(shared+n*priv)} MB, and each app also starts faster because the loading was already done once at boot.`};
s.addEventListener('input',f);document.getElementById('zn').addEventListener('input',f);f()})();

// ---- home: per-card progress ----
(()=>{const cards=document.querySelectorAll('.journey a[data-g]');if(!cards.length)return;let seen=[];try{seen=JSON.parse(localStorage.getItem('seen')||'[]')}catch(e){}
cards.forEach(a=>{let g;try{g=JSON.parse(a.dataset.g)}catch(e){return}if(!g.length)return;const d=g.filter(k=>seen.includes(k)).length,st=a.querySelector('.jst');
const nx=g.find(k=>!seen.includes(k));if(nx)a.setAttribute('href',nx);
if(d===g.length){a.classList.add('jdone');st.innerHTML='✓ Finished'+(g.length>1?' · all '+g.length+' lessons':'')}
else if(d>0){a.classList.add('jpart');st.innerHTML='<i><b style="width:'+Math.round(100*d/g.length)+'%"></b></i>'+d+' of '+g.length+' done · continue →'}
else st.innerHTML='<i><b style="width:0"></b></i>Not started · '+g.length+' lesson'+(g.length>1?'s':'')})})();
// ===== round 9: Online chapter labs =====
// ---- email / SMTP ----
(()=>{const o=document.getElementById('smo');if(!o)return;const g=i=>document.getElementById(i);
const f=()=>{const fr=g('smf').value.trim(),to=g('smt').value.trim(),sub=g('sms').value,body=g('smb').value,st=+g('smstep').value;
const ok=/^[^@\s]+@[^@\s]+\.[^@\s]+$/;if(!ok.test(fr)||!ok.test(to)){o.textContent='Type two addresses of the form name@domain.com. The "@" separates the person from the computer (Tomlinson, 1971).';return}
const fd=fr.split('@')[1],td=to.split('@')[1],mx='mx1.'+td,id=Math.abs([...fr+to+sub].reduce((a,c)=>a*31+c.charCodeAt(0)|0,7)).toString(16).slice(0,8);
const dl=[['S','220 '+mx+' ESMTP ready'],['C','EHLO mail.'+fd],['S','250 '+mx+' Hello, pleased to meet you'],['C','MAIL FROM:<'+fr+'>'],['S','250 OK'],['C','RCPT TO:<'+to+'>'],['S','250 OK'],['C','DATA'],['S','354 Go ahead. End with a line holding only a dot.'],
['C','From: '+fr],['C','To: '+to],['C','Subject: '+sub],['C','Date: (the time you sent it)'],['C','Message-ID: <'+id+'@'+fd+'>'],['C',''],...body.split('\n').map(l=>['C',l]),['C','.'],['S','250 OK, queued as '+id],['C','QUIT'],['S','221 Bye']];
const lines=dl.map(([w,t])=>(w==='C'?'client → ':'server ← ')+t);
const T=['0. You press Send. Your mail program has the message and an address. Nothing has travelled yet.','1. Your mail program hands the message to YOUR provider\'s outgoing server (SMTP, usually port 587, after you log in). That server now has to find the other side. It asks the DNS (the internet\'s phone book) for the MX record of "'+td+'". The answer: the mail server for that domain is '+mx+'.','2. Your provider\'s server opens a connection to '+mx+' on port 25 and the two programs talk in plain text, line by line (below). Notice they are polite: HELLO, who is it from, who is it to, here is the data, goodbye.','3. The envelope: MAIL FROM and RCPT TO tell the receiving server who sent it and who it is for. These are separate from the From and To lines inside the letter, a bit like the address on an envelope versus "Dear Sam" on the paper.','4. DATA: the headers (From, To, Subject, Date, Message-ID) and the body follow, ended by a lone dot. The server answers 250 and takes responsibility for delivery. It adds its own "Received:" header, a stamp showing where the message has been.','5. Delivered. The message is now in the recipient\'s mailbox on '+mx+'. When they open their mail program, it fetches it with IMAP (or the older POP). You do not have to be online at the same time: mail is "store and forward".'];
const show=[0,0,2,8,lines.length-3,lines.length][st];
o.textContent=T[st]+'\n\n'+(st>=2?lines.slice(0,Math.max(show,1)).join('\n'):'(no conversation yet)')+(st===5?'\n\nIn the mailbox, a header was added:\nReceived: from mail.'+fd+' by '+mx+' with ESMTP id '+id+'; (time)':'')};
['smf','smt','sms','smb','smstep'].forEach(i=>g(i).addEventListener('input',f));f()})();

// ---- FSK modem ----
const FSK={bits:[],txt:'Hi'};
(()=>{const bt=document.getElementById('fskt');if(!bt)return;const g=i=>document.getElementById(i);
function frame(ch){const b=ch.charCodeAt(0)&127,a=[0];for(let i=0;i<8;i++)a.push((b>>i)&1);a.push(1);return a}
const enc=()=>{FSK.txt=(g('fskt').value||' ').slice(0,12);FSK.bits=[];[...FSK.txt].forEach(c=>FSK.bits.push(...frame(c)));g('fskc').max=Math.max(0,FSK.txt.length-1);if(+g('fskc').value>+g('fskc').max)g('fskc').value=g('fskc').max};
g('fskt').addEventListener('input',enc);enc();
g('fskp').onclick=()=>{try{const A=new (window.AudioContext||window.webkitAudioContext)(),o=A.createOscillator(),gn=A.createGain();gn.gain.value=.12;o.connect(gn);gn.connect(A.destination);const ans=g('fskm').value==='ans',m=ans?2225:1270,s=ans?2025:1070,T=1/300;let t0=A.currentTime+.05;o.frequency.setValueAtTime(m,t0-.01);FSK.bits.forEach((b,i)=>o.frequency.setValueAtTime(b?m:s,t0+i*T));o.start(t0-.01);o.stop(t0+FSK.bits.length*T+.05)}catch(e){g('fsko').textContent='Sound is not available in this browser.'}};
})();
sim('fsk',230,(x,dt)=>{if(!$('fskt'))return;const ans=$('fskm').value==='ans',m=ans?2225:1270,s=ans?2025:1070,ci=+$('fskc').value,ch=FSK.txt[ci]||' ',st=ci*10,nb=10,W=360,bw=(W-20)/nb;
const bits=FSK.bits.slice(st,st+10);const lab=['start',...Array.from({length:8},(_,i)=>'d'+i),'stop'];
// digital level trace
for(let i=0;i<nb;i++){const b=bits[i];box(x,10+i*bw,16,bw-1,20,b?C.e:C.h,.18);txt(x,String(b),10+i*bw+bw/2,31,C.ink,'center');txt(x,lab[i],10+i*bw+bw/2,12,C.mute,'center')}
// analog wave: 1 bit = 1/300 s. draw 4 px per ms scale: use phase continuity
const pts=[];let ph=0;const N=nb*60;for(let k=0;k<=N;k++){const bi=Math.min(nb-1,Math.floor(k/60)),f=bits[bi]?m:s;ph+=2*Math.PI*f*(1/300/60);pts.push([10+k*(W-20)/N,120-Math.sin(ph)*38])}
line(x,pts,C.acc,1.4);for(let i=0;i<=nb;i++)line(x,[[10+i*bw,44],[10+i*bw,196]],C.line,.5);
// decode by counting cycles per bit
let dec=[];for(let i=0;i<nb;i++){const cyc=(bits[i]?m:s)/300;dec.push(cyc>(m+s)/2/300?1:0)}
let ok=true;for(let i=0;i<nb;i++)if(dec[i]!==bits[i])ok=false;
let v=0;for(let i=0;i<8;i++)v|=dec[1+i]<<i;
txt(x,'time → each box is 1/300 of a second',180,208,C.mute,'center');txt(x,'1 = '+m+' Hz ('+(m/300).toFixed(1)+' cycles)    0 = '+s+' Hz ('+(s/300).toFixed(1)+' cycles)',180,222,C.mute,'center');
$('fsko').textContent=`Character "${ch}" is ASCII ${ch.charCodeAt(0)} = ${(ch.charCodeAt(0)&127).toString(2).padStart(8,'0')}.\nSent as 10 bits: a 0 start bit, then 8 data bits with the smallest first, then a 1 stop bit.\nReceiver counts the wiggles in each 1/300 s: more than ${((m+s)/2/300).toFixed(2)} cycles means 1, fewer means 0.\nDecoded: ${ok?'"'+String.fromCharCode(v)+'" (correct)':'error'}.\nSpeed: 300 bits/s ÷ 10 bits per character = 30 characters per second, about 5 words a second.`});

// ---- QAM / Shannon ----
sim('qam',250,(x,dt)=>{if(!$('qsz'))return;const M=+$('qsz').value,snrdB=+$('qsn').value,snr=Math.pow(10,snrdB/10),k=Math.round(Math.log2(M)),side=Math.sqrt(M),pts=[];
for(let i=0;i<side;i++)for(let j=0;j<side;j++)pts.push([2*i-(side-1),2*j-(side-1)]);
const Es=2*(M-1)/3,sg=Math.sqrt(Es/(2*snr)),sc=100/(side),cx=180,cy=118;
for(const[p,q]of pts){x.fillStyle=C.line;x.beginPath();x.arc(cx+p*sc,cy-q*sc,2.2,0,7);x.fill()}
// decision grid
x.strokeStyle=C.line;x.lineWidth=.4;for(let i=0;i<=side;i++){const v=(2*i-side)*sc;x.beginPath();x.moveTo(cx+v,cy-side*sc);x.lineTo(cx+v,cy+side*sc);x.stroke();x.beginPath();x.moveTo(cx-side*sc,cy+v);x.lineTo(cx+side*sc,cy+v);x.stroke()}
let err=0;const N=600;const gs=()=>{let u=0,v=0;while(!u)u=Math.random();v=Math.random();return Math.sqrt(-2*Math.log(u))*Math.cos(2*Math.PI*v)};
for(let n=0;n<N;n++){const[p,q]=pts[Math.floor(Math.random()*M)],a=p+gs()*sg,b=q+gs()*sg;const bad=Math.abs(a-p)>1||Math.abs(b-q)>1;if(bad)err++;x.fillStyle=bad?C.h:C.acc;x.globalAlpha=.7;x.fillRect(cx+a*sc-1,cy-b*sc-1,2,2)}x.globalAlpha=1;
const baud=+$('qbd').value;$('qbdv').textContent=baud;const ser=err/N,bps=baud*k,B=3100,cap=B*Math.log2(1+snr);
$('qso').textContent=`${M}-QAM: each symbol carries ${k} bits (${M} different tones to choose from).\nAt ${baud} symbols per second (baud) the data rate is ${baud} × ${k} = ${bps.toLocaleString('en-US')} bits per second.\nSignal-to-noise ratio ${snrdB} dB. Red dots are received symbols that landed in the wrong box: about ${(100*ser).toFixed(1)} of every 100 symbols are wrong.\nShannon's limit for a 3,100 Hz phone line at this noise: ${B} × log2(1 + ${snr.toFixed(0)}) = ${Math.round(cap).toLocaleString('en-US')} bits per second.\n`+(bps>cap?'You are asking for MORE than the limit allows, so errors pile up however clever the modem is.':ser>.05?'Under the limit, but this constellation is too crowded for this much noise. Real modems would pick fewer points.':'This works. Add more points, or more noise, and watch where it breaks.')});

// ---- Erlang busy-signal lab ----
(()=>{const m=document.getElementById('erm');if(!m)return;const g=i=>document.getElementById(i);
const f=()=>{const mem=+m.value*1000,lines=+g('erc').value*1000,flat=g('erf').checked,h=flat?23:7,fr=.0075;g('ermv').textContent=(+m.value).toLocaleString('en-US')+' thousand';g('ercv').textContent=(+g('erc').value).toLocaleString('en-US')+' thousand';
const A=mem*h*fr;let B=1;for(let n=1;n<=lines;n++)B=A*B/(n+A*B);
const tries=1/(1-B);g('erbar').style.width=(100*B).toFixed(1)+'%';
g('ero').textContent=`Members: ${mem.toLocaleString('en-US')}. Each uses the service ${h} hours a month (${flat?'flat monthly price: no reason to log off':'priced by the hour: people watch the clock'}).\nIf ${(fr*100).toFixed(2)}% of a month's use falls in the busiest hour (an assumption), the load in that hour is ${A.toLocaleString('en-US',{maximumFractionDigits:0})} lines busy on average.\nLines (modems) answering calls: ${lines.toLocaleString('en-US')}.\nChance a call at the busy hour gets a busy signal (Erlang B): ${(100*B).toFixed(1)}%.\nOn average you must dial ${tries.toFixed(1)} times to get through.\n`+(B>.1?'Many members now cannot get in. They redial, which adds even more load, and some quit.':B>.01?'Some busy signals at the peak. Annoying, but OK.':'Nearly everyone gets through.')};
[m,g('erc'),g('erf')].forEach(e=>e.addEventListener('input',f));f()})();

// ---- cut the cable ----
const CAB={N:{NYC:[48,70],LON:[170,48],LIS:[150,132],MRS:[222,100],BOM:[292,150],SIN:[322,222]},E:[['NYC','LON',6000],['NYC','LIS',5500],['LON','LIS',1600],['LON','MRS',1500],['LIS','MRS',1700],['MRS','BOM',7000],['BOM','SIN',4500],['MRS','SIN',12500]],cut:new Set()};
(()=>{const b=document.getElementById('cabb');if(!b)return;const nm={NYC:'New York',LON:'London',LIS:'Lisbon',MRS:'Marseille',BOM:'Mumbai',SIN:'Singapore'};
b.innerHTML=CAB.E.map((e,i)=>`<label style="display:inline-block;margin:3px 8px 3px 0"><input type="checkbox" data-i="${i}" checked> ${nm[e[0]]}–${nm[e[1]]}</label>`).join('');
b.addEventListener('input',e=>{const i=+e.target.dataset.i;if(e.target.checked)CAB.cut.delete(i);else CAB.cut.add(i)});
['cabs','cabd'].forEach(id=>{document.getElementById(id).innerHTML=Object.keys(nm).map(k=>`<option value="${k}">${nm[k]}</option>`).join('')});document.getElementById('cabd').value='SIN'})();
function cabRoute(s,d){const D={},P={},Q=new Set(Object.keys(CAB.N));Object.keys(CAB.N).forEach(k=>D[k]=1e9);D[s]=0;while(Q.size){let u=null;Q.forEach(k=>{if(u===null||D[k]<D[u])u=k});Q.delete(u);if(D[u]>=1e9)break;CAB.E.forEach((e,i)=>{if(CAB.cut.has(i))return;let v=e[0]===u?e[1]:e[1]===u?e[0]:null;if(v&&D[u]+e[2]<D[v]){D[v]=D[u]+e[2];P[v]=[u,i]}})}
if(D[d]>=1e9)return null;const path=[],ed=[];let c=d;while(c!==s){path.unshift(c);ed.push(P[c][1]);c=P[c][0]}path.unshift(s);return{km:D[d],path,ed}}
sim('cab',250,(x,dt)=>{if(!$('cabs'))return;const s=$('cabs').value,d=$('cabd').value,r=cabRoute(s,d),nm={NYC:'New York',LON:'London',LIS:'Lisbon',MRS:'Marseille',BOM:'Mumbai',SIN:'Singapore'};
box(x,0,0,360,250,C.e,.04);
CAB.E.forEach((e,i)=>{const a=CAB.N[e[0]],b=CAB.N[e[1]],cut=CAB.cut.has(i),on=r&&r.ed.includes(i);x.setLineDash(cut?[4,4]:[]);line(x,[a,b],cut?C.h:on?C.acc:C.mute,on?3:1.3);x.setLineDash([]);txt(x,(e[2]/1000).toFixed(1)+'k km',(a[0]+b[0])/2,(a[1]+b[1])/2-4,cut?C.h:C.mute,'center')});
Object.entries(CAB.N).forEach(([k,p])=>{x.beginPath();x.arc(p[0],p[1],5,0,7);x.fillStyle=k===s||k===d?C.acc:C.ink;x.fill();txt(x,nm[k],p[0],p[1]-9,C.ink,'center')});
if(r){const ms=r.km/200;$('cabo').textContent=`Route: ${r.path.map(k=>nm[k]).join(' → ')}\nCable length: about ${r.km.toLocaleString('en-US')} km.\nLight in glass travels about 200 km every millisecond (two-thirds of its speed in empty space), so one way takes at least ${ms.toFixed(0)} ms, and a round trip (ping) at least ${(2*ms).toFixed(0)} ms, before any delay in routers or amplifiers.`}else $('cabo').textContent=`No cable path from ${nm[s]} to ${nm[d]}. In real life, traffic would use other cables or satellite, and the internet would route around the cut, slower and more crowded.`});
// ===== round 10: Web chapter labs (DOM based) =====
const _g=i=>document.getElementById(i);
const _esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
// ---- ENQUIRE notebook ----
(()=>{const box=_g('enqb');if(!box)return;
const N={'CERN':{type:'Organization',text:'The European lab where Tim worked.',links:[['includes','Proton Synchrotron'],['includes','Computing division']]},
'Proton Synchrotron':{type:'Machine',text:'An accelerator that needed a control system.',links:[['is-part-of','CERN'],['described-in','Control system notes']]},
'Computing division':{type:'Group',text:'People who run the computers.',links:[['is-part-of','CERN'],['made','Control system notes']]},
'Control system notes':{type:'Document',text:'Notes about how the accelerator is controlled.',links:[['describes','Proton Synchrotron'],['made-by','Computing division']]},
'Tim':{type:'Person',text:'The author of this notebook.',links:[['works-in','Computing division'],['wrote','Control system notes']]}};
// make links two-way: each link also appears at the other end as the reverse
const R={};Object.keys(N).forEach(a=>N[a].links.forEach(([r,b])=>{(R[b]=R[b]||[]).push([r,a])}));
let cur='CERN';
const show=()=>{const n=N[cur];box.innerHTML='<p><b>Node:</b> '+_esc(cur)+' <span class="tag">'+n.type+'</span></p><p>'+_esc(n.text)+'</p><p><b>Links going out (typed):</b></p><ul>'+n.links.map(([r,b])=>'<li><i>'+r+'</i> → <button class="btn" data-n="'+_esc(b)+'">'+_esc(b)+'</button></li>').join('')+'</ul><p><b>Links coming in (found automatically, because links are two-way):</b></p><ul>'+((R[cur]||[]).map(([r,a])=>'<li><button class="btn" data-n="'+_esc(a)+'">'+_esc(a)+'</button> → <i>'+r+'</i> this node</li>').join('')||'<li>none yet</li>')+'</ul>'+'<p class="note">'+Object.keys(N).length+' nodes. In ENQUIRE you moved by typing a number to follow a link, much like this.</p>'};
box.addEventListener('click',e=>{const b=e.target.closest('button[data-n]');if(b&&N[b.dataset.n]){cur=b.dataset.n;show()}});
const sel=_g('enqs');Object.keys(N).forEach(k=>sel.add(new Option(k,k)));sel.onchange=()=>{cur=sel.value;show()};show()})();

// ---- URL parser ----
(()=>{const i=_g('urli');if(!i)return;const o=_g('urlo');
const f=()=>{let u;try{u=new URL(i.value.trim())}catch(e){o.innerHTML='<p>That is not a complete URL. Start with a scheme like <code>https://</code>.</p>';return}
const rows=[['scheme (protocol)',u.protocol.replace(':',''),'How to talk: https = HTTP inside an encrypted connection.'],['host',u.hostname,'Which computer. DNS turns this name into an IP address.'],['port',u.port||'(default: '+(u.protocol==='https:'?'443':u.protocol==='http:'?'80':'?')+')','Which door on that computer.'],['path',u.pathname,'Which document or program on the server.'],['query',u.search||'(none)','Extra questions for the server: key=value pairs.'],['fragment',u.hash||'(none)','A place inside the page. Never sent to the server.']];
const q=[...u.searchParams.entries()];
o.innerHTML='<table class="tbl"><tr><th>Part</th><th>Value</th><th>Meaning</th></tr>'+rows.map(r=>'<tr><td>'+r[0]+'</td><td><code>'+_esc(r[1])+'</code></td><td>'+r[2]+'</td></tr>').join('')+'</table>'+(q.length?'<p>Query pairs: '+q.map(([k,v])=>'<code>'+_esc(k)+'</code> = <code>'+_esc(v)+'</code>').join(', ')+'</p>':'')+'<p><b>The browser would send:</b></p><pre class="out" style="white-space:pre-wrap">GET '+_esc(u.pathname+u.search)+' HTTP/1.1\nHost: '+_esc(u.host)+'</pre>'};
i.addEventListener('input',f);f()})();

// ---- HTML playground ----
(()=>{const t=_g('htmlt');if(!t)return;const fr=_g('htmlf');
const f=()=>{fr.srcdoc='<!doctype html><meta charset="utf-8"><style>body{font:15px system-ui;padding:8px;color:#111;background:#fff}</style>'+t.value};
t.addEventListener('input',f);f()})();

// ---- toy server ----
(()=>{const s=_g('svp');if(!s)return;const o=_g('svo');
const FILES={'/':['index.html','text/html','<h1>Home</h1>'],'/about.html':['about.html','text/html','<h1>About</h1>'],'/logo.png':['logo.png','image/png','(binary bytes)'],'/style.css':['style.css','text/css','body{...}']};
const f=()=>{const raw=s.value.trim()||'/';const meth=_g('svm').value;let p=raw.split('?')[0],q=raw.includes('?')?raw.split('?')[1]:'';const steps=[];let code,body,ct;
steps.push('1. Request line arrives: '+meth+' '+raw+' HTTP/1.1');
if(p.includes('..')){steps.push('2. Path contains ".." (trying to climb out of the web folder). A safe server refuses.');code='403 Forbidden';ct='text/plain';body='Forbidden'}
else if(meth!=='GET'&&meth!=='HEAD'){steps.push('2. This server only knows GET and HEAD for static files.');code='405 Method Not Allowed';ct='text/plain';body='Method not allowed'}
else if(p==='/search'){steps.push('2. "/search" is not a file. The server runs a program (CGI) and passes it the query "'+q+'".');code='200 OK';ct='text/html';body='<p>Results for: '+_esc(decodeURIComponent(q.replace(/^q=/,'').replace(/\+/g,' ')))+'</p>'}
else if(p==='/old'){steps.push('2. "/old" has moved. The server tells the browser the new address.');code='301 Moved Permanently\nLocation: /about.html';ct='text/plain';body=''}
else if(FILES[p]){const F=FILES[p];steps.push('2. Map the path to a file in the web folder: www'+(p==='/'?'/index.html':p));steps.push('3. File found. Choose Content-Type from the extension: '+F[1]);code='200 OK';ct=F[1];body=meth==='HEAD'?'':F[2]}
else{steps.push('2. Map the path to www'+p+': no such file.');code='404 Not Found';ct='text/html';body='<h1>Not found</h1>'}
const resp='HTTP/1.1 '+code.split('\n')[0]+'\n'+(code.includes('\n')?code.split('\n').slice(1).join('\n')+'\n':'')+'Content-Type: '+ct+'\nContent-Length: '+body.length+'\nConnection: close\n\n'+body;
o.textContent=steps.join('\n')+'\n\nResponse sent back:\n'+resp};
s.addEventListener('input',f);_g('svm').addEventListener('input',f);document.querySelectorAll('[data-sv]').forEach(b=>b.onclick=()=>{s.value=b.dataset.sv;f()});f()})();

// ---- DOM tree ----
(()=>{const t=_g('domt');if(!t)return;const o=_g('domo');
const walk=(n,d)=>{let s='';if(n.nodeType===1){s+='  '.repeat(d)+'<'+n.tagName.toLowerCase()+'>'+(n.id?' #'+n.id:'')+'\n';n.childNodes.forEach(c=>s+=walk(c,d+1))}else if(n.nodeType===3&&n.textContent.trim()){s+='  '.repeat(d)+'"'+n.textContent.trim().slice(0,40)+'"\n'}return s};
const f=()=>{const d=new DOMParser().parseFromString(t.value,'text/html');let n=0,tags={};d.body.querySelectorAll('*').forEach(e=>{n++;tags[e.tagName.toLowerCase()]=1});const links=[...d.body.querySelectorAll('a[href]')].map(a=>a.getAttribute('href'));
o.textContent='DOM tree (what the browser builds after parsing):\n'+walk(d.documentElement,0)+'\n'+n+' elements in the body. Links to follow: '+(links.length?links.join(', '):'none')+'\nNote: the parser fixed missing <html>, <head> and <body> for you, and closes tags you forgot.'};
t.addEventListener('input',f);f()})();

// ---- PageRank ----
(()=>{const t=_g('prt');if(!t)return;const o=_g('pro'),dd=_g('prd');
const f=()=>{const d=+dd.value;_g('prdv').textContent=d.toFixed(2);const E=t.value.split(/\n|,/).map(l=>l.trim().split(/\s*>\s*/)).filter(a=>a.length===2&&a[0]&&a[1]);const nodes=[...new Set(E.flat())];if(!nodes.length){o.textContent='Write links as A>B, one per line.';return}
const N=nodes.length,out={};nodes.forEach(n=>out[n]=[]);E.forEach(([a,b])=>{if(!out[a].includes(b))out[a].push(b)});
let pr={};nodes.forEach(n=>pr[n]=1/N);const hist=[];
for(let it=0;it<60;it++){const nx={};nodes.forEach(n=>nx[n]=(1-d)/N);let dang=0;nodes.forEach(n=>{if(!out[n].length)dang+=pr[n]});nodes.forEach(n=>{out[n].forEach(m=>nx[m]+=d*pr[n]/out[n].length);nodes.forEach(m=>nx[m]+=d*dang/N)});pr=nx;if(it===0)hist.push(Object.assign({},pr))}
const rank=nodes.slice().sort((a,b)=>pr[b]-pr[a]),mx=pr[rank[0]];
o.innerHTML='<table class="tbl"><tr><th>Page</th><th>Rank</th><th>Links in</th><th></th></tr>'+rank.map(n=>'<tr><td>'+_esc(n)+'</td><td>'+pr[n].toFixed(3)+'</td><td>'+E.filter(e=>e[1]===n).length+'</td><td style="width:45%"><div style="height:10px;background:var(--acc,#e8a33d);width:'+(100*pr[n]/mx).toFixed(0)+'%"></div></td></tr>').join('')+'</table><p class="note">After 60 rounds the numbers have settled. They add up to 1. A page ranks high if many pages link to it, <i>especially</i> pages that are themselves ranked high. Try deleting the line "B>C" and see what changes.</p>'};
t.addEventListener('input',f);dd.addEventListener('input',f);f()})();

// ---- wiki markup ----
(()=>{const t=_g('wkt');if(!t)return;const o=_g('wko');const have=new Set(['Home','Apple','Cat','Web']);
const f=()=>{let h=_esc(t.value);h=h.replace(/'''(.+?)'''/g,'<b>$1</b>').replace(/''(.+?)''/g,'<i>$1</i>').replace(/^==\s*(.+?)\s*==$/gm,'<h3>$1</h3>').replace(/^\*\s*(.+)$/gm,'<li>$1</li>').replace(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g,(m,p,l)=>{const ok=have.has(p.trim());return '<span style="color:'+(ok?'var(--acc,#3b82f6)':'#e5484d')+';text-decoration:underline" title="'+(ok?'page exists':'page does not exist yet: click to create it')+'">'+(l||p)+'</span>'}).replace(/\n\n/g,'<br><br>');
const links=[...t.value.matchAll(/\[\[([^\]|]+)/g)].map(m=>m[1].trim());const miss=links.filter(l=>!have.has(l));
o.innerHTML='<div style="padding:8px;border:1px solid var(--line);border-radius:8px">'+h+'</div><p class="note">Existing pages in this tiny wiki: '+[...have].join(', ')+'. Blue = page exists. Red = does not exist yet; in a real wiki, clicking it opens an empty editor. '+(miss.length?'Missing now: '+[...new Set(miss)].join(', ')+'.':'')+'</p>'};
t.addEventListener('input',f);f()})();

// ---- full reload vs Ajax ----
(()=>{const b=_g('axb');if(!b)return;const o=_g('axo');let page=40,reload=0,ajax=0,n=0;
const f=()=>{o.textContent='Page with '+n+' comments. Size of the whole page: about '+page+' KB. One new comment is about 1 KB of data.\n\nOld way (submit the form and load a new page each time): '+reload+' KB sent so far.\nAjax way (send only the comment, update just that part): '+ajax+' KB sent so far.\n'+(n?'The Ajax way used '+Math.round(100*ajax/Math.max(reload,1))+'% of the old way, and the rest of the page (your scroll, a video, a half-typed message) stayed as it was.':'')};
_g('axa').onclick=()=>{n++;reload+=page+n*1;ajax+=1;f()};_g('axr').onclick=()=>{n=0;reload=0;ajax=0;f()};f()})();
