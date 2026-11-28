import {it,expect} from 'vitest';
import {fork,type ChildProcess} from 'node:child_process';
import {once} from 'node:events';
import {mkdtempSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join,resolve} from 'node:path';
import {openDb,seed} from '../../adlc01-classroom/labs/roombook/server/src/db.ts';
it('pilot HTTP hai process/connection cùng SQLite: mỗi cặp đúng 201+409, một row',async()=>{
 const dir=mkdtempSync(join(tmpdir(),'adlc01-race-')),path=join(dir,'pilot.sqlite');const db=openDb(path);seed(db);db.close();const children:ChildProcess[]=[];
 try{const endpoints=await Promise.all([0,1].map(async()=>{const child=fork(resolve('tests/http-worker.ts'),[],{execArgv:['--import','tsx'],env:{...process.env,PILOT_DB:path},stdio:['ignore','pipe','pipe','ipc']});children.push(child);let err='';child.stderr?.on('data',d=>err+=String(d));const port=await new Promise<number>((ok,no)=>{const timer=setTimeout(()=>no(new Error('worker startup timeout '+err)),10000);child.once('message',(m:any)=>{clearTimeout(timer);ok(m.port)});child.once('error',e=>{clearTimeout(timer);no(e)});child.once('exit',code=>{clearTimeout(timer);no(new Error('worker exit '+code+' '+err))});});return `http://127.0.0.1:${port}`;}));
 const clients=await Promise.all(endpoints.map(async url=>{const r=await fetch(url+'/api/session',{method:'POST',headers:{'Content-Type':'application/json',Origin:'http://127.0.0.1:5174'},body:JSON.stringify({userId:'alice',password:'Classroom-Only-2026'})});expect(r.status).toBe(200);const body=await r.json();return {url,cookie:r.headers.get('set-cookie')!.split(';')[0],csrf:body.csrf};}));
 for(let i=0;i<5;i++){const start=8+i*2,end=start+1;const input={roomId:'room-a',startAt:`2026-12-05T${String(start).padStart(2,'0')}:00:00+07:00`,endAt:`2026-12-05T${String(end).padStart(2,'0')}:00:00+07:00`};const responses=await Promise.all(clients.map(c=>fetch(c.url+'/api/bookings',{method:'POST',headers:{'Content-Type':'application/json',Origin:'http://127.0.0.1:5174',Cookie:c.cookie,'X-CSRF-Token':c.csrf},body:JSON.stringify(input)})));expect(responses.map(r=>r.status).sort()).toEqual([201,409]);for(const r of responses)await r.text();}
 const check=openDb(path);try{expect(check.prepare('SELECT COUNT(*) AS n FROM bookings').get()!.n).toBe(5);}finally{check.close();}
 }finally{await Promise.all(children.map(async c=>{if(c.exitCode!==null)return;const exit=once(c,'exit');c.send('stop');const timer=setTimeout(()=>c.kill(),3000);await exit;clearTimeout(timer);}));rmSync(dir,{recursive:true,force:true});}
},20000);
