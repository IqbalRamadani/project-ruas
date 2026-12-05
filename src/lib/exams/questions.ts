const DIGITS: Record<string, string> = {};
[..."٠١٢٣٤٥٦٧٨٩"].forEach((c, i) => (DIGITS[c] = String(i)));
[..."۰۱۲۳۴۵۶۷۸۹"].forEach((c, i) => (DIGITS[c] = String(i)));

// One character in, one character out, so indexes match the original text.
const toLatinDigits = (s: string) => s.replace(/[٠-٩۰-۹]/g, (c) => DIGITS[c]);

// Line start, then 1-2 digits, then . ) ] : - or – ("1.", "2)", "(3)", "١.", "4 -")
const MARKER = /^[ \t]*[(\[]?(\d{1,2})[ \t]*[.)\]:\-–][ \t]*/gm;

/**
 * Splits pasted exam text into questions by their numbering. Only the next
 * number in sequence (1, 2, 3, ...) starts a new question, so years or
 * sub-items inside a question do not split it. Text before "1." is dropped.
 * With no numbering at all, the whole text is one question.
 */
export function splitQuestions(raw: string): string[] {
  const text = raw.replace(/\r\n?/g, "\n");
  const latin = toLatinDigits(text);

  const starts: { index: number; end: number }[] = [];
  let expected = 1;
  for (const m of latin.matchAll(MARKER)) {
    if (Number(m[1]) !== expected) continue;
    const index = m.index ?? 0;
    starts.push({ index, end: index + m[0].length });
    expected++;
  }

  if (starts.length === 0) {
    const whole = text.trim();
    return whole ? [whole] : [];
  }
  return starts
    .map((s, i) => text.slice(s.end, starts[i + 1]?.index ?? text.length).trim())
    .filter(Boolean);
}
