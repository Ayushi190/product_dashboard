import React, { useMemo, useState, useEffect } from "react";
import usePagination from "../hooks/usePagination";
import { paginateData } from "../utils/paginate";
import Pagination from "./Pagination";

/**
 * ProductTable:
 * - sortable
 * - draggable column headers (reorder)
 * - pagination (10 items/page)
 * - lazy load: calls loadMore when user clicks "Load more"
 */
export default function ProductTable({ products = [], addToCart, loadMore, loading }) {
  // column order state (display names)
  const [columns, setColumns] = useState([
    "ID", "Image", "Name", "Category", "Price", "Stock", "Status", "Actions"
  ]);

  // sorting
  const [sortField, setSortField] = useState(null);
  const [sortOrder, setSortOrder] = useState("asc");

  // pagination hook uses totalItems dynamically
  const { page, setPage, maxPage, goNext, goPrev } = usePagination(products.length, 10);

  // prepare sorted data
  const sorted = useMemo(() => {
    if (!sortField) return products;
    const field = sortField;
    const copy = [...products];
    copy.sort((a, b) => {
      const va = a[field]; const vb = b[field];
      if (va == null) return 1;
      if (vb == null) return -1;
      if (typeof va === "string") {
        return sortOrder === "asc" ? va.localeCompare(vb) : vb.localeCompare(va);
      }
      return sortOrder === "asc" ? va - vb : vb - va;
    });
    return copy;
  }, [products, sortField, sortOrder]);

  const pageData = useMemo(() => paginateData(sorted, page, 10), [sorted, page]);

  // column drag handlers
  const onDragStart = (e, col) => e.dataTransfer.setData("col", col);
  const onDrop = (e, target) => {
    const from = e.dataTransfer.getData("col");
    e.preventDefault();
    const cols = [...columns];
    const fromIdx = cols.indexOf(from);
    const toIdx = cols.indexOf(target);
    if (fromIdx === -1 || toIdx === -1) return;
    cols.splice(fromIdx, 1);
    cols.splice(toIdx, 0, from);
    setColumns(cols);
  };

  // handle sorting when clicking header (map display name to field keys)
  const headerToField = {
    ID: "id",
    Name: "name",
    Category: "category",
    Price: "price",
    Stock: "stock",
    Status: "status"
  };

  const handleSort = (displayName) => {
    const f = headerToField[displayName];
    if (!f) return;
    if (sortField === f) setSortOrder((s) => (s === "asc" ? "desc" : "asc"));
    else {
      setSortField(f);
      setSortOrder("asc");
    }
  };

  // If products length changes and current page out of range, reset page
  useEffect(() => {
    if (page > Math.ceil(products.length / 10) && products.length > 0) {
      setPage(1);
    }
  }, [products.length, page, setPage]);

  return (
    <section className="bg-white shadow rounded overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr>
              {columns.map((col) => (
                <th
                  key={col}
                  className="p-2 text-left bg-gray-50 cursor-move select-none"
                  draggable
                  onDragStart={(e) => onDragStart(e, col)}
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={(e) => onDrop(e, col)}
                  onClick={() => handleSort(col)}
                >
                  <div className="flex items-center gap-2">
                    <span>{col}</span>
                    {headerToField[col] && (
                      <span className="text-xs text-gray-400">
                        {sortField === headerToField[col] ? (sortOrder === "asc" ? "▲" : "▼") : ""}
                      </span>
                    )}
                  </div>
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {pageData.map((p) => (
              <tr key={p.id} className="border-t">
                {columns.map((col) => {
                  if (col === "ID") return <td key={`${p.id}-id`} className="p-2">{p.id}</td>;
                  if (col === "Image") return <td key={`${p.id}-img`} className="p-2"><img src={p.image} alt={p.name} className="w-10 h-10" /></td>;
                  if (col === "Name") return <td key={`${p.id}-name`} className="p-2">{p.name}</td>;
                  if (col === "Category") return <td key={`${p.id}-cat`} className="p-2">{p.category}</td>;
                  if (col === "Price") return <td key={`${p.id}-price`} className="p-2">${p.price.toFixed(2)}</td>;
                  if (col === "Stock") return <td key={`${p.id}-stock`} className="p-2">{p.stock}</td>;
                  if (col === "Status") return <td key={`${p.id}-status`} className="p-2">{p.status}</td>;
                  if (col === "Actions")
                    return (
                      <td key={`${p.id}-act`} className="p-2">
                        <div className="flex gap-2">
                          <button onClick={() => addToCart(p)} className="bg-blue-600 text-white px-2 py-1 rounded">Add</button>
                          <button className="bg-gray-200 px-2 py-1 rounded">View</button>
                        </div>
                      </td>
                    );
                  return <td key={`${p.id}-${col}`} className="p-2">—</td>;
                })}
              </tr>
            ))}

            {pageData.length === 0 && (
              <tr>
                <td colSpan={columns.length} className="p-4 text-center text-gray-500">
                  No products
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="border-t">
        <Pagination
          page={page}
          maxPage={maxPage}
          onPrev={goPrev}
          onNext={goNext}
          onSetPage={setPage}
        />
      </div>

      <div className="p-4 flex justify-between items-center">
        <div>
          <button
            onClick={() => { loadMore(); }}
            className="px-3 py-2 bg-green-500 text-white rounded"
            disabled={loading}
          >
            {loading ? "Loading..." : "Load more (lazy)"}
          </button>
        </div>
        <div className="text-sm text-gray-600">
          Showing page {page} — {products.length} total items loaded
        </div>
      </div>
    </section>
  );
}
