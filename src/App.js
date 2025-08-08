import React, { useState, useMemo } from "react";
import Header from "./components/Header";
import StatsCards from "./components/StatsCards";
import ProductTable from "./components/ProductTable";
import CartSidebar from "./components/CartSidebar";
import useProducts from "./hooks/useProducts";
import useCart from "./hooks/useCart";

export default function App() {
  // Loads products lazily in batches
  const { products, loadMore, loading } = useProducts(1000, 50);

  const { cart, addToCart, updateQuantity, removeFromCart } = useCart();

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");

  // Apply search + category filter
  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return products.filter((p) => {
      const matchesSearch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q);
      const matchesCategory = categoryFilter === "All" || p.category === categoryFilter;
      return matchesSearch && matchesCategory;
    });
  }, [products, search, categoryFilter]);

  return (
    <div className="min-h-screen bg-gray-50">
      <Header
        cartCount={cart.reduce((s, i) => s + i.quantity, 0)}
        onCartClick={() => setIsCartOpen(true)}
        search={search}
        setSearch={setSearch}
        categoryFilter={categoryFilter}
        setCategoryFilter={setCategoryFilter}
        products={products}
      />

      <main className="p-4 max-w-[1200px] mx-auto">
        <StatsCards products={products} />
        <ProductTable
          products={filtered}
          addToCart={addToCart}
          loadMore={loadMore}
          loading={loading}
        />
      </main>

      <CartSidebar
        cart={cart}
        updateQuantity={updateQuantity}
        removeFromCart={removeFromCart}
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
      />
    </div>
  );
}