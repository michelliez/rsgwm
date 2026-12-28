// Checks that a Chinese headline carries every number and month in the English one,
// allowing for different units: $993 million is 9.93亿.
const EN_UNITS = { trillion: 1e12, t: 1e12, billion: 1e9, b: 1e9, million: 1e6, m: 1e6, thousand: 1e3, k: 1e3 };
const ZH_UNITS = { 万亿: 1e12, 千亿: 1e11, 百亿: 1e10, 十亿: 1e9, 亿: 1e8, 千万: 1e7, 百万: 1e6, 万: 1e4, 千: 1e3 };

const EN_NUMBER = /(\d[\d,]*(?:\.\d+)?)(?:[\s-]*(trillion|billion|million|thousand|percent)\b|([tbmk])\b|(%))?/gi;
const ZH_NUMBER = /(\d[\d,]*(?:\.\d+)?)\s*(万亿|千亿|百亿|十亿|亿|千万|百万|万|千|%)?/g;

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const EN_MONTH = new RegExp(`\\b(${MONTHS.join('|')})(?=\\s+\\d)`, 'g');

function read(digits, unit, units) {
  const percent = unit === '%' || unit === 'percent';
  return { value: Number(digits.replaceAll(',', '')) * (units[unit] ?? 1), percent };
}

export function sameNumbers(english, chinese) {
  const found = [...chinese.matchAll(ZH_NUMBER)].map(m => read(m[1], m[2], ZH_UNITS));
  const expected = [...english.matchAll(EN_NUMBER)].map(m => read(m[1], (m[2] ?? m[3] ?? m[4])?.toLowerCase(), EN_UNITS));

  const months = [...english.matchAll(EN_MONTH)].map(m => MONTHS.indexOf(m[1]) + 1);

  return months.every(month => new RegExp(`(?<!\\d)${month}月`).test(chinese))
    && expected.every(a => found.some(b => a.percent === b.percent && Math.abs(a.value - b.value) <= a.value * 1e-9))
    && (!/\btrillions\b/i.test(english) || /[数几]万亿/.test(chinese))
    && (!/\bbillions\b/i.test(english) || /[数几]十亿/.test(chinese))
    && (!/\bmillions\b/i.test(english) || /[数几]百万/.test(chinese));
}
