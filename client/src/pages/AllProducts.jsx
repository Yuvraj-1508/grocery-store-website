import React, { useEffect, useState } from "react";
import { useAppContext } from "../context/AppContext";
import ProductCard from "../components/ProductCard";

const AllProducts = () => {
  const { products, searchQuery } = useAppContext();
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sortOption, setSortOption] = useState("none");

  // Get all unique categories from products
  const categories = ["All", ...new Set(products.map((p) => p.category))];

  // Filter and Sort Logic
  useEffect(() => {
    let result = products;

    // Step 1: Filter by search
    if (searchQuery.length > 0) {
      result = result.filter((product) =>
        product.name.toLowerCase().includes(searchQuery.toLowerCase()),
      );
    }

    // Step 2: Filter by category
    if (selectedCategory !== "All") {
      result = result.filter(
        (product) => product.category === selectedCategory,
      );
    }

    // Step 3: Sort products
    if (sortOption === "priceAsc") {
      result = [...result].sort((a, b) => a.offerPrice - b.offerPrice);
    } else if (sortOption === "priceDesc") {
      result = [...result].sort((a, b) => b.offerPrice - a.offerPrice);
    } else if (sortOption === "nameAZ") {
      result = [...result].sort((a, b) =>
        a.name.toLowerCase().localeCompare(b.name.toLowerCase()),
      );
    }

    setFilteredProducts(result);
  }, [products, searchQuery, selectedCategory, sortOption]);

  return (
    <section className="mt-20 px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8">
        <div>
          <span className="inline-block mb-2 px-3 py-1 rounded-full text-xs font-semibold bg-[#EAF5EA] text-[#2E7D32]">
            Our Collection
          </span>

          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#1F3D2B]">
            All Products
          </h1>

          <div className="mt-2 w-20 h-1 rounded-full bg-gradient-to-r from-[#4CAF50] to-[#2E7D32]" />
        </div>

        {/* Result count */}
        <p className="text-sm text-gray-600">
          Showing{" "}
          <span className="font-semibold text-[#2E7D32]">
            {filteredProducts.filter((p) => p.inStock).length}
          </span>{" "}
          products
        </p>
      </div>

      {/* Category Filter Buttons */}
      <div className="mb-6 flex flex-wrap gap-2">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`px-4 py-2 rounded-lg font-medium transition-all text-sm ${
              selectedCategory === category
                ? "bg-[#4CAF50] text-white"
                : "bg-gray-200 text-gray-700 hover:bg-gray-300"
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Sort Dropdown */}
      <div className="mb-6">
        <label className="text-sm font-medium text-gray-700 mr-3">
          Sort by:
        </label>
        <select
          value={sortOption}
          onChange={(e) => setSortOption(e.target.value)}
          className="px-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#4CAF50]"
        >
          <option value="none">Default</option>
          <option value="priceAsc">Price: Low to High</option>
          <option value="priceDesc">Price: High to Low</option>
          <option value="nameAZ">Name: A - Z</option>
        </select>
      </div>

      {/* Products Grid */}
      {filteredProducts.filter((product) => product.inStock).length === 0 ? (
        <div className="mt-16 text-center">
          <p className="text-lg font-medium text-gray-600">No products found</p>
          <p className="text-sm text-gray-400 mt-1">
            Try searching with a different keyword
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-6 lg:gap-8">
          {filteredProducts
            .filter((product) => product.inStock)
            .map((product, index) => (
              <ProductCard key={index} product={product} />
            ))}
        </div>
      )}
    </section>
  );
};

export default AllProducts;
