"use client";

import { useMemo, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils/cn";

type Primitive = string | number | boolean | null | undefined;

export interface Column<T> {
  key: string;
  header: string;
  /** Custom cell content. Defaults to the plain value. */
  cell?: (row: T) => ReactNode;
  /** Value used for searching and sorting. Defaults to `row[key]`. */
  value?: (row: T) => Primitive;
  /** Click the header to sort by this column. Default: true. */
  sortable?: boolean;
  /** Include this column in the search box. Default: true. */
  searchable?: boolean;
  className?: string;
}

interface DataTableProps<T> {
  columns: Column<T>[];
  data: T[];
  getRowId: (row: T) => string | number;
  searchPlaceholder?: string;
  emptyMessage?: string;
  pageSizeOptions?: number[];
  /** Extra controls placed next to the search box, e.g. a "New" button. */
  toolbar?: ReactNode;
}

type SortState = { key: string; dir: "asc" | "desc" } | null;

const readValue = <T,>(col: Column<T>, row: T): Primitive =>
  col.value ? col.value(row) : ((row as Record<string, unknown>)[col.key] as Primitive);

function compare(a: Primitive, b: Primitive) {
  // Empty values always sort last in ascending order.
  if (a == null || a === "") return b == null || b === "" ? 0 : 1;
  if (b == null || b === "") return -1;
  if (typeof a === "number" && typeof b === "number") return a - b;
  return String(a).localeCompare(String(b), undefined, { numeric: true, sensitivity: "base" });
}

/**
 * Client-side table with search, column sorting and pagination.
 * Use it when the API returns the whole list at once. Define the columns in a client component,
 * because render functions cannot be passed from a server component.
 */
export function DataTable<T>({
  columns,
  data,
  getRowId,
  searchPlaceholder = "Search...",
  emptyMessage = "No data found.",
  pageSizeOptions = [10, 25, 50],
  toolbar,
}: DataTableProps<T>) {
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<SortState>(null);
  const [pageSize, setPageSize] = useState(pageSizeOptions[0] ?? 10);
  const [page, setPage] = useState(0);

  const rows = useMemo(() => {
    const needle = query.trim().toLowerCase();
    let result = data;
    if (needle) {
      const searchCols = columns.filter((c) => c.searchable !== false);
      result = data.filter((row) =>
        searchCols.some((c) => String(readValue(c, row) ?? "").toLowerCase().includes(needle)),
      );
    }
    const sortCol = sort && columns.find((c) => c.key === sort.key);
    if (sort && sortCol) {
      const dir = sort.dir === "asc" ? 1 : -1;
      result = [...result].sort((a, b) => dir * compare(readValue(sortCol, a), readValue(sortCol, b)));
    }
    return result;
  }, [data, columns, query, sort]);

  const pageCount = Math.max(1, Math.ceil(rows.length / pageSize));
  const current = Math.min(page, pageCount - 1);
  const start = current * pageSize;
  const visible = rows.slice(start, start + pageSize);

  const toggleSort = (key: string) => {
    setSort((prev) => {
      if (!prev || prev.key !== key) return { key, dir: "asc" };
      return prev.dir === "asc" ? { key, dir: "desc" } : null;
    });
    setPage(0);
  };

  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <input
          type="search"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setPage(0);
          }}
          placeholder={searchPlaceholder}
          aria-label="Search table"
          className="w-full max-w-xs rounded-lg border border-foreground/20 bg-transparent px-3 py-2 text-sm outline-none focus:border-indigo-500"
        />
        {toolbar}
      </div>

      <div className="overflow-x-auto rounded-lg border border-foreground/15">
        <table className="w-full min-w-max text-left text-sm">
          <thead className="bg-foreground/5">
            <tr>
              {columns.map((col) => {
                const sortable = col.sortable !== false;
                const active = sort?.key === col.key ? sort.dir : null;
                return (
                  <th
                    key={col.key}
                    scope="col"
                    aria-sort={active === "asc" ? "ascending" : active === "desc" ? "descending" : "none"}
                    className={cn("px-4 py-3 font-medium", col.className)}
                  >
                    {sortable ? (
                      <button
                        type="button"
                        onClick={() => toggleSort(col.key)}
                        className="inline-flex items-center gap-1 hover:opacity-70"
                      >
                        {col.header}
                        <span aria-hidden className={cn("text-xs", !active && "opacity-30")}>
                          {active === "desc" ? "▼" : "▲"}
                        </span>
                      </button>
                    ) : (
                      col.header
                    )}
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody>
            {visible.length === 0 ? (
              <tr>
                <td colSpan={columns.length} className="px-4 py-8 text-center opacity-60">
                  {query ? "No results match your search." : emptyMessage}
                </td>
              </tr>
            ) : (
              visible.map((row) => (
                <tr key={getRowId(row)} className="border-t border-foreground/10 hover:bg-foreground/5">
                  {columns.map((col) => (
                    <td key={col.key} className={cn("px-4 py-3", col.className)}>
                      {col.cell ? col.cell(row) : String(readValue(col, row) ?? "")}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-sm">
        <p className="opacity-70" aria-live="polite">
          {rows.length === 0 ? "0 results" : `Showing ${start + 1}–${start + visible.length} of ${rows.length}`}
        </p>
        <div className="flex items-center gap-3">
          <label className="flex items-center gap-2 opacity-80">
            Rows
            <select
              value={pageSize}
              onChange={(e) => {
                setPageSize(Number(e.target.value));
                setPage(0);
              }}
              className="rounded-lg border border-foreground/20 bg-transparent px-2 py-1"
            >
              {pageSizeOptions.map((n) => (
                <option key={n} value={n}>
                  {n}
                </option>
              ))}
            </select>
          </label>
          <span className="opacity-70">
            Page {current + 1} / {pageCount}
          </span>
          <div className="flex gap-1">
            <button
              type="button"
              onClick={() => setPage(current - 1)}
              disabled={current === 0}
              className="rounded-lg border border-foreground/20 px-3 py-1 hover:bg-foreground/10 disabled:opacity-40"
            >
              Prev
            </button>
            <button
              type="button"
              onClick={() => setPage(current + 1)}
              disabled={current >= pageCount - 1}
              className="rounded-lg border border-foreground/20 px-3 py-1 hover:bg-foreground/10 disabled:opacity-40"
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
