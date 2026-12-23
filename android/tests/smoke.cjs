const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const url = pathToFileURL(path.join(__dirname, '../app/src/main/assets/index.html')).href;
(async()=>{
  const browser = await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox']});
  const page = await browser.newPage({viewport:{width:360,height:640},deviceScaleFactor:3});
  const errors=[]; page.on('pageerror', e=>errors.push(e.message));
  await page.goto(url);
  const click = id => page.locator('#'+id).click();
  const get = () => page.evaluate(()=>JSON.parse(localStorage.getItem('cricket-final')));
  async function checkLayout(width,height) {
    await page.setViewportSize({width,height});
    const rects = await page.evaluate(()=>Object.fromEntries(['score0','score1','t-6','singleBtn','doubleBtn','tripleBtn','missBtn','undoBtn','endTurnBtn'].map(id=>{const r=document.getElementById(id).getBoundingClientRect();return [id,{top:r.top,bottom:r.bottom,left:r.left,right:r.right,height:r.height}]})));
    for(const [id,r] of Object.entries(rects))assert(r.bottom<=height+1&&r.right<=width+1&&r.top>=0&&r.left>=0,`clipped ${id} ${width}x${height}: ${JSON.stringify(r)}`);
    assert(rects.missBtn.height>=56);
  }
  for(const [w,h] of [[360,640],[393,720],[320,568],[412,820]]) await checkLayout(w,h);
  await page.setViewportSize({width:360,height:640});
  await page.locator('#name0').fill('Alex');await page.locator('#name1').fill('Sam');
  await click('tripleBtn'); assert.equal((await get()).players[0].marks[0],3);
  await click('doubleBtn');assert.equal((await get()).players[0].score,40);
  await click('missBtn');assert.equal((await get()).active,1);
  await click('tripleBtn');let s=await get();assert.equal(s.selected,1);assert(s.players[1].marks[0]===3);
  assert(await page.locator('#t-0').isDisabled());
  await click('undoBtn');s=await get();assert.equal(s.players[1].marks[0],0);assert.equal(s.selected,0);
  await click('tripleBtn'); await click('t-6');assert(await page.locator('#tripleBtn').isDisabled());
  await click('doubleBtn');assert.equal((await get()).players[1].marks[6],2);
  await page.reload();assert.equal((await get()).players[1].marks[6],2);assert.equal((await get()).darts,2);
  await click('singleBtn');assert.equal((await get()).active,0);
  await click('t-6');await click('doubleBtn');assert.equal((await get()).players[0].marks[6],2);
  await click('singleBtn');assert(await page.locator('#t-6').isDisabled());
  await page.screenshot({path:path.join(__dirname,'../play-store/screenshot-01.png')});
  await click('missBtn');
  // Set up an endgame to test closing the final target, win, persisted dialog and undo.
  await page.evaluate(()=>{const s=JSON.parse(localStorage.getItem('cricket-final'));s.players[0].marks=[3,3,3,3,3,3,2];s.players[1].marks=[3,1,0,0,0,0,2];s.players[0].score=80;s.players[1].score=12;s.active=0;s.selected=6;s.darts=1;s.over=false;localStorage.setItem('cricket-final',JSON.stringify(s))});
  await page.reload();await click('singleBtn');assert((await get()).over);assert(await page.locator('#winner').isVisible());
  await page.waitForTimeout(550);await page.screenshot({path:path.join(__dirname,'../play-store/screenshot-02.png')});
  await page.reload();assert(await page.locator('#winner').isVisible());
  await click('undoWinBtn');assert(!(await get()).over);assert.equal((await get()).players[0].marks[6],2);
  assert.deepEqual(errors,[]);
  console.log('PASS: four portrait viewports, triple/double/overflow, closure lock and selection, miss, three-dart turns, bull, persistence, winning dart, reload, undo, JS errors.');
  const feature = await browser.newPage({viewport:{width:1024,height:500}, deviceScaleFactor:1});
  await feature.setContent(`<!doctype html><html><head><style>*{box-sizing:border-box}body{margin:0;background:#0b1220;color:#f8fafc;font:700 24px system-ui,sans-serif}main{height:500px;display:grid;grid-template-columns:1.1fr .9fr;align-items:center;padding:52px 62px;gap:30px;background:radial-gradient(circle at 80% 0%,#26354d,#0b1220 62%)}h1{margin:0;font-size:70px;line-height:1.03;letter-spacing:-4px}p{font-size:25px;color:#aab8cb;margin:23px 0 0;line-height:1.35}.accent{color:#22c55e}.board{border:2px solid #334155;background:#111827;border-radius:24px;overflow:hidden;text-align:center}.top{display:flex;justify-content:space-around;padding:18px;font-size:42px}.top span:first-child{color:#22c55e}.top span:last-child{color:#60a5fa}.row{display:grid;grid-template-columns:1fr 1fr 1fr;border-top:1px solid #263244;padding:12px;font-size:30px}.row span:nth-child(2){font-size:24px;color:#cbd5e1}.actions{display:flex;gap:8px;padding:12px}.actions b{flex:1;border-radius:9px;background:#26354d;padding:9px 2px;font-size:14px}.actions b:first-child{background:#166534}.actions b:last-child{background:#475569}</style></head><body><main><section><h1>Cricket<br><span class="accent">Darts</span><br>Scorer</h1><p>Two players. One screen.<br>Keep the game moving.</p></section><section class="board"><div class="top"><span>80</span><span>40</span></div><div class="row"><span>⊗</span><span>20</span><span>✕</span></div><div class="row"><span>⊗</span><span>19</span><span>╱</span></div><div class="row"><span>✕</span><span>18</span><span>⊗</span></div><div class="row"><span>╱</span><span>Bull</span><span>—</span></div><div class="actions"><b>Single</b><b>Double</b><b>Triple</b><b>Miss</b></div></section></main></body></html>`);
  await feature.screenshot({path:path.join(__dirname,'../play-store/feature-graphic.png')});
  await browser.close();
})().catch(e=>{console.error(e);process.exit(1)});
