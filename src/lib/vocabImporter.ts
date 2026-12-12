import * as XLSX from "xlsx";

export interface ColumnMapping {
  frontCol: number;
  backCol: number;
  noteCol: number | null;
  tagCol: number | null;
}

export interface ParsedVocabResult {
  columns: string[];
  rows: string[][];
  suggestedMapping: ColumnMapping;
  detectedFormat: "excel" | "csv" | "txt";
  suggestedDeckName: string;
}

function stripBom(text: string): string {
  return text.charCodeAt(0) === 0xfeff ? text.slice(1) : text;
}

function parseCsvText(rawText: string): string[][] {
  const text = stripBom(rawText);
  const rows: string[][] = [];
  let currentRow: string[] = [];
  let currentCell = "";
  let inQuotes = false;

  for (let i = 0; i < text.length; i += 1) {
    const ch = text[i];
    const next = text[i + 1];

    if (inQuotes) {
      if (ch === '"' && next === '"') {
        currentCell += '"';
        i += 1;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        currentCell += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ",") {
      currentRow.push(currentCell.trim());
      currentCell = "";
    } else if (ch === "\r" && next === "\n") {
      currentRow.push(currentCell.trim());
      if (currentRow.some((c) => c !== "")) rows.push(currentRow);
      currentRow = [];
      currentCell = "";
      i += 1;
    } else if (ch === "\n" || ch === "\r") {
      currentRow.push(currentCell.trim());
      if (currentRow.some((c) => c !== "")) rows.push(currentRow);
      currentRow = [];
      currentCell = "";
    } else {
      currentCell += ch;
    }
  }

  currentRow.push(currentCell.trim());
  if (currentRow.some((c) => c !== "")) {
    rows.push(currentRow);
  }

  return rows;
}

function parseTxtText(rawText: string): string[][] {
  const text = stripBom(rawText);
  const lines = text
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);

  return lines.map((line) => {
    if (line.includes("|")) {
      return line.split("|").map((p) => p.trim());
    }
    if (line.includes("\t")) {
      return line.split("\t").map((p) => p.trim());
    }
    const dashMatch = line.match(/^(.+?)\s+[-–—]\s+(.+)$/);
    if (dashMatch) {
      return [dashMatch[1].trim(), dashMatch[2].trim()];
    }
    return [line, ""];
  });
}

function looksLikeHeaderRow(row: string[]): boolean {
  const joined = row.join(" ").toLowerCase();
  const headerHints = [
    "front",
    "term",
    "word",
    "phrase",
    "back",
    "meaning",
    "definition",
    "nghĩa",
    "example",
    "note",
    "ví dụ",
    "category",
    "register",
    "tag",
  ];
  return headerHints.some((hint) => joined.includes(hint));
}

function inferColumnMapping(columns: string[]): ColumnMapping {
  const findIdx = (patterns: RegExp[]): number | null => {
    const idx = columns.findIndex((col) =>
      patterns.some((p) => p.test(col.toLowerCase()))
    );
    return idx >= 0 ? idx : null;
  };

  const frontCol =
    findIdx([/front/, /term/, /word/, /phrase/, /english/, /question/]) ?? 0;
  const backCol =
    findIdx([/back/, /meaning/, /definition/, /vietnamese/, /nghĩa/, /answer/]) ??
    (columns.length > 1 ? 1 : 0);
  const noteCol =
    findIdx([/example/, /note/, /context/, /ví dụ/, /ghi chú/]) ??
    (columns.length > 2 ? 2 : null);
  const tagCol =
    findIdx([/category/, /register/, /tag/, /topic/, /loại/]) ??
    (columns.length > 3 ? 3 : null);

  return { frontCol, backCol, noteCol, tagCol };
}

