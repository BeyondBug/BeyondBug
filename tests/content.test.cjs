'use strict';
const {test} = require('node:test');
const assert = require('node:assert/strict');
const data = require('../bb/showcase-data.js');
const swarm = data.events.find(event => event.id === 'swarm-2027');

test('SWARM date boundaries use India time regardless of the visitor timezone', () => {
  for (const [time,key] of [
    ['2026-12-30T12:00:00+05:30','open'],
    ['2027-01-06T23:59:59.999+05:30','open'],
    ['2027-01-06T18:30:00Z','live'],
    ['2027-01-08T23:59:59.999+05:30','live'],
    ['2027-01-08T18:30:00Z','conducted']
  ]) assert.equal(data.eventState(swarm,time).key,key,time);
  assert.equal(data.eventState(swarm,'2027-01-01T00:00:00+05:30').remaining,
    Date.parse(swarm.registrationClosesAt)-Date.parse('2027-01-01T00:00:00+05:30'));
});
test('registration and countdown disappear when registration closes', () => {
  for (const time of [swarm.registrationClosesAt,swarm.startsAt,swarm.endsAt]) {
    const state=data.eventState(swarm,time);assert.equal(state.register,false);assert.equal(state.countdown,false);
  }
});
test('a confirmed later session start can have a closed interval', () => {
  const event={...swarm,startsAt:'2027-01-07T09:00:00+05:30'};
  assert.equal(data.eventState(event,'2027-01-07T08:59:00+05:30').key,'closed');
  assert.equal(data.eventState(event,event.startsAt).key,'live');
});
test('invalid schedules fail closed; completed events stay completed', () => {
  for (const event of [{}, {...swarm,startsAt:'invalid'}, {...swarm,endsAt:swarm.startsAt}, {...swarm,registrationClosesAt:swarm.endsAt}]) {
    const state=data.eventState(event);assert.equal(state.register,false);assert.equal(state.countdown,false);
  }
  assert.equal(data.eventState(data.events.find(event=>event.id==='zero-to-hero')).key,'conducted');
});
test('unfilled editorial values are not publishable', () => {
  for (const value of ['', '  ', null,undefined, '[ADD]', '[ADD: count]', 'Count: [ADD number]']) assert.equal(data.isFilled(value),false);
  assert.equal(data.isFilled('AWS Zero To Hero'),true);
});
test('all eight projects retain evidence and the requested featured order', () => {
  assert.deepEqual(Object.keys(data.projects).slice(0,3),['swarm-portal','concord','terrasecure']);
  assert.equal(Object.keys(data.projects).length,8);
  for (const [id,project] of Object.entries(data.projects)) {
    for(const field of ['name','problem','summary'])assert.ok(data.isFilled(project[field]),id+': '+field);
    if(id!=='swarm-portal') {
      assert.match(project.repository,/^https:\/\/github.com\/BeyondBug\/[^/]+$/);
      assert.ok(project.sources.length);assert.ok(project.technologies.length);
    }
    assert.ok(!project.demo || project.demoVerified===true,'unverified demo: '+id);
  }
  assert.equal(data.projects['swarm-portal'].repository,'');
});
test('missing owner details remain empty; perks never become cash', () => {
  assert.equal(data.events[0].participantCount,null);assert.deepEqual(data.events[0].images,[]);
  assert.match(swarm.perks,/vouchers and perks/);assert.doesNotMatch(swarm.perks,/cash/i);
  assert.equal(swarm.recap,null);
  for(const member of Object.values(data.members)){assert.ok(member.highlights.length<=4);assert.ok(member.achievements.length<=3);for(const id of member.achievements)assert.ok(data.memberResults[id]);}
  for(const entry of data.timeline)assert.ok(['Built','Organised','Won','Finalist','Participated'].includes(entry.label));
});

test('Breach Point is attributed only to the participating founders', () => {
  for(const id of ['harish','karan'])assert.ok(data.members[id].achievements.includes('breachpoint-2026'));
  for(const id of ['jashwanth','kadhir'])assert.ok(!data.members[id].achievements.includes('breachpoint-2026'));
  for(const result of Object.values(data.memberResults)){assert.ok(result.proofUrl.startsWith('https://'));assert.ok(result.date);}
  assert.equal(data.memberResults['secleaf-2026'].verification,'team-reported');
});
