import { chromium } from 'playwright';
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { resolve, extname, join } from 'node:path';
import assert from 'node:assert/strict';
const root=resolve('dist');
const server=createServer(async(req,res)=>{try{let p=join(root,new URL(req.url,'http://localhost').pathname);if(!p.startsWith(root+'/')&&p!==root){res.writeHead(403).end();return}try{if((await stat(p)).isDirectory())p=join(p,'index.html')}catch{p=join(root,'index.html')}const mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.svg':'image/svg+xml'};res.setHeader('Content-Type',mime[extname(p)]||'text/plain');res.end(await readFile(p));}catch{res.writeHead(404).end()}});
await new Promise(r=>server.listen(0,'127.0.0.1',r));const url='http://127.0.0.1:'+server.address().port;
const browser=await chromium.launch({headless:true});try{const page=await browser.newPage();const errors=[];page.on('pageerror',e=>errors.push(e.message));
await page.goto(url+'/jobs');await page.getByText('8 matching sample vacancies').waitFor();assert.equal(await page.locator('.job').count(),8);
await page.getByLabel('Keyword').fill('Product Designer');await page.getByRole('button',{name:'Search',exact:true}).click();assert.equal(await page.locator('.job').count(),1);
await page.goto(url+'/companies');assert.equal(await page.locator('.panel').count(),5);
await page.goto(url+'/login');await page.getByText('candidate@talentbridge.example',{exact:true}).waitFor();await page.getByText('employer@talentbridge.example',{exact:true}).waitFor();assert.equal(await page.locator('.demo-account code').count(),2);
await page.getByRole('button',{name:'Enter candidate demo'}).click();await page.getByRole('heading',{name:'Your applications'}).waitFor();
await page.goto(url+'/jobs/j3');await page.getByRole('button',{name:'Apply with demo profile'}).click();await page.getByText('Sample application already recorded.').waitFor();
await page.goto(url+'/login');await page.getByRole('button',{name:'Enter employer demo'}).click();await page.getByRole('heading',{name:'Hiring workspace'}).waitFor();await page.getByRole('link',{name:'Post sample job'}).click();await page.getByLabel('Job title').fill('Demo QA Vacancy');await page.getByLabel('Location').fill('London');await page.getByLabel('Salary range').fill('£40,000');await page.getByLabel('Description').fill('Fictional QA listing.');await page.getByRole('button',{name:'Save sample listing'}).click();await page.goto(url+'/jobs');await page.getByRole('link',{name:'Demo QA Vacancy',exact:true}).waitFor();assert.deepEqual(errors,[]);
console.log('Browser smoke tests passed: direct routes, job filtering, company directory, both role logins, applications and employer posting.');
}finally{await browser.close();server.close();}
