import { useEffect, useState } from "react";
import { generateMockProducts } from "../utils/mockData";

/**
 * Lazy loads products in batches to simulate large dataset handling.
 * initialCount: total mock items to generate
 * batchSize: how many to load each step
 */
export default function useProducts(initialCount = 1000, batchSize = 50) {
  const [all] = useState(() => generateMockProducts(initialCount));
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);

  // initial load
  useEffect(() => {
    setLoading(true);
    const t = setTimeout(() => {
      setProducts(all.slice(0, batchSize));
      setLoading(false);
    }, 300); // simulate network
    return () => clearTimeout(t);
  }, [all, batchSize]);

  const loadMore = () => {
    if (products.length >= all.length) return;
    setLoading(true);
    setTimeout(() => {
      setProducts(all.slice(0, products.length + batchSize));
      setLoading(false);
    }, 400);
  };

  return { products, loadMore, loading };
}
