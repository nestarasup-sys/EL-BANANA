export type TextUnit = Readonly<{ text: string; start: number; end: number; wordLike?: boolean }>;

export function canonicalText(raw: string) {
  return { raw, nfc: raw.normalize("NFC") };
}

export function graphemes(text: string, locale = "pt-BR"): TextUnit[] {
  const parts = Array.from(new Intl.Segmenter(locale, { granularity: "grapheme" }).segment(text));
  return parts.map((part) => ({ text: part.segment, start: part.index, end: part.index + part.segment.length }));
}

/** Word segmentation preserves intervening whitespace, so joining units reproduces the source exactly. */
export function wordsPreservingWhitespace(text: string, locale = "pt-BR"): TextUnit[] {
  const parts = Array.from(new Intl.Segmenter(locale, { granularity: "word" }).segment(text));
  const groups: TextUnit[] = [];
  let prefix = "";
  let prefixStart = 0;
  for (const part of parts) {
    if (part.isWordLike) {
      const start = prefix ? prefixStart : part.index;
      groups.push({ text: `${prefix}${part.segment}`, start, end: part.index + part.segment.length, wordLike: true });
      prefix = "";
    } else if (groups.length > 0) {
      const previous = groups.pop()!;
      groups.push({ ...previous, text: previous.text + part.segment, end: part.index + part.segment.length });
    } else {
      if (prefix.length === 0) prefixStart = part.index;
      prefix += part.segment;
    }
  }
  if (prefix && groups.length > 0) {
    const previous = groups.pop()!;
    groups.push({ ...previous, text: previous.text + prefix, end: text.length });
  } else if (prefix) {
    groups.push({ text: prefix, start: prefixStart, end: text.length });
  }
  return groups;
}

export function assertCompletePartition(text: string, units: readonly TextUnit[]): void {
  if (units.map((unit) => unit.text).join("") !== text) throw new RangeError("units must cover the original text exactly and in order");
  let cursor = 0;
  for (const unit of units) {
    if (unit.start !== cursor || unit.end <= unit.start || unit.text !== text.slice(unit.start, unit.end)) {
      throw new RangeError("text unit ranges must be contiguous UTF-16 source ranges");
    }
    cursor = unit.end;
  }
  if (cursor !== text.length) throw new RangeError("text units do not cover the input");
}

/** A source-level guard only; this never claims to discover glyph IDs or shaping output. */
export function containsCommonLigatureSequence(text: string): boolean {
  return /ff[il]|ffi|ffl|fi|fl/i.test(text);
}

export function hasPortugueseDiacritics(text: string): boolean {
  return /[áàâãéêíóôõúüçÁÀÂÃÉÊÍÓÔÕÚÜÇ]/u.test(text);
}

export function graphemeBoundaryOffsets(text: string): ReadonlySet<number> {
  return new Set([0, ...graphemes(text).map((unit) => unit.end)]);
}

export function validateAnimationGroups(text: string, groups: readonly TextUnit[], options: { preserveGraphemes?: boolean; protectLigatureSequences?: boolean } = {}) {
  assertCompletePartition(text, groups);
  if (options.preserveGraphemes ?? true) {
    const boundaries = graphemeBoundaryOffsets(text);
    for (const group of groups) {
      if (!boundaries.has(group.start) || !boundaries.has(group.end)) throw new RangeError("animation group splits an extended grapheme cluster");
    }
  }
  if (options.protectLigatureSequences ?? true) {
    const folded = text.toLocaleLowerCase("pt-BR");
    for (const sequence of ["ffi", "ffl", "fi", "fl"]) {
      if (!folded.includes(sequence)) continue;
      const split = groups.some((group) => group.text.toLocaleLowerCase("pt-BR") === sequence[0])
        && groups.some((group) => group.text.toLocaleLowerCase("pt-BR") === sequence.slice(1));
      if (split) throw new RangeError(`animation groups split a protected source sequence (${sequence}); actual glyph shaping is not inferred`);
    }
  }
  return { valid: true as const, groupCount: groups.length };
}
