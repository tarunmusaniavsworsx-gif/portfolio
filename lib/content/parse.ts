/**
 * Shared parsing helpers for values that come out of the Excel content
 * source (see /cmsfiles). These are pure string/data transforms only —
 * no file I/O and no knowledge of "Excel" as a source. Reading the
 * workbooks themselves is a Layer 2 concern (data access layer).
 */

/**
 * Splits a semicolon-delimited Excel cell (e.g. "Web Development;Cloud
 * Solutions") into a trimmed, non-empty string array.
 *
 * Centralized here so no component or future data-access function needs
 * to re-implement this splitting/trimming logic.
 */
export function parseMultiValue(
  raw: string | null | undefined,
  delimiter = ";",
): string[] {
  if (!raw) return [];
  return raw
    .split(delimiter)
    .map((value) => value.trim())
    .filter((value) => value.length > 0);
}

/**
 * Normalizes an Excel cell that may legitimately be blank into `null`.
 * Excel returns empty strings (or, via pandas/openpyxl, `undefined`) for
 * empty cells — this gives optional content fields a single, predictable
 * "no value" representation across the app.
 */
export function nullableString(raw: string | null | undefined): string | null {
  if (raw === null || raw === undefined) return null;
  const trimmed = raw.trim();
  return trimmed.length > 0 ? trimmed : null;
}
