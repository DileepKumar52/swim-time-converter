export type Course = 'SCY' | 'SCM' | 'LCM';

export type Stroke = 'FR' | 'BK' | 'BR' | 'FL' | 'IM';

export interface CourseInfo {
  id: Course;
  name: string;
  shortName: string;
  poolLengthLabel: string;
  poolLengthUnit: 'yd' | 'm';
  poolLengthValue: number;
  description: string;
}

export interface StrokeInfo {
  id: Stroke;
  name: string;
  shortName: string;
  baseIncrementSeconds: number;
  validDistances: readonly number[];
}

export interface EventMappingRule {
  id: string;
  stroke: Stroke;
  /** Equivalent distance in each course, or null if no standard event exists. */
  distances: Record<Course, number | null>;
  /** Multiplier from SCY to SCM (and distance-adjusted base for SCY to LCM). */
  fFactor: number;
  /** Turn increment in seconds added when moving from short course (25) to long course (50). */
  fIncrementSeconds: number;
  /** Optional explanation when a course is unavailable. */
  unavailableNote?: Partial<Record<Course, string>>;
}

export interface ParsedTime {
  totalSeconds: number;
  minutes: number;
  seconds: number;
  hundredths: number;
  formatted: string;
}

export type ValidationErrorCode =
  | 'EMPTY'
  | 'INVALID_FORMAT'
  | 'NEGATIVE_TIME'
  | 'ZERO_TIME'
  | 'INVALID_SECONDS'
  | 'INVALID_HUNDREDTHS'
  | 'INVALID_MINUTES'
  | 'TIME_TOO_LARGE'
  | 'CONVERSION_NEGATIVE';

export interface ValidationResult {
  ok: true;
  value: ParsedTime;
}

export interface ValidationFailure {
  ok: false;
  code: ValidationErrorCode;
  message: string;
}

export interface ConversionRequest {
  timeInput: string;
  fromCourse: Course;
  toCourse: Course;
  stroke: Stroke;
  /** Distance in the source course (fromCourse). */
  distance: number;
}

export interface ConversionSuccess {
  ok: true;
  inputTime: ParsedTime;
  convertedSeconds: number;
  convertedTime: ParsedTime;
  fromCourse: CourseInfo;
  toCourse: CourseInfo;
  stroke: StrokeInfo;
  fromDistance: number;
  toDistance: number;
  eventLabelFrom: string;
  eventLabelTo: string;
  isEquivalentDistanceChange: boolean;
  isSameCourse: boolean;
  inputPacePer100: ParsedTime;
  convertedPacePer100: ParsedTime;
  inputTurns: number;
  convertedTurns: number;
  fFactor: number;
  fIncrementSeconds: number;
  formulaDescription: string;
  methodologyName: string;
  methodologyAttribution: string;
  notes: string[];
}

export interface ConversionFailure {
  ok: false;
  reason: 'VALIDATION' | 'UNSUPPORTED_EVENT' | 'UNAVAILABLE_MAPPING' | 'CONVERSION_DOMAIN';
  message: string;
  code?: ValidationErrorCode;
}

export type ConversionResult = ConversionSuccess | ConversionFailure;
