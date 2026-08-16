/**
 * Low-level coercion helpers used only by lib/content/repositories/*.
 * These turn a raw, untyped Excel cell value (as returned by
 * excel-reader.ts) into a concrete TS primitive, failing loudly if a
 * required cell is missing or malformed rather than silently producing
 * `undefined` deep in a React tree.
 */

function describeCell(fileName: string, sheetName: string, field: string): string {
  return `cmsfiles/${fileName} :: ${sheetName} :: "${field}"`;
}

export function asString(
  value: unknown,
  field: string,
  fileName: string,
  sheetName: string,
): string {
  if (value === null || value === undefined || value === "") {
    throw new Error(`Missing required value at ${describeCell(fileName, sheetName, field)}.`);
  }
  return String(value).trim();
}

/** For cells that may legitimately be left blank in the workbook. */
export function asNullableString(value: unknown): string | null {
  if (value === null || value === undefined) return null;
  const str = String(value).trim();
  return str.length > 0 ? str : null;
}

export function asNumber(
  value: unknown,
  field: string,
  fileName: string,
  sheetName: string,
): number {
  const num = typeof value === "number" ? value : Number(value);
  if (value === null || value === undefined || value === "" || Number.isNaN(num)) {
    throw new Error(
      `Expected a number at ${describeCell(fileName, sheetName, field)}, got ${JSON.stringify(value)}.`,
    );
  }
  return num;
}

export function asBoolean(
  value: unknown,
  field: string,
  fileName: string,
  sheetName: string,
): boolean {
  if (typeof value === "boolean") return value;
  if (typeof value === "string") {
    const normalized = value.trim().toLowerCase();
    if (normalized === "true") return true;
    if (normalized === "false") return false;
  }
  throw new Error(
    `Expected a boolean at ${describeCell(fileName, sheetName, field)}, got ${JSON.stringify(value)}.`,
  );
}
