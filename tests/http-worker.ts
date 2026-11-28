import {openDb} from '../../adlc01-classroom/labs/roombook/server/src/db.ts';
import {createApp} from '../../adlc01-classroom/labs/roombook/server/src/app.ts';
import {solution} from '../roombook/solution.ts';
const db=openDb(process.env.PILOT_DB!);const server=createApp(db,{serviceFactory:solution}).listen(0,'127.0.0.1',()=>{const a=server.address();process.send?.({port:typeof a==='object'&&a?a.port:0});});
process.on('message',m=>{if(m==='stop')server.close(()=>{db.close();process.exit(0);});});
