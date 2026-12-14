export type Datum = Readonly<{ id: string; label: string; value: number }>;
export type Bar = Readonly<{ id: string; label: string; value: number; x: number; y: number; width: number; height: number }>;

export const validateData = (data: readonly Datum[]): void => {
  const ids = new Set<string>();
  for (const row of data) {
    if (!row.id || ids.has(row.id) || typeof row.label !== 'string' || row.label.length === 0 || !Number.isFinite(row.value) || row.value < 0) throw new RangeError('data requires unique IDs and finite non-negative values');
    ids.add(row.id);
  }
};

/** Map values from a zero baseline; scale and input values are never normalized away. */
export const mapBars = (data: readonly Datum[], x: number, baseline: number, barWidth: number, scale: number, gap = 10): Bar[] => {
  validateData(data);
  if (![x, baseline, barWidth, scale, gap].every(Number.isFinite) || barWidth <= 0 || scale <= 0 || gap < 0) throw new RangeError('invalid bar chart dimensions or units');
  return data.map((d, i) => ({ id: d.id, label: d.label, value: d.value, x: x + i * (barWidth + gap), y: baseline - d.value * scale, width: barWidth, height: d.value * scale }));
};

export const assertSemanticPreservation = (source: readonly Datum[], mapped: readonly Bar[]): void => {
  validateData(source);
  if (source.length !== mapped.length || source.some((d, i) => d.id !== mapped[i].id || d.label !== mapped[i].label || d.value !== mapped[i].value)) throw new RangeError('visual mapping changed or reordered semantic data');
};

export const syntheticControlData: readonly Datum[] = [
  { id: 'synthetic-a', label: 'A', value: 18 }, { id: 'synthetic-b', label: 'B', value: 32 },
  { id: 'synthetic-c', label: 'C', value: 24 }, { id: 'synthetic-d', label: 'D', value: 40 },
];
