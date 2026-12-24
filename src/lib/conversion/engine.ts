import {
  COURSES,
  METHODOLOGY_ATTRIBUTION,
  METHODOLOGY_NAME,
  STROKES,
  findEventRule,
} from './data/standards.ts';
import type { ConversionRequest, ConversionResult, Course } from './types.ts';
import { formatSeconds, parseSwimTime } from './validation.ts';

function computeTurns(distance: number, course: Course): number {
  const poolLength = COURSES[course].poolLengthValue;
  const lengths = Math.ceil(distance / poolLength);
  return Math.max(0, lengths - 1);
}

function buildEventLabel(distance: number, strokeId: keyof typeof STROKES, course: Course): string {
  const unit = COURSES[course].poolLengthUnit;
  return `${distance}${unit} ${STROKES[strokeId].name}`;
}

/**
 * Converts a swimming time between SCY, SCM, and LCM using the
 * Colorado Time Systems / USA Swimming standard formula.
 */
export function convertSwimTime(request: ConversionRequest): ConversionResult {
  const parsed = parseSwimTime(request.timeInput);
  if (!parsed.ok) {
    return {
      ok: false,
      reason: 'VALIDATION',
      code: parsed.code,
      message: parsed.message,
    };
  }

  const { fromCourse, toCourse, stroke, distance } = request;
  const rule = findEventRule(stroke, fromCourse, distance);

  if (!rule) {
    return {
      ok: false,
      reason: 'UNSUPPORTED_EVENT',
      message: `${distance} ${STROKES[stroke].name} is not a standard supported event in ${fromCourse}. Select a listed distance for ${fromCourse}.`,
    };
  }

  const toDistance = rule.distances[toCourse];
  if (toDistance === null) {
    const customNote =
      rule.unavailableNote?.[toCourse] ??
      `No standard ${toCourse} conversion exists for ${buildEventLabel(distance, stroke, fromCourse)}.`;
    return {
      ok: false,
      reason: 'UNAVAILABLE_MAPPING',
      message: customNote,
    };
  }

  const tIn = parsed.value.totalSeconds;
  const { fFactor, fIncrementSeconds } = rule;
  let convertedSeconds = tIn;
  let formulaDescription = '';

  const isSameCourse = fromCourse === toCourse;

  if (isSameCourse) {
    convertedSeconds = tIn;
    formulaDescription = 'Same course selected — no conversion applied.';
  } else if (fromCourse === 'SCY' && toCourse === 'SCM') {
    convertedSeconds = tIn * fFactor;
    formulaDescription = `${tIn.toFixed(2)}s × ${fFactor}`;
  } else if (fromCourse === 'SCM' && toCourse === 'SCY') {
    convertedSeconds = tIn / fFactor;
    formulaDescription = `${tIn.toFixed(2)}s ÷ ${fFactor}`;
  } else if (fromCourse === 'SCM' && toCourse === 'LCM') {
    convertedSeconds = tIn + fIncrementSeconds;
    formulaDescription = `${tIn.toFixed(2)}s + ${fIncrementSeconds.toFixed(2)}s`;
  } else if (fromCourse === 'LCM' && toCourse === 'SCM') {
    convertedSeconds = tIn - fIncrementSeconds;
    formulaDescription = `${tIn.toFixed(2)}s − ${fIncrementSeconds.toFixed(2)}s`;
  } else if (fromCourse === 'SCY' && toCourse === 'LCM') {
    convertedSeconds = tIn * fFactor + fIncrementSeconds;
    formulaDescription = `(${tIn.toFixed(2)}s × ${fFactor}) + ${fIncrementSeconds.toFixed(2)}s`;
  } else if (fromCourse === 'LCM' && toCourse === 'SCY') {
    convertedSeconds = (tIn - fIncrementSeconds) / fFactor;
    formulaDescription = `(${tIn.toFixed(2)}s − ${fIncrementSeconds.toFixed(2)}s) ÷ ${fFactor}`;
  }

  if (!Number.isFinite(convertedSeconds) || convertedSeconds <= 0) {
    return {
      ok: false,
      reason: 'CONVERSION_DOMAIN',
      code: 'CONVERSION_NEGATIVE',
      message: `The entered time (${parsed.value.formatted}) is too fast to subtract the ${fIncrementSeconds.toFixed(2)}s turn increment for ${buildEventLabel(distance, stroke, fromCourse)} → ${toCourse}. Check the entered time.`,
    };
  }

  const inputPaceSeconds = tIn / (distance / 100);
  const convertedPaceSeconds = convertedSeconds / (toDistance / 100);
  const isEquivalentDistanceChange = distance !== toDistance;

  const notes: string[] = [
    'Converted times are performance equivalencies for seeding and benchmarking, not guaranteed future race times.',
  ];

  if (isEquivalentDistanceChange) {
    notes.push(
      `Maps ${buildEventLabel(distance, stroke, fromCourse)} to its standard competition equivalent: ${buildEventLabel(toDistance, stroke, toCourse)}.`
    );
  }

  if (fromCourse !== toCourse && (fromCourse === 'LCM' || toCourse === 'LCM')) {
    notes.push(
      `Applies a ${fIncrementSeconds.toFixed(2)}s ${STROKES[stroke].name.toLowerCase()} turn increment to reflect the difference in push-offs between 25-unit and 50-meter pools.`
    );
  }

  return {
    ok: true,
    inputTime: parsed.value,
    convertedSeconds,
    convertedTime: formatSeconds(convertedSeconds),
    fromCourse: COURSES[fromCourse],
    toCourse: COURSES[toCourse],
    stroke: STROKES[stroke],
    fromDistance: distance,
    toDistance,
    eventLabelFrom: buildEventLabel(distance, stroke, fromCourse),
    eventLabelTo: buildEventLabel(toDistance, stroke, toCourse),
    isEquivalentDistanceChange,
    isSameCourse,
    inputPacePer100: formatSeconds(inputPaceSeconds),
    convertedPacePer100: formatSeconds(convertedPaceSeconds),
    inputTurns: computeTurns(distance, fromCourse),
    convertedTurns: computeTurns(toDistance, toCourse),
    fFactor,
    fIncrementSeconds,
    formulaDescription,
    methodologyName: METHODOLOGY_NAME,
    methodologyAttribution: METHODOLOGY_ATTRIBUTION,
    notes,
  };
}

/**
 * Formats a plain-text summary suitable for clipboard copy.
 */
export function formatConversionSummary(result: ConversionResult): string {
  if (!result.ok) {
    return result.message;
  }

  const lines = [
    `Swim Time Conversion (${result.methodologyName})`,
    `Original:  ${result.inputTime.formatted} — ${result.eventLabelFrom} (${result.fromCourse.id})`,
    `Converted: ${result.convertedTime.formatted} — ${result.eventLabelTo} (${result.toCourse.id})`,
    `Pace /100: ${result.inputPacePer100.formatted}/${result.fromCourse.poolLengthUnit} → ${result.convertedPacePer100.formatted}/${result.toCourse.poolLengthUnit}`,
    `Formula:   ${result.formulaDescription}`,
  ];
  return lines.join('\n');
}
