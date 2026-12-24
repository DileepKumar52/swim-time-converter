import type { ParsedTime, ValidationFailure, ValidationResult } from './types.ts';

/** Upper bound to keep displayed values practical and prevent overflow (999:59.99). */
export const MAX_TOTAL_SECONDS = 999 * 60 + 59.99;

/**
 * Formats full-precision seconds into mm:ss.hh (or ss.hh when under 1 minute).
 * Rounding policy: round to nearest hundredth of a second with clean carry-over
 * so 59.999 formats as 1:00.00 rather than 0:60.00.
 */
export function formatSeconds(totalSeconds: number): ParsedTime {
  const roundedHundredths = Math.round(totalSeconds * 100);
  const clampedHundredths = Math.max(0, roundedHundredths);
  const minutes = Math.floor(clampedHundredths / 6000);
  const remainingHundredths = clampedHundredths % 6000;
  const seconds = Math.floor(remainingHundredths / 100);
  const hundredths = remainingHundredths % 100;

  const hhStr = String(hundredths).padStart(2, '0');
  const formatted =
    minutes > 0
      ? `${minutes}:${String(seconds).padStart(2, '0')}.${hhStr}`
      : `${seconds}.${hhStr}`;

  return {
    totalSeconds,
    minutes,
    seconds,
    hundredths,
    formatted,
  };
}

/**
 * Parses and validates a swimming time string.
 * Accepted formats:
 * - "25.45" / "25" / "59.8" / "59.82"
 * - "1:05.30" / "12:45.67" / "65:12.04"
 * - "1:05" (treated as 1:05.00)
 */
export function parseSwimTime(rawInput: string): ValidationResult | ValidationFailure {
  const trimmed = rawInput.trim();

  if (!trimmed) {
    return {
      ok: false,
      code: 'EMPTY',
      message: 'Enter a swimming time (for example, 59.82 or 1:05.30).',
    };
  }

  if (trimmed.startsWith('-')) {
    return {
      ok: false,
      code: 'NEGATIVE_TIME',
      message: 'Swimming time cannot be negative. Enter a positive time.',
    };
  }

  if (!/^[\d:.]+$/.test(trimmed)) {
    return {
      ok: false,
      code: 'INVALID_FORMAT',
      message: 'Use only digits, a colon, and a decimal point (for example, 1:05.30).',
    };
  }

  const colonParts = trimmed.split(':');
  if (colonParts.length > 2) {
    return {
      ok: false,
      code: 'INVALID_FORMAT',
      message: 'Use mm:ss.hh format with at most one colon (for example, 12:45.67).',
    };
  }

  let minutes = 0;
  let secondsAndFraction = colonParts[0];

  if (colonParts.length === 2) {
    const minStr = colonParts[0];
    secondsAndFraction = colonParts[1];

    if (!/^\d+$/.test(minStr)) {
      return {
        ok: false,
        code: 'INVALID_MINUTES',
        message: 'Minutes must be a whole number (for example, 1:05.30).',
      };
    }

    minutes = Number(minStr);
    if (!Number.isSafeInteger(minutes) || minutes < 0) {
      return {
        ok: false,
        code: 'INVALID_MINUTES',
        message: 'Enter a valid non-negative number of minutes.',
      };
    }
  }

  const dotParts = secondsAndFraction.split('.');
  if (dotParts.length > 2) {
    return {
      ok: false,
      code: 'INVALID_FORMAT',
      message: 'Use at most one decimal point for hundredths (for example, 25.45).',
    };
  }

  const secStr = dotParts[0];
  const fracStr = dotParts[1] ?? '';

  if (secStr.length === 0 || !/^\d+$/.test(secStr)) {
    return {
      ok: false,
      code: 'INVALID_SECONDS',
      message: 'Seconds must be a valid whole number (for example, 05 or 45).',
    };
  }

  const seconds = Number(secStr);
  if (colonParts.length === 2 && seconds >= 60) {
    return {
      ok: false,
      code: 'INVALID_SECONDS',
      message: 'Seconds must be between 00 and 59 when minutes are included.',
    };
  }

  if (dotParts.length === 2) {
    if (fracStr.length === 0 || fracStr.length > 2 || !/^\d+$/.test(fracStr)) {
      return {
        ok: false,
        code: 'INVALID_HUNDREDTHS',
        message: 'Hundredths must be 1 or 2 digits between .00 and .99.',
      };
    }
  }

  const hundredths = fracStr.length === 1 ? Number(fracStr) * 10 : Number(fracStr || '0');
  if (hundredths < 0 || hundredths > 99) {
    return {
      ok: false,
      code: 'INVALID_HUNDREDTHS',
      message: 'Hundredths must be between 00 and 99.',
    };
  }

  const totalSeconds = minutes * 60 + seconds + hundredths / 100;

  if (totalSeconds <= 0) {
    return {
      ok: false,
      code: 'ZERO_TIME',
      message: 'Enter a swimming time greater than 0.00.',
    };
  }

  if (totalSeconds > MAX_TOTAL_SECONDS) {
    return {
      ok: false,
      code: 'TIME_TOO_LARGE',
      message: 'Time exceeds the maximum supported value (999:59.99).',
    };
  }

  return {
    ok: true,
    value: formatSeconds(totalSeconds),
  };
}
