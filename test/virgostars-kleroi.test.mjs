import test from 'node:test';
import assert from 'node:assert/strict';
import {calculateVirgoStarsKleroi} from '../src/virgostars-kleroi.mjs';
const base = {profile:'VIRGOSTARS_LEGACY_V1', birthTimeKnown:true, zodiac:'TROPICAL', ascendantDeg:0};

test('legacy day and night formulas preserve each of the nine kleroi', () => {
  const planets = {Sun:200, Moon:100, Venus:50, Mercury:60, Mars:70, Jupiter:80, Saturn:90};
  assert.deepEqual(calculateVirgoStarsKleroi({...base, planets}).lots,
    {Daimon:100, Tyche:260, Ananke:160, Basis:200, Eros:310, Hermes:160, Tolma:170, Nike:340, Nemesi:190});
  const night = calculateVirgoStarsKleroi({...base, planets:{...planets, Sun:20}});
  assert.equal(night.sect, 'NIGHT');
  assert.deepEqual(night.lots,
    {Daimon:80, Tyche:280, Ananke:160, Basis:200, Eros:130, Hermes:340, Tolma:350, Nike:160, Nemesi:10});
});

test('legacy horizon boundaries and missing planetary inputs are explicit', () => {
  assert.equal(calculateVirgoStarsKleroi({...base, planets:{Sun:0, Moon:10}}).sect, 'NIGHT');
  const result = calculateVirgoStarsKleroi({...base, planets:{Sun:180, Moon:10}});
  assert.equal(result.sect, 'DAY');
  assert.deepEqual(Object.keys(result.lots), ['Daimon','Tyche','Ananke','Basis']);
  assert.ok(Object.isFrozen(result.lots));
  assert.throws(() => calculateVirgoStarsKleroi({...base, birthTimeKnown:false, planets:{Sun:1,Moon:2}}));
  assert.throws(() => calculateVirgoStarsKleroi({...base, planets:{Sun:1,Moon:2,Venus:NaN}}));
});
