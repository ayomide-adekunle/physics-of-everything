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
function wirePath(L,shape){const P=[[40,60]];
 if(shape==='bend'){P.push([70,60],[70,22],[130,22],[130,60])}
 else if(shape==='twist'){const x0=70,w=70,lp=3,c=w/(2*Math.PI*lp),r=13;for(let k=0;k<=lp*24;k++){const a=k/24*2*Math.PI;P.push([x0+c*a-r*Math.sin(a),60-r*(1-Math.cos(a))])}}
 P.push([160,60]);const n=L-1;if(n>0){const x0=170,x1=300,dx=(x1-x0)/(2*n);for(let k=0;k<2*n;k++)P.push([x0+dx*(k+.5),k%2?60:34])}
 P.push([320,60]);return P}
function polyCum(P){const c=[0];for(let i=1;i<P.length;i++)c.push(c[i-1]+Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]));return c}
function polyAt(P,c,s){const T=c[c.length-1];s=((s%T)+T)%T;let i=1;while(i<c.length-1&&c[i]<s)i++;const f=(s-c[i-1])/((c[i]-c[i-1])||1),a=P[i-1],b=P[i],d=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return[a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f,(b[0]-a[0])/d,(b[1]-a[1])/d]}
let WS={on:false,ramp:0,I:0,b:0};
sim('wr',215,x=>{const L=num('wlen'),shape=document.getElementById('wshape').value;
const top=wirePath(L,shape),loop=top.concat([[320,170],[40,170],[40,60]]),cum=polyCum(loop),Lt=polyCum(top).pop(),Tot=cum[cum.length-1];
const lf=Lt/280,Rw=3*lf,Rb=1,Rbulb=10,I=9/(Rbulb+Rw+Rb),I0=9/14,age=wOn?t-wT0:0,ramp=wOn?1-Math.exp(-age*6):0;
const dropTop=I*Rw,vA=9,vB=9-dropTop,vC=vB-I*Rbulb,V=s=>{if(s<Lt)return vA-dropTop*s/Lt;if(s<Lt+25)return vB;if(s<Lt+85)return vB-I*Rbulb*(s-Lt-25)/60;if(s<Lt+110)return vC;if(s<Lt+390)return vC-I*Rb*(s-Lt-110)/280;return 0};
x.strokeStyle=C.mute;x.lineWidth=2.5;x.beginPath();loop.forEach((p,i)=>i?x.lineTo(p[0],p[1]):x.moveTo(p[0],p[1]));x.stroke();
// surface charges
if(ramp>.02){x.font='bold 11px system-ui';x.textAlign='center';for(let s=6;s<Lt+390;s+=17){if(s>Lt+25&&s<Lt+110)continue;const q=(V(s)-4.5)/4.5*ramp,[px,py,tx,ty]=polyAt(loop,cum,s);if(Math.abs(q)<.06)continue;x.globalAlpha=Math.min(1,.25+Math.abs(q));x.fillStyle=q>0?C.h:C.e;x.fillText(q>0?'+':'−',px-ty*9,py+tx*9+4)}x.globalAlpha=1;
for(let i=1;i<top.length-1;i++){const a=top[i-1],b=top[i],c2=top[i+1],u=[b[0]-a[0],b[1]-a[1]],v=[c2[0]-b[0],c2[1]-b[1]],cs=(u[0]*v[0]+u[1]*v[1])/((Math.hypot(...u)*Math.hypot(...v))||1);if(cs<.2&&Math.hypot(...u)>6&&Math.hypot(...v)>6){const q=(V(cum[i])-4.5)/4.5*ramp;x.globalAlpha=.9;x.fillStyle=C.h;x.fillText('+',b[0]-6,b[1]-8);x.fillText('+',b[0]+6,b[1]-8)}}x.globalAlpha=1}
// field arrows inside wire
if(ramp>.05){for(let s=20;s<Lt+390;s+=34){if(s>Lt+20&&s<Lt+115)continue;const E=s<Lt?dropTop/Lt:I*Rb/280,len=Math.min(24,Math.max(3,E*1800))*ramp,[px,py,tx,ty]=polyAt(loop,cum,s);arrow(x,px-tx*len/2,py-ty*len/2,px+tx*len/2,py+ty*len/2,C.acc,1.8)}}
// electrons
const nE=34,drift=wOn?Math.max(0,age-.15)*I*60:0;for(let i=0;i<nE;i++){const s=i/nE*Tot-drift,[px,py]=polyAt(loop,cum,s);if(px<64&&py>85&&py<150)continue;el(x,px,py,false,2.6)}
// battery
box(x,20,92,40,50,C.card);x.strokeStyle=C.ink;x.lineWidth=3;x.beginPath();x.moveTo(26,105);x.lineTo(54,105);x.stroke();x.lineWidth=5;x.beginPath();x.moveTo(33,120);x.lineTo(47,120);x.stroke();txt(x,'+',66,108,C.h);txt(x,'−',66,126,C.e);
// bulb
const b=wOn?Math.min(1,I*I*Rbulb/(I0*I0*Rbulb))*ramp:0;box(x,296,85,48,60,C.card);x.shadowColor=C.acc;x.shadowBlur=36*b;x.beginPath();x.arc(320,115,18,0,7);x.fillStyle=C.acc;x.globalAlpha=.12+.88*b;x.fill();x.globalAlpha=1;x.shadowBlur=0;x.strokeStyle=C.ink;x.lineWidth=2;x.beginPath();x.arc(320,115,18,0,7);x.stroke();
txt(x,'bulb',320,196,C.mute,'center');txt(x,'battery',40,196,C.mute,'center');
WS={on:wOn,ramp,I,b};const E=dropTop/Lt,E0=I0*3/280;
$('wo').textContent=!wOn?'Switch is open. The wire is neutral: no extra charges, no field, no current. Close the switch.':(ramp<.95?'Charges are settling onto the wire surface...\n':'')+`Wire length: ${lf.toFixed(1)}×  |  wire resistance ${Rw.toFixed(1)} Ω  |  current ${I.toFixed(2)} A\nBulb brightness: ${Math.round(100*b/Math.max(ramp,.01))}%  |  push on each electron in the wire: ${Math.round(100*E/E0)}% of the short straight wire`});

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
