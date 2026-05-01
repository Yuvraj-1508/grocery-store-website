import React from "react";
import ProductCard from "./ProductCard";
import { useAppContext } from "../context/AppContext";

const BestSeller = () => {
  const { products, navigate } = useAppContext();

  return (
    <section className="mt-20 sm:mt-24 px-3 sm:px-6 lg:px-8">
      {/* Section shell */}
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-[#F9FFF9] via-[#F1FAF1] to-[#E6F4E6] py-8 sm:py-12 lg:py-14 px-4 sm:px-6 lg:px-8">
        {/* Decorative blur */}
        <div className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[#4CAF50]/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-[#2E7D32]/20 blur-3xl" />

        {/* Header */}
        <div className="relative mb-8 sm:mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1 text-xs font-semibold text-[#2E7D32] shadow-sm">
              🔥 Trending Now
            </span>

            <h2 className="mt-3 text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#163020]">
              Best Sellers
            </h2>

            <p className="mt-1 max-w-xl text-sm sm:text-base text-[#5F7A67]">
              Top-rated groceries loved by thousands of happy customers
            </p>
          </div>

          {/* CTA */}
          <button
            onClick={() => navigate("/products")}
            className="group inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-[#2E7D32] px-6 py-3 text-sm font-semibold text-white shadow-lg transition hover:bg-[#256628]"
          >
            View All
            <span className="transition group-hover:translate-x-1">→</span>
          </button>
        </div>

        {/* Products */}
        <div className="relative grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-6 lg:gap-7">
          {products
            .filter((product) => product.inStock)
            .slice(0, 5)
            .map((product, index) => (
              <div
                key={index}
                className="transition-transform duration-300 hover:-translate-y-2"
              >
                <ProductCard product={product} />
              </div>
            ))}
        </div>
      </div>
    </section>
  );
};

export default BestSeller;
