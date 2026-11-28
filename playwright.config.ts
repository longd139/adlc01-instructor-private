import {defineConfig} from '@playwright/test';
import {randomUUID} from 'node:crypto';
export default defineConfig({testDir:'e2e',workers:1,use:{baseURL:'http://127.0.0.1:5184'},webServer:[{command:'npm run dev:wheel',url:'http://127.0.0.1:5183',reuseExistingServer:false},{command:'npm run dev:roombook',url:'http://127.0.0.1:5184',reuseExistingServer:false,env:{DB_PATH:`./data/e2e-${randomUUID()}.sqlite`}}],reporter:[['list'],['html',{open:'never'}]]});
