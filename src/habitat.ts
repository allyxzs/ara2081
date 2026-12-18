// Orbital Habitats Planner core: rotating-ring gravity and life support.
// Order-of-magnitude planning only — no structural/shielding/medical design.

export interface HabitatInput {
  name?: string;
  radius_m: number;
  rpm: number;
  crew: number;
  days: number;
  recycling: number; // 0..1 fraction of water/oxygen loop recovered
}

export interface HabitatResult {
  name: string;
  gravity_g: number;
  tangential_kmh: number;
  circumference_m: number;
  deck_area_m2: number;
  oxygen_kg: number;
  water_makeup_kg: number;
  food_kg: number;
  power_kw: number;
  score: number;
  verdict: string;
}

const G = 9.80665;
const DECK_WIDTH_M = 12;
const O2_KG_PER_PERSON_DAY = 0.84;
const WATER_KG_PER_PERSON_DAY = 3.0; // drinking + hygiene make-up basis
const FOOD_KG_PER_PERSON_DAY = 0.62; // dry mass
const POWER_KW_PER_PERSON = 1.4; // life support + habitat systems share

function check(cond: boolean, msg: string): void {
  if (!cond) throw new Error(msg);
}

export function validate(h: HabitatInput): void {
  check(Number.isFinite(h.radius_m) && h.radius_m > 0 && h.radius_m <= 10000, "radius_m must be in (0,10000]");
  check(Number.isFinite(h.rpm) && h.rpm >= 0 && h.rpm <= 10, "rpm must be in [0,10]");
  check(Number.isInteger(h.crew) && h.crew >= 1 && h.crew <= 100000, "crew must be an integer in [1,100000]");
  check(Number.isFinite(h.days) && h.days > 0 && h.days <= 36500, "days must be in (0,36500]");
  check(Number.isFinite(h.recycling) && h.recycling >= 0 && h.recycling <= 1, "recycling must be in [0,1]");
}

/** Artificial gravity at the rim, in Earth g. a = omega^2 * r. */
export function gravityG(radiusM: number, rpm: number): number {
  const omega = (rpm * 2 * Math.PI) / 60;
  return (omega * omega * radiusM) / G;
}

/** Spin rate needed for a target gravity at a given radius. */
export function rpmForGravity(radiusM: number, targetG: number): number {
  check(radiusM > 0 && targetG >= 0, "radius and target gravity must be positive");
  const omega = Math.sqrt((targetG * G) / radiusM);
  return (omega * 60) / (2 * Math.PI);
}

function clamp(v: number, lo: number, hi: number): number {
  return Math.min(hi, Math.max(lo, v));
}

export function plan(h: HabitatInput): HabitatResult {
  validate(h);
  const g = gravityG(h.radius_m, h.rpm);
  const omega = (h.rpm * 2 * Math.PI) / 60;
  const circumference = 2 * Math.PI * h.radius_m;
  const personDays = h.crew * h.days;
  // Make-up mass is what recycling fails to recover over the mission.
  const loss = 1 - h.recycling;
  const oxygen = O2_KG_PER_PERSON_DAY * personDays * loss;
  const water = WATER_KG_PER_PERSON_DAY * personDays * loss;
  const food = FOOD_KG_PER_PERSON_DAY * personDays;
  const power = POWER_KW_PER_PERSON * h.crew;
  // Comfort: near 1 g is best; fast spin (Coriolis / motion sickness) and
  // tiny radius (head-to-foot gradient) both hurt.
  const gravityPenalty = Math.abs(1 - g) * 55;
  const spinPenalty = Math.max(0, h.rpm - 2) * 14;
  const gradientPenalty = h.radius_m < 50 ? (50 - h.radius_m) * 0.5 : 0;
  const score = Math.round(clamp(100 - gravityPenalty - spinPenalty - gradientPenalty, 0, 100) * 10) / 10;
  const verdict = h.rpm > 3 ? "spin_sick" : g < 0.35 ? "low_gravity" : "comfortable";
  return {
    name: h.name ?? "Custom",
    gravity_g: Math.round(g * 1000) / 1000,
    tangential_kmh: Math.round(omega * h.radius_m * 3.6 * 10) / 10,
    circumference_m: Math.round(circumference * 10) / 10,
    deck_area_m2: Math.round(circumference * DECK_WIDTH_M),
    oxygen_kg: Math.round(oxygen),
    water_makeup_kg: Math.round(water),
    food_kg: Math.round(food),
    power_kw: Math.round(power * 10) / 10,
    score,
    verdict,
  };
}

export function analyze(list: HabitatInput[]): HabitatResult[] {
  check(Array.isArray(list) && list.length > 0, "no habitats given");
  return list.map(plan).sort((x, y) => y.score - x.score);
}

/** Fictional, fixed, offline demo habitats. */
export const DEMO: HabitatInput[] = [
  { name: "Aurora Ring (fictional)", radius_m: 220, rpm: 2.0, crew: 120, days: 720, recycling: 0.92 },
  { name: "Harbor Wheel (fictional)", radius_m: 900, rpm: 0.95, crew: 4000, days: 3650, recycling: 0.97 },
  { name: "Pocket Centrifuge (fictional)", radius_m: 18, rpm: 4.5, crew: 6, days: 180, recycling: 0.85 },
  { name: "Slow Garden (fictional)", radius_m: 450, rpm: 1.35, crew: 800, days: 1825, recycling: 0.95 },
];
