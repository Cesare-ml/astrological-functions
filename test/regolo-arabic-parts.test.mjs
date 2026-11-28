import test from 'node:test';
import assert from 'node:assert/strict';
import {calculateRegoloArabicPartPositions,calculateRegoloArabicParts} from '../src/regolo-arabic-parts.mjs';
const input={ascendantDeg:45,mcDeg:130,cuspsDeg:Array.from({length:12},(_,i)=>(45+i*30)%360),
  planets:{Sun:12,Moon:52,Mercury:85,Venus:120,Mars:152,Jupiter:190,Saturn:260,
    Tyche:20,Daimon:200},sect:'DAY'};
test('preserves 15 Regolo essential parts and twelve Abu Mashar house groups',()=>{
  const result=calculateRegoloArabicParts(input);
  assert.equal(result.essenziali.length,15);
  assert.equal(result.abumashar.length,12);
  assert.equal(result.essenziali[0].nome,'Padre');
  assert.equal(result.essenziali[0].descrizione,'ASC+SOLE-SATURNO');
  assert.equal(result.essenziali[0].lngOffs,45-260);
  assert.equal(result.essenziali[0].nomePianetaHighlight,'Sun');
  assert.ok(result.abumashar.every(group=>group.length>0));
  assert.equal(result.abumashar[3].some(p=>p.nome==='esito'),false);
  assert.equal(result.abumashar[7].some(p=>p.nome==='tempo della morte'),false);
});
test('previous new moon is supplied, never synthesized from missing astronomy',()=>{
  const result=calculateRegoloArabicParts({...input,previousNewMoonDeg:70});
  assert.equal(result.abumashar[3].some(p=>p.nome==='esito'),true);
  assert.equal(result.abumashar[7].some(p=>p.nome==='tempo della morte'),true);
});
test('sect changes the rules; incomplete input fails closed',()=>{
  const day=calculateRegoloArabicParts(input);
  const night=calculateRegoloArabicParts({...input,sect:'NIGHT'});
  assert.notEqual(day.abumashar[0][0].descrizione,night.abumashar[0][0].descrizione);
  assert.throws(()=>calculateRegoloArabicParts({...input,planets:{Sun:12}}),/missing/);
});

test('position adapter resolves planetary, axis and literal references without changing offsets',()=>{
  const x=calculateRegoloArabicPartPositions({...input,previousNewMoonDeg:70});
  assert.equal(x.essenziali[0].longitude,157); // ASC + Sun - Saturn, wrapped
  assert.equal(x.essenziali.find(p=>p.nome==='Matrimonio (Ermete)').longitude,150); // ASC + DS - Venus
  assert.equal(x.abumashar[2].find(p=>p.nome==='morte dei fratelli').longitude,163); // ASC + MC - Sun
  assert.equal(x.essenziali.find(p=>p.nome==='Guadagni').longitude,35); // ASC + cusp 2 - Mercury
  assert.ok(x.abumashar.flat().every(p=>p.longitude>=0 && p.longitude<360));
  assert.ok(Object.isFrozen(x.essenziali[0]));
});
test('night legacy DAIMON spelling and missing new moon are handled explicitly',()=>{
  const night=calculateRegoloArabicPartPositions({...input,sect:'NIGHT'});
  assert.equal(night.abumashar[9].find(p=>p.nome==='compravendita').longitude,225);
  assert.equal(night.abumashar[3].some(p=>p.nome==='esito'),false);
  assert.equal(night.abumashar[7].some(p=>p.nome==='tempo della morte'),false);
  const withMoon=calculateRegoloArabicPartPositions({...input,sect:'NIGHT',previousNewMoonDeg:70});
  assert.equal(withMoon.abumashar[3].some(p=>p.nome==='esito'),true);
  assert.equal(withMoon.abumashar[7].some(p=>p.nome==='tempo della morte'),true);
});
