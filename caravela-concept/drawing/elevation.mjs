// Draws the elevation and writes it into public/index.html between <!--svg:NAME--> markers.
// Only needed when the drawing itself changes: node drawing/elevation.mjs
import fs from 'node:fs';import path from 'node:path';import {fileURLToPath} from 'node:url';
const FILE=path.join(path.dirname(fileURLToPath(import.meta.url)),'../public/index.html');
const T=190,G=660,H=840;
let seed=7;const rnd=()=>{seed=(seed*16807)%2147483647;return (seed-1)/2147483646};
const R=(a,b)=>a+(b-a)*rnd();const n=v=>+(+v).toFixed(1);const r5=v=>Math.round(v);
const p=(d,c,x='')=>`<path class="${c}" d="${d}"${x}/>`;
const D=(d,c='l')=>`<path class="${c} d" pathLength="1" d="${d}"/>`;
const rect=(x,y,w,h,c)=>p(`M${n(x)} ${n(y)}h${n(w)}v${n(h)}h${n(-w)}z`,c);
const ln=(x1,y1,x2,y2,c='h')=>p(`M${n(x1)} ${n(y1)}L${n(x2)} ${n(y2)}`,c);
const g=(s,a='')=>`<g ${a}>${[].concat(s).join('')}</g>`;

/* pointed arch standing on y, width w, total height h */
function arch(x,y,w,h,k=.72){const r=Math.min(w*k,h*.9),s=y-h+r,c=x+w/2,a=y-h;
  return `M${n(x)} ${n(y)}V${n(s)}C${n(x)} ${n(s-r*.55)} ${n(c-w*.2)} ${n(a+r*.2)} ${n(c)} ${n(a)}C${n(c+w*.2)} ${n(a+r*.2)} ${n(x+w)} ${n(s-r*.55)} ${n(x+w)} ${n(s)}V${n(y)}`}
/* window: reveal, opening, tracery */
function win(x,y,w,h,o='t2',bars=true){const s=[p(arch(x-3,y,w+6,h+5)+'z','f'),p(arch(x,y,w,h)+'z',o+' l')];
  if(bars){s.push(ln(x+w/2,y,x+w/2,y-h+2,'hp'),ln(x,y-h*.52,x+w,y-h*.52,'hp'))}return s.join('')}

/* ---------- trees ---------- */
function frond(a0,L,droop,wid){let a=a0,x=0,y=0,m='M0 0',lf='';const N=15,st=L/N;
  for(let i=1;i<=N;i++){const t=i/N;a+=Math.cos(a)*droop*(.35+t*1.5);x+=Math.cos(a)*st;y+=Math.sin(a)*st;m+=`L${n(x)} ${n(y)}`;
    if(i>1){const len=wid*Math.sin(Math.PI*Math.min(1,.16+t*.8))*(.85+.3*rnd());
      for(const s of [-1,1]){const b=a+s*(1.02-.42*t);let dx=Math.cos(b)*len,dy=Math.sin(b)*len+len*.24;lf+=`M${n(x)} ${n(y)}l${n(dx)} ${n(dy)}`;
        if(i<N){const x2=x+Math.cos(a)*st*.5,y2=y+Math.sin(a)*st*.5;lf+=`M${n(x2)} ${n(y2)}l${n(dx*.93)} ${n(dy*.97)}`}}}}
  return [m,lf]}
function crown(k){const N=[14,13,15,13,14][k],wind=[0,.10,-.08,.05,-.12][k];let back='',lf='',rb='';
  for(let i=0;i<N;i++){const t=i/(N-1);const a=(-212+244*t+R(-7,7))*Math.PI/180+wind;const up=Math.sin(-a);
    const [m,l]=frond(a,R(98,126)*(up>.6?.8:1),R(.10,.15),R(21,29));rb+=m;lf+=l}
  for(const a of [104,76,140,40]){const [m,l]=frond((a+R(-8,8))*Math.PI/180,R(44,62),.05,13);back+=m+l}
  let nuts='';for(const [cx,cy] of [[-7,8],[5,10],[-1,15],[11,5]])nuts+=`<circle class="f" cx="${cx}" cy="${cy}" r="5"/>`;
  return p(back,'lfh')+p(lf,'lf')+p(rb,'rb')+nuts}
const CROWNS=5;
/* a pine of the kind seen by the golf wing */
function pine(){let s=ln(0,0,0,430,'rb');for(let i=0;i<17;i++){const y=14+i*19,w=10+i*4.1;for(const k of [-1,1]){let d=`M0 ${n(y)}Q${n(k*w*.6)} ${n(y+7)} ${n(k*w)} ${n(y-6)}`;s+=p(d,'l');let f='';for(let j=2;j<9;j++){const q=j/9;const x=k*w*q,yy=y+(-6)*q+6*Math.sin(q*Math.PI);f+=`M${n(x)} ${n(yy)}l${n(k*3)} -8M${n(x)} ${n(yy)}l${n(k*4)} 5`}s+=p(f,'lf')}}return s}
/* broad canopy: overlapping leaf clumps */
function canopy(){let s=p('M0 330C1 280 0 240 0 90M0 262C-8 210 -46 190 -78 118M0 244C10 196 52 176 84 112M-22 196C-30 170 -34 140 -40 90M22 188C34 160 38 130 42 80','br');
  const cl=[[-86,104,44],[90,98,46],[-44,66,52],[46,58,54],[0,34,50],[0,92,48],[-110,130,28],[116,128,28]];
  for(const [cx,cy,r] of cl){let d='';const N=11;for(let i=0;i<=N;i++){const a=i/N*Math.PI*2-1.6;const x=cx+Math.cos(a)*r,y=cy+Math.sin(a)*r*.68;d+=i?`A${n(r*.3)} ${n(r*.3)} 0 0 1 ${n(x)} ${n(y)}`:`M${n(x)} ${n(y)}`}s+=p(d+'z','ft');
    let f='';for(let i=0;i<34;i++){const a=R(0,6.28),q=Math.sqrt(rnd())*.86;const x=cx+Math.cos(a)*r*q,y=cy+Math.sin(a)*r*.62*q;f+=`M${n(x)} ${n(y)}q${n(R(2,5))} -6 ${n(R(7,10))} ${n(R(-3,1))}`}s+=p(f,'lf')}return s}
