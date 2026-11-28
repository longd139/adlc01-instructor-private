import {writeFile,mkdir} from 'node:fs/promises';
import {pick,flawedPick,normalize,restore,type State} from '../wheel/state.ts';
const one={id:'a',name:'A'};
const checks=[
 {id:'empty',expected:'null',a:()=>flawedPick({groups:[],chosen:[]})?.id??'null',b:()=>pick({groups:[],chosen:[]})?.id??'null'},
 {id:'one',expected:'a',a:()=>flawedPick({groups:[one],chosen:[]})?.id??'null',b:()=>pick({groups:[one],chosen:[]})?.id??'null'},
 {id:'duplicates',expected:'A',a:()=>[{id:'a',name:' A '},{id:'b',name:'a'}].map(x=>x.name).join('|'),b:()=>normalize([{id:'a',name:' A '},{id:'b',name:'a'}]).map(x=>x.name).join('|')},
 {id:'exhausted',expected:'null',a:()=>flawedPick({groups:[one],chosen:['a']})?.id??'null',b:()=>pick({groups:[one],chosen:['a']})?.id??'null'},
 {id:'reload',expected:'b',a:()=>flawedPick({groups:[one,{id:'b',name:'B'}],chosen:[]})?.id??'null',b:()=>pick(restore(JSON.stringify({groups:[one,{id:'b',name:'B'}],chosen:['a']})),()=>0)?.id??'null'}
];
await mkdir('fallback/evidence',{recursive:true});
const records=checks.map(c=>({case_id:c.id,expected:c.expected,A_observed:c.a(),B_observed:c.b(),mode:'scripted-fixture-no-AI'}));
await writeFile('fallback/evidence/ab.actual.json',JSON.stringify({createdAt:new Date().toISOString(),source:'GV scripted fixtures; not model outputs; not a causal AI experiment',records},null,2));
console.log(records);
if(records.some(r=>r.B_observed!==r.expected))process.exitCode=1;
