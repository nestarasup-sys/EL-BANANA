import { mapBars, validateData, type Datum, type Bar } from './data.ts';

export const B03_VALUES: readonly Datum[] = [12, 40, 25, 55, 32].map((value, i) => ({ id: `b03-value-${i + 1}`, label: `V${i + 1}`, value }));
export const b03WaveY = (x: number, frame: number): number => {
  if (![x, frame].every(Number.isFinite) || !Number.isInteger(frame) || frame < 0) throw new RangeError('invalid B03 wave frame');
  return 540 + 80 * Math.sin(2 * Math.PI * (x / 960 - frame / 150));
};
export const b03Bars = (data: readonly Datum[] = B03_VALUES): Bar[] => {
  validateData(data); return mapBars(data, 120, 900, 24, 8);
};