function defs(){let s='';for(let i=0;i<CROWNS;i++)s+=`<g id="c${i}">${crown(i)}</g>`;s+=`<g id="pine">${pine()}</g><g id="canopy">${canopy()}</g>`;
  s+=`<g id="agave">${(()=>{let q='';for(let i=0;i<13;i++){const a=(-170+160*i/12)*Math.PI/180,L=R(24,32);const x=Math.cos(a)*L,y=Math.sin(a)*L;q+=`M-2.5 0Q${n(x*.5-2)} ${n(y*.55)} ${n(x)} ${n(y)}Q${n(x*.5+3)} ${n(y*.45)} 3 0z`}return p(q,'f')})()}</g>`;
  s+=`<g id="fern">${(()=>{let q='';for(let i=0;i<9;i++){const a=(-168+156*i/8)*Math.PI/180;const [m,l]=frond(a,R(30,42),.09,9);q+=m+l}return p(q,'lf')})()}</g>`;
  s+=`<pattern id="tile" width="9" height="7.5" patternUnits="userSpaceOnUse"><path class="tp" d="M0 1.5q4.5 6 9 0M4.5 0v0"/></pattern>`;
  s+=`<pattern id="agg" width="13" height="13" patternUnits="userSpaceOnUse"><path class="ap" d="M2 3l2 1M8 2l1.500 1.500M5 8l2-1M11 9l1.500 1M2 11l1.500-1M10 5.500l1 0"/></pattern>`;
  s+=`<pattern id="azu" width="26" height="26" patternUnits="userSpaceOnUse"><path class="zp" d="M0 0h26v26H0zM13 1Q15 11 25 13Q15 15 13 25Q11 15 1 13Q11 11 13 1zM0 0q5 1 5 5M26 0q-5 1-5 5M0 26q5-1 5-5M26 26q-5-1-5-5"/></pattern>`;
  // photo windows
  const clip=(id,parts)=>`<clipPath id="${id}" clipPathUnits="objectBoundingBox"><path d="${parts}"/></clipPath>`;
  const A=(x,w,sp)=>`M${x} 1V${sp}C${x} ${+(sp*.45).toFixed(3)} ${+(x+w*.3).toFixed(4)} ${+(sp*.2).toFixed(3)} ${+(x+w/2).toFixed(4)} 0C${+(x+w*.7).toFixed(4)} ${+(sp*.2).toFixed(3)} ${+(x+w).toFixed(4)} ${+(sp*.45).toFixed(3)} ${+(x+w).toFixed(4)} ${sp}V1z`;
  s+=clip('k1',A(0,1,.47))+clip('k3',[0,1,2].map(i=>A(+(i*.3483).toFixed(4),.3034,.42)).join(''))+clip('k4',[0,1,2,3].map(i=>A(+(i*.2588).toFixed(4),.2236,.42)).join(''));
  const bx=(x,w,h,o)=>{const l=x-o,r=x+w+o,W2=r-l,c=(l+r)/2,t=-o*1.15,sp=FR.sp*h;const f=v=>n(t+(sp-t)*v);
    return `M${n(l)} ${h}V${n(sp)}C${n(l)} ${f(.45)} ${n(l+W2*.3)} ${f(.2)} ${n(c)} ${n(t)}C${n(l+W2*.7)} ${f(.2)} ${n(r)} ${f(.45)} ${n(r)} ${n(sp)}V${h}`};
  const FR={sp:.47};
  const single=(id,w,h)=>{const c=w/2,sp=.47*h;s+=`<symbol id="${id}" viewBox="0 0 ${w} ${h}" overflow="visible">${p(bx(0,w,h,16)+'z','f')}${p(bx(0,w,h,7),'l')}`
    +[-1,1].map(k=>{const x=k<0?-20:w+2;return rect(x,sp,18,h-sp,'agf l')+rect(x-4,sp-4,26,9,'f')+rect(x-4,h-13,26,13,'f')}).join('')
    +p(`M${c-7} -8L${c-9} -30L${c} -42L${c+9} -30L${c+7} -8z`,'f')+'</symbol>'};
  const loggia=(id,w,h,N,st,bw)=>{FR.sp=.42;const top=-26,ov=22,sp=.42*h;let q=rect(-ov,top,w+ov*2,h-top,'f');
    q+=p(`M${-ov-20} ${top-6}L${10} ${top-46}H${w-10}L${w+ov+20} ${top-6}z`,'r')+p(`M${-ov-20} ${top-6}L${10} ${top-46}H${w-10}L${w+ov+20} ${top-6}z`,'rt2')+p(`M${-ov-20} ${top-6}L${10} ${top-46}H${w-10}L${w+ov+20} ${top-6}`,'l')+rect(-ov-24,top-7,w+ov*2+48,7,'f');
    let br='';for(let x=-ov+4;x<w+ov-6;x+=15)br+=`M${n(x)} ${top}h6v5h-6z`;q+=p(br,'s');
    for(let i=0;i<N;i++)q+=p(bx(i*st*w,bw*w,h,6),'l');
    for(let i=0;i<=N;i++){const c=i===0?-ov/2:i===N?w+ov/2:i*st*w-(st-bw)*w/2;const pw=(st-bw)*w-14;q+=rect(c-pw/2,sp,pw,h-sp,'agf l')+rect(c-pw/2-3,sp-4,pw+6,8,'f')+rect(c-pw/2-3,h-12,pw+6,12,'f');
      if(i&&i<N){const y=h*.09,r=h*.034;q+=p(`M${n(c)} ${n(y-2*r)}a${n(r)} ${n(r)} 0 0 1 ${n(r)} ${n(r)}a${n(r)} ${n(r)} 0 0 1 0 ${n(2*r)}a${n(r)} ${n(r)} 0 0 1 ${n(-2*r)} 0a${n(r)} ${n(r)} 0 0 1 0 ${n(-2*r)}a${n(r)} ${n(r)} 0 0 1 ${n(r)} ${n(-r)}z`,'s')}}
    s+=`<symbol id="${id}" viewBox="0 0 ${w} ${n(h)}" overflow="visible">${q}</symbol>`};
  single('fr1',250,367.6);single('fr2',372,418);loggia('fr3',620,344.3,3,.3483,.3034);loggia('fr4',640,291,4,.2588,.2236);
  return s}
