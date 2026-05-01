import React from "react";
import { assets } from "../assets/assets";
import { Link } from "react-router-dom";

const MainBanner = () => {
  return (
    <section className="relative ">
      {/* Background Image */}
      <img
        src="https://sour-lavender-n3qte2dikv.edgeone.app/Feb%207,%202026,%2007_05_09%20PM.png"
        alt="Fresh groceries"
        className="w-full h-[65vh] sm:h-[70vh] lg:h-[80vh] object-cover  rounded-2xl"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#0F2F1E]/75 via-[#0F2F1E]/40 to-transparent  rounded-2xl" />

      {/* Content */}
      <div className="absolute inset-0 flex items-center">
        <div className="px-4 sm:px-10 md:px-16 lg:px-24 max-w-2xl text-white">
          <span className="inline-block mb-4 px-4 py-1 rounded-full text-xs sm:text-sm font-semibold bg-white/15 backdrop-blur">
            100% Fresh & Organic
          </span>

          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight">
            Freshness You Can Trust, <br className="hidden sm:block" />
            Savings You’ll Love
          </h1>

          <p className="mt-4 text-sm sm:text-base text-white/90 max-w-xl">
            Order farm-fresh fruits, vegetables & daily essentials delivered
            straight to your doorstep.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 mt-7">
            <Link
              to="/products"
              className="inline-flex items-center justify-center gap-2 px-7 sm:px-9 py-3.5 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all"
              style={{
                background: "linear-gradient(to right, #4CAF50, #2E7D32)",
              }}
            >
              Shop Now
              <img src={assets.white_arrow_icon} alt="arrow" />
            </Link>

            <Link
              to="/products"
              className="inline-flex items-center justify-center gap-2 px-7 sm:px-9 py-3.5 rounded-xl font-semibold text-[#2E7D32] bg-white hover:bg-[#EAF5EA] transition"
            >
              Explore Deals
              <img src={assets.black_arrow_icon} alt="arrow" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MainBanner;
