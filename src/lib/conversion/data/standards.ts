import type { Course, CourseInfo, EventMappingRule, Stroke, StrokeInfo } from '../types.ts';

export const METHODOLOGY_NAME = 'Colorado Time Systems / USA Swimming Standard';
export const METHODOLOGY_ATTRIBUTION =
  'Based on the standard Colorado Time Systems conversion factors and stroke turn increments used across USA Swimming / Hy-Tek / SportsEngine meet entry systems. Factors are gender-neutral.';

export const COURSES: Record<Course, CourseInfo> = {
  SCY: {
    id: 'SCY',
    name: 'Short Course Yards',
    shortName: 'SCY',
    poolLengthLabel: '25 yards',
    poolLengthUnit: 'yd',
    poolLengthValue: 25,
    description: 'Standard U.S. high school, collegiate (NCAA), and winter club competition pool.',
  },
  SCM: {
    id: 'SCM',
    name: 'Short Course Meters',
    shortName: 'SCM',
    poolLengthLabel: '25 meters',
    poolLengthUnit: 'm',
    poolLengthValue: 25,
    description: 'International short-course competition pool (World Aquatics SC Championships, Masters).',
  },
  LCM: {
    id: 'LCM',
    name: 'Long Course Meters',
    shortName: 'LCM',
    poolLengthLabel: '50 meters',
    poolLengthUnit: 'm',
    poolLengthValue: 50,
    description: 'Olympic-size competition pool (World Championships, Olympic Games, summer club meets).',
  },
};

export const COURSE_LIST: readonly CourseInfo[] = [COURSES.SCY, COURSES.SCM, COURSES.LCM];

/**
 * Base stroke turn increments per 50 units (in seconds), sourced from the
 * Colorado Time Systems / USA Swimming standard conversion tables.
 */
export const STROKES: Record<Stroke, StrokeInfo> = {
  FR: {
    id: 'FR',
    name: 'Freestyle',
    shortName: 'Free',
    baseIncrementSeconds: 0.8,
    validDistances: [50, 100, 200, 400, 500, 800, 1000, 1500, 1650],
  },
  BK: {
    id: 'BK',
    name: 'Backstroke',
    shortName: 'Back',
    baseIncrementSeconds: 0.6,
    validDistances: [50, 100, 200],
  },
  BR: {
    id: 'BR',
    name: 'Breaststroke',
    shortName: 'Breast',
    baseIncrementSeconds: 1.0,
    validDistances: [50, 100, 200],
  },
  FL: {
    id: 'FL',
    name: 'Butterfly',
    shortName: 'Fly',
    baseIncrementSeconds: 0.7,
    validDistances: [50, 100, 200],
  },
  IM: {
    id: 'IM',
    name: 'Individual Medley',
    shortName: 'IM',
    baseIncrementSeconds: 0.8,
    validDistances: [100, 200, 400],
  },
};

export const STROKE_LIST: readonly StrokeInfo[] = [
  STROKES.FR,
  STROKES.BK,
  STROKES.BR,
  STROKES.FL,
  STROKES.IM,
];

/** Standard factor for same-distance SCY <-> SCM and SCY <-> LCM events. */
const STANDARD_YARDS_TO_METERS_FACTOR = 1.11;

/**
 * Explicit event mapping table. No missing mappings are fabricated.
 *
 * Scaling rule for same-distance events:
 * - 50  => 1 * baseIncrementSeconds
 * - 100 => 2 * baseIncrementSeconds
 * - 200 => 4 * baseIncrementSeconds
 * - 400 IM => 8 * baseIncrementSeconds (6.40s)
 *
 * Distance Freestyle equivalencies:
 * - 500 SCY <-> 400 SCM <-> 400 LCM (fFactor: 0.8925, fIncre: 6.40s)
 * - 1000 SCY <-> 800 SCM <-> 800 LCM (fFactor: 0.8925, fIncre: 12.80s)
 * - 1650 SCY <-> 1500 SCM <-> 1500 LCM (fFactor: 1.02, fIncre: 24.00s)
 */