const root=(x,y)=>{let d='';for(let i=0;i<7;i++){const a=(18+24*i+R(-8,8))*Math.PI/180,L=R(26,50);d+=`M${n(x+Math.cos(a)*4)} ${y}q${n(Math.cos(a)*L*.7)} ${n(Math.sin(a)*L*.25)} ${n(Math.cos(a)*L)} ${n(Math.sin(a)*L)}`}return p(d,'rt')}
let ci=0;
function palm(x,cy,o={}){cy=Math.max(cy,112);const gy=o.g??G,s=o.s??R(.92,1.08),lean=o.lean??R(-26,26),far=o.far;const h=gy-cy,bx=x+lean;const w=far?4:5.5;
  const at=(t)=>{const mx=x-lean*.35;const q=(a,b,c)=>(1-t)*(1-t)*a+2*(1-t)*t*b+t*t*c;return [q(x,mx,bx),q(cy,cy+h*.55,gy)]};
  let L='',Rr='',ring='';const N=14;for(let i=0;i<=N;i++){const t=i/N,[px,py]=at(t),k=w*(.55+.5*t+(t>.93?.35:0));L+=(i?'L':'M')+n(px-k)+' '+n(py);Rr=`L${n(px+k)} ${n(py)}`+Rr}
  const M=Math.round(h/13);for(let i=1;i<M;i++){const [px,py]=at(i/M),k=w*(.55+.5*i/M);ring+=`M${n(px-k)} ${n(py)}q${n(k)} 3 ${n(2*k)} 0`}
  const c=(ci++)%CROWNS;const flip=rnd()>.5?-1:1;
  return g([p(L+Rr+'z',far?'t2':'f'),far?'':p(ring,'h'),`<use href="#c${c}" transform="translate(${n(x)} ${n(cy)}) scale(${n(s*flip*10)/10} ${n(s*10)/10})"/>`,(far||o.noroot)?'':root(bx,gy+1)],`class="${far?'far':'pm'}"`)}
const canopyAt=(x,top,s=1,c='pm',gy=G)=>g(`<use href="#canopy" transform="translate(${x} ${top}) scale(${s} ${((gy-top)/330).toFixed(3)})"/>`,`class="${c}"`);
const pineAt=(x,top,gy=G)=>g(`<use href="#pine" transform="translate(${x} ${top}) scale(1 ${((gy-top)/430).toFixed(3)})"/>`,'class="pm"');
const U=(id,x,y,s=1)=>`<use href="#${id}" transform="translate(${n(x)} ${n(y)}) scale(${s})"/>`;

/* ---------- parts ---------- */
function roof(cx,eave,hw,top,ht,extra=''){const d=`M${n(cx-hw)} ${eave}L${n(cx-ht)} ${top}H${n(cx+ht)}L${n(cx+hw)} ${eave}z`;
  return p(d,'r')+p(d,'rt2')+extra+D(`M${n(cx-hw)} ${eave}L${n(cx-ht)} ${top}H${n(cx+ht)}L${n(cx+hw)} ${eave}`,'l')+rect(cx-hw-4,eave,hw*2+8,5,'f')}
function bal(x1,x2,y,h=24){let d='';const N=Math.max(2,Math.round((x2-x1)/9)),s=(x2-x1)/N;for(let i=0;i<N;i++){const x=x1+s*(i+.5);d+=`M${n(x-1.4)} ${n(y-h+4)}c-3 ${n(h*.35)} -3 ${n(h*.4)} 0 ${n(h-7)}h2.800c3 -${n(h*.25)} 3 -${n(h*.45)} 0 -${n(h-7)}z`}
  return p(d,'fh')+rect(x1,y-h,x2-x1,4,'f')+rect(x1,y-3,x2-x1,3,'f')}
function person(x,y,o={}){const s=o.s||1,f=o.f||1;const dress=o.dress;const b=dress?'M-4 -35c-3 4 -4 9 -2.500 14l-6 21h16l-6 -21c1.500 -5 .5 -10 -2 -14z':'M-5 -35c-2 6 -2 12 -1 17l-2 18h4l3 -16l4 16h4l-2.500 -18c1 -6 1 -12 -1 -17z';
  return `<g transform="translate(${n(x)} ${n(y)}) scale(${s*f} ${s})">${p(b,'s')}<circle class="s" cx="0" cy="-41" r="4.300"/>${p('M4 -33l5 11l-1 7M-4.500 -33l-4 12l3 6','arm')}${o.hat?p('M-8 -43.500h16M-4.500 -44q4.500 -5 9 0z','s arm'):''}</g>`}
const chair=(x,y,f=1)=>`<g transform="translate(${x} ${y}) scale(${f} 1)">${p('M0 0V-26M0 -12H12V0','arm')}</g>`;
const table=(x,y)=>chair(x-26,y)+chair(x+26,y,-1)+p(`M${x-13} ${y-19}h26M${x} ${y-19}v19M${x-7} ${y}h14`,'arm');
const lounger=(x,y,f=1)=>`<g transform="translate(${x} ${y}) scale(${f} 1)">${p('M0 -10H36L52 -26M4 -10V0M32 -10V0M3 -13H35L50 -28','arm')}</g>`;
function parasol(x,y,h=70,w=34){let d=`M${x-w} ${y-h+18}Q${x-w*.6} ${y-h-4} ${x} ${y-h-6}Q${x+w*.6} ${y-h-4} ${x+w} ${y-h+18}`;for(let i=0;i<4;i++)d+=`q${-w/4} 5 ${-w/2} 0`;return ln(x,y,x,y-h-12,'l')+p(d+'z','ft l')+ln(x,y-h-6,x-w*.5,y-h+19,'h')+ln(x,y-h-6,x+w*.5,y-h+19,'h')}
/* the white crown on the atrium roof: plinth with three arches, four-arched vault above */
function lantern(cx,base,w,glass=false){const h=w*.34,b=w*.5,s=[];
  s.push(rect(cx-b*1.18,base-5,b*2.36,7,'f'));
  s.push(p(`M${n(cx-b)} ${base-5}V${n(base-h)}H${n(cx+b)}V${base-5}z`,'f'));
  // little corner buttresses
  for(const k of [-1,1])s.push(p(`M${n(cx+k*b*1.16)} ${base-5}C${n(cx+k*b*1.14)} ${n(base-h*.62)} ${n(cx+k*b*1.04)} ${n(base-h*.9)} ${n(cx+k*b*.98)} ${n(base-h)}V${base-5}z`,'f'));
  const aw=w*.22;for(const k of [-1,0,1])s.push(p(arch(cx+k*w*.3-aw/2,base-5,aw,h*.74)+'z','s'));
  s.push(rect(cx-b*1.02,base-h-4,b*2.04,5,'f'));
  const y0=base-h-4,vh=w*.62,vw=w*.42,ap=y0-vh;
  // side gables seen almost edge on, flaring out
  for(const k of [-1,1])s.push(p(`M${n(cx+k*vw)} ${n(y0)}C${n(cx+k*vw*1.06)} ${n(y0-vh*.42)} ${n(cx+k*vw*1.11)} ${n(y0-vh*.72)} ${n(cx+k*vw*1.13)} ${n(ap+vh*.07)}C${n(cx+k*vw*.9)} ${n(ap+vh*.13)} ${n(cx+k*vw*.4)} ${n(ap+vh*.12)} ${n(cx)} ${n(ap+vh*.03)}V${n(y0)}z`,'f'),p(`M${n(cx+k*vw*1.13)} ${n(ap+vh*.07)}C${n(cx+k*vw*1.02)} ${n(ap+vh*.42)} ${n(cx+k*vw*.96)} ${n(y0-vh*.3)} ${n(cx+k*vw)} ${n(y0)}`,'h'));
  s.push(D(arch(cx-vw,y0,vw*2,vh,.95)+'z','f'));
  const iw=vw*1.42,ih=vh*.76;s.push(p(arch(cx-iw/2,y0,iw,ih,.9)+'z',glass?'t1 l':'s'));
  let d='';for(let i=1;i<5;i++){const x=cx-iw/2+iw*i/5;const q=Math.abs(i/5-.5)*2;d+=`M${n(x)} ${n(y0)}V${n(y0-ih*(1-q*.62)*.95)}`}d+=`M${n(cx-iw/2)} ${n(y0-ih*.3)}h${n(iw)}`;s.push(p(d,glass?'h':'hp'));
  return s.join('')}
