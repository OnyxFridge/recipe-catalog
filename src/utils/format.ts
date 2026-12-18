import { content } from '../data/content';

const FRACTIONS: Array<[number, string]> = [
  [0.25, '¼'],
  [0.33, '⅓'],
  [0.5, '½'],
  [0.67, '⅔'],
  [0.75, '¾'],
];

/** 1.5 -> "1½", 0.33 -> "⅓", 3 -> "3", 2.37 -> "2.37" */
export function formatQuantity(value: number): string {
  if (Number.isInteger(value)) return String(value);

  const rounded = Math.round(value * 100) / 100;
  const whole = Math.floor(rounded);
  const fraction = rounded - whole;
  const match = FRACTIONS.find(([amount]) => Math.abs(amount - fraction) < 0.04);

  if (match) return whole > 0 ? `${whole}${match[1]}` : match[1];
  return String(rounded);
}

/** 80 -> "1 h 20 min", 45 -> "45 min", 60 -> "1 h" */
export function formatMinutes(total: number): string {
  const { hourShort, minuteShort } = content.common;
  const hours = Math.floor(total / 60);
  const minutes = total % 60;

  if (hours === 0) return `${minutes} ${minuteShort}`;
  if (minutes === 0) return `${hours} ${hourShort}`;
  return `${hours} ${hourShort} ${minutes} ${minuteShort}`;
}
