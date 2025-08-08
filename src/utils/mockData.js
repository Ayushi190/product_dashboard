export const generateMockProducts = (count = 1000) => {
    const categories = ["Electronics", "Clothing", "Books", "Home", "Toys"];
    const products = new Array(count).fill(null).map((_, i) => {
      const id = i + 1;
      const category = categories[id % categories.length];
      return {
        id,
        name: `Product ${id}`,
        image: `https://via.placeholder.com/48?text=${id}`,
        category,
        price: parseFloat((Math.random() * 200 + 1).toFixed(2)),
        stock: Math.floor(Math.random() * 30),
        status: Math.random() > 0.2 ? "Active" : "Inactive",
      };
    });
    return products;
  };