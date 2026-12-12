import { useMemo, useState } from "react";
import type { SqlSandboxResult, SqlTableResult, SqlValue } from "../../lib/sql-runner";

function compare(a: SqlValue, b: SqlValue): number {
  if (a === b) return 0;
  if (a === null) return -1;
  if (b === null) return 1;
  if (typeof a === "number") return typeof b === "number" ? a - b : -1;
  if (typeof b === "number") return 1;
  if (typeof a === "string") return typeof b === "string" ? a.localeCompare(b, "ja") : -1;
  if (typeof b === "string") return 1;
  for (let index = 0; index < Math.min(a.length, b.length); index++) {
    if (a[index] !== b[index]) return a[index] - b[index];
  }
  return a.length - b.length;
}

function CellValue({ value }: { value: SqlValue }) {
  const badge = "rounded border border-gray-700 bg-gray-900 px-1.5 py-0.5 text-xs font-medium text-gray-200";
  if (value === null) return <span className={badge}>NULL</span>;
  if (value === "") return <span className={badge}>空文字</span>;
  if (value instanceof Uint8Array) return <span className={badge}>BLOB · {value.byteLength} バイト</span>;
  return <>{value}</>;
}

function ResultTable({ table, index }: { table: SqlTableResult; index: number }) {
  const [sort, setSort] = useState<{ column: number; direction: "ascending" | "descending" }>();
  const rows = useMemo(() => {
    if (!sort) return table.rows;
    const { column, direction } = sort;
    return [...table.rows].sort((a, b) => (direction === "ascending" ? 1 : -1) * compare(a[column], b[column]));
  }, [sort, table.rows]);

  return (
    <section aria-label={`結果セット ${index + 1}`} className="grid gap-1.5">
      <h3 className="text-sm font-semibold text-gray-200">結果セット {index + 1} · {table.totalRows.toLocaleString("ja-JP")} 行</h3>
      {table.truncated && <p className="text-sm text-gray-300">先頭 {table.rows.length} 行を表示しています。並べ替えは表示中の行に適用されます。</p>}
      <div role="region" aria-label={`結果セット ${index + 1} の表`} tabIndex={0}
        className="max-h-80 overflow-auto rounded-md border border-gray-700 focus-visible:outline-2 focus-visible:outline-cyan-300">
        <table className="w-full border-separate border-spacing-0 text-left font-mono text-sm text-gray-200">
          <thead className="sticky top-0 bg-gray-900 text-gray-100">
            <tr>
              {table.columns.map((column, columnIndex) => {
                const direction = sort?.column === columnIndex ? sort.direction : undefined;
                return <th key={columnIndex} scope="col" aria-sort={direction} className="border-b border-gray-700 text-left">
                  <button type="button" className="flex min-h-11 w-full cursor-pointer items-center gap-2 whitespace-nowrap px-3 text-left hover:bg-gray-800 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-cyan-300"
                    onClick={() => setSort({ column: columnIndex, direction: direction === "ascending" ? "descending" : "ascending" })}>
                    {column || "（列名なし）"}
                    <span aria-hidden="true" className="text-gray-300">{direction === "ascending" ? "↑" : direction === "descending" ? "↓" : "↕"}</span>
                  </button>
                </th>;
              })}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, rowIndex) => (
              <tr key={rowIndex} className="hover:bg-gray-900">
                {row.map((value, columnIndex) => (
                  <td key={columnIndex} className={`max-w-80 whitespace-pre-wrap break-words border-b border-gray-800 px-3 py-2 ${typeof value === "number" ? "text-right tabular-nums" : ""}`}>
                    <CellValue value={value} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {rows.length === 0 && <p className="text-sm text-gray-300">条件に一致する行がありません。</p>}
    </section>
  );
}

export function SqlResults({ result }: { result: SqlSandboxResult }) {
  return (
    <div className="grid min-w-0 gap-4 p-3">
      <p className="text-sm font-medium tabular-nums text-gray-200">
        影響行数 {result.rowsAffected.toLocaleString("ja-JP")} 行
        {result.tables.length === 0 && result.exitCode === 0 && " · 結果セットなし"}
      </p>
      {result.tables.map((table, index) => <ResultTable key={index} table={table} index={index} />)}
    </div>
  );
}
