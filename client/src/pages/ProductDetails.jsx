import { useEffect, useState } from "react";
import { useAppContext } from "../context/AppContext";
import { Link, useParams } from "react-router-dom";
import { assets } from "../assets/assets";
import ProductCard from "../components/ProductCard";

const ProductDetails = () => {
  const { products, navigate, currency, addToCart } = useAppContext();
  const { id } = useParams();

  const product = products.find((item) => item._id === id);

  const [relatedProducts, setRelatedProducts] = useState([]);
  const [thumbnail, setThumbnail] = useState(null);

  useEffect(() => {
    if (product && products.length) {
      const related = products.filter(
        (item) =>
          item.category === product.category && item._id !== product._id,
      );
      setRelatedProducts(related.slice(0, 5));
    }
  }, [product, products]);

  useEffect(() => {
    if (product?.image?.length) {
      setThumbnail(product.image[0]);
    }
  }, [product]);

  if (!product) return null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100 pt-16 pb-20">
      <div className="max-w-7xl mx-auto px-4">
        {/* Breadcrumb */}
        <div className="text-sm text-gray-500 mb-6">
          <Link to="/" className="hover:text-primary transition">
            Home
          </Link>
          <span className="mx-2">/</span>
          <Link to="/products" className="hover:text-primary transition">
            Products
          </Link>
          <span className="mx-2">/</span>
          <Link
            to={`/products/${product.category.toLowerCase()}`}
            className="hover:text-primary transition capitalize"
          >
            {product.category}
          </Link>
          <span className="mx-2">/</span>
          <span className="text-primary font-medium">{product.name}</span>
        </div>

        {/* Main Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-14">
          {/* Image Gallery */}
          <div className="flex gap-4">
            <div className="flex flex-col gap-3">
              {product.image.map((img, index) => (
                <div
                  key={index}
                  onClick={() => setThumbnail(img)}
                  className={`w-20 h-20 border rounded-xl overflow-hidden cursor-pointer transition
                  ${thumbnail === img ? "border-primary ring-2 ring-primary/30" : "border-gray-300 hover:border-primary"}`}
                >
                  <img
                    src={img}
                    alt=""
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>

            <div className="flex-1 border border-gray-300 rounded-2xl overflow-hidden bg-white shadow-sm">
              <img
                src={thumbnail}
                alt="product"
                className="w-full h-full object-contain p-6"
              />
            </div>
          </div>

          {/* Product Info */}
          <div>
            <h1 className="text-3xl font-bold text-gray-800">{product.name}</h1>

            {/* Rating */}
            <div className="flex items-center gap-1 mt-3">
              {Array(5)
                .fill("")
                .map((_, i) => (
                  <img
                    key={i}
                    src={i < 4 ? assets.star_icon : assets.star_dull_icon}
                    alt=""
                    className="w-4"
                  />
                ))}
              <span className="text-sm text-gray-600 ml-2">(4.0)</span>
            </div>

            {/* Price */}
            <div className="mt-6 bg-gray-50 rounded-xl p-5">
              <p className="text-gray-500 line-through text-sm">
                MRP: {currency}
                {product.price}
              </p>
              <p className="text-3xl font-bold text-primary mt-1">
                {currency}
                {product.offerPrice}
              </p>
              <p className="text-xs text-gray-500 mt-1">
                Inclusive of all taxes
              </p>
            </div>

            {/* Description */}
            <div className="mt-8">
              <h3 className="text-lg font-semibold text-gray-800 mb-3">
                About this product
              </h3>
              <ul className="space-y-2 text-gray-600 list-disc ml-5">
                {product.description.map((desc, index) => (
                  <li key={index}>{desc}</li>
                ))}
              </ul>
            </div>

            {/* Actions */}
            <div className="flex gap-4 mt-10">
              <button
                onClick={() => addToCart(product._id)}
                className="flex-1 py-3 rounded-xl bg-gray-100 text-gray-800 font-medium hover:bg-gray-200 transition"
              >
                Add to Cart
              </button>

              <button
                onClick={() => {
                  addToCart(product._id);
                  navigate("/cart");
                }}
                className="flex-1 py-3 rounded-xl bg-primary text-white font-medium hover:bg-primary/90 transition"
              >
                Buy Now
              </button>
            </div>
          </div>
        </div>

        {/* Related Products */}
        <div className="mt-24">
          <div className="flex flex-col items-center mb-8">
            <h2 className="text-3xl font-bold text-gray-800">
              Related Products
            </h2>
            <div className="w-20 h-1 bg-primary rounded-full mt-2"></div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {relatedProducts
              .filter((item) => item.inStock)
              .map((item) => (
                <ProductCard key={item._id} product={item} />
              ))}
          </div>

          <button
            onClick={() => {
              navigate("/products");
              window.scrollTo(0, 0);
            }}
            className="block mx-auto mt-14 px-12 py-3 rounded-xl border border-primary text-primary font-medium hover:bg-primary/10 transition"
          >
            View More Products
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
