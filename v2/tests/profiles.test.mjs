import test from 'node:test';
import assert from 'node:assert/strict';
const map=new Map();
globalThis.localStorage={getItem:k=>map.get(k)||null,setItem:(k,v)=>map.set(k,v),removeItem:k=>map.delete(k)};
const {openStore,empty,decide,equal,progress}=await import('../sync.js');
const defaults={version:1,theme:'system',role:'together',lesson:{},sessions:[],dashboardResume:{},last:null};
const sample={...empty(),lesson:{'1.1':{quiz:true}}};
const other={...empty(),lesson:{'1.2':{quiz:true}}};
test('legacy saved progress is kept in Samen and personal profiles are independent',()=>{
 map.clear();map.set('onze-dansreis-v2-preview',JSON.stringify({...defaults,...sample,theme:'dark'}));
 const store=openStore(defaults);
 assert.deepEqual(store.get('together'),sample);assert.deepEqual(store.get('nicky'),empty());
 store.switch('nicky');store.write('nicky',{...store.view('nicky'),...other});
 assert.deepEqual(store.get('together'),sample);assert.deepEqual(store.get('linda'),empty());
 const again=openStore(defaults);assert.equal(again.active(),'nicky');assert.deepEqual(again.get('nicky'),other);assert.equal(again.view('linda').theme,'dark');
 assert.equal(JSON.parse(map.get('onze-dansreis-v2-preview')).lesson['1.1'].quiz,true);
});
test('first upload, first download and explicit conflict, no silent overwrite',()=>{
 const meta={revision:0,base:empty()};
 assert.equal(decide(sample,meta,null).type,'push');
 assert.equal(decide(empty(),meta,{revision:1,progress:sample}).type,'pull');
 assert.equal(decide(other,meta,{revision:1,progress:sample}).type,'conflict');
 assert.equal(decide(sample,meta,{revision:1,progress:sample}).type,'same');
});
test('offline changes, remote changes and simultaneous edits',()=>{
 const meta={revision:1,base:sample};
 assert.equal(decide(other,meta,{revision:1,progress:sample}).type,'push');
 assert.equal(decide(sample,meta,{revision:2,progress:other}).type,'pull');
 assert.equal(decide(empty(),meta,{revision:2,progress:other}).type,'conflict');
 assert.equal(decide(empty(),meta,{revision:1,progress:sample}).type,'push');
});
test('reset and conflict archive stay scoped, and failed write leaves existing state intact',()=>{
 map.clear();const store=openStore(defaults);
 store.write('together',{...defaults,...sample});store.write('nicky',{...defaults,...other});
 store.archive('nicky',{local:other,cloud:sample,revision:1});store.sync('nicky',sample,{revision:1,base:sample});
 store.write('nicky',{...defaults,...empty()});
 assert.deepEqual(store.get('together'),sample);assert.deepEqual(store.get('nicky'),empty());assert.deepEqual(store.backup().archives[0].local,other);
 const save=localStorage.setItem;localStorage.setItem=()=>{throw Error('quota')};assert.throws(()=>store.write('together',{...defaults,...empty()}));localStorage.setItem=save;assert.deepEqual(store.get('together'),sample);
});
test('comparison ignores object field ordering',()=>assert(equal({b:2,a:1},{a:1,b:2})));
