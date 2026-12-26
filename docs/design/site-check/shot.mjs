// node shot.mjs outPrefix url width height [scrollFractions csv] [settleMs]
import {spawn} from 'node:child_process';import fs from 'node:fs';import os from 'node:os';import path from 'node:path';
const [,,out,url,w='1440',h='900',fr='0',settle='1800']=process.argv;
const prof=fs.mkdtempSync(path.join(os.tmpdir(),'shot-'));
const c=spawn('C:/Program Files/Google/Chrome/Application/chrome.exe',['--headless=new','--remote-debugging-port=0','--user-data-dir='+prof,'--hide-scrollbars','--no-first-run','--window-size='+w+','+h,'about:blank'],{stdio:['ignore','ignore','pipe']});
const kill=setTimeout(()=>{console.log('TIMEOUT');c.kill();process.exit(1)},75000);
const wsu=await new Promise(r=>{let b='';c.stderr.on('data',d=>{b+=d;const m=b.match(/ws:\/\/\S+/);if(m)r(m[0])})});
const port=new URL(wsu).port;const t=(await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find(x=>x.type==='page');
const ws=new WebSocket(t.webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r);
let id=0;const p=new Map(),logs=[];
ws.onmessage=e=>{const m=JSON.parse(e.data);if(m.id){p.get(m.id)?.(m.result);p.delete(m.id)}else if(m.method==='Runtime.exceptionThrown')logs.push('EXC '+(m.params.exceptionDetails.exception?.description||m.params.exceptionDetails.text).slice(0,200));else if(m.method==='Runtime.consoleAPICalled'&&m.params.type==='error')logs.push('ERR '+m.params.args.map(a=>a.value).join(' ').slice(0,200));else if(m.method==='Network.responseReceived'&&m.params.response.status>=400)logs.push(m.params.response.status+' '+m.params.response.url.slice(0,140));};
const s=(method,params={})=>new Promise(r=>{p.set(++id,r);ws.send(JSON.stringify({id,method,params}))});const z=ms=>new Promise(r=>setTimeout(r,ms));
const ev=async x=>(await s('Runtime.evaluate',{expression:x,returnByValue:true,awaitPromise:true}))?.result?.value;
await s('Page.enable');await s('Runtime.enable');await s('Network.enable');
await s('Emulation.setDeviceMetricsOverride',{width:+w,height:+h,deviceScaleFactor:1,mobile:+w<700});
// Phone widths identify as a phone: some hotel platforms serve a different page to desktop browsers.
if(+w<700){await s('Emulation.setUserAgentOverride',{userAgent:'Mozilla/5.0 (Linux; Android 15; Pixel 9) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0.0.0 Mobile Safari/537.36',platform:'Android'});await s('Emulation.setTouchEmulationEnabled',{enabled:true})}
if(process.env.RM)await s('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'reduce'}]});
await s('Page.navigate',{url});for(let i=0;i<60;i++){await z(250);if(await ev('document.readyState')==='complete')break}await z(+settle);
if(process.env.JS){console.log(JSON.stringify(await ev(process.env.JS)));await z(700)}
let i=0;for(const f of fr.split(',')){const y=await ev(`(()=>{const m=document.documentElement.scrollHeight-innerHeight;const y=${f.includes('.')||+f<=1?`m*${f}`:f};window.lenis?.scrollTo?window.lenis.scrollTo(y,{immediate:true}):window.scrollTo(0,y);return y})()`);await z(i?900:300);const r=await s('Page.captureScreenshot',{format:'jpeg',quality:72});fs.writeFileSync(`${out}-${i++}.jpg`,Buffer.from(r.data,'base64'))}
const info=await ev(`({h:document.documentElement.scrollHeight,overflow:document.documentElement.scrollWidth-innerWidth,broken:[...document.images].filter(i=>i.complete&&!i.naturalWidth&&i.getAttribute('src')).map(i=>i.src).slice(0,10),title:document.title})`);
console.log(out.split('/').pop(),JSON.stringify(info),[...new Set(logs)].slice(0,8).join(' | '));
clearTimeout(kill);ws.close();c.kill();await z(400);try{fs.rmSync(prof,{recursive:true,force:true})}catch{}process.exit(0);
