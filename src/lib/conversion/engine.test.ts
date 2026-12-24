import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { convertSwimTime, formatConversionSummary } from './engine.ts';
import { getAvailableDistances } from './data/standards.ts';
import { formatSeconds, parseSwimTime } from './validation.ts';

describe('parseSwimTime validation', () => {
  it('accepts valid swimming time formats', () => {
    const cases: Array<[string, number, string]> = [
      ['25.45', 25.45, '25.45'],
      ['59.82', 59.82, '59.82'],
      ['59.8', 59.8, '59.80'],
      ['50', 50, '50.00'],
      ['1:05.30', 65.3, '1:05.30'],
      ['1:05', 65, '1:05.00'],
      ['12:45.67', 765.67, '12:45.67'],
      ['65:12.04', 3912.04, '65:12.04'],
      [' 1:02.05 ', 62.05, '1:02.05'],
    ];

    for (const [input, expectedSec, expectedFmt] of cases) {
      const res = parseSwimTime(input);
      assert.equal(res.ok, true, `Expected "${input}" to be valid`);
      if (res.ok) {
        assert.ok(Math.abs(res.value.totalSeconds - expectedSec) < 1e-9);
        assert.equal(res.value.formatted, expectedFmt);
      }
    }
  });

  it('rejects empty, zero, negative, and malformed inputs', () => {
    const invalid: Array<[string, string]> = [
      ['', 'EMPTY'],
      ['   ', 'EMPTY'],
      ['0', 'ZERO_TIME'],
      ['0:00.00', 'ZERO_TIME'],
      ['-25.45', 'NEGATIVE_TIME'],
      ['1:60.00', 'INVALID_SECONDS'],
      ['2:75.10', 'INVALID_SECONDS'],
      ['25.123', 'INVALID_HUNDREDTHS'],
      ['25.', 'INVALID_HUNDREDTHS'],
      ['1:02:03.45', 'INVALID_FORMAT'],
      ['25..45', 'INVALID_FORMAT'],
      ['abc', 'INVALID_FORMAT'],
      ['1:ab.00', 'INVALID_FORMAT'],
      ['1000:00.00', 'TIME_TOO_LARGE'],
    ];

    for (const [input, expectedCode] of invalid) {
      const res = parseSwimTime(input);
      assert.equal(res.ok, false, `Expected "${input}" to fail`);
      if (!res.ok) {
        assert.equal(res.code, expectedCode, `Input "${input}" expected code ${expectedCode}`);
      }
    }
  });
});

describe('formatSeconds rounding and carry-over', () => {
  it('rounds to nearest hundredth with clean minute/second carry-over', () => {
    assert.equal(formatSeconds(59.994).formatted, '59.99');
    assert.equal(formatSeconds(59.995).formatted, '1:00.00');
    assert.equal(formatSeconds(59.999).formatted, '1:00.00');
    assert.equal(formatSeconds(119.996).formatted, '2:00.00');
    assert.equal(formatSeconds(3599.999).formatted, '60:00.00');
  });
});

