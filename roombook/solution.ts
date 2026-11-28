import type {ServiceFactory} from '../../adlc01-classroom/labs/roombook/server/src/booking-service.ts';
import {transaction,createAtomic,type Booking} from '../../adlc01-classroom/labs/roombook/server/src/transaction.ts';
import {parseInterval} from '../../adlc01-classroom/labs/roombook/server/src/time.ts';
import {HttpError} from '../../adlc01-classroom/labs/roombook/server/src/errors.ts';
export const solution:ServiceFactory=db=>({
 list(roomId){if(roomId&&!db.prepare('SELECT id FROM rooms WHERE id=?').get(roomId))throw new HttpError(400,'INVALID_ROOM');return (roomId?db.prepare('SELECT * FROM bookings WHERE roomId=? ORDER BY startAt,id').all(roomId):db.prepare('SELECT * FROM bookings ORDER BY startAt,id').all()) as Booking[];},
 create(ownerId,raw){if(!raw||typeof raw!=='object'||Array.isArray(raw))throw new HttpError(400,'INVALID_BODY');const b=raw as Record<string,unknown>;
 if(Object.keys(b).some(k=>!['roomId','startAt','endAt'].includes(k)))throw new HttpError(400,'UNKNOWN_FIELD');
 if(typeof b.roomId!=='string'||b.roomId.length>80)throw new HttpError(400,'INVALID_ROOM');
 return createAtomic(db,{roomId:b.roomId,ownerId,...parseInterval(b.startAt,b.endAt)});},
 cancel(ownerId,id){return transaction(db,()=>{const b=db.prepare('SELECT * FROM bookings WHERE id=?').get(id) as Booking|undefined;if(!b)throw new HttpError(404,'BOOKING_NOT_FOUND');if(b.ownerId!==ownerId)throw new HttpError(403,'NOT_OWNER');if(b.status!=='cancelled')db.prepare("UPDATE bookings SET status='cancelled' WHERE id=?").run(id);return {...b,status:'cancelled'};});}
});
