import React from "react";
import { useParams, Link } from "react-router-dom";
import { useAppContext } from "../context/AppContext";
import { categories } from "../assets/assets";
import ProductCard from "../components/ProductCard";

const ProductCategory = () => {
  const { products } = useAppContext();
  const { category } = useParams();

  const activeCategory = categories.find(
    (item) => item.path.toLowerCase() === category,
  );

  const filteredProducts = products.filter(
    (product) => product.category.toLowerCase() === category,
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4">
        {/* Breadcrumb */}
        <div className="text-sm text-gray-500 mb-4">
          <Link to="/" className="hover:text-primary transition">
            Home
          </Link>
          <span className="mx-2">/</span>
          <span className="text-gray-800 font-medium capitalize">
            {category}
          </span>
        </div>

        {/* Category Header */}
        {activeCategory && (
          <div className="mb-10 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-gray-800 tracking-tight">
                {activeCategory.text}
              </h1>
              <p className="text-gray-600 mt-1">
                Explore the best products in this category
              </p>
            </div>

            <div className="flex items-center gap-2 text-sm text-gray-500">
              <span className="px-3 py-1 rounded-full bg-primary/10 text-primary font-medium">
                {filteredProducts.length} Products
              </span>
            </div>
          </div>
        )}

        {/* Product Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6">
            {filteredProducts.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        ) : (
          /* Empty State */
          <div className="flex flex-col items-center justify-center h-[60vh] text-center">
            <div className="w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center text-4xl mb-4">
              🛒
            </div>
            <h2 className="text-2xl font-semibold text-gray-800">
              No products found
            </h2>
            <p className="text-gray-600 mt-2 max-w-md">
              We couldn’t find any products in this category. Try exploring
              other categories or come back later.
            </p>
            <Link
              to="/"
              className="mt-6 px-6 py-3 rounded-xl bg-primary text-white font-medium hover:bg-primary/90 transition"
            >
              Browse All Products
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductCategory;
