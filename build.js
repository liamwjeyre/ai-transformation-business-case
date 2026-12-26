'use strict';
const fs=require('node:fs');const path=require('node:path');
const f=n=>path.join(__dirname,n);
const read=n=>fs.readFileSync(f(n),'utf8').replace(/<\/script/gi,'<\\/script');
fs.writeFileSync(f('index.html'),fs.readFileSync(f('template.html'),'utf8').replace('/*__MODEL__*/',()=>read('model.js')).replace('/*__APP__*/',()=>read('app.js')));
