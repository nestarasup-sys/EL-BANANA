const U32 = 0x1_0000_0000;
const hashString = (text: string): number => {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) { h ^= text.charCodeAt(i); h = Math.imul(h, 16777619); }
  return h >>> 0;
};
const avalanche = (x: number): number => {
  x ^= x >>> 16; x = Math.imul(x, 0x7feb352d); x ^= x >>> 15;
  x = Math.imul(x, 0x846ca68b); x ^= x >>> 16; return x >>> 0;
};

export const validateSeed = (seed: number): void => {
  if (!Number.isSafeInteger(seed) || seed < 0 || seed > 0xffff_ffff) throw new RangeError('seed must be an unsigned 32-bit integer');
};
export const validateId = (id: string): void => {
  if (typeof id !== 'string' || id.trim().length === 0 || id.length > 128) throw new RangeError('id must be a non-empty string of at most 128 characters');
};
/** A value-addressable, order-independent random value in [0, 1). */
export const keyedRandom = (seed: number, id: string, index: number, channel = 'default'): number => {
  validateSeed(seed); validateId(id); validateId(channel);
  if (!Number.isSafeInteger(index) || index < 0) throw new RangeError('index must be a non-negative safe integer');
  const h = avalanche(seed ^ hashString(`${id}\0${channel}\0${index}`));
  return h / U32;
};
export const keyedRange = (seed: number, id: string, index: number, min: number, max: number, channel = 'default'): number => {
  if (![min, max].every(Number.isFinite) || min > max) throw new RangeError('invalid keyed range');
  return min + (max - min) * keyedRandom(seed, id, index, channel);
};
