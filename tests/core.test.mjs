import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createHmac} from 'node:crypto';
import {signatureValid,externalId,escapeXml} from '../src/lib/safe.mjs';
import {safeUrl,slugify,terminalResponse} from '../src/lib/shared.mjs';
import {createBugs,stepBug} from '../src/components/bugs/engine.ts';
test('webhooks accept an authentic exact payload and reject altered bodies',()=>{const raw='{"organization":{"login":"BeyondBug"}}';const secret='unit-test-only-secret';const signature='sha256='+createHmac('sha256',secret).update(raw).digest('hex');assert.equal(signatureValid(raw,signature,secret),true);assert.equal(signatureValid(raw+' ',signature,secret),false);assert.equal(signatureValid(raw,'sha256=bad',secret),false);assert.equal(signatureValid(raw,signature,''),false);assert.equal(signatureValid(raw,null,secret),false)});
test('source-scoped deterministic IDs prevent duplicate candidates without cross-source collisions',()=>{assert.equal(externalId('release',123),externalId('release',123));assert.notEqual(externalId('release',123),externalId('ctf',123));assert.match(externalId('release',123),/^candidate-[a-f0-9]{40}$/)});
test('URL policy excludes code, credentials and non-TLS sources',()=>{for(const url of ['javascript:alert(1)','data:text/html,<script>','http://example.com','https://user:pass@example.com','//example.com',undefined])assert.equal(safeUrl(url),undefined);assert.equal(safeUrl('https://github.com/BeyondBug'),'https://github.com/BeyondBug')});
test('RSS escaping prevents markup injection',()=>assert.equal(escapeXml('<script a="x">&\'test\''),'&lt;script a=&quot;x&quot;&gt;&amp;&apos;test&apos;'));
test('terminal interprets a fixed command vocabulary and treats code as text',()=>{assert.match(terminalResponse('sudo beyondbug'),/Access granted/);assert.match(terminalResponse('PROJECTS'),/Explore \/projects/);assert.match(terminalResponse('process.exit(1)'),/Command not found/);assert.equal(slugify('Breach Point ’26!'),'breach-point-26')});
test('insect population is bounded and has six anatomy families',()=>{const bugs=createBugs(12,600,400);assert.equal(bugs.length,12);assert.equal(new Set(bugs.map(b=>b.kind)).size,6);assert.ok(bugs.every(b=>b.x>=0&&b.x<=600&&b.y>=0&&b.y<=400))});
test('resting insects remain still; long simulation stays in bounds',()=>{const b=createBugs(1,600,400)[0];b.rest=2;const start={x:b.x,y:b.y};stepBug(b,.1,600,400,{x:-1000,y:-1000},[]);assert.equal(b.x,start.x);assert.equal(b.y,start.y);b.rest=0;for(let i=0;i<15000;i++)stepBug(b,.04,600,400,{x:300,y:200},[]);assert.ok(Number.isFinite(b.angle));assert.ok(b.x>=5&&b.x<=595&&b.y>=5&&b.y<=395)});

test('arthropod rigs use species-specific leg counts',()=>{
  const bugs=createBugs(6,600,400);
  assert.deepEqual(bugs.map(b=>b.legs.length),[6,6,6,8,6,22]);
});
test('feet remain planted in world coordinates between steps',()=>{
  const random=Math.random;
  Math.random=()=>0.5;
  try{
    const bug=createBugs(1,600,400)[0];
    bug.target=bug.angle;
    const start={x:bug.x,y:bug.y};
    const feet=bug.legs.map(leg=>({...leg.foot}));
    stepBug(bug,0.01,600,400,{x:-1000,y:-1000},[]);
    assert.ok(Math.hypot(bug.x-start.x,bug.y-start.y)>0);
    assert.deepEqual(bug.legs.map(leg=>leg.foot),feet);
  }finally{Math.random=random}
});
test('articulated feet stay finite through turns and stepping cycles',()=>{
  const bugs=createBugs(6,800,600);
  for(let i=0;i<2000;i++)for(const bug of bugs)stepBug(bug,0.04,800,600,{x:400,y:300},[]);
  for(const bug of bugs)for(const leg of bug.legs){
    assert.ok(Number.isFinite(leg.foot.x)&&Number.isFinite(leg.foot.y));
    assert.ok(leg.swing>=0&&leg.swing<=1);
  }
});
