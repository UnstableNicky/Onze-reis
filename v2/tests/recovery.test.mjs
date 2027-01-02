import test from 'node:test';
import assert from 'node:assert/strict';
globalThis.localStorage={getItem:()=>null,setItem(){},removeItem(){}};
const {recoveryProof,recoveryPassword,connect}=await import('../sync.js');
const email='test@example.invalid';
const url='https://ycjpkvtjqwvexleauieh.supabase.co/auth/v1/verify?token=synthetic-test-token-123456789&type=recovery&redirect_to=https%3A%2F%2Fexample.invalid';
test('valid recovery link extracts only token hash, code verifies with email',()=>{
 assert.deepEqual(recoveryProof(url,email),{token_hash:'synthetic-test-token-123456789',type:'recovery'});
 assert.deepEqual(recoveryProof('12345678',email),{email,token:'12345678',type:'recovery'});
});
test('rejects spoofed, other-purpose, incomplete and ambiguous links',()=>{
 for(const bad of [url.replace('supabase.co','evil.test'),url.replace('type=recovery','type=signup'),url.replace('auth/v1/verify','auth/v1/token'),url+'&token=another-token',url.replace('synthetic-test-token-123456789','short'),url+'#access_token=secret','', '12345'])assert.throws(()=>recoveryProof(bad,email));
});
test('new password is required and confirmed, never generated',()=>{
 assert.throws(()=>recoveryPassword('short','short'));
 assert.throws(()=>recoveryPassword('synthetic-password-one','synthetic-password-two'));
 assert.equal(recoveryPassword('synthetic-password-one','synthetic-password-one'),'synthetic-password-one');
});
test('recovery requires verified email; no database synchronization before password update',async()=>{
 const calls=[];let authHandler;const session={user:{id:'test-id',email}};
 const service={auth:{
  onAuthStateChange(fn){authHandler=fn},
  async resetPasswordForEmail(e){calls.push('request:'+e);return {error:null}},
  async verifyOtp(proof){calls.push('verify:'+proof.type);return {data:{user:session.user,session},error:null}},
  async updateUser({password}){calls.push('update');return {data:{user:session.user},error:null}},
  async getSession(){return {data:{session}}},
  async signOut(){return {error:null}}
 },from(name){calls.push('db:'+name);return {select(){return {async maybeSingle(){return {data:null,error:null}}}}}}};
 Object.defineProperty(globalThis,'navigator',{value:{onLine:true},configurable:true});
 globalThis.window={addEventListener(){}};
 globalThis.document={addEventListener(){},hidden:false};
 const oldInterval=globalThis.setInterval;globalThis.setInterval=()=>0;
 const cloud=connect({},()=>{},()=>{},service);
 globalThis.setInterval=oldInterval;
 await assert.rejects(cloud.completeRecovery('synthetic-password-one','synthetic-password-one'));
 await cloud.requestRecovery(email);assert.equal(cloud.info().recovery.stage,'waiting');
 await cloud.verifyRecovery(url);assert.equal(cloud.info().recovery.stage,'password');
 await cloud.sync();assert.deepEqual(calls,['request:'+email,'verify:recovery']);
 await cloud.completeRecovery('synthetic-password-one','synthetic-password-one');
 assert.equal(cloud.info().recovery,null);assert.deepEqual(calls,['request:'+email,'verify:recovery','update','db:dance_v2_members']);
});