const ground=(W,d)=>p(d||`M-1 ${G}H${W+1}V${H}H-1z`,'s');
function strata(x1,x2,y1=G+26,y2=H-76){let d='';for(let i=0;i<(x2-x1)/30;i++){const x=R(x1,x2),y=R(y1,y2);d+=`M${r5(x)} ${r5(y)}h${r5(R(4,16))}`}return p(d,'st')}

/* ---------- 1 portico ---------- */
function portico(){const W=1600,cx=1090,s=[];
  for(const [x,y] of [[770,150],[905,116],[1180,140],[1350,112],[1500,150]])s.push(palm(x,y,{far:1,s:.8}));
  s.push(canopyAt(1395,108,1.05,'far'));
  s.push(palm(1003,92,{lean:12,s:.95}),palm(1262,104,{lean:-16}));
  // raised part
  const e=530,hw=392,storey=[rect(cx-352,e,704,140,'f')];
  for(let i=0;i<11;i++){const x=cx-352+20+i*61.8;storey.push(win(x+9,e+86,36,62,'s'),rect(x+4,e+87,46,4,'f'))}
  storey.push(ln(cx-352,e+110,cx+352,e+110,'l'));
  const up=[g(storey,'class="storey"'),roof(cx,e,hw,426,96,p(`M${cx-hw*.62} 492H${cx+hw*.62}`,'rl')+p(`M${cx-hw} ${e}L${cx-96} 426M${cx+hw} ${e}L${cx+96} 426`,'rl')),lantern(cx,428,150)];
  s.push(g(up,'id="lift"'));
  // buttresses
  for(const k of [-1,1]){const X=v=>n(cx+k*v);s.push(p(`M${X(352)} 562C${X(378)} 564 ${X(402)} 582 ${X(410)} 612H${X(420)}V${G}H${X(436)}V598H${X(428)}C${X(418)} 568 ${X(386)} 548 ${X(352)} 546z`,'f'),p(`M${X(416)} 598L${X(428)} 578L${X(440)} 598z`,'f'))}
  // colonnade
  s.push(rect(cx-352,e+5,704,G-e-5,'f'));s.push(rect(cx-352,e+5,704,10,'t1'));
  for(let i=0;i<9;i++){const x=cx-352+16+i*76;if(i>2&&i<6)continue;s.push(win(x+8,G-26,50,84,'t2',false));const px=x+8;s.push(ln(px+25,G-26,px+25,G-108,'h'),ln(px,G-70,px+50,G-70,'h'));s.push(bal(px-2,px+52,G-4,24));if(i<8)s.push(rect(x+62,e+18,10,G-e-18,'agf l'))}
  s.push(rect(cx-352,G-5,704,5,'f'));
  // portico
  const pe=580,pw=168;s.push(roof(cx,pe,pw,530,44,p(`M${cx-pw} ${pe}L${cx-44} 530M${cx+pw} ${pe}L${cx+44} 530`,'rl')),lantern(cx,531,56));
  s.push(rect(cx-150,pe+5,300,G-pe-5,'f'));for(const [x,w,h] of [[cx-139,74,60],[cx-51,102,70],[cx+65,74,60]])s.push(D(arch(x,G,w,h)+'z','s'),p(arch(x-4,G,w+8,h+5),'h'));
  s.push(rect(cx-150,G-32,8,32,'agf l'),rect(cx-60,G-32,6,32,'agf l'),rect(cx+54,G-32,6,32,'agf l'),rect(cx+142,G-32,8,32,'agf l'));
  // lamp and guests
  s.push(p(`M${cx} 592v14M${cx-4} 606h8l-1.500 8h-5z`,'hp'));
  s.push(rect(cx-176,G-4,352,5,'f'));s.push(ground(W));
  s.push(rect(cx-190,G-0.500,380,6,'f'),rect(cx-206,G+5.500,412,6,'f'));
  s.push(person(cx-196,G,{s:.92}),person(cx-178,G,{s:.9,dress:1}),person(cx+222,G,{s:.92,f:-1,hat:1}));
  s.push(U('fern',692,G,1),U('fern',1548,G,1.1),U('fern',726,G,.7),U('agave',cx-222,G-2,.7),U('agave',cx+204,G-2,.7));
  s.push(palm(660,140,{lean:-10}),palm(1492,96,{lean:20}),palm(28,120,{lean:-18}));
  s.push(strata(0,W));
  s.push('<path id="line1" class="tl" d="M0 190H1600"/>');
  return [W,s]}