export async function parseVocabularyFile(
  file: File
): Promise<ParsedVocabResult> {
  const ext = file.name.split(".").pop()?.toLowerCase() ?? "";
  const suggestedDeckName =
    file.name.replace(/\.[^.]+$/, "").replace(/[_-]+/g, " ").trim() ||
    "Imported Vocabulary";

  let rawRows: string[][] = [];
  let detectedFormat: "excel" | "csv" | "txt" = "csv";

  if (ext === "xlsx" || ext === "xls") {
    detectedFormat = "excel";
    const buffer = await file.arrayBuffer();
    const workbook = XLSX.read(buffer, { type: "array", codepage: 65001 });
    const firstSheetName = workbook.SheetNames[0];
    const sheet = firstSheetName ? workbook.Sheets[firstSheetName] : undefined;
    if (sheet) {
      const sheetRows = XLSX.utils.sheet_to_json<unknown[]>(sheet, {
        header: 1,
        defval: "",
      });
      rawRows = sheetRows
        .map((r) => r.map((cell) => String(cell ?? "").trim()))
        .filter((r) => r.some((cell) => cell !== ""));
    }
  } else if (ext === "txt") {
    detectedFormat = "txt";
    const buffer = await file.arrayBuffer();
    const text = new TextDecoder("utf-8").decode(buffer);
    rawRows = parseTxtText(text);
  } else {
    detectedFormat = "csv";
    const buffer = await file.arrayBuffer();
    const text = new TextDecoder("utf-8").decode(buffer);
    rawRows = parseCsvText(text);
  }

  if (rawRows.length === 0) {
    return {
      columns: ["Front / Term", "Back / Meaning"],
      rows: [],
      suggestedMapping: { frontCol: 0, backCol: 1, noteCol: null, tagCol: null },
      detectedFormat,
      suggestedDeckName,
    };
  }

  const maxCols = Math.max(...rawRows.map((r) => r.length), 2);
  const normalizedRows = rawRows.map((r) => {
    const padded = [...r];
    while (padded.length < maxCols) padded.push("");
    return padded;
  });

  const hasHeader = looksLikeHeaderRow(normalizedRows[0]);
  const columns = hasHeader
    ? normalizedRows[0].map((c, idx) => c || `Column ${idx + 1}`)
    : Array.from({ length: maxCols }, (_, idx) =>
        idx === 0
          ? "Front / Term"
          : idx === 1
            ? "Back / Meaning"
            : idx === 2
              ? "Example / Note"
              : idx === 3
                ? "Category / Register"
                : `Column ${idx + 1}`
      );

  const dataRows = hasHeader ? normalizedRows.slice(1) : normalizedRows;
  const nonEmptyRows = dataRows.filter((r) => r.some((cell) => cell !== ""));

  return {
    columns,
    rows: nonEmptyRows,
    suggestedMapping: inferColumnMapping(columns),
    detectedFormat,
    suggestedDeckName,
  };
}

export function buildSampleCsvContent(): string {
  const lines = [
    "Front / Term,Back / Meaning,Example / Note,Category / Register",
    '"Could you possibly give me a hand?","Bạn có thể giúp tôi một tay được không?","Dùng khi nhờ bạn học hoặc đồng nghiệp một cách lịch sự.","Casual"',
    '"I see where you\'re coming from, though...","Tôi hiểu ý bạn, tuy nhiên...","Giúp giảm căng thẳng khi bất đồng quan điểm trong nhóm.","Neutral-Polite"',
    '"I was wondering if you could spare a few minutes.","Tôi tự hỏi liệu bạn/thầy cô có thể dành vài phút không.","Phù hợp khi hỏi giảng viên hoặc cấp trên.","Formal-Diplomatic"',
    '"Give me just a second to gather my thoughts.","Cho tôi một giây để sắp xếp lại ý tưởng nhé.","Dùng để giữ bình tĩnh khi cần thời gian suy nghĩ.","IELTS / Academic"',
  ];
  // Include UTF-8 BOM so Excel opens Vietnamese diacritics cleanly
  return `\uFEFF${lines.join("\r\n")}`;
}
