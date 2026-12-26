// node door.mjs URL selector W H OUT : clicks a door, films the transition, goes Back, reports names and errors
import {spawn} from 'node:child_process';import fs from 'node:fs';import os from 'node:os';import path from 'node:path';
const [,,url,sel,w,h,out]=process.argv,prof=fs.mkdtempSync(path.join(os.tmpdir(),'door-'));
const c=spawn('C:/Program Files/Google/Chrome/Application/chrome.exe',['--headless=new','--remote-debugging-port=0','--user-data-dir='+prof,'--hide-scrollbars','--no-first-run',`--window-size=${w},${h}`,'about:blank'],{stdio:['ignore','ignore','pipe']});
setTimeout(()=>{console.log('TIMEOUT');c.kill();process.exit(1)},50000);
const wsu=await new Promise(r=>{let b='';c.stderr.on('data',d=>{b+=d;const m=b.match(/ws:\/\/\S+/);m&&r(m[0])})});
const t=(await(await fetch(`http://127.0.0.1:${new URL(wsu).port}/json`)).json()).find(x=>x.type==='page');
const ws=new WebSocket(t.webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r);let id=0;const p=new Map(),log=[];
ws.onmessage=e=>{const m=JSON.parse(e.data);if(m.id){p.get(m.id)(m.result);p.delete(m.id)}else if(m.method==='Runtime.exceptionThrown')log.push(m.params.exceptionDetails.exception?.description?.slice(0,160));else if(m.method==='Runtime.consoleAPICalled'&&m.params.args[0]?.value?.startsWith?.('VT'))log.push(m.params.args[0].value)};
const s=(method,params={})=>new Promise(r=>{p.set(++id,r);ws.send(JSON.stringify({id,method,params}))}),z=ms=>new Promise(r=>setTimeout(r,ms)),ev=async x=>(await s('Runtime.evaluate',{expression:x,returnByValue:true,awaitPromise:true}))?.result?.value;
await s('Page.enable');await s('Runtime.enable');await s('Emulation.setDeviceMetricsOverride',{width:+w,height:+h,deviceScaleFactor:1,mobile:+w<700});
await s('Page.addScriptToEvaluateOnNewDocument',{source:`addEventListener('pagereveal',e=>{if(e.viewTransition)e.viewTransition.ready.then(()=>console.log('VT '+location.pathname+' '+[...new Set(document.getAnimations().map(a=>a.effect.pseudoElement).filter(Boolean))].filter(x=>/group/.test(x)).join(' ')),x=>console.log('VT failed '+x))})`});
await s('Page.navigate',{url});await z(2200);
const snap=async n=>{const r=await Promise.race([s('Page.captureScreenshot',{format:'jpeg',quality:70}),z(2500)]);if(r?.data)fs.writeFileSync(`${out}-${n}.jpg`,Buffer.from(r.data,'base64'))};
await ev(`(()=>{const a=document.querySelector(${JSON.stringify(sel)});const r=a.getBoundingClientRect(),y=scrollY+r.top-innerHeight*.25;window.lenis?.scrollTo?lenis.scrollTo(y,{immediate:true}):scrollTo(0,y)})()`);await z(1700);await snap(0);
const y0=await ev('scrollY');await ev(`document.querySelector(${JSON.stringify(sel)}).click()`);
await z(3200);await snap(1);
const at=await ev('location.pathname');await ev('history.back()');await z(1800);
console.log(JSON.stringify({at,back:await ev('location.pathname'),y0,y1:await ev('scrollY')}),log.join(' | '));c.kill();await z(300);try{fs.rmSync(prof,{recursive:true,force:true})}catch{}process.exit(0);
