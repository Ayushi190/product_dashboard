import React from "react";

export default function StatsCards({ products }) {
  const totalProducts = products.length;
  const totalRevenue = products.reduce((s, p) => s + (p.price || 0), 0);
  const lowStock = products.filter((p) => p.stock < 5).length;
  const categories = new Set(products.map((p) => p.category)).size;

  const cards = [
    { title: "Total Products", value: totalProducts },
    { title: "Total Revenue", value: `$${totalRevenue.toFixed(2)}` },
    { title: "Low Stock Items", value: lowStock },
    { title: "Categories", value: categories },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 mb-4">
      {cards.map((c) => (
        <div key={c.title} className="bg-white shadow rounded p-4">
          <div className="text-sm text-gray-500">{c.title}</div>
          <div className="text-xl font-bold">{c.value}</div>
        </div>
      ))}
    </div>
  );
}