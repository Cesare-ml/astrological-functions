import test from 'node:test';
import assert from 'node:assert/strict';
import {calculateVirgoStarsStarContacts as contacts} from '../src/virgostars-star-contacts.mjs';
import {calculateVirgoStarsStudioStarContacts as studio} from '../src/virgostars-star-contacts.mjs';

test('axis horizon bands use caller-provided north-east azimuth and independent altitude orb',()=>{
  for(const az of [20,90,160])assert.equal(contacts({longitudeDeg:12,trueAltitudeDeg:-0.3,
    azimuthDeg:az,orbDeg:1,points:{}}).axis,'AS');
  for(const az of [200,270,340])assert.equal(contacts({longitudeDeg:12,trueAltitudeDeg:0.7,
    azimuthDeg:az,orbDeg:1,points:{}}).axis,'DS');
  assert.equal(contacts({longitudeDeg:12,trueAltitudeDeg:0.7,azimuthDeg:315,
    orbDeg:0.5,points:{}}).axis,null);
});
test('circular conjunctions include the Aries cusp and no invented contacts',()=>{
  const r=contacts({longitudeDeg:359.7,trueAltitudeDeg:40,azimuthDeg:0,
    orbDeg:1,points:{Sun:0.2,Moon:3,Venus:358.5}});
  assert.deepEqual(r.conjunctions,['Sun']);assert.equal(r.axis,null);
});
test('invalid finite inputs fail before producing astrological facts',()=>{
  assert.throws(()=>contacts({longitudeDeg:Infinity,trueAltitudeDeg:0,azimuthDeg:90,
    orbDeg:1,points:{}}),/Finite/);
});

test('Studio profile preserves strict orb boundaries and 0/360 wrap',()=>{
  const input={longitudeDeg:359.5,trueAltitudeDeg:20,azimuthDeg:40,orbDeg:1,points:{Sun:0,Moon:0.5}};
  assert.deepEqual(studio(input),{conjunctions:['Sun'],axis:null});
  // Existing API intentionally remains inclusive at the exact boundary.
  assert.deepEqual(contacts(input).conjunctions,['Sun','Moon']);
  assert.equal(studio({...input,trueAltitudeDeg:1,azimuthDeg:90}).axis,null);
});
test('Studio profile preserves horizon priority and its legacy meridian labels',()=>{
  const x={longitudeDeg:10,trueAltitudeDeg:0.5,azimuthDeg:0,orbDeg:1,points:{}};
  assert.equal(studio(x).axis,'AS');
  assert.equal(studio({...x,azimuthDeg:270}).axis,'DS');
  assert.equal(studio({...x,trueAltitudeDeg:20,azimuthDeg:180}).axis,'MC');
  assert.equal(studio({...x,trueAltitudeDeg:20,azimuthDeg:359.5}).axis,'IC');
  assert.equal(studio({...x,trueAltitudeDeg:20,azimuthDeg:181}).axis,null);
});
test('Studio profile rejects missing, non-finite and out-of-range inputs',()=>{
  const x={longitudeDeg:10,trueAltitudeDeg:0,azimuthDeg:20,orbDeg:1,points:{}};
  for(const input of [null,{...x,orbDeg:0},{...x,orbDeg:31},{...x,trueAltitudeDeg:91},
    {...x,azimuthDeg:NaN},{...x,points:{Sun:Infinity}}]) assert.throws(()=>studio(input),TypeError);
});
