export const SearchFilters = ({ selectedCategory, setSelectedCategory, categories, totalResults }) => {
    return (
      <div className="bg-white rounded-lg shadow mb-6 p-4">
        <div className="flex flex-wrap gap-4 items-center">
          <label className="text-sm font-medium text-gray-700">Category:</label>
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="border border-gray-300 rounded-md px-3 py-2 text-sm"
          >
            {categories.map(category => (
              <option key={category} value={category}>{category}</option>
            ))}
          </select>
          
          <div className="text-sm text-gray-600">
            Showing {totalResults} products
          </div>
        </div>
      </div>
    );
  };