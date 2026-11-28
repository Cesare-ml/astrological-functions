export declare function calculateVirgoStarsKleroi(input: {
  profile:'VIRGOSTARS_LEGACY_V1'; birthTimeKnown:true; zodiac:'TROPICAL'; ascendantDeg:number;
  planets:Readonly<{Sun:number; Moon:number; Venus?:number; Mercury?:number; Mars?:number; Jupiter?:number; Saturn?:number}>;
}): Readonly<{profile:'VIRGOSTARS_LEGACY_V1'; sect:'DAY'|'NIGHT'; sectMethod:'LEGACY_SUN_ASC_LONGITUDE';
  lots:Readonly<{Daimon:number; Tyche:number; Ananke:number; Basis:number; Eros?:number; Hermes?:number; Tolma?:number; Nike?:number; Nemesi?:number}>}>;