/* ---------- 2 atrium, cut in section ---------- */
function atrium(){const W=1960,cx=850,s=[];
  for(const [x,y] of [[430,150],[1290,130],[1500,150],[1720,118],[1900,146]])s.push(palm(x,y,{far:1,s:.8}));
  s.push(palm(1262,112,{lean:12}),palm(428,104,{lean:-16}));
  const wl=330,top=372;
  // interior ground tint
  s.push(p(`M${cx-wl} ${G}V478L${cx-92} ${top}H${cx+92}L${cx+wl} 478V${G}z`,'t0'));
  // lantern in section
  s.push(lantern(cx,top-2,158,true));
  {let d='',d2='';const y0=top-2-158*.34-4,iw=158*.42*1.42;for(let i=0;i<5;i++)for(let j=0;j<3;j++){if((i+j)%2)continue;const x=cx-iw/2+iw*i/5+1;d+=`M${n(x)} ${n(y0-1-j*13)}h${n(iw/5-2)}v-11h${n(-(iw/5-2))}z`}s.push(p(d,'gl'))}
  // light falling
  s.push(p(`M${cx-40} ${top}L${cx-120} ${G}H${cx+120}L${cx+40} ${top}z`,'beam'));
  // far wall arches
  for(const k of [-1,1])for(const j of [0,1]){const x=cx+k*(210+j*66)-22;s.push(win(x,512,44,66,'pp',false))}
  for(const k of [-1,1])for(const j of [0,1]){const x=cx+k*(212+j*64)-22;s.push(win(x,G-8,46,96,'pp',false));s.push(`<g class="far"><use href="#c${j}" transform="translate(${n(x+23)} ${G-66}) scale(.24)"/>${ln(x+23,G-66,x+23,G-8,'l')}</g>`)}
  // rafters
  for(const k of [-1,1]){let d='';for(let i=0;i<12;i++){const t=(i+.5)/12,x=cx+k*(92+(wl-92)*t),y=top+(478-top)*t;d+=`M${n(x-4)} ${n(y+4)}h8v13h-8z`}s.push(p(d,'s'));s.push(p(`M${cx+k*92} ${top+18}L${cx+k*wl} 497`,'l'),p(`M${cx+k*92} ${top+24}L${cx+k*wl} 503`,'h'))}
  // crossing arches and laterite piers
  s.push(D(arch(cx-118,G,236,262,.8),'l'),D(arch(cx-106,G,212,248,.8),'l'));
  for(const k of [-1,1]){const x=k<0?cx-152:cx+118;
    s.push(rect(x,440,34,G-440,'agf l'),rect(x-5,434,44,8,'f'),rect(x-4,512,42,7,'f'),rect(x-5,G-14,44,14,'f'))}
  // gallery
  for(const k of [-1,1]){const a=k<0?cx-wl:cx+118+34,b=k<0?cx-152:cx+wl;s.push(rect(a,528,b-a,9,'s'),bal(a+3,b-3,528,22))}
  s.push(person(cx-228,528,{s:.86,dress:1}),person(cx+226,528,{s:.86,f:-1}),table(cx+276,528));
  // waterfall off the gallery
  {const x0=cx-316,w=54;let d='';for(let i=0;i<11;i++){let x=x0+i*w/10,q=`M${n(x)} 538`;for(let y=538;y<628;y+=15)q+=`q${n(R(-1.5,1.5))} 7 ${n(R(-.6,.6))} 15`;d+=q}s.push(rect(x0-3,537,w+6,92,'pp'),p(d,'wl'));
   s.push(p(`M${x0-12} 628h${w+34}v10h-${w+34}zM${x0-12} 638h${w+58}v22h-${w+58}z`,'f'));let q='';for(let i=0;i<5;i++)q+=`M${x0-6+i*21} 648q5 -5 10.500 0t10.500 0`;s.push(p(q,'l'))}
  // cut walls (solid) and roof cut
  for(const k of [-1,1]){const x=k<0?cx-wl-16:cx+wl;s.push(rect(x,486,16,G-486,'s'));
    const X=v=>n(cx+k*v);
    s.push(p(`M${X(92)} ${top}L${X(wl+44)} ${n(top+(478-top)*(wl+44-92)/(wl-92))}V${n(top+(478-top)*(wl+44-92)/(wl-92)-15)}L${X(92)} ${top-15}z`,'r'),p(`M${X(92)} ${top}L${X(wl+44)} ${n(top+(478-top)*(wl+44-92)/(wl-92))}V${n(top+(478-top)*(wl+44-92)/(wl-92)-15)}L${X(92)} ${top-15}z`,'rt2'),D(`M${X(92)} ${top-15}L${X(wl+44)} ${n(top+(478-top)*(wl+44-92)/(wl-92)-15)}`,'l'),p(`M${X(92)} ${top+1}L${X(wl+40)} ${n(top+(478-top)*(wl+40-92)/(wl-92)+1)}`,'lb'));
    // flying buttress
    s.push(p(`M${X(wl+16)} 556C${X(wl+44)} 560 ${X(wl+70)} 588 ${X(wl+76)} 622V${G}H${X(wl+100)}V604H${X(wl+92)}C${X(wl+82)} 562 ${X(wl+52)} 536 ${X(wl+16)} 534z`,'f'),p(`M${X(wl+80)} 604L${X(wl+92)} 582L${X(wl+104)} 604z`,'f'))}
  // life
  s.push(person(cx-46,G,{}),person(cx-24,G,{dress:1}),table(cx+76,G),table(cx+232,G),person(cx+186,G,{f:-1}));
  s.push(p(`M${cx-88} ${G}l-4 -20h26l-4 20z`,'f'),U('fern',cx-79,G-20,.95),p(`M${cx+296} ${G}l-4 -20h26l-4 20z`,'f'),U('fern',cx+305,G-20,.9));
  s.push(p(`M${cx} ${top+4}V432M${cx-15} 432h30l-5 13h-20zM${cx-9} 445v7M${cx} 445v9M${cx+9} 445v7`,'l'));
  s.push(ground(W));
  // mosaic floor in the cut
  {let d='';for(let x=cx-wl;x<cx+wl-1;x+=22)d+=`M${x} ${G+15}a11 11 0 0 1 22 0M${x+5} ${G+15}a6 6 0 0 1 12 0`;s.push(p(d,'wf'),p(`M${cx-wl-16} ${G+16}H${cx+wl+16}`,'wf'))}
  for(const k of [-1,1])s.push(p(`M${cx+k*135-26} ${G+16}v16h-10v12h72v-12h-10v-16M${cx+k*338-14} ${G+16}v22h-8v10h44v-10h-8v-22`,'wf'));
  s.push(U('fern',480,G,1),U('fern',1236,G,.8),strata(0,W,G+50));
  s.push(palm(1880,108,{lean:-12}));
  return [W,s]}

