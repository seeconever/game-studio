// every number you may want to tune, metres and seconds

export const S = {
  seed: 7,
  length: 820, halfWidth: 9, slope: 0.27,
  startR: 0.45, minR: 0.28, maxR: 2.6,
  growPerMetre: 0.0008, deepSnow: 0.012,
  speedSmall: 11, speedBig: 23, speedUp: 1.1,          // seconds to reach target speed
  sideSmall: 10.5, sideBig: 8.5, gripSmall: 0.08, gripBig: 0.24, // seconds to full side speed
  curvePush: 2.2,
  biteShare: 0.34, biteSpeed: 0.45, safeTime: 0.8,
  smashGain: 0.035, smashSpeed: 0.93,
  pauseLight: 0.05, pauseHeavy: 0.12,
  shake: 0.2, shakeAngle: 0.022,
  camBack: 8.2, camUp: 4.1, camAhead: 1.1, camLag: 0.15,
  fov: 58, fovFast: 68,
  firstDanger: 62, rowGap: 1.32,                       // seconds between rows
};
export type Kind = 'stump' | 'fence' | 'snowman' | 'rock' | 'cabin' | 'pine'; // need = ball radius that breaks it, half = half width that touches

export const THINGS: Record<Kind, {
  need: number;
  half: number;
  deep: number;
  heavy: boolean
}> = {
  stump: { need: 0.52, half: 0.5, deep: 0.5, heavy: false },
  fence: { need: 0.8, half: 1.7, deep: 0.25, heavy: false },
  snowman: { need: 1.05, half: 0.75, deep: 0.75, heavy: false },
  rock: { need: 1.5, half: 1.15, deep: 1.1, heavy: true },
  cabin: { need: 2.1, half: 2.0, deep: 1.8, heavy: true },
  pine: { need: 99, half: 0.6, deep: 0.6, heavy: true },
};
