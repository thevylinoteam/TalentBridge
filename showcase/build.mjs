import { cpSync, mkdirSync, copyFileSync } from 'node:fs';
import { seed } from './public/model.js';
mkdirSync('dist',{recursive:true});
cpSync('public','dist',{recursive:true});
cpSync('../LICENSE','dist/LICENSE.txt');
for(const path of ['jobs','companies','login','register','dashboard','dashboard/my-jobs','dashboard/applications','dashboard/profile','dashboard/post-job',...seed().jobs.map(j=>'jobs/'+j.id)]){
 mkdirSync('dist/'+path,{recursive:true});copyFileSync('dist/index.html','dist/'+path+'/index.html');
}
