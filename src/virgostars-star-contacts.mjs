/** Pure, caller-provided stellar contact geometry. No ephemeris or I/O. */
import {angularSeparation} from './index.mjs';
const finite = x => typeof x==='number' && Number.isFinite(x);
export function calculateVirgoStarsStarContacts(input) {
  if(!input||typeof input!=='object'||Array.isArray(input)||
    !finite(input.longitudeDeg)||!finite(input.trueAltitudeDeg)||
    !finite(input.azimuthDeg)||!finite(input.orbDeg)||
    input.orbDeg<0||input.orbDeg>180||!input.points||
    typeof input.points!=='object'||Array.isArray(input.points))
    throw new TypeError('Finite longitudes, true altitude, north-east azimuth, orb and points are required');
  const conjunctions=[];
  for(const [name,lon] of Object.entries(input.points)) {
    if(!name.trim()||!finite(lon)) throw new TypeError('Invalid stellar contact point');
    if(angularSeparation(input.longitudeDeg,lon)<=input.orbDeg+1e-12) conjunctions.push(name);
  }
  const direction=((input.azimuthDeg%360)+360)%360;
  const axis=Math.abs(input.trueAltitudeDeg)<=input.orbDeg
    ? (direction<180?'AS':'DS') : null;
  return Object.freeze({conjunctions:Object.freeze(conjunctions),axis});
}

/** Opt-in Studio legacy profile; it does not calculate a star's position. */
export function calculateVirgoStarsStudioStarContacts(input) {
  if (!input || typeof input !== 'object' || Array.isArray(input) ||
      ![input.longitudeDeg, input.trueAltitudeDeg, input.azimuthDeg, input.orbDeg].every(finite) ||
      Math.abs(input.trueAltitudeDeg) > 90 || input.orbDeg <= 0 || input.orbDeg > 30 ||
      !input.points || typeof input.points !== 'object' || Array.isArray(input.points)) {
    throw new TypeError('Invalid Studio star contact input');
  }
  const norm = value => ((value % 360) + 360) % 360;
  const distance = (a, b) => Math.abs(((norm(a) - norm(b) + 540) % 360) - 180);
  const conjunctions = [];
  for (const [name, longitude] of Object.entries(input.points)) {
    if (!name || !finite(longitude)) throw new TypeError('Invalid celestial point');
    if (distance(input.longitudeDeg, longitude) < input.orbDeg) conjunctions.push(name);
  }
  const azimuth = norm(input.azimuthDeg);
  const axis = Math.abs(input.trueAltitudeDeg) < input.orbDeg
    ? (azimuth < 180 ? 'AS' : 'DS')
    : distance(azimuth, 180) < input.orbDeg ? 'MC'
    : distance(azimuth, 0) < input.orbDeg ? 'IC' : null;
  return Object.freeze({conjunctions:Object.freeze(conjunctions), axis});
}
