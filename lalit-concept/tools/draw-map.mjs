// Draws the illustrated map and writes it into public/index.html between the
// MAP markers. Only needed if the drawing itself changes: node tools/draw-map.mjs
import fs from 'node:fs';import path from 'node:path';import {fileURLToPath} from 'node:url';
const here=path.dirname(fileURLToPath(import.meta.url));
let seed=20;const R=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296};
const rr=(a,b)=>a+(b-a)*R(),lerp=(a,b,t)=>a+(b-a)*t,cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),ss=(a,b,v)=>{v=cl((v-a)/(b-a));return v*v*(3-2*v)};
const H=(x,y)=>{let n=Math.sin(x*127.1+y*311.7)*43758.5453;return n-Math.floor(n)};
const N=(x,y)=>{const i=Math.floor(x),j=Math.floor(y),f=x-i,g=y-j,u=f*f*(3-2*f),v=g*g*(3-2*g);return lerp(lerp(H(i,j),H(i+1,j),u),lerp(H(i,j+1),H(i+1,j+1),u),v)};
const F=(x,y)=>N(x,y)*.55+N(x*2.1+9,y*2.1)*.28+N(x*4.3,y*4.3+5)*.17;
const n1=v=>{const s=(Math.round(v*10)/10).toString();return s.replace(/^(-?)0\./,'$1.')};
const P=(x,y)=>n1(x)+' '+n1(y);
const q1=v=>Math.round(v*10)/10;
const line=p=>{let x=q1(p[0][0]),y=q1(p[0][1]),d='M'+P(x,y)+'l';d+=p.slice(1).map(q=>{const X=q1(q[0]),Y=q1(q[1]),o=P(X-x,Y-y);x=X;y=Y;return o}).join(' ');return d.replace(/ -/g,'-')};
// smooth curve through points
function cr(pts,closed=false,step=10){const o=[],n=pts.length,g=i=>closed?pts[(i+n)%n]:pts[cl(i,0,n-1)];
 for(let i=0;i<(closed?n:n-1);i++){const a=g(i-1),b=g(i),c=g(i+1),d=g(i+2),k=Math.max(3,Math.round(Math.hypot(c[0]-b[0],c[1]-b[1])/step));
  for(let s=0;s<k;s++){const t=s/k,t2=t*t,t3=t2*t;o.push([0,1].map(m=>.5*(2*b[m]+(c[m]-a[m])*t+(2*a[m]-5*b[m]+4*c[m]-d[m])*t2+(3*b[m]-a[m]-3*c[m]+d[m])*t3)))}}
 if(!closed)o.push(pts[n-1]);return o}
const smooth=(pts,closed)=>{ // cubic bezier output, compact
 const n=pts.length,g=i=>closed?pts[(i+n)%n]:pts[cl(i,0,n-1)];let X=q1(pts[0][0]),Y=q1(pts[0][1]),d='M'+P(X,Y);const w=(x,y)=>P(x-X,y-Y);
 for(let i=0;i<(closed?n:n-1);i++){const a=g(i-1),b=g(i),c=g(i+1),e=g(i+2),cx=q1(c[0]),cy=q1(c[1]);d+='c'+w(b[0]+(c[0]-a[0])/6,b[1]+(c[1]-a[1])/6)+' '+w(c[0]-(e[0]-b[0])/6,c[1]-(e[1]-b[1])/6)+' '+w(cx,cy);X=cx;Y=cy}return d.replace(/ -/g,'-')+(closed?'z':'')};
const inside=(p,x,y)=>{let c=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const a=p[i],b=p[j];if((a[1]>y)!==(b[1]>y)&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])c=!c}return c};
const near=(p,x,y,r)=>p.some(q=>(q[0]-x)**2+(q[1]-y)**2<r*r);

