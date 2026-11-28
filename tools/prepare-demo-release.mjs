import {cp,readFile,writeFile,access} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import {resolve,basename} from 'node:path';
const parent=fileURLToPath(new URL('../../',import.meta.url));
const source=resolve(parent,'adlc01-classroom'),dest=resolve(parent,'adlc01-instructor-private/release-demo');
try{await access(dest);throw new Error('release-demo đã tồn tại. Giữ bản cũ; đổi tên thư mục trước khi tạo lại.');}catch(e){if(e.code!=='ENOENT')throw e;}
const excluded=new Set(['node_modules','.git','dist','data','test-results','playwright-report']);
await cp(source,dest,{recursive:true,filter:p=>p===source||(!excluded.has(basename(p))&&(!basename(p).startsWith('.env')||basename(p)==='.env.example'))});
// Preserve student platform, inject only private Booking service and UI in this private copy.
const original=await readFile(resolve(source,'labs/roombook/server/src/booking-service.ts'),'utf8');
const reference=await readFile(resolve(parent,'adlc01-instructor-private/roombook/solution.ts'),'utf8');
const header=original.slice(0,original.indexOf('export const createBookingService'));
const body=reference.slice(reference.indexOf('export const solution:')).replace('export const solution:','export const createBookingService:');
await writeFile(resolve(dest,'labs/roombook/server/src/booking-service.ts'),header+"import {parseInterval} from './time.js';\nimport {transaction,createAtomic} from './transaction.js';\n"+body);
const ui=(await readFile(resolve(parent,'adlc01-instructor-private/roombook/main.tsx'),'utf8')).replace('../../adlc01-classroom/labs/roombook/client/src/api','./api').replace('../../adlc01-classroom/labs/roombook/client/src/style.css','./style.css');
await writeFile(resolve(dest,'labs/roombook/client/src/main.tsx'),ui);
const apiTests=(await readFile(resolve(parent,'adlc01-instructor-private/tests/roombook.test.ts'),'utf8'))
 .replaceAll('../../adlc01-classroom/labs/','../../labs/').replaceAll('body:unknown','body:Record<string,unknown>')
 .replace("import {solution} from '../roombook/solution.ts';","import {createBookingService as solution} from '../../labs/roombook/server/src/booking-service.ts';");
await writeFile(resolve(dest,'tests/api/platform.test.ts'),apiTests);
const starterE2e=await readFile(resolve(source,'tests/e2e/smoke.spec.ts'),'utf8');
const referenceE2e=await readFile(resolve(parent,'adlc01-instructor-private/e2e/journeys.spec.ts'),'utf8');
await writeFile(resolve(dest,'tests/e2e/smoke.spec.ts'),starterE2e.slice(0,starterE2e.indexOf("test('RoomBook"))+referenceE2e.slice(referenceE2e.indexOf("test('RoomBook")));
await writeFile(resolve(dest,'PRIVATE-RELEASE.md'),'Bản RoomBook tham chiếu GV/TA, không phát làm starter. npm ci; npm run build. Docker/deploy theo docs/deploy.md. Chưa pilot hosting thật.\n');
console.log(dest);