/* ---------- 3 wings ---------- */
function rooms(){const W=2540,s=[];
  for(const [x,y] of [[620,116],[930,150],[1390,146],[1610,118],[1860,140],[2060,110],[2250,150],[2440,128]])s.push(palm(x,y,{far:1,s:.8}));
  s.push(canopyAt(1330,104,1.05,'far'),canopyAt(2210,122,.9,'far'));
  s.push(palm(1246,102,{lean:-6}),palm(1470,150,{far:1,s:.8}));
  const y0=[636,660,684],bw=318,fh=64;let x=1300;
  const gd=[`M0 ${G}H1268V636H${1300+bw+14}V660H${1300+bw*2+30}V684H${1300+bw*3+44}V${G}H${W}V${H}H0z`];
  for(let i=0;i<3;i++){const gy=y0[i],e=gy-3*fh-6;const bx=x+i*(bw+14);
    s.push(rect(bx,e,bw,gy-e,'f'));s.push(rect(bx,gy-7,bw,7,'t1'));
    for(let f=0;f<3;f++){const by=gy-8-f*fh;for(let c=0;c<4;c++){const wx=bx+13+c*75.500;
      s.push(p(arch(wx+13,by,40,50)+'z',f===1&&c%2||f===2&&c%3===0?'t2 l':'s'),p(arch(wx+9.500,by,47,55),'h'),ln(wx+33,by,wx+33,by-50,'hp'));
      // bowed balcony
      s.push(p(`M${wx} ${by-16}h66v6c0 9 -14 12 -33 12s-33 -3 -33 -12z`,'f'));let d='';for(let q=1;q<11;q++)d+=`M${n(wx+q*6)} ${by-16}v${n(6+7*Math.sin(q/11*Math.PI))}`;s.push(p(d,'h'))}
      if(f)s.push(ln(bx,by+7,bx+bw,by+7,'h'))}
    for(let c=0;c<5;c++)s.push(rect(bx+(c===4?bw-7:c*75.500+ (c?3:0)),e,7,gy-e,'f'));
    s.push(roof(bx+bw/2,e,bw/2+18,e-58,bw/2-62,p(`M${bx-18} ${e}L${bx+62} ${e-58}M${bx+bw+18} ${e}L${bx+bw-62} ${e-58}`,'rl')))}
  s.push(p(gd[0],'s'));
  s.push(p(`M1268 636v24M${1300+bw+14} 636v24M${1300+bw*2+30} 660v24`,'wf'));
  for(const [px,gy] of [[1282,636],[1636,660],[1970,684],[2300,684],[1628,660]])s.push(U('fern',px,gy,.9));
  s.push(person(1658,660,{s:.86}),person(2286,684,{s:.86,dress:1,f:-1}));
  s.push(U('fern',520,G,1),U('fern',1222,G,.9),strata(0,W,G+44));
  s.push(palm(505,112,{lean:-4}),palm(1622,120,{lean:6,g:660}),palm(1952,112,{lean:12,g:684}),pineAt(2296,92,684));
  return [W,s]}

/* ---------- 4 pool ---------- */
function pool(){const W=2400,s=[];
  for(const [x,y] of [[600,126],[900,150],[1120,116],[1330,144],[1560,120],[1820,148],[2040,118],[2270,146]])s.push(palm(x,y,{far:1,s:.8}));
  s.push(canopyAt(520,112,1,'far'),canopyAt(1340,120,1.1,'far'));
  s.push(palm(560,96,{lean:-18}),palm(1396,112,{lean:-6}));
  // stair pavilion at left: wall, balustrade, urns, steps
  const sx=470;for(let i=4;i>=0;i--)s.push(rect(sx,G-60+i*12,74+i*24,60-i*12,'f'));
  s.push(rect(sx-26,G-66,34,66,'agf l'),rect(sx-30,G-70,42,5,'f'));
  {let d='';for(let i=0;i<6;i++){const x=sx+62+i*24,y=G-60+i*12,b=i>4?G:y;d+=`M${n(x-2)} ${n(y-29)}c-5 11 -5 15 0 ${b-y+29}h4c5 -${11+b-y} 5 -18 0 -${b-y+29}z`;const x2=x-12;if(i)d+=`M${n(x2-2)} ${n(y-35)}c-5 11 -5 15 0 23h4c5 -8 5 -14 0 -23z`}s.push(p(d,'fh'));s.push(p(`M${sx+44} ${G-101}L${sx+190} ${G-28}v7L${sx+44} ${G-94}z`,'f'))}
  for(const [x,y] of [[sx+32,G-60],[sx+200,G]]){s.push(rect(x-13,y-46,26,46,'agf l'),rect(x-16,y-50,32,5,'f'),p(`M${x-6} ${y-50}h12l-2 -6c10 -3 15 -8 17 -18h-42c2 10 7 15 17 18z`,'f'),p(`M${x-14} ${y-66}q2 5 4 0t4 0t4 0t4 0t4 0t4 0t4 0`,'h'),U('agave',x,y-73,1))}
  // pool basin
  const a=690,b=1372;
  s.push(p(`M${a} ${G+4}H${b}V${G+70}H${a+250}L${a+130} ${G+38}H${a}z`,'pw'));
  // ground with basin cut
  const gp=`M0 ${G}H${a}V${G+38}H${a+130}L${a+250} ${G+74}H${b}V${G}H${W}V${H}H0z`;
  s.push(p(gp,'s'));
  {let d='';for(let x=a+6;x<b;x+=22){d+=`M${x} ${G+9}q5.500 -5 11 0t11 0`}s.push(p(d,'wf'));let d2='';for(let j=0;j<4;j++)for(let i=0;i<24;i++){const x=a+20+i*28+R(-8,8),y=G+19+j*13;if(y>G+34&&x<a+240)continue;if(x+15>b)continue;d2+=`M${n(x)} ${y}q3.500 -3 7 0t7 0`}s.push(p(d2,'wv'))
   let d3='';for(let x=a+258;x<b;x+=13)d3+=`M${x} ${G+74}v5h7v-5`;s.push(p(d3,'wf'))}
  // island bar
  const cx=1040,e=560;
  s.push(rect(cx-118,G-22,236,52,'f'));{let d='';for(let x=cx-112;x<cx+108;x+=15)d+=`M${x} ${G-13}l6 -6l6 6l-6 6z`;s.push(p(d,'s'))}
  for(const x of [cx-108,cx-36,cx+22,cx+94])s.push(rect(x,e+5,14,G-22-e-5,'agf l'),rect(x-3,e+5,20,5,'f'));
  s.push(p(`M${cx-92} ${G-50}h54M${cx-20} ${G-50}h40M${cx+38} ${G-50}h54`,'l'));
  {let d='';for(const x of [cx-80,cx-68,cx-54,cx-10,cx+4,cx+48,cx+62,cx+78])d+=`M${x} ${G-50}v-9h1.500v-5h2v5h1.500v9z`;s.push(p(d,'s'))}
  s.push(person(cx+30,G-22,{s:.86}));
  s.push(roof(cx,e,150,482,8,p(`M${cx-150} ${e}L${cx-8} 482M${cx+150} ${e}L${cx+8} 482M${cx-60} ${e}L${cx-4} 482M${cx+60} ${e}L${cx+4} 482`,'rl')),rect(cx-9,470,18,13,'r'),rect(cx-9,470,18,13,'l nf'));
  // swimmers
  for(const [x,f] of [[826,1],[1262,-1]])s.push(`<g transform="translate(${x} ${G+6}) scale(${f} 1)"><circle class="f" cx="0" cy="-8" r="5"/>${p('M5 -3q10 -9 18 -2','l')}</g>`);
  s.push(p(`M1330 ${G+20}V640q0 -10 10 -10t10 10v20M1318 ${G+20}V640q0 -10 10 -10`,'l'));
  s.push(strata(0,a-10),strata(b+10,W));
  s.push(palm(2098,100,{lean:-6}),palm(14,128,{lean:-6}));
  return [W,s]}