/* ---------- ground ---------- */
const shore=x=>1300+34*Math.sin((x-500)/520)-46*ss(1500,2150,x)+12*Math.sin(x/140)+40*ss(700,350,x);
const veg=x=>shore(x)-128+16*Math.sin(x/90+1)+9*Math.sin(x/37)+34*ss(1700,2050,x);
const ribbon=(c,w)=>{const L=[],Q=[];c.forEach((p,i)=>{const a=c[Math.max(0,i-1)],b=c[Math.min(c.length-1,i+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1,nx=-(b[1]-a[1])/l,ny=(b[0]-a[0])/l,h=w(i/(c.length-1))/2;L.push([p[0]+nx*h,p[1]+ny*h]);Q.push([p[0]-nx*h,p[1]-ny*h])});return{L,Q,poly:[...L,...Q.reverse()]}};
const rc=cr([[1610,420],[1690,510],[1822,590],[1885,700],[1990,800],[2092,930],[2120,1080],[2105,1210],[2130,1330]],false,16);
const rw=t=>lerp(20,190,ss(.05,.62,t))-66*ss(.72,.95,t)+10*Math.sin(t*15);
const river=ribbon(rc,rw);
const cc=cr([[610,560],[690,600],[640,668],[560,700],[552,790],[500,860],[520,940],[455,1030],[420,1120],[395,1190],[430,1290]],false,16);
const creek=ribbon(cc,t=>(lerp(12,32,ss(0,.7,t))+5*Math.sin(t*20))*ss(-.01,.12,t));
const fair=[
 [[770,985],[860,935],[1010,945],[1110,925],[1230,962],[1240,1030],[1120,1062],[960,1048],[830,1066],[765,1040]],
 [[1300,960],[1420,940],[1560,960],[1690,1000],[1800,1050],[1900,1080],[1880,1128],[1740,1118],[1590,1082],[1440,1068],[1310,1040]],
 [[1610,700],[1690,680],[1770,760],[1840,860],[1900,960],[1870,1010],[1770,960],[1690,880],[1620,800]],
 [[960,520],[1040,492],[1120,520],[1140,580],[1080,612],[980,600]],
 [[1330,500],[1450,486],[1560,520],[1610,590],[1560,622],[1430,596],[1340,560]]];
const fairP=fair.map(f=>cr(f,true,14));
const greens=[[830,1005,34,17],[1170,985,36,18],[1822,1086,36,17],[1385,1005,38,19],[1690,735,30,16],[1075,545,28,14],[1545,575,30,15]];
const bunkers=[[900,975,18,7],[1105,1030,22,8],[1450,1040,24,9],[1445,975,16,6],[1760,1062,20,8],[1748,785,17,7],[1015,570,15,6],[1490,545,17,7],[1640,1035,18,7]];
const roads=[cr([[600,496],[690,474],[860,476],[1060,470],[1190,480],[1228,512],[1242,550],[1232,590]]),cr([[905,908],[1060,914],[1262,908],[1440,922],[1592,908]]),cr([[1232,640],[1040,668],[880,650],[760,700],[740,800],[745,905]]),cr([[1262,905],[1258,980],[1278,1060],[1262,1120],[1270,1180]]),cr([[1560,905],[1600,960],[1580,1020],[1620,1100],[1640,1160]])];
const pools=[cr([[1300,838],[1338,812],[1385,826],[1428,818],[1452,848],[1430,888],[1378,880],[1350,902],[1308,888],[1290,862]],true,8),cr([[1150,560],[1182,548],[1206,562],[1196,590],[1160,592]],true,8),cr([[1262,556],[1296,546],[1318,566],[1300,592],[1266,588]],true,8)];

/* ---------- hills: stacked profiles, engraved ---------- */
let hills='';
const HX0=330,HX1=2330;
for(let i=0;i<40;i++){const u=i/39,base=lerp(236,486,Math.pow(u,1.15)),pts=[];
 const amp=lerp(195,34,Math.pow(u,.8)),x0=HX0+60*H(i,3)+150*Math.pow(1-u,1.4),x1=HX1-80*H(i,7)-170*Math.pow(1-u,1.4);
 for(let x=x0;x<=x1;x+=14){const e=ss(x0-10,x0+240,x)*ss(x1+10,x1-240,x);
  const peak=.72*Math.exp(-(((x-760-u*60)/170)**2))+.5*Math.exp(-(((x-1090)/120)**2))+.86*Math.exp(-(((x-1400+u*90)/190)**2))+.66*Math.exp(-(((x-1890)/190)**2))+.3;
  const ridge=1-Math.abs(2*F(x/210+3,u*4.2)-1);const h=amp*e*peak*(ridge*.95+.25*F(x/60,u*9));pts.push([x,base-h,h])}
 const main=line(pts);
 hills+=`<path class="hf" d="${main}"/>`;
 // shade falling slopes
 let sh='';for(let k=1;k<pts.length-1;k++){const s=pts[k+1][1]-pts[k-1][1];if(s>5.5&&pts[k][2]>9){const m=cl(s*.9,4,17);for(const o of[0,7])if(H(k+o,i)>.16){const y=lerp(pts[k][1],pts[k+1][1],o/14);sh+=`M${P(pts[k][0]+o,y+1)}l${P(m*.35,m)}`}}}
 if(sh)hills+=`<path class="hs" d="${sh}"/>`}

/* ---------- objects, painted back to front ---------- */
const obj=[];
const add=(y,s)=>obj.push({y,s});
const hits=[];
function roof(x,y,w,d,h){const t=y-h-d*.62,b=y-h,rise=Math.min(w,d)*.24,o=4;const A=[x-o,b+2],B=[x+w+o,b+2],C=[x+w+o,t],D=[x-o,t];let s='';
 let r1,r2;const dv=b-t;
 if(w>dv*1.15){const m=Math.min(w*.42,dv*.55);r1=[x+m,(t+b)/2-rise];r2=[x+w-m,(t+b)/2-rise];
  s+=`<path class="r2" d="M${P(...D)}L${P(...r1)}L${P(...r2)}L${P(...C)}z"/><path class="r1" d="M${P(...A)}L${P(...r1)}L${P(...r2)}L${P(...B)}z"/><path class="r3" d="M${P(...B)}L${P(...r2)}L${P(...C)}z"/><path class="r2" d="M${P(...A)}L${P(...r1)}L${P(...D)}z"/>`;
  let q='';for(let k=x+m;k<=x+w-m;k+=6)q+=`M${P(k,r1[1])}L${P(k,b+2)}`;for(let k=1;k<4;k++){q+=`M${P(lerp(x-o,x+m,k/4),b+2)}L${P(lerp(x-o,x+m,k/4)+ (m+o)*(1-k/4)*.0,lerp(b+2,r1[1],k/4))}`;q+=`M${P(lerp(B[0],r2[0],k/4),b+2)}V${n1(lerp(b+2,r2[1],k/4))}`}
  s+=`<path class="fine" d="${q}"/>`}
 else{const m=w*.42;r1=[x+w/2,t+m-rise];r2=[x+w/2,b-m-rise*.4];
  s+=`<path class="r2" d="M${P(...D)}L${P(...r1)}L${P(...r2)}L${P(...A)}z"/><path class="r3" d="M${P(...C)}L${P(...r1)}L${P(...r2)}L${P(...B)}z"/><path class="r2" d="M${P(...D)}L${P(...r1)}L${P(...C)}z"/><path class="r1" d="M${P(...A)}L${P(...r2)}L${P(...B)}z"/>`;
  let q='';for(let k=r1[1]+6;k<r2[1];k+=7)q+=`M${P(r1[0],k)}L${P(x-o,k+m*.7)}M${P(r1[0],k)}L${P(x+w+o,k+m*.7)}`;s+=`<path class="fine" d="${q}"/>`}
 return s}
function block(x,y,w,d,h=27,cls=''){hits.push([x-12,y-h-d*.62-10,x+w+12,y+10]);
 let s=`<path class="sh" d="M${P(x+w,y)}l12 -5V${n1(y-d*.62)}H${n1(x+w)}z"/><path class="wall" d="M${P(x,y)}V${n1(y-h)}H${n1(x+w)}V${n1(y)}z"/>`;
 const n=Math.max(2,Math.round(w/12)),g=w/n;let a='',u='';
 for(let i=0;i<n;i++){const c=x+g*(i+.5),r=g*.29;a+=`M${P(c-r,y)}v-6a${n1(r)} ${n1(r)} 0 0 1 ${n1(2*r)} 0v6z`;u+=`M${P(c-r*.8,y-h*.52)}v-7h${n1(r*1.6)}v7`}
 u+=`M${P(x,y-h*.5)}H${n1(x+w)}`;for(let k=x+2;k<x+w;k+=3)u+=`M${P(k,y-h*.5)}v3`;
 s+=`<path class="arch" d="${a}"/><path class="fine" d="${u}"/>`+roof(x,y,w,d,h);return cls?`<g class="${cls}">${s}</g>`:s}
const B=(x,y,w,d,c)=>add(y,block(x,y,w,d,27,c));
// main building, wings toward the sea (as on the hotel's own aerial)
B(898,792,74,130,'hot');B(884,880,102,100,'hot');B(904,716,282,58,'hot');B(1120,806,66,120,'hot');B(1078,882,128,84,'hot');
B(1262,726,190,120);B(1440,700,120,46);B(1286,792,160,50);B(1492,770,72,150,'hot');B(1474,882,112,112,'hot');
// arrival rotunda
{const x=1232,y=652;hits.push([x-66,y-80,x+66,y+8]);let s='';s+=`<path class="wall" d="M${P(x-52,y-6)}v-26a52 15 0 0 1 104 0v26a52 13 0 0 1 -104 0z"/>`;let a='';for(let i=0;i<9;i++){const t=(i+.5)/9*Math.PI,cx=x-Math.cos(t)*51,cy=y-6+Math.sin(t)*13,w=4.2*Math.sin(t)+1;a+=`M${P(cx-w,cy)}v-13a${n1(w)} ${n1(w)} 0 0 1 ${n1(2*w)} 0v13z`}
 s+=`<path class="arch" d="${a}"/><path class="r1" d="M${P(x-60,y-31)}C${P(x-46,y-60)} ${P(x-20,y-70)} ${P(x,y-72)}C${P(x+20,y-70)} ${P(x+46,y-60)} ${P(x+60,y-31)}A60 17 0 0 1 ${P(x-60,y-31)}z"/>`;let q='';for(let i=1;i<12;i++){const t=i/12*Math.PI;q+=`M${P(x,y-72)}Q${P(x-Math.cos(t)*46,y-60+Math.sin(t)*8)} ${P(x-Math.cos(t)*60,y-31+Math.sin(t)*17)}`}
 s+=`<path class="fine" d="${q}"/><path class="ink" d="M${P(x-7,y-71)}v-7h14v7M${P(x,y-78)}v-10"/>`;add(y,s)}
// eight villas, each with its own pool
[[640,762],[704,752],[766,770],[628,828],[690,822],[752,836],[664,890],[726,900]].forEach(([x,y])=>{hits.push([x-8,y-52,x+58,y+30]);add(y+1,`<g class="villa">${block(x,y,44,34,20)}<path class="water" d="M${P(x+8,y+9)}h26q6 0 4 6q-2 7 -10 7h-20q-8 0 -6 -7q1 -6 6 -6z"/></g>`)});
// gazebo bar and footbridge on the pool
{const x=1392,y=862;let s=`<path class="deck" d="M${P(1440,838)}q-26 -16 -46 12l6 6q18 -24 38 -10z"/>`;s+=`<path class="wall" d="M${P(x-20,y)}v-12h40v12a20 6 0 0 1 -40 0z"/><path class="ink" d="M${P(x-20,y)}v-12m10 14v-14m10 16v-16m10 14v-14m10 12v-12"/><path class="r1" d="M${P(x-28,y-10)}L${P(x-9,y-25)}h18L${P(x+28,y-10)}A28 6 0 0 1 ${P(x-28,y-10)}z"/><path class="r2" d="M${P(x-9,y-25)}v-4h18v4zM${P(x-13,y-28)}L${P(x,y-37)}L${P(x+13,y-28)}z"/><path class="fine" d="M${P(x-20,y-7)}L${P(x-6,y-25)}M${P(x-8,y-5)}L${P(x-2,y-25)}M${P(x+8,y-5)}L${P(x+2,y-25)}M${P(x+20,y-7)}L${P(x+6,y-25)}"/>`;add(904,s)}
// courtyard parterres and clipped hedges
const court=(x,y,w,h,nx,ny)=>{hits.push([x-6,y-h-6,x+w+6,y+6]);let s=`<path class="lawn" d="M${P(x,y)}h${w}v${-h}h${-w}z"/>`;const gx=w/nx,gy=h/ny;let q='';for(let i=0;i<nx;i++)for(let j=0;j<ny;j++)q+=`M${P(x+gx*i+4,y-gy*j-3)}h${n1(gx-8)}v${n1(6-gy)}h${n1(8-gx)}z`;s+=`<path class="hedge" d="${q}"/>`;let b='';for(let i=0;i<=nx;i++)for(let j=0;j<=ny;j++)b+=`M${P(x+gx*i-3.4,y-gy*j)}a3.4 3.4 0 1 1 6.8 0z`;s+=`<path class="tree" d="${b}"/>`;add(y-h+1,s)};
court(996,862,72,128,2,4);court(1198,884,46,120,1,4);
{const x=1032,y=800;add(y+60,`<ellipse class="pool" cx="${x}" cy="${y}" rx="15" ry="8"/><path class="ink" d="M${P(x,y)}v-11M${P(x,y-11)}q-6 1 -7 7M${P(x,y-11)}q6 1 7 7"/>`)}
// parasols
const parasol=(x,y,s=1)=>`<path class="paper" d="M${P(x-9*s,y-9*s)}Q${P(x,y-19*s)} ${P(x+9*s,y-9*s)}z"/><path class="ink" d="M${P(x,y-14*s)}V${n1(y)}M${P(x-3*s,y-9*s)}L${P(x,y-14*s)}L${P(x+3*s,y-9*s)}"/>`;
const lounger=(x,y)=>`<path class="paper" d="M${P(x,y)}l11 -3l5 -6l3 1l-5 8l-11 4z"/>`;
[[1284,832],[1276,858],[1284,888],[1330,914],[1372,906],[1420,908],[1456,890]].forEach(p=>add(p[1]+40,parasol(...p,.8)));
// tennis courts
[[1606,836],[1606,876]].forEach(([x,y])=>{hits.push([x-8,y-34,x+70,y+8]);add(y,`<path class="court" d="M${P(x,y)}l6 -26h50l8 26z"/><path class="fine" d="M${P(x+3,y-13)}h58M${P(x+10,y)}l5 -26M${P(x+54,y)}l-5 -26M${P(x+32,y-5)}V${n1(y-21)}"/>`)});
// temple in the hills
{const x=770,y=522;hits.push([x-62,y-70,x+62,y+42]);add(y,`<path class="wall" d="M${P(x-24,y)}v-18h48v18z"/><path class="arch" d="M${P(x-5,y)}v-9a5 5 0 0 1 10 0v9z"/><path class="r1" d="M${P(x-32,y-16)}L${P(x-14,y-28)}h28L${P(x+32,y-16)}z"/><path class="wall" d="M${P(x-12,y-28)}v-9h24v9z"/><path class="r1" d="M${P(x-20,y-35)}L${P(x,y-52)}L${P(x+20,y-35)}z"/><path class="ink" d="M${P(x,y-52)}v-7"/>`)}
// golfers and cart
const man=(x,y)=>`<path class="ink" d="M${P(x-2,y)}l2 -7l2 7M${P(x,y-7)}v-6M${P(x,y-11)}l4 5l-1 6"/><circle class="solid" cx="${n1(x)}" cy="${n1(y-15)}" r="2"/>`;
const pin=(x,y)=>`<path class="ink" d="M${P(x,y)}v-24"/><path class="solid" d="M${P(x,y-24)}l11 3.5l-11 3.5z"/>`;
greens.forEach(g=>add(g[1]+1,pin(g[0]+6,g[1])));
add(1008,man(1362,1010)+man(1374,1003)+`<path class="paper" d="M${P(1318,1024)}v-9h7l3 -11h16l1 11h6v9z"/><path class="ink" d="M1328 1004h18M1332 1015h12"/><circle class="solid" cx="1325" cy="1025" r="3.4"/><circle class="solid" cx="1345" cy="1025" r="3.4"/>`);
add(990,man(1186,992)+man(1156,990));
/* ---------- beach things ---------- */
const cabana=(x,y,k=1)=>`<path class="paper" d="M${P(x-15*k,y)}v${n1(-20*k)}h${n1(30*k)}v${n1(20*k)}"/><path class="ink" d="M${P(x-15*k,y)}v${n1(-20*k)}M${P(x+15*k,y)}v${n1(-20*k)}M${P(x-15*k,y-19*k)}q${P(10*k,3*k)} ${P(2*k,15*k)}M${P(x+15*k,y-19*k)}q${P(-10*k,3*k)} ${P(-2*k,15*k)}"/><path class="thatch" d="M${P(x-23*k,y-17*k)}Q${P(x-9*k,y-24*k)} ${P(x,y-36*k)}Q${P(x+9*k,y-24*k)} ${P(x+23*k,y-17*k)}l${P(-4*k,2*k)}l${P(-4*k,-2*k)}l${P(-5*k,3*k)}l${P(-5*k,-3*k)}l${P(-5*k,3*k)}l${P(-5*k,-3*k)}l${P(-5*k,3*k)}l${P(-5*k,-3*k)}l${P(-4*k,2*k)}z"/><path class="fine" d="M${P(x,y-35*k)}l${P(-14*k,17*k)}M${P(x,y-35*k)}l${P(-5*k,18*k)}M${P(x,y-35*k)}l${P(5*k,18*k)}M${P(x,y-35*k)}l${P(14*k,17*k)}"/>`;
const sh0=(x,o=0)=>shore(x)-o;
[[812,62],[868,44],[930,58]].forEach(([x,o],i)=>add(sh0(x,o),cabana(x,sh0(x,o),i==1?1.35:1)+(i==1?`<path class="paper" d="M${P(x-10,sh0(x,o)+2)}v-6h20v6z"/>`:'')));
// beach shack
{const x=1090,y=sh0(1090,84);let s=`<path class="wall" d="M${P(x,y)}v-20h92v20z"/>`;let q='';for(let k=0;k<=92;k+=11.5)q+=`M${P(x+k,y)}v-20`;s+=`<path class="ink" d="${q}M${P(x,y-7)}h92"/><path class="thatch" d="M${P(x-10,y-15)}L${P(x+10,y-38)}h72L${P(x+102,y-15)}l-5 3l-5 -3l-6 3l-6 -3l-6 3l-6 -3l-6 3l-6 -3l-6 3l-6 -3l-6 3l-6 -3l-6 3l-6 -3l-6 3l-6 -3l-6 3l-6 -3l-6 3z"/>`;q='';for(let k=4;k<92;k+=5)q+=`M${P(lerp(x+12,x+80,k/92),y-37)}L${P(x-6+k*1.1,y-16)}`;s+=`<path class="fine" d="${q}"/>`;add(y,s)}
for(let x=1330;x<1660;x+=54){const y=sh0(x,56+8*H(x,1));add(y,parasol(x,y,1.25)+lounger(x+7,y+3)+lounger(x-25,y+4))}
// people on the sand
[[1010,40],[1022,42],[1215,30],[1290,24],[1560,20],[1572,22],[1690,46],[1712,38],[1960,40]].forEach(([x,o])=>add(sh0(x,o),man(x,sh0(x,o))));
[[1118,8],[1140,10],[1164,8]].forEach(([dx,o])=>add(sh0(1120,60),`<path class="paper" d="M${P(dx-6,sh0(1120,58+o))}h12v-3h-12z"/><path class="ink" d="M${P(dx,sh0(1120,58+o))}v6"/>`));
// celebration: canopy, aisle, chairs facing the sea
{const x=1840,y=sh0(1840,26);let s=`<path class="ink" d="M${P(x-20,y)}v-38M${P(x+20,y)}v-38M${P(x-14,y-7)}v-36M${P(x+14,y-7)}v-36"/><path class="paper" d="M${P(x-24,y-37)}q24 -16 48 0q-7 6 -12 0q-6 6 -12 0q-6 6 -12 0q-6 6 -12 0z"/><path class="ink" d="M${P(x-20,y-36)}q8 12 2 24M${P(x+20,y-36)}q-8 12 -2 24"/>`;let q='';for(let r=0;r<4;r++)for(let c=0;c<4;c++)for(const m of[-1,1]){const cx=x+m*(11+c*9+r*1.2),cy=y-50-r*11;q+=`M${P(cx-2.5,cy)}v-4h5v4M${P(cx-2.5,cy-4)}v-5h5v5`}
 s=`<path class="paper" d="M${P(x-7,y-94)}h14l3 92h-20z"/><path class="ink" d="${q}"/>`+s;add(y,s);
 let l='';for(let k=0;k<3;k++){const a=x-86+k*62,b=y-104+k*2;l+=`M${P(a,b)}q31 14 62 2`}add(y-1,`<path class="ink" d="M${P(x-86,y-78)}v-30M${P(x+100,y-74)}v-28${l}"/>`+[...Array(12)].map((_,i)=>`<circle class="paper" cx="${n1(x-80+i*15.6)}" cy="${n1(y-97+4*Math.sin(i*1.6))}" r="2.2"/>`).join(''))}

/* ---------- trees ---------- */
const onRoad=(x,y)=>roads.some(r=>near(r,x,y,15));
const free=(x,y)=>{if(hits.some(h=>x>h[0]&&x<h[2]&&y>h[1]&&y<h[3]+4))return false;if(onRoad(x,y))return false;
 if(near(rc,x,y,8)||inside(river.poly,x,y)||inside(river.poly,x,y-10)||inside(river.poly,x+11,y)||inside(river.poly,x-11,y)||inside(creek.poly,x,y)||near(cc,x,y,20))return false;
 if(fairP.some(f=>inside(f,x,y)||inside(f,x,y-16)||inside(f,x+8,y-8)||inside(f,x-8,y-8)))return false;
 if(pools.some(p=>inside(p,x,y)||near(p,x,y,16)))return false;if(x>1270&&x<1475&&y>800&&y<930)return false;return true};
const placed=[];const tryT=(x,y,min)=>{if(!free(x,y))return;for(const p of placed)if(Math.abs(p[0]-x)<min&&Math.abs(p[1]-y)*1.5<min&&Math.hypot(p[0]-x,(p[1]-y)*1.5)<min)return;placed.push([x,y,min])};
for(let i=0;i<60000;i++){const x=rr(330,2400),y=rr(446,1240);const v=veg(x);
 let lim=v+4;if(x>2180)lim=shore(x)+10;if(y>lim)continue;
 const edge=ss(330,560,x)*ss(2400,2230,x);if(H(Math.round(x*3),Math.round(y*3))>edge*1.05)continue;
 const belt=y>v-74,wood=x<640||x>2140||y<575;
 if(!belt&&!wood&&N(x/90,y/70)<.37)continue;
 if(x>560&&x<900&&y>690&&y<930&&R()>.35)continue;
 tryT(x,y,belt?25:y<520?22:wood?27:26)}
const cloud=(x,y,s)=>{const a=s*rr(.85,1.15)*(y<505?.72:1),j=()=>rr(-.8,.8);return[`M${P(x-7*a,y-3)}c${P(-5*a,-1)} ${P(-5*a,-8*a+j())} ${P(-1*a,-9*a)}c${P(-1*a,-7*a)} ${P(7*a,-9*a+j())} ${P(9*a,-4*a)}c${P(6*a,-2*a)} ${P(8*a,5*a)} ${P(4*a,8*a)}c${P(2*a,5*a)} ${P(-4*a,6*a)} ${P(-6*a,5*a)}z`,`M${P(x+4*a,y-13*a)}q${P(4*a,4*a)} ${P(1*a,9*a)}M${P(x+1*a,y-10*a)}q${P(3*a,3*a)} ${P(1*a,6*a)}M${P(x,y-2)}v4`]};
const fir=(x,y,s)=>{s*=y<505?.72:1;const h=30*s*rr(.85,1.2),w=8.5*s;return[`M${P(x,y-h)}q${P(w*.2,h*.2)} ${P(w*.75,h*.34)}l${P(-w*.2,0)}q${P(w*.2,h*.16)} ${P(w*.55,h*.28)}l${P(-w*.25,0)}q${P(w*.1,h*.12)} ${P(w*.3,h*.2)}q${P(-w*1.15,h*.09)} ${P(-w*2.3,0)}q${P(w*.2,-h*.08)} ${P(w*.3,-h*.2)}l${P(-w*.25,0)}q${P(w*.35,-h*.12)} ${P(w*.55,-h*.28)}l${P(-w*.2,0)}q${P(w*.55,-h*.14)} ${P(w*.75,-h*.34)}z`,`M${P(x+w*.25,y-h*.62)}l${P(w*.3,h*.1)}M${P(x+w*.2,y-h*.42)}l${P(w*.5,h*.14)}M${P(x+w*.05,y-h*.3)}l${P(w*.4,h*.1)}M${P(x,y-h*.17)}V${n1(y+1)}`]};
const palm=(x,y,s)=>{s*=y<505?.72:1;const h=30*s*rr(.85,1.2),l=rr(-6,6),cx=x+l,cy=y-h;let d=`M${P(x,y)}q${P(l*.1,-h*.6)} ${P(l,-h)}`;for(const[a,b]of[[-13,3],[-10,-5],[-3,-9],[5,-8],[11,-3],[13,5],[-8,9],[8,9]]){const e=q1(b*s+rr(0,2)),f=q1(a*s);d+=`q${P(f*.55,b*s-5*s)} ${P(f,e)}m${P(-f,-e)}`}return d.replace(/ -/g,'-')};
const rows={};placed.forEach(([x,y])=>{const k=Math.round(y/18);(rows[k]??={y:k*18,c:'',l:'',p:''});const r=rows[k];const belt=y>veg(x)-80&&x<2150;const u=R();
 if(belt?u<.72:u<.1){const[a,b]=fir(x,y,belt?1.05:.9);r.c+=a;r.l+=b}else if(belt?u<.9:u<.55){r.p+=palm(x,y,.95)}else{const[a,b]=cloud(x,y,1.05);r.c+=a;r.l+=b}});
Object.values(rows).forEach(r=>add(r.y,(r.c?`<path class="tree" d="${r.c}"/><path class="fine" d="${r.l}"/>`:'')+(r.p?`<path class="palm" d="${r.p}"/>`:'')));
let tuft='';for(let i=0;i<900;i++){const x=rr(470,2300),y=rr(520,1150);if(y<veg(x)-10&&free(x,y))tuft+=`M${P(x,y)}l-2-5m4 5v-6m3 6l2-4`}
obj.sort((a,b)=>a.y-b.y);

/* ---------- water ---------- */
let sea='';
for(let k=0;k<30;k++){const off=16+k*9+k*k*.42;let seg=[],d='',fd=k/30;const hw=1075*Math.sqrt(Math.max(0,1-Math.pow(off/445,2.4))),x0=1370-hw+70*H(k,1),x1=1370+hw-70*H(k,2);if(x1-x0<200)continue;
 for(let x=x0;x<=x1;x+=22){const y=shore(cl(x,360,2200))+off+(4+k*.35)*Math.sin(x/(46+k*2.4)+k*1.7)+5*N(x/50,k);const gap=N(x/70+k*3.1,k*1.3)<(.2+fd*.34);
  if(gap){if(seg.length>2)d+=smooth(seg);seg=[]}else seg.push([x,y])}
 if(seg.length>2)d+=smooth(seg);sea+=`<path class="${k<3?'surf':'wave'}" d="${d}"/>`}
const foamL=(a,b)=>{const f=[];for(let x=a;x<=b;x+=17)f.push([x,shore(x)+4*Math.sin(x/19)]);return smooth(f)};const bank=(p,c)=>smooth(p.filter((q,i)=>(i%2==0)&&q[1]<shore(q[0])-2));
let rl='';for(let q=-.4;q<.45;q+=.115){let seg=[];const m=rc.length;rc.forEach((p,i)=>{const a=rc[Math.max(0,i-1)],b=rc[Math.min(m-1,i+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1,w=rw(i/(m-1));const x=p[0]-(b[1]-a[1])/l*w*q,y=p[1]+(b[0]-a[0])/l*w*q;if(N(i/3.2+q*37,q*50)<.36||w*.115<4){if(seg.length>1)rl+=smooth(seg);seg=[]}else seg.push([x,y])});if(seg.length>1)rl+=smooth(seg)}
const bar=(x,y,l,w,a)=>{const c=Math.cos(a),s=Math.sin(a);return smooth([[-1,0],[-.4,-.8],[.35,-1],[1,-.1],[.4,.8],[-.5,.9]].map(([u,v])=>[x+u*l*c-v*w*s,y+u*l*s+v*w*c]),true)};
const bars=[[1965,790,46,12,.8],[2070,905,52,14,1],[2010,872,30,8,.9],[2132,1030,46,11,1.45]].map(b=>`<path class="bar" d="${bar(...b)}"/>`).join('');
const boat=(x,y,k=1)=>`<path class="paper" d="M${P(x-22*k,y-6*k)}q${P(22*k,9*k)} ${P(46*k,-1*k)}q${P(-5*k,11*k)} ${P(-13*k,12*k)}h${n1(-20*k)}q${P(-9*k,-3*k)} ${P(-13*k,-11*k)}z"/><path class="ink" d="M${P(x-14*k,y+1*k)}h${n1(30*k)}"/>`;
const mouth=[];
// washes
const sand=[];for(let x=436;x<=2052;x+=24)sand.push([x,veg(x)-14]);const sandB=[];for(let x=2052;x>=436;x-=24)sandB.push([x,shore(x)+2]);
const seaW=[];for(let x=330;x<=2410;x+=60)seaW.push([x,shore(cl(x,360,2210))]);
const seaE=[];for(let x=2418;x>=322;x-=38){const u=(x-1370)/1062;seaE.push([x,1290+430*Math.pow(Math.max(0,1-Math.pow(Math.abs(u),2.6)),.5)+26*(F(x/90,4)-.5)+14*Math.sin(x/61)])}
const land=[[470,640],[430,800],[380,960],[360,1130],[388,1200]];const landT=[];for(let x=2075;x>=400;x-=60)landT.push([x,veg(x)-6]);
const landW=[[560,520],[900,476],[1300,470],[1660,474],[2050,500],[2270,620],[2370,820],[2390,1050],[2340,1240],[2215,1262],[2140,1200],...landT.reverse().reverse(),[372,1120],[400,960],[450,780],[480,630]];
const stip=()=>{let d='';for(let i=0;i<520;i++){const x=rr(400,2060),a=veg(x)+4,b=shore(x)-6;d+=`M${P(x,lerp(a,b,R()))}h.1`}return d};
let mow='';fairP.forEach((f,i)=>{const xs=f.map(p=>p[0]),x0=Math.min(...xs),x1=Math.max(...xs);for(let x=x0+12;x<x1;x+=15){let seg=[];for(let y=480;y<1140;y+=5){const sx=x+(y-800)*.12;if(inside(f,sx,y))seg.push([sx,y]);else if(seg.length){if(seg.length>2)mow+='M'+P(...seg[0])+'L'+P(...seg.at(-1));seg=[]}}}});
/* ---------- the walk ---------- */
const stops=[[1232,656],[1120,372],[2002,842],[935,888],[1418,1003],[1350,905],[868,sh0(868,40)],[1500,sh0(1500,30)],[1840,sh0(1840,20)]];
const via=[[[1300,540],[1240,440]],[[1420,420],[1720,500],[1850,680]],[[1800,900],[1610,930],[1250,940],[1000,930]],[[1060,985],[1250,1050]],[[1405,950]],[[1262,960],[1180,1100],[1010,1180]],[[1000,sh0(1000,24)],[1240,sh0(1240,16)]],[[1660,sh0(1660,34)]]];
const ctrl=[stops[0]],idx=[0];via.forEach((v,i)=>{ctrl.push(...v,stops[i+1]);idx.push(ctrl.length-1)});
const walk=cr(ctrl,false,12);let L=0;const lens=[0];for(let i=1;i<walk.length;i++){L+=Math.hypot(walk[i][0]-walk[i-1][0],walk[i][1]-walk[i-1][1]);lens.push(L)}
const at=stops.map(s=>{let b=0,m=1e9;walk.forEach((p,i)=>{const d=Math.hypot(p[0]-s[0],p[1]-s[1]);if(d<m){m=d;b=i}});return lens[b]/L});
const wd=line(walk);
const birds=[[1560,250],[1600,236],[1632,262],[640,330],[668,318],[1180,1520],[1214,1508]].map(([x,y])=>`M${P(x-9,y-3)}q5 -5 9 2q5 -7 10 -3`).join('');
const svg=`<svg id="world" viewBox="300 40 2120 1720" preserveAspectRatio="xMidYMid meet" role="img" aria-labelledby="mapt mapd"><title id="mapt">Illustrated map of the resort, not to scale</title><desc id="mapd">Seen from the sea looking inland. The Sahyadri hills run along the top, the Talpone River curves down the right side to its mouth, the two-storey resort and its golf course sit in the middle, and Raj Baga Beach and the Arabian Sea lie along the bottom.</desc><g id="cam">
<path class="w-land" d="${smooth(landW,true)}"/><path class="wf" d="${line(creek.poly)}z"/><path class="wf" d="${line(river.poly)}z"/><path class="w-sea" d="${smooth(seaW)+'L'+smooth(seaE).slice(1)}z"/><path class="w-sand" d="${line([...sand,...sandB])}z"/>
<g class="hills">${hills}</g>
<path class="wb" d="${bank(river.L)+bank(river.Q.slice().reverse())+bank(creek.L)+bank(creek.Q.slice().reverse())}"/><path class="flow" d="${rl}"/>${bars}<path class="tuft" d="${tuft}"/>
<path class="stip" d="${stip()}"/><path class="foam" d="${foamL(330,400)+foamL(445,2056)+foamL(2196,2380)}"/>${sea}
${fair.map(f=>`<path class="fair" d="${smooth(f,true)}"/>`).join('')}<path class="mow" d="${mow}"/>
${roads.map(r=>{const e=r.filter((_,i)=>i%4==0||i==r.length-1);return`<path class="road0" d="${smooth(e)}"/><path class="road1" d="${smooth(e)}"/>`}).join('')}
${greens.map(g=>`<ellipse class="green" cx="${g[0]}" cy="${g[1]}" rx="${g[2]}" ry="${g[3]}"/>`).join('')}${bunkers.map(b=>`<path class="bunk" d="${bar(b[0],b[1],b[2],b[3],rr(-.2,.2))}"/>`).join('')}
${(d=>`<path class="deck0" d="${d}"/><path class="deck1" d="${d}"/>`)(smooth(pools[0].filter((_,i)=>i%2==0),true))}${pools.map(p=>`<path class="pool" d="${smooth(p.filter((_,i)=>i%2==0),true)}"/>`).join('')}<path class="flow" d="M1312 852q12 -6 24 0t24 0M1322 876q10 -5 20 0t20 0M1405 836q10 -5 20 0"/>
<g class="things">${obj.map(o=>o.s).join('\n')}</g>
${boat(1880,sh0(1880,-150),1.1)}${boat(2094,1150,.8)}${boat(690,sh0(690,-190),1)}
<path class="paper" d="M1290 1392a30 30 0 0 1 60 0q-7 7 -15 0q-7 7 -15 0q-7 7 -15 0q-8 7 -15 0z"/><path class="ink" d="M1290 1392l28 42M1305 1392l13 42M1335 1392l-15 42M1350 1392l-30 42M1319 1434v8l-3 8M1319 1442l4 8M1319 1440l150 62M1320 1362v30"/>${boat(1488,1508,.8)}
<path class="ink" d="${birds}"/>
<path id="lr" fill="none" d="${smooth(rc.filter((_,i)=>i%6==0).map(p=>[p[0]+4,p[1]+6]))}"/><path id="ls" fill="none" d="M820 1585Q1300 1640 1840 1570"/><path id="lb" fill="none" d="M${P(560,sh0(560,36))}Q${P(650,sh0(650,30))} ${P(790,sh0(790,30))}"/>
<text class="lt big" ><textPath href="#ls" startOffset="50%" text-anchor="middle">Arabian Sea</textPath></text>
<text class="lt riv"><textPath href="#lr" startOffset="77%" text-anchor="middle">Talpone River</textPath></text>
<text class="lt mid" x="1130" y="100" text-anchor="middle">Sahyadri range</text>
<text class="lt sm" text-anchor="middle"><textPath href="#lb" startOffset="50%">Raj Baga Beach</textPath></text>
<text class="lt xs" x="770" y="546" text-anchor="middle">Temple, nearby</text>
<g class="north" transform="translate(470 1470)"><path class="ink" d="M46 0H-40M-40 0l16 -7M-40 0l16 7M0 -20V20"/><circle class="ink" r="13"/><text class="lt" x="-62" y="10" text-anchor="middle">N</text></g>
<path class="walk0" d="${wd}"/><path class="walk1" d="${wd}"/><path class="walk2" id="walk" d="${wd}" pathLength="1"/>
</g></svg>`.replace(/\n+/g,'\n');
const f=path.join(here,'../public/index.html');let h=fs.readFileSync(f,'utf8');
h=h.replace(/<!--MAP-->[\s\S]*?<!--\/MAP-->/,()=>`<!--MAP-->${svg}<!--/MAP-->`);
h=h.replace(/data-stops='[^']*'/,`data-stops='${JSON.stringify(stops.map((s,i)=>[Math.round(s[0]),Math.round(s[1]),+at[i].toFixed(4)]))}'`);
fs.writeFileSync(f,h);console.log('map',(svg.length/1024).toFixed(0)+'KB','trees',placed.length,'objects',obj.length,at);
