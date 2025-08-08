import React from "react";

/**
 * Simple pagination controls used by ProductTable
 */
export default function Pagination({ page, maxPage, onPrev, onNext, onSetPage }) {
  const pages = [];
  const start = Math.max(1, page - 2);
  const end = Math.min(maxPage, page + 2);
  for (let i = start; i <= end; i++) pages.push(i);

  return (
    <div className="flex items-center justify-between p-3">
      <button onClick={onPrev} disabled={page === 1} className="px-3 py-1 bg-gray-200 rounded disabled:opacity-50">
        Prev
      </button>

      <div className="flex gap-2">
        {pages.map((p) => (
          <button
            key={p}
            onClick={() => onSetPage(p)}
            className={`px-3 py-1 rounded ${p === page ? "bg-blue-500 text-white" : "bg-gray-100"}`}
          >
            {p}
          </button>
        ))}
      </div>

      <button onClick={onNext} disabled={page === maxPage} className="px-3 py-1 bg-gray-200 rounded disabled:opacity-50">
        Next
      </button>
    </div>
  );
}