describe('convertSwimTime standard reference fixtures', () => {
  it('converts 100 FR SCY (50.00) across all courses', () => {
    const toScm = convertSwimTime({
      timeInput: '50.00',
      fromCourse: 'SCY',
      toCourse: 'SCM',
      stroke: 'FR',
      distance: 100,
    });
    assert.equal(toScm.ok, true);
    if (toScm.ok) {
      assert.equal(toScm.convertedTime.formatted, '55.50');
      assert.equal(toScm.inputTurns, 3);
      assert.equal(toScm.convertedTurns, 3);
    }

    const toLcm = convertSwimTime({
      timeInput: '50.00',
      fromCourse: 'SCY',
      toCourse: 'LCM',
      stroke: 'FR',
      distance: 100,
    });
    assert.equal(toLcm.ok, true);
    if (toLcm.ok) {
      assert.equal(toLcm.convertedTime.formatted, '57.10');
      assert.equal(toLcm.inputTurns, 3);
      assert.equal(toLcm.convertedTurns, 1);
      assert.equal(toLcm.convertedPacePer100.formatted, '57.10');
    }
  });

  it('converts SCM <-> SCY and SCM <-> LCM accurately', () => {
    const scmToScy = convertSwimTime({
      timeInput: '55.50',
      fromCourse: 'SCM',
      toCourse: 'SCY',
      stroke: 'FR',
      distance: 100,
    });
    assert.equal(scmToScy.ok, true);
    if (scmToScy.ok) assert.equal(scmToScy.convertedTime.formatted, '50.00');

    const scmToLcm = convertSwimTime({
      timeInput: '55.50',
      fromCourse: 'SCM',
      toCourse: 'LCM',
      stroke: 'FR',
      distance: 100,
    });
    assert.equal(scmToLcm.ok, true);
    if (scmToLcm.ok) assert.equal(scmToLcm.convertedTime.formatted, '57.10');

    const lcmToScm = convertSwimTime({
      timeInput: '57.10',
      fromCourse: 'LCM',
      toCourse: 'SCM',
      stroke: 'FR',
      distance: 100,
    });
    assert.equal(lcmToScm.ok, true);
    if (lcmToScm.ok) assert.equal(lcmToScm.convertedTime.formatted, '55.50');

    const lcmToScy = convertSwimTime({
      timeInput: '57.10',
      fromCourse: 'LCM',
      toCourse: 'SCY',
      stroke: 'FR',
      distance: 100,
    });
    assert.equal(lcmToScy.ok, true);
    if (lcmToScy.ok) assert.equal(lcmToScy.convertedTime.formatted, '50.00');
  });

  it('applies stroke-specific turn increments for BK, BR, FL, and IM', () => {
    const br = convertSwimTime({
      timeInput: '1:00.00',
      fromCourse: 'SCY',
      toCourse: 'LCM',
      stroke: 'BR',
      distance: 100,
    });
    assert.equal(br.ok, true);
    if (br.ok) assert.equal(br.convertedTime.formatted, '1:08.60'); // 60 * 1.11 + 2.00

    const bk = convertSwimTime({
      timeInput: '2:00.00',
      fromCourse: 'SCY',
      toCourse: 'LCM',
      stroke: 'BK',
      distance: 200,
    });
    assert.equal(bk.ok, true);
    if (bk.ok) assert.equal(bk.convertedTime.formatted, '2:15.60'); // 120 * 1.11 + 2.40

    const fl = convertSwimTime({
      timeInput: '25.00',
      fromCourse: 'SCY',
      toCourse: 'LCM',
      stroke: 'FL',
      distance: 50,
    });
    assert.equal(fl.ok, true);
    if (fl.ok) assert.equal(fl.convertedTime.formatted, '28.45'); // 25 * 1.11 + 0.70

    const im400 = convertSwimTime({
      timeInput: '4:30.00',
      fromCourse: 'SCY',
      toCourse: 'LCM',
      stroke: 'IM',
      distance: 400,
    });
    assert.equal(im400.ok, true);
    if (im400.ok) assert.equal(im400.convertedTime.formatted, '5:06.10'); // 270 * 1.11 + 6.40
  });

  it('converts distance freestyle equivalencies accurately', () => {
    const f500 = convertSwimTime({
      timeInput: '5:00.00',
      fromCourse: 'SCY',
      toCourse: 'LCM',
      stroke: 'FR',
      distance: 500,
    });
    assert.equal(f500.ok, true);
    if (f500.ok) {
      assert.equal(f500.toDistance, 400);
      assert.equal(f500.isEquivalentDistanceChange, true);
      assert.equal(f500.convertedTime.formatted, '4:34.15'); // 300 * 0.8925 + 6.40
      assert.equal(f500.convertedPacePer100.formatted, '1:08.54'); // 274.15 / 4 = 68.5375
    }

    const f1000 = convertSwimTime({
      timeInput: '10:00.00',
      fromCourse: 'SCY',
      toCourse: 'LCM',
      stroke: 'FR',
      distance: 1000,
    });
    assert.equal(f1000.ok, true);
    if (f1000.ok) {
      assert.equal(f1000.toDistance, 800);
      assert.equal(f1000.convertedTime.formatted, '9:08.30'); // 600 * 0.8925 + 12.80
    }

    const f1650 = convertSwimTime({
      timeInput: '16:00.00',
      fromCourse: 'SCY',
      toCourse: 'LCM',
      stroke: 'FR',
      distance: 1650,
    });
    assert.equal(f1650.ok, true);
    if (f1650.ok) {
      assert.equal(f1650.toDistance, 1500);
      assert.equal(f1650.convertedTime.formatted, '16:43.20'); // 960 * 1.02 + 24.00
    }
  });

  it('handles 100 IM validly for SCY <-> SCM and rejects LCM', () => {
    const scyToScm = convertSwimTime({
      timeInput: '1:00.00',
      fromCourse: 'SCY',
      toCourse: 'SCM',
      stroke: 'IM',
      distance: 100,
    });
    assert.equal(scyToScm.ok, true);
    if (scyToScm.ok) assert.equal(scyToScm.convertedTime.formatted, '1:06.60');

    const scyToLcm = convertSwimTime({
      timeInput: '1:00.00',
      fromCourse: 'SCY',
      toCourse: 'LCM',
      stroke: 'IM',
      distance: 100,
    });
    assert.equal(scyToLcm.ok, false);
    if (!scyToLcm.ok) assert.equal(scyToLcm.reason, 'UNAVAILABLE_MAPPING');

    const scmToLcm = convertSwimTime({
      timeInput: '1:06.60',
      fromCourse: 'SCM',
      toCourse: 'LCM',
      stroke: 'IM',
      distance: 100,
    });
    assert.equal(scmToLcm.ok, false);
    if (!scmToLcm.ok) assert.equal(scmToLcm.reason, 'UNAVAILABLE_MAPPING');

    assert.deepEqual(getAvailableDistances('IM', 'LCM'), [200, 400]);
  });

  it('rejects unsupported distances and negative converted results', () => {
    const badDist = convertSwimTime({
      timeInput: '4:00.00',
      fromCourse: 'SCY',
      toCourse: 'LCM',
      stroke: 'FR',
      distance: 400,
    });
    assert.equal(badDist.ok, false);
    if (!badDist.ok) assert.equal(badDist.reason, 'UNSUPPORTED_EVENT');

    const tinyTime = convertSwimTime({
      timeInput: '1.00',
      fromCourse: 'LCM',
      toCourse: 'SCY',
      stroke: 'FR',
      distance: 100,
    });
    assert.equal(tinyTime.ok, false);
    if (!tinyTime.ok) assert.equal(tinyTime.reason, 'CONVERSION_DOMAIN');
  });

  it('handles same-course identity and summary formatting', () => {
    const same = convertSwimTime({
      timeInput: '59.82',
      fromCourse: 'SCY',
      toCourse: 'SCY',
      stroke: 'FR',
      distance: 100,
    });
    assert.equal(same.ok, true);
    if (same.ok) {
      assert.equal(same.isSameCourse, true);
      assert.equal(same.convertedTime.formatted, '59.82');
      const summary = formatConversionSummary(same);
      assert.match(summary, /59\.82/);
      assert.match(summary, /Colorado Time Systems/);
    }
  });
});
