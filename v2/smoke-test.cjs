/*
 * Onze Dansreis 2.0 browser smoke test.
 * Run from repository root with: node v2/smoke-test.cjs
 * Requires Playwright (npm package) and Chromium (CHROMIUM_PATH or /usr/bin/chromium).
 * The server binds to loopback only; all test storage stays in disposable browser contexts.
 */
'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const http = require('node:http');
const path = require('node:path');
const { chromium } = require('playwright');

const repo = path.resolve(__dirname, '..');
const mime = { '.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.png':'image/png','.webp':'image/webp','.json':'application/json','.webmanifest':'application/manifest+json' };
const original = {'nl-dansreis-v1':'{"test":"legacy-state-preserve"}','nl-dansreis-lesson-state-v2':'{"test":"legacy-cloud-preserve"}','nl-dansreis-repertoire-v1':'["legacy-repertoire-preserve"]'};
let server, browser, base;
const steps = [];
function pass(name) { steps.push(name); console.log('PASS', name); }
async function openServer() {
  server = http.createServer(async(req,res)=>{
    try{
      const url = new URL(req.url,'http://127.0.0.1');
      const p = path.resolve(repo, '.'+decodeURIComponent(url.pathname));
      if(!p.startsWith(repo+path.sep)){res.writeHead(403).end();return;}
      const stat = await fs.stat(p);
      const file = stat.isDirectory()?path.join(p,'index.html'):p;
      res.setHeader('content-type',mime[path.extname(file)]||'application/octet-stream');
      res.setHeader('Cache-Control','no-store');
      res.end(await fs.readFile(file));
    } catch {res.writeHead(404).end('Not found');}
  });
  await new Promise((resolve,reject)=>{server.once('error',reject);server.listen(0,'127.0.0.1',resolve);});
  base='http://127.0.0.1:'+server.address().port+'/v2/';
}
function action(page, name, value) {
  return page.locator('[data-action="'+name+'"]'+(value===undefined?'':'[data-value="'+value+'"]'));
}
async function route(page, name, heading) {
  await page.evaluate(h=>location.hash=h,name);
  if(heading) await page.getByRole('heading',{name:heading,exact:true}).first().waitFor({state:'visible'});
}
async function noOverflow(page, desc) {
  const size=await page.evaluate(()=>({body:document.body.scrollWidth, doc:document.documentElement.scrollWidth, width:document.documentElement.clientWidth}));
  assert.ok(Math.max(size.body,size.doc)<=size.width+1,desc+' has horizontal overflow '+JSON.stringify(size));
}
async function checkLegacy(page) {
  assert.deepEqual(await page.evaluate(keys=>Object.fromEntries(keys.map(k=>[k,localStorage.getItem(k)])),Object.keys(original)),original);
}
async function main(){
  await fs.access(path.join(repo,'v2','curriculum.js'));
  await openServer();
  const executablePath=process.env.CHROMIUM_PATH||'/usr/bin/chromium';
  browser=await chromium.launch({executablePath,headless:true,args:['--no-sandbox','--disable-dev-shm-usage']});
  const contexts=[
    ['mobile', {viewport:{width:360,height:800}, isMobile:true, deviceScaleFactor:1, hasTouch:true}],
    ['desktop', {viewport:{width:1440,height:900}}]
  ];
  for(const [name,opts] of contexts){
    const context=await browser.newContext(opts);
    const page=await context.newPage();
    const errors=[];
    page.on('pageerror',err=>errors.push(err.message));
    page.on('response',resp=>{if(resp.url().startsWith(base) && resp.status()>=400) errors.push('HTTP '+resp.status()+' '+resp.url());});
    await page.goto(base);
    await page.getByRole('heading',{name:'Vandaag samen dansen',exact:true}).waitFor();
    assert.equal(await page.locator('[data-action="today-duration"]').count(),3);
    await page.locator('[data-action="today-duration"][data-value="30"]').click();
    assert.equal(await page.locator('[data-action="today-duration"][data-value="30"]').getAttribute('aria-pressed'),'true');
    await page.locator('[data-action="today-start"]').click();
    await page.locator('#timer-display').waitFor();
    assert.equal(await page.locator('#timer-display').innerText(),'05:00');
    await page.locator('[data-action="stop-session"]').click();
    await page.locator('.bottom-nav a[href="#home"]').click();
    await page.getByRole('heading',{name:'Vandaag samen dansen',exact:true}).waitFor();
    await page.evaluate(o=>Object.entries(o).forEach(([k,v])=>localStorage.setItem(k,v)),original);
    await noOverflow(page,name+' dashboard');
    pass(name+' dashboard renders with no horizontal overflow');

    await page.locator('.bottom-nav a[href="#learn"]').click();
    await page.getByRole('heading',{name:'Leren',exact:true}).waitFor();
    assert.equal(await page.locator('.lesson-row').count(),28);
    await noOverflow(page,name+' course list');
    await page.locator('.tab[href="#learn/0"]').click();
    await page.waitForFunction(()=>document.querySelectorAll('.lesson-row').length===3);
    await page.locator('.tab[href="#learn"]').click();
    await page.waitForFunction(()=>document.querySelectorAll('.lesson-row').length===28);
    await page.locator('#lesson-search').fill('0.1');
    assert.equal(await page.locator('.lesson-row').count(),1);
    await page.locator('#lesson-search').fill('');
    assert.equal(await page.locator('.lesson-row').count(),28);
    pass(name+' course has 28 lessons, phase and search filters work');

    const fixture=await page.evaluate(async()=>{const {lessons}=await import('./curriculum.js');return lessons[0];});
    await page.locator('.lesson-row').first().click();
    await page.getByRole('heading',{name:fixture.title,exact:true}).waitFor();
    await noOverflow(page,name+' lesson overview');
    await action(page,'lesson-tab','roles').click();
    await action(page,'role','nicky').click();
    assert.equal(await page.getByRole('heading',{name:'Nicky · leiden',exact:true}).count(),1);
    assert.equal(await page.getByRole('heading',{name:'Linda · volgen',exact:true}).count(),0);
    await action(page,'role','linda').click();
    assert.equal(await page.getByRole('heading',{name:'Nicky · leiden',exact:true}).count(),0);
    assert.equal(await page.getByRole('heading',{name:'Linda · volgen',exact:true}).count(),1);
    await action(page,'role','together').click();
    assert.equal(await page.getByRole('heading',{name:'Nicky · leiden',exact:true}).count(),1);
    assert.equal(await page.getByRole('heading',{name:'Linda · volgen',exact:true}).count(),1);
    await noOverflow(page,name+' lesson roles');
    pass(name+' lesson opens and role switching updates content');

    await action(page,'favorite').click();
    assert.equal(await action(page,'favorite').getAttribute('aria-pressed'),'true');
    await action(page,'lesson-tab','check').click();
    await action(page,'status','mastered').click();
    assert.equal(await action(page,'status','mastered').getAttribute('aria-pressed'),'false');
    assert.match(await page.locator('#toast').innerText(),/Vink eerst/);
    const wrong=(fixture.quiz.answer+1)%fixture.quiz.options.length;
    await action(page,'quiz',String(wrong)).click();
    assert.match(await page.locator('.quiz-options').locator('..').innerText(),/Nog niet/);
    await action(page,'quiz',String(fixture.quiz.answer)).click();
    assert.match(await page.locator('.quiz-options').locator('..').innerText(),/Goed!/);
    await action(page,'status','mastered').click();
    assert.equal(await action(page,'status','mastered').getAttribute('aria-pressed'),'false');
    const boxes=page.locator('[data-check]');
    assert.equal(await boxes.count(),fixture.mastery.length);
    for(let i=0;i<fixture.mastery.length;i++) await boxes.nth(i).check();
    await action(page,'status','mastered').click();
    assert.equal(await action(page,'status','mastered').getAttribute('aria-pressed'),'true');
    await boxes.first().uncheck();
    assert.equal(await action(page,'status','practicing').getAttribute('aria-pressed'),'true');
    await boxes.first().check();
    await action(page,'status','mastered').click();
    await noOverflow(page,name+' lesson evaluation');
    pass(name+' quiz and all mastery criteria gate mastery; unchecking resets status');

    const note='Verifieer opslag — '+name;
    await page.locator('#lesson-note').fill(note);
    await action(page,'save-note').click();
    await page.reload();
    await page.getByRole('heading',{name:fixture.title,exact:true}).waitFor();
    assert.equal(await action(page,'favorite').getAttribute('aria-pressed'),'true');
    await action(page,'lesson-tab','check').click();
    assert.equal(await page.locator('#lesson-note').inputValue(),note);
    assert.equal(await action(page,'status','mastered').getAttribute('aria-pressed'),'true');
    await checkLegacy(page);
    pass(name+' favorite, note, and mastery persist after reload; v1 localStorage unchanged');

    await page.locator('.bottom-nav a[href="#practice"]').click();
    await page.getByRole('heading',{name:'Samen oefenen',exact:true}).waitFor();
    await page.locator('#duration').selectOption('10');
    const durations=await page.locator('#session-plan .practice-steps .muted').allTextContents();
    assert.equal(durations.reduce((sum,s)=>sum+Number(s.match(/\d+/)[0]),0),10);
    await noOverflow(page,name+' practice plan');
    await action(page,'start-session').click();
    await page.locator('#timer-display').waitFor();
    assert.equal(await page.locator('#timer-display').innerText(),'02:00');
    await action(page,'toggle-timer').click();
    await page.waitForFunction(()=>document.querySelector('#timer-display')?.textContent==='01:59');
    await action(page,'toggle-timer').click();
    const paused=await page.locator('#timer-display').innerText();
    await page.waitForTimeout(1100);
    assert.equal(await page.locator('#timer-display').innerText(),paused);
    await action(page,'next-step').click();
    assert.match(await page.locator('.section-head').innerText(),/Onderdeel 2 van 4/);
    await action(page,'next-step').click();
    await action(page,'next-step').click();
    await action(page,'next-step').click();
    await page.getByRole('heading',{name:'Goed gedanst!',exact:true}).waitFor();
    await page.locator('a[href="#progress"].button').click();
    await page.getByRole('heading',{name:'Jullie voortgang',exact:true}).waitFor();
    assert.match(await page.locator('#main').innerText(),/10 min gepland/);
    await noOverflow(page,name+' progress');
    pass(name+' practice duration, timer start/pause, step navigation, and diary work');

    await route(page,'metronome','Visuele metronoom');
    await page.locator('#bpm').fill('120');
    assert.equal(await page.locator('#bpm-value').innerText(),'120');
    await action(page,'toggle-beat').click();
    await page.waitForFunction(()=>document.querySelector('.beat.active')?.textContent==='2');
    await action(page,'toggle-beat').click();
    assert.equal(await page.locator('.beat.active').count(),0);
    await noOverflow(page,name+' visual metronome');
    pass(name+' visual metronome changes tempo and beat; start/stop work');

    await route(page,'theory','Theorie');
    await page.locator('#theory-search').fill('Rotatieas');
    assert.equal(await page.locator('#theory-results .card').count(),1);
    await noOverflow(page,name+' theory');
    await action(page,'settings').click();
    await page.getByRole('heading',{name:'Instellingen',exact:true}).waitFor();
    await noOverflow(page,name+' settings');
    await checkLegacy(page);
    assert.equal(errors.length,0,name+' browser errors: '+errors.join('; '));
    pass(name+' theory and settings work; no browser page errors or local resource errors');
    await context.close();
  }
}
(async()=>{
  try{await main();console.log('PASS: '+steps.length+' grouped checks');}
  catch(err){console.error('FAIL',err.stack||err);process.exitCode=1;}
  finally{if(browser)await browser.close();if(server)await new Promise(r=>server.close(r));}
})();
