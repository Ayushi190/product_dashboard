import React from "react";

/**
 * Header: search + category dropdown + cart button with badge
 */
export default function Header({
  cartCount,
  onCartClick,
  search,
  setSearch,
  categoryFilter,
  setCategoryFilter,
  products,
}) {
  // compute unique categories
  const cats = ["All", ...Array.from(new Set(products.map((p) => p.category)))];

  return (
    <header className="bg-white shadow p-4">
      <div className="max-w-[1200px] mx-auto flex flex-col md:flex-row items-center gap-4">
        <h1 className="text-2xl font-bold">Product Dashboard</h1>

        <div className="flex items-center gap-3 flex-1 md:justify-end">
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="border rounded px-3 py-2 w-full md:w-72"
            placeholder="Search by name or category..."
          />

          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="border rounded px-2 py-2"
          >
            {cats.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>

          <button
            onClick={onCartClick}
            className="relative bg-gray-100 p-2 rounded"
            aria-label="Open cart"
          >
            🛒
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full text-xs px-1">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}