/* ---------- 5 tables ---------- */
function tables(){const W=1820,s=[];
  for(const [x,y] of [[1010,148],[1240,118],[1460,150],[1700,126]])s.push(palm(x,y,{far:1,s:.8}));
  s.push(canopyAt(1140,110,1.05,'far'));
  s.push(ground(W),strata(0,W));
  s.push(table(1128,G),person(1080,G,{dress:1}),U('fern',1196,G,.8),U('fern',44,G,1),U('fern',990,G,.8));
  s.push(palm(1000,98,{lean:14}),palm(1770,120,{lean:10}));
  return [W,s]}

/* ---------- 6 lawns ---------- */
function lawns(){const W=2520,s=[];
  for(const [x,y] of [[700,144],[1100,120],[1330,150],[1560,116],[1760,146],[1980,122],[2190,148],[2420,120]])s.push(palm(x,y,{far:1,s:.8}));
  s.push(canopyAt(1240,116,1.1,'far'),canopyAt(1830,112,1,'far'));
  // distant golf wing
  const wx=1310;s.push(g([rect(wx,560,250,90,'t0'),(()=>{let d='';for(let f=0;f<2;f++)for(let i=0;i<7;i++)d+=`M${wx+12+i*34} ${566+f*42}h22v28h-22z`;return p(d,'t2')})(),p(`M${wx-16} 560L${wx+40} 526H${wx+210}L${wx+266} 560z`,'rf')]));
  const gd=`M0 ${G}H1120C1180 ${G} 1210 646 1290 646C1370 646 1380 664 1450 664C1530 664 1580 626 1680 624C1760 622 1800 650 1850 652C1866 672 1910 676 1932 652C2000 640 2100 ${G} ${W} ${G}V${H}H0z`;
  s.push(palm(1168,86,{lean:-14}),pineAt(1602,96,640));
  s.push(p(gd,'s'));
  // bunker, flag, golfers
  s.push(p('M1850 652C1866 672 1910 676 1932 652C1900 657 1880 657 1850 652z','pp'));{let d='';for(let i=0;i<26;i++)d+=`M${n(R(1866,1916))} ${n(R(657,666))}h.8`;s.push(p(d,'dot'))}
  s.push(p('M1690 624V506','fl'),D('M1690 508C1712 500 1726 520 1752 510V536C1726 546 1712 526 1690 534z','s'),p('M1682 624h16','wf'));
  s.push(person(1650,625,{hat:1}),`<g transform="translate(1742 625)">${p('M-3 -35c-3 6 -3 12 -1 17l-6 18h4l6 -16l3 16h4l-1 -18c2 -6 1 -12 -2 -17z','s')}<circle class="s" cx="0" cy="-41" r="4.300"/>${p('M-2 -32l-9 12l-7 20h-4M3 -32l-13 13','arm')}</g>`,`<circle class="f" cx="1712" cy="622" r="2.500"/>`);
  // archery butt
  s.push(p('M2050 646l10 -44l10 44M2060 602v44','l'),`<circle class="f" cx="2060" cy="606" r="21"/><circle class="l nf" cx="2060" cy="606" r="14"/><circle class="s" cx="2060" cy="606" r="7"/>`,p('M2060 606l-26 -4M2036 598l-5 3l4 4','l'));
  // yoga on the grass
  s.push(`<g transform="translate(1448 663)"><circle class="s" cx="0" cy="-41" r="4.300"/>${p('M-4 -35c-2 6 -1 12 0 17l1 18h4l0 -16l9 5l-9 6l1 3l13 -9l-11 -9c1 -6 1 -10 -1 -15z','s')}${p('M-4 -34l-3 -12l7 -10M4 -34l3 -12l-7 -10','arm')}</g>`);
  s.push(strata(0,W,G+30),U('fern',1140,G,.9),U('fern',2160,656,.9));
  s.push(palm(1980,98,{lean:-20,g:646}),palm(2120,120,{lean:16,g:656}),palm(1500,120,{lean:-8,g:662}));
  return [W,s]}

