const { readFileSync } = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const path = require('node:path');
const script = readFileSync(path.join(__dirname,'../app/src/main/assets/index.html'),'utf8').match(/<script>([\s\S]*?)<\/script>/)[1];
let saved;
function launch() {
  const nodes = new Map();
  const get = id => {
    if (!nodes.has(id)) nodes.set(id,{id,value:id==='name0'?'Player 1':id==='name1'?'Player 2':'',textContent:'',disabled:false,classList:{toggle(){},add(){},remove(){}},setAttribute(){},appendChild(){},getContext(){return {setTransform(){}}}});
    return nodes.get(id);
  };
  const ctx = vm.createContext({
    document:{getElementById:get,createElement:()=>get('row-created'),addEventListener(){},visibilityState:'visible'},
    localStorage:{getItem:()=>saved??null,setItem:(_k,v)=>saved=v},
    navigator:{},requestAnimationFrame(){},matchMedia:()=>({matches:true}),confirm:()=>true,
    window:{},console
  });
  vm.runInContext(script,ctx);
  return {get,run:s=>vm.runInContext(s,ctx),state:()=>JSON.parse(saved)};
}
let t=launch();
t.run('throwDart(3)');assert.equal(t.state().players[0].marks[0],3);
t.run('throwDart(2)');assert.equal(t.state().players[0].score,40);
t.run('miss()');assert.equal(t.state().active,1);
t.run('throwDart(3)');assert.equal(t.state().selected,1);assert(t.get('t-0').disabled);
t.run('undo()');assert.equal(t.state().players[1].marks[0],0);assert.equal(t.state().selected,0);
t.run('throwDart(3);state.selected=6;render();throwDart(3)');assert.equal(t.state().players[1].marks[6],0);assert(t.get('tripleBtn').disabled);
t.run('throwDart(2)');assert.equal(t.state().players[1].marks[6],2);
t=launch();assert.equal(t.state().darts,2);
t.run('throwDart(1)');assert.equal(t.state().active,0);
t.run('state.selected=6;throwDart(2);throwDart(1)');assert(t.get('t-6').disabled);
t.run('state.players[0].marks=[3,3,3,3,3,3,2];state.players[1].marks=[3,1,0,0,0,0,2];state.selected=6;state.players[0].score=80;state.players[1].score=12;state.active=0;state.darts=1;render();throwDart(1)');
assert(t.state().over);t=launch();assert(t.state().over);
t.run('undo()');assert(!t.state().over);assert.equal(t.state().players[0].marks[6],2);
t.run('newGame(true);state.players[0].marks[0]=2;state.players[1].marks[0]=3;throwDart(3)');assert.equal(t.state().players[0].score,0);
console.log('PASS: scoring, doubles and triples, overflow, both closed, Bull, misses, turns, undo and persistence, game over and restore.');
