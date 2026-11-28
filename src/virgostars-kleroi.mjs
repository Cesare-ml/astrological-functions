/** Compatibility facts for the four luminary and five planetary kleroi. */
import {normalize360} from './index.mjs';

/**
 * VirgoStars' legacy longitude-based day/night rule is deliberately explicit;
 * it is not an astronomical sunrise/altitude calculation. Missing planets
 * yield missing planetary lots, never invented positions.
 */
export function calculateVirgoStarsKleroi({profile, birthTimeKnown, zodiac, ascendantDeg, planets}) {
  if (profile !== 'VIRGOSTARS_LEGACY_V1' || birthTimeKnown !== true || zodiac !== 'TROPICAL')
    throw new TypeError('Explicit legacy profile, tropical zodiac and known birth time required');
  const valid = value => typeof value === 'number' && Number.isFinite(value) && value >= 0 && value < 360;
  if (!valid(ascendantDeg) || !planets || typeof planets !== 'object' || Array.isArray(planets) ||
      !valid(planets.Sun) || !valid(planets.Moon)) throw new TypeError('Valid Ascendant, Sun and Moon required');
  const optional = ['Venus','Mercury','Mars','Jupiter','Saturn'];
  for (const name of optional) if (planets[name] !== undefined && !valid(planets[name]))
    throw new TypeError(`Invalid ${name} longitude`);
  const sect = normalize360(planets.Sun - ascendantDeg) < 180 ? 'NIGHT' : 'DAY';
  const calc = (a,b) => normalize360(ascendantDeg + a - b);
  const daimon = sect === 'DAY' ? calc(planets.Sun, planets.Moon) : calc(planets.Moon, planets.Sun);
  const tyche = sect === 'DAY' ? calc(planets.Moon, planets.Sun) : calc(planets.Sun, planets.Moon);
  const lots = {
    Daimon:daimon, Tyche:tyche,
    Ananke:sect === 'DAY' ? calc(tyche, daimon) : calc(daimon, tyche),
    Basis:sect === 'DAY' ? calc(daimon, tyche) : calc(tyche, daimon),
  };
  const reference = sect === 'DAY'
    ? {Venus:daimon, Mercury:tyche, Mars:tyche, Jupiter:daimon, Saturn:tyche}
    : {Venus:tyche, Mercury:daimon, Mars:daimon, Jupiter:tyche, Saturn:daimon};
  const names = {Venus:'Eros', Mercury:'Hermes', Mars:'Tolma', Jupiter:'Nike', Saturn:'Nemesi'};
  for (const name of optional) if (planets[name] !== undefined) lots[names[name]] = calc(planets[name], reference[name]);
  return Object.freeze({profile, sect, sectMethod:'LEGACY_SUN_ASC_LONGITUDE', lots:Object.freeze(lots)});
}
