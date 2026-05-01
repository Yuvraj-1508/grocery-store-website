import React from "react";
import { categories } from "../assets/assets";
import { useAppContext } from "../context/AppContext";

const Categories = () => {
  const { navigate } = useAppContext();

  return (
    <section className="mt-14 sm:mt-18 lg:mt-20 px-4 sm:px-6 lg:px-8">
      {/* Heading */}
      <div className="mb-8 sm:mb-10 flex items-center justify-between">
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-[#1F3D2B]">
          Shop by Category
        </h2>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-7 gap-5 sm:gap-6 lg:gap-8">
        {categories.map((category, index) => (
          <div
            key={index}
            onClick={() => {
              navigate(`/products/${category.path.toLowerCase()}`);
              scrollTo(0, 0);
            }}
            className="group relative cursor-pointer rounded-2xl p-4 sm:p-5 bg-white border border-[#EAF5EA] shadow-sm hover:shadow-2xl transition-all duration-300 hover:-translate-y-1"
          >
            {/* Gradient Overlay */}
            <div
              className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition duration-300"
              style={{
                background:
                  "linear-gradient(135deg, rgba(76,175,80,0.08), rgba(46,125,50,0.12))",
              }}
            />

            {/* Content */}
            <div className="relative z-10 flex flex-col items-center">
              {/* Icon Container */}
              <div
                className="flex items-center justify-center w-20 h-20 sm:w-24 sm:h-24 rounded-full mb-4 transition-transform duration-300 group-hover:scale-110"
                style={{
                  background:
                    "linear-gradient(135deg, #EAF5EA, #DDEEDC)",
                }}
              >
                <img
                  src={category.image}
                  alt={category.text}
                  className="w-12 sm:w-14 object-contain"
                />
              </div>

              {/* Label */}
              <p className="text-sm sm:text-base font-medium text-center text-[#2F4F3A] group-hover:text-[#2E7D32] transition-colors">
                {category.text}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Categories;
