import {openDb,seed} from '../../adlc01-classroom/labs/roombook/server/src/db.ts';
import {createApp} from '../../adlc01-classroom/labs/roombook/server/src/app.ts';
import {solution} from './solution.ts';
const db=openDb(process.env.DB_PATH??'./data/reference.sqlite');seed(db);
const app=createApp(db,{origin:'http://127.0.0.1:5184',serviceFactory:solution,staticDir:'./roombook/dist'});
const server=app.listen(3100,'127.0.0.1',()=>console.log('Reference API 3100'));
for(const signal of ['SIGINT','SIGTERM'])process.on(signal,()=>server.close(()=>{db.close();process.exit(0);}));