/* ---------- 7 beach and sea ---------- */
function beach(){const W=2330,s=[];
  for(const [x,y] of [[560,146],[790,118],[1010,150],[1220,124],[1420,148],[1640,120],[1850,146]])s.push(palm(x,y,{far:1,s:.8}));
  s.push(palm(560,92,{lean:-12}),palm(1052,110,{lean:18}));
  // beach hut
  const hx=600,hw=390;
  for(let i=0;i<6;i++){const x=hx+14+i*(hw-28)/5;s.push(p(`M${n(x-3)} ${G}V500h6V${G}z`,'f'))}
  s.push(p(`M${hx} ${G-24}h${hw}`,'l'));{let d='';for(let i=0;i<24;i++){d+=`M${hx+6+i*16} ${G-22}l7 9l-7 9l-7 -9z`}s.push(p(d,'h'),p(`M${hx} ${G-2}h${hw}`,'l'))}
  {const d=`M${hx-44} 520Q${hx+60} 470 ${hx+120} 424H${hx+hw-120}Q${hx+hw-60} 470 ${hx+hw+44} 520z`;s.push(p(d,'f'));let t='';for(let j=0;j<8;j++){const y=430+j*11.500,k=j/8,x1=hx+118-k*150,x2=hx+hw-118+k*150;for(let x=x1;x<x2;x+=8)t+=`M${n(x+R(-2,2))} ${n(y)}l${n((x-hx-hw/2)*.018)} ${n(R(9,15))}`}s.push(p(t,'th'));let f='';for(let x=hx-42;x<hx+hw+42;x+=7)f+=`M${n(x)} 520l${n(R(-1,1))} ${n(R(6,12))}`;s.push(p(f,'th'),D(d,'l'))}
  {let d=`M${hx-10} 540Q${hx+60} 566 ${hx+hw/2} 540T${hx+hw+10} 540`;s.push(p(d,'h'));for(let i=0;i<11;i++){const t=i/10;s.push(`<circle class="f" cx="${n(hx+t*hw)}" cy="${n(546+12*Math.sin(t*Math.PI*2))}" r="4"/>`)}}
  s.push(table(hx+100,G),table(hx+220,G),table(hx+318,G),person(hx+160,G,{}),person(hx+262,G,{dress:1,f:-1}));
  s.push(ground(W));
  {let d='';for(let i=0;i<70;i++)d+=`M${n(R(1080,W))} ${n(R(G+6,G+22))}h.8`;s.push(p(d,'dotp'))}
  s.push(`<g transform="translate(1086 ${G})"><circle class="l nf" cx="0" cy="-14" r="14"/><circle class="l nf" cx="48" cy="-14" r="14"/>${p('M0 -14L14 -36H40L48 -14M14 -36L24 -14H0M24 -14L40 -36M36 -44h8M10 -40h9','l')}</g>`);
  s.push(strata(0,W,G+36),palm(20,100,{lean:8}));
  return [W,s]}

/* ---------- 8 sea: x is local, the shore starts at 0 ---------- */
function sea(){const W=1780,s=[],y0=674;
  s.push(p(`M250 610H${W+1200}`,'hz'));
  {let d='';for(let i=0;i<90;i++){const y=616+Math.pow(rnd(),1.3)*50,x=R(400+(y-616)*.2,W+300);d+=`M${r5(x)} ${n(y)}h${r5(R(14,60))}`}s.push(p(d,'hz2'))}
  s.push(p(`M270 ${y0}H${W+1200}V${H}H270z`,'sw'));
  {let d='';for(let j=0;j<1;j++){const y=y0+12+j*13,st=330+j*60;for(let x=st;x<W+300;x+=R(46,86))d+=`M${r5(x)} ${y}q6 -5 12 0t12 0`}s.push(p(d,'wv'));let c=`M266 ${y0}`;for(let x=266;x<W+400;x+=30)c+=`q7.500 -7 15 0t15 0`;s.push(p(c,'l'))}
  s.push(p(`M-2 ${G}C100 ${G} 190 664 270 674C360 686 460 720 600 768L640 ${H}H-2z`,'s'));
  {let d='';for(let i=0;i<60;i++){const x=R(0,250);d+=`M${n(x)} ${n(R(G+9,G+26))}h.8`}s.push(p(d,'dotp'))}
  s.push(parasol(70,G+1,74,38),lounger(86,G+1),lounger(152,G+3),person(228,666,{dress:1}),person(250,668,{}));
  {const S=[];const hull='M-86 -14C-78 6 -58 22 -34 24H34C60 22 80 4 92 -30L70 -25C66 -14 58 -8 44 -7H-36C-50 -8 -58 -14 -62 -26H-88z';
   S.push(p('M-30 -6V-172M36 -6V-134','l'),p('M-86 -26L-30 -166L36 -128L94 -32M-30 -166L10 -8M-30 -166L-60 -20M36 -128L62 -16','h'));
   const A='M-74 -30C-44 -58 -26 -112 -44 -176C6 -128 22 -72 12 -20C-14 -14 -48 -18 -74 -30z',B='M2 -22C28 -46 42 -92 28 -140C64 -102 82 -58 74 -24C52 -14 24 -14 2 -22z';
   for(const q of [A,B])S.push(p(q,'f'),p(q,'az'),p(q,'l'));
   S.push(p('M-78 -28L-42 -182M0 -20L30 -146','yd'),p('M-30 -172l0 -8l20 5l-20 5M36 -134v-8l16 4l-16 4','s'));
   S.push(p(hull,'s'),p('M-80 -2C-60 6 60 6 82 -10M-70 9C-50 15 50 15 70 4','hp'));let d='';for(let i=0;i<8;i++)d+=`M${-36+i*11} 0h5v4h-5z`;S.push(p(d,'pp'));
   s.push(`<g id="ship" transform="translate(905 622) scale(2.05)">${S.join('')}</g>`);let w='';for(let i=0;i<16;i++){const y=y0-2-rnd()*8;const x=905+R(-190,190);w+=`M${n(x)} ${n(y-R(0,8))}h${n(R(20,60))}`}s.push(p(w,'h'))}
  s.push(strata(0,280,G+36),palm(24,122,{lean:-30}));
  return [W,s]}

const scenes={portico,atrium,rooms,pool,tables,lawns,beach,sea};
let html=fs.readFileSync(FILE,'utf8');
const put=(k,v)=>{const re=new RegExp(`(<!--svg:${k}-->)[\\s\\S]*?(<!--/svg-->)`);if(!re.test(html))throw Error('marker '+k);html=html.replace(re,(_,a,b)=>a+v+b)};
put('defs',`<svg class="defs" width="0" height="0" aria-hidden="true"><defs>${defs()}</defs></svg>`);
for(const [k,f] of Object.entries(scenes)){const [W,s]=f();put(k,`<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" aria-hidden="true" focusable="false">${s.join('')}</svg>`)}
fs.writeFileSync(FILE,html);console.log('drawn',(html.length/1024).toFixed(0)+'KB');
