import {spawn} from 'node:child_process';
import {mkdir} from 'node:fs/promises';
import {resolve} from 'node:path';
import {chromium} from '@playwright/test';
const children=[];let browser;
function start(args,extraEnv={}){const c=spawn(process.execPath,args,{cwd:process.cwd(),windowsHide:true,stdio:'ignore',env:{...process.env,...extraEnv}});children.push(c);return c;}
async function wait(url){for(let i=0;i<100;i++){try{if((await fetch(url)).ok)return;}catch{}await new Promise(r=>setTimeout(r,100));}throw new Error('Preview server unavailable '+url);}
try{
 const vite=resolve('node_modules/vite/bin/vite.js');
 start([vite,'wheel','--host','127.0.0.1','--port','5183','--strictPort']);
 start([vite,'roombook','--host','127.0.0.1','--port','5184','--strictPort']);
 start(['--import','tsx','roombook/server.ts'],{DB_PATH:'./data/preview.sqlite'});
 await Promise.all([wait('http://127.0.0.1:5183'),wait('http://127.0.0.1:5184'),wait('http://127.0.0.1:3100/health')]);
 await mkdir('evidence/previews',{recursive:true});browser=await chromium.launch();const page=await browser.newPage({viewport:{width:1280,height:900},reducedMotion:'reduce'});
 await page.goto('http://127.0.0.1:5183');await page.getByRole('button',{name:'Quay chọn nhóm'}).click();await page.getByRole('status').filter({hasText:'Đã chọn:'}).waitFor();await page.screenshot({path:'evidence/previews/wheel.png',fullPage:true});
 await page.goto('http://127.0.0.1:5184');await page.getByLabel('Mật khẩu').fill('Classroom-Only-2026');await page.getByRole('button',{name:'Đăng nhập',exact:true}).click();await page.getByRole('heading',{name:/Alice/}).waitFor();await page.screenshot({path:'evidence/previews/roombook.png',fullPage:true});
}finally{await browser?.close();for(const c of children)c.kill();}
