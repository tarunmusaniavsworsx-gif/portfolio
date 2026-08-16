import { readFileSync, statSync } from "fs";
import path from "path";
import * as XLSX from "xlsx";

/**
 * Reads *.xlsx workbooks from cmsfiles/ and returns their raw rows.
 * Server-only (uses Node's fs) — never import this from a Client Component.
 *
 * This is the only file in the project that knows the content source is
 * Excel. Everything above it (repositories, queries, components) works
 * against typed models and has no idea a spreadsheet is involved, so a
 * future swap to a database or CMS only touches this layer.
 *
 * There is no admin UI, API, or auth in this project by design — content
 * is edited by editing cmsfiles/*.xlsx directly (by hand, or by replacing
 * the file), and the site re-reads it. See CACHING below for what that
 * requires.
 */

const CMS_DIR = path.join(process.cwd(), "cmsfiles");

/**
 * In-memory workbook cache, invalidated by each file's mtime rather than
 * held forever. This is what makes "edit the .xlsx directly" actually
 * work without restarting the server: every read checks the file's
 * last-modified time, and only re-parses when it has changed. Sheets
 * within an unchanged file are still shared across repository calls
 * (e.g. About.xlsx's "About" and "Values" sheets) without re-reading
 * from disk.
 */
const workbookCache = new Map<string, { mtimeMs: number; workbook: XLSX.WorkBook }>();

function loadWorkbook(fileName: string): XLSX.WorkBook {
  const filePath = path.join(CMS_DIR, fileName);
  const mtimeMs = statSync(filePath).mtimeMs;

  const cached = workbookCache.get(fileName);
  if (cached && cached.mtimeMs === mtimeMs) {
    return cached.workbook;
  }

  const buffer = readFileSync(filePath);
  const workbook = XLSX.read(buffer, { type: "buffer" });
  workbookCache.set(fileName, { mtimeMs, workbook });
  return workbook;
}

/**
 * Reads one sheet of one workbook under cmsfiles/ and returns its rows as
 * plain objects keyed by the sheet's header row — i.e. raw Excel column
 * names (snake_case), with no type mapping applied yet. Blank cells come
 * back as `null` rather than being omitted from the object.
 */
export function readSheetRows(
  fileName: string,
  sheetName: string,
): Record<string, unknown>[] {
  const workbook = loadWorkbook(fileName);
  const sheet = workbook.Sheets[sheetName];
  if (!sheet) {
    throw new Error(
      `Sheet "${sheetName}" not found in cmsfiles/${fileName}. Available sheets: ${workbook.SheetNames.join(", ")}`,
    );
  }
  return XLSX.utils.sheet_to_json<Record<string, unknown>>(sheet, { defval: null });
}
