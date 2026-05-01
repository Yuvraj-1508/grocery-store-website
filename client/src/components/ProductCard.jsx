import React from "react";
import { assets } from "../assets/assets";
import { useAppContext } from "../context/AppContext";

const ProductCard = ({ product }) => {
  const { currency, addToCart, removeFromCart, cartItems, navigate } =
    useAppContext();

  return (
    product && (
      <div
        onClick={() => {
          navigate(
            `/products/${product.category.toLowerCase()}/${product._id}`,
          );
          window.scrollTo(0, 0);
        }}
        className="group bg-white rounded-2xl border border-gray-200 
                   hover:shadow-xl hover:-translate-y-1 transition-all duration-300
                   p-3 cursor-pointer"
      >
        {/* Image */}
        <div className="relative aspect-square bg-gray-50 rounded-xl overflow-hidden">
          <img
            src={product.image[0]}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-110 transition duration-300"
          />

          {/* Discount Badge */}
          {product.price > product.offerPrice && (
            <span className="absolute top-2 left-2 bg-primary text-white text-xs px-2 py-1 rounded-full font-medium">
              SALE
            </span>
          )}
        </div>

        {/* Info */}
        <div className="mt-3 space-y-1">
          <p className="text-xs uppercase tracking-wide text-gray-400">
            {product.category}
          </p>

          <h3 className="text-sm font-semibold text-gray-800 truncate">
            {product.name}
          </h3>

          {/* Rating */}
          <div className="flex items-center gap-0.5 text-xs">
            {Array(5)
              .fill("")
              .map((_, i) => (
                <img
                  key={i}
                  src={i < 4 ? assets.star_icon : assets.star_dull_icon}
                  alt=""
                  className="w-3.5"
                />
              ))}
            <span className="text-gray-500 ml-1">(4)</span>
          </div>
        </div>

        {/* Price + Cart */}
        <div className="flex items-center justify-between mt-3">
          <div>
            <p className="text-lg font-bold text-primary leading-none">
              {currency}
              {product.offerPrice}
            </p>
            <p className="text-xs text-gray-400 line-through">
              {currency}
              {product.price}
            </p>
          </div>

          {/* Cart Controls */}
          <div onClick={(e) => e.stopPropagation()} className="select-none">
            {!cartItems[product._id] ? (
              <button
                onClick={() => addToCart(product._id)}
                className="flex items-center gap-1 px-3 py-1.5 rounded-full
                           bg-primary/10 text-primary text-sm font-medium
                           hover:bg-primary hover:text-white transition"
              >
                <img src={assets.cart_icon} alt="" className="w-4" />
                Add
              </button>
            ) : (
              <div className="flex items-center gap-3 px-3 py-1.5 rounded-full bg-primary/20">
                <button
                  onClick={() => removeFromCart(product._id)}
                  className="font-bold text-lg"
                >
                  −
                </button>
                <span className="font-medium">{cartItems[product._id]}</span>
                <button
                  onClick={() => addToCart(product._id)}
                  className="font-bold text-lg"
                >
                  +
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    )
  );
};

export default ProductCard;