export const EVENT_MAPPING_RULES: readonly EventMappingRule[] = [
  // Freestyle
  {
    id: 'FR-50',
    stroke: 'FR',
    distances: { SCY: 50, SCM: 50, LCM: 50 },
    fFactor: STANDARD_YARDS_TO_METERS_FACTOR,
    fIncrementSeconds: STROKES.FR.baseIncrementSeconds * 1,
  },
  {
    id: 'FR-100',
    stroke: 'FR',
    distances: { SCY: 100, SCM: 100, LCM: 100 },
    fFactor: STANDARD_YARDS_TO_METERS_FACTOR,
    fIncrementSeconds: STROKES.FR.baseIncrementSeconds * 2,
  },
  {
    id: 'FR-200',
    stroke: 'FR',
    distances: { SCY: 200, SCM: 200, LCM: 200 },
    fFactor: STANDARD_YARDS_TO_METERS_FACTOR,
    fIncrementSeconds: STROKES.FR.baseIncrementSeconds * 4,
  },
  {
    id: 'FR-500-400',
    stroke: 'FR',
    distances: { SCY: 500, SCM: 400, LCM: 400 },
    fFactor: 0.8925,
    fIncrementSeconds: 6.4,
  },
  {
    id: 'FR-1000-800',
    stroke: 'FR',
    distances: { SCY: 1000, SCM: 800, LCM: 800 },
    fFactor: 0.8925,
    fIncrementSeconds: 12.8,
  },
  {
    id: 'FR-1650-1500',
    stroke: 'FR',
    distances: { SCY: 1650, SCM: 1500, LCM: 1500 },
    fFactor: 1.02,
    fIncrementSeconds: 24.0,
  },

  // Backstroke
  {
    id: 'BK-50',
    stroke: 'BK',
    distances: { SCY: 50, SCM: 50, LCM: 50 },
    fFactor: STANDARD_YARDS_TO_METERS_FACTOR,
    fIncrementSeconds: STROKES.BK.baseIncrementSeconds * 1,
  },
  {
    id: 'BK-100',
    stroke: 'BK',
    distances: { SCY: 100, SCM: 100, LCM: 100 },
    fFactor: STANDARD_YARDS_TO_METERS_FACTOR,
    fIncrementSeconds: STROKES.BK.baseIncrementSeconds * 2,
  },
  {
    id: 'BK-200',
    stroke: 'BK',
    distances: { SCY: 200, SCM: 200, LCM: 200 },
    fFactor: STANDARD_YARDS_TO_METERS_FACTOR,
    fIncrementSeconds: STROKES.BK.baseIncrementSeconds * 4,
  },

  // Breaststroke
  {
    id: 'BR-50',
    stroke: 'BR',
    distances: { SCY: 50, SCM: 50, LCM: 50 },
    fFactor: STANDARD_YARDS_TO_METERS_FACTOR,
    fIncrementSeconds: STROKES.BR.baseIncrementSeconds * 1,
  },
  {
    id: 'BR-100',
    stroke: 'BR',
    distances: { SCY: 100, SCM: 100, LCM: 100 },
    fFactor: STANDARD_YARDS_TO_METERS_FACTOR,
    fIncrementSeconds: STROKES.BR.baseIncrementSeconds * 2,
  },
  {
    id: 'BR-200',
    stroke: 'BR',
    distances: { SCY: 200, SCM: 200, LCM: 200 },
    fFactor: STANDARD_YARDS_TO_METERS_FACTOR,
    fIncrementSeconds: STROKES.BR.baseIncrementSeconds * 4,
  },

  // Butterfly
  {
    id: 'FL-50',
    stroke: 'FL',
    distances: { SCY: 50, SCM: 50, LCM: 50 },
    fFactor: STANDARD_YARDS_TO_METERS_FACTOR,
    fIncrementSeconds: STROKES.FL.baseIncrementSeconds * 1,
  },
  {
    id: 'FL-100',
    stroke: 'FL',
    distances: { SCY: 100, SCM: 100, LCM: 100 },
    fFactor: STANDARD_YARDS_TO_METERS_FACTOR,
    fIncrementSeconds: STROKES.FL.baseIncrementSeconds * 2,
  },
  {
    id: 'FL-200',
    stroke: 'FL',
    distances: { SCY: 200, SCM: 200, LCM: 200 },
    fFactor: STANDARD_YARDS_TO_METERS_FACTOR,
    fIncrementSeconds: STROKES.FL.baseIncrementSeconds * 4,
  },

  // Individual Medley
  {
    id: 'IM-100',
    stroke: 'IM',
    distances: { SCY: 100, SCM: 100, LCM: null },
    fFactor: STANDARD_YARDS_TO_METERS_FACTOR,
    fIncrementSeconds: STROKES.IM.baseIncrementSeconds * 2,
    unavailableNote: {
      LCM: 'The 100 Individual Medley requires four 25-unit lengths (one per stroke). It does not exist in a 50-meter Long Course Meters pool. Use the 200 IM for LCM conversions.',
    },
  },
  {
    id: 'IM-200',
    stroke: 'IM',
    distances: { SCY: 200, SCM: 200, LCM: 200 },
    fFactor: STANDARD_YARDS_TO_METERS_FACTOR,
    fIncrementSeconds: STROKES.IM.baseIncrementSeconds * 4,
  },
  {
    id: 'IM-400',
    stroke: 'IM',
    distances: { SCY: 400, SCM: 400, LCM: 400 },
    fFactor: STANDARD_YARDS_TO_METERS_FACTOR,
    fIncrementSeconds: 6.4,
  },
];

/**
 * Returns the list of valid event distances for a given stroke and course.
 */
export function getAvailableDistances(stroke: Stroke, course: Course): number[] {
  const distances: number[] = [];
  for (const rule of EVENT_MAPPING_RULES) {
    if (rule.stroke !== stroke) continue;
    const dist = rule.distances[course];
    if (dist !== null && !distances.includes(dist)) {
      distances.push(dist);
    }
  }
  return distances.sort((a, b) => a - b);
}

/**
 * Finds the explicit mapping rule matching a stroke, source course, and distance.
 */
export function findEventRule(
  stroke: Stroke,
  sourceCourse: Course,
  distance: number
): EventMappingRule | undefined {
  return EVENT_MAPPING_RULES.find(
    (rule) => rule.stroke === stroke && rule.distances[sourceCourse] === distance
  );
}
