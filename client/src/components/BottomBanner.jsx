import React from "react";

const BottomBanner = () => {
  return (
    <section className="mt-20 px-4 sm:px-6 lg:px-8">
      <div className="relative overflow-hidden rounded-3xl bg-[#F6FBF6] shadow-lg">
        {/* Background Image (Desktop) */}
        <img
          src="https://imaginative-fuchsia-s2ktwhjajy.edgeone.app/7045889.jpg"
          alt="Fresh groceries"
          className="hidden md:block w-full h-[420px] object-cover"
        />

        {/* Mobile Gradient Background */}
        <div className="md:hidden h-[260px] bg-gradient-to-br from-[#4CAF50] to-[#2E7D32]" />

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/10 md:bg-gradient-to-r md:from-black/50 md:to-black/10" />

        {/* Content */}
        <div className="absolute inset-0 flex items-center">
          <div className="px-6 sm:px-10 lg:px-16 max-w-xl text-white">
            <span className="inline-block mb-3 px-4 py-1 rounded-full text-xs font-semibold bg-white/20 backdrop-blur">
              Fresh & Organic
            </span>

            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold leading-tight">
              Groceries Delivered <br className="hidden sm:block" />
              Fresh to Your Door
            </h2>

            <p className="mt-3 text-sm sm:text-base text-white/90">
              Handpicked fruits, vegetables & daily essentials at the best
              prices.
            </p>

            <button
              onClick={() => scrollTo(0, 0)}
              className="mt-5 inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm sm:text-base font-semibold bg-white text-[#2E7D32] hover:bg-[#EAF5EA] transition-all shadow-md"
            >
              Shop Now →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BottomBanner;
