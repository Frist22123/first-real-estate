import { readFileSync, writeFileSync } from 'node:fs';
import { randomBytes } from 'node:crypto';
writeFileSync('server/.env', readFileSync('server/.env.example','utf8').trim()+'\nJWT_SECRET='+randomBytes(48).toString('hex')+'\n',{flag:'wx'});
