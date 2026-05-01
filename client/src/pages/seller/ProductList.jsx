import React from "react";
import { Link } from "react-router-dom";
import { useAppContext } from "../../context/AppContext";
import toast from "react-hot-toast";

const ProductList = () => {
  const { products, currency, axios, fetchProducts } = useAppContext();

  const toggleStock = async (id, inStock) => {
    try {
      const { data } = await axios.post("/api/product/stock", { id, inStock });
      if (data.success) {
        fetchProducts();
        toast.success(data.message);
      } else toast.error(data.message);
    } catch (error) {
      toast.error(error.message);
    }
  };

  const deleteProduct = async (id) => {
    try {
      if (!window.confirm("Delete this product?")) return;
      const { data } = await axios.post("/api/product/delete", { id });
      if (data.success) {
        fetchProducts();
        toast.success(data.message);
      } else toast.error(data.message);
    } catch (error) {
      toast.error(error.message);
    }
  };

  return (
    <div className="flex-1 min-h-screen p-4 md:p-8 bg-gradient-to-br from-[#E8F3E8] to-[#DDEEDC]">
      <div className="max-w-6xl mx-auto">
        {/* ===== HEADER ===== */}
        <div className="mb-6 flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          <h2 className="text-2xl md:text-3xl font-bold text-[#1F3D2B]">
            Product Inventory
          </h2>
          <p className="text-sm text-[#2F4F3A]">
            Manage stock & product actions
          </p>
        </div>

        {/* ===== TABLE CARD ===== */}
        <div className="bg-white rounded-3xl shadow-xl border border-[#DDEEDC] overflow-hidden">
          {/* ===== TABLE HEADER ===== */}
          <div className="hidden md:grid grid-cols-12 px-6 py-4 bg-[#E8F3E8] text-sm font-semibold text-[#1F3D2B]">
            <div className="col-span-4">Product</div>
            <div className="col-span-2">Category</div>
            <div className="col-span-2">Price</div>
            <div className="col-span-2">Stock</div>
            <div className="col-span-2 text-right">Actions</div>
          </div>

          {/* ===== ROWS ===== */}
          <div className="divide-y">
            {products.map((product) => (
              <div
                key={product._id}
                className="grid grid-cols-12 gap-3 px-4 md:px-6 py-4 items-center hover:bg-[#E8F3E8]/60 transition"
              >
                {/* PRODUCT */}
                <div className="col-span-12 md:col-span-4 flex items-center gap-4">
                  <div className="w-14 h-14 rounded-xl border border-[#DDEEDC] bg-white p-1">
                    <img
                      src={product.image[0]}
                      alt={product.name}
                      className="w-full h-full object-cover rounded-lg"
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="font-semibold text-[#1F3D2B] truncate">
                      {product.name}
                    </p>
                    <p className="text-xs text-[#2F4F3A] md:hidden">
                      {product.category}
                    </p>
                  </div>
                </div>

                {/* CATEGORY */}
                <div className="hidden md:block col-span-2 text-sm text-[#2F4F3A]">
                  {product.category}
                </div>

                {/* PRICE */}
                <div className="hidden md:block col-span-2 font-medium text-[#1F3D2B]">
                  {currency}
                  {product.offerPrice}
                </div>

                {/* STOCK TOGGLE */}
                <div className="col-span-6 md:col-span-2">
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={product.inStock}
                      onChange={() =>
                        toggleStock(product._id, !product.inStock)
                      }
                      className="sr-only peer"
                    />
                    <div
                      className="w-12 h-7 rounded-full transition
                                 bg-gray-300 peer-checked:bg-[#4CAF50]"
                    />
                    <span
                      className="absolute left-1 top-1 w-5 h-5 rounded-full
                                 bg-white transition-transform
                                 peer-checked:translate-x-5"
                    />
                  </label>
                </div>

                {/* ACTIONS */}
                <div className="col-span-6 md:col-span-2 flex justify-end gap-2">
                  <Link
                    to={`/seller/edit/${product._id}`}
                    className="px-4 py-1.5 rounded-xl text-sm font-medium
                               bg-[#4CAF50]/10 text-[#2E7D32]
                               hover:bg-[#4CAF50] hover:text-white
                               transition"
                  >
                    Edit
                  </Link>
                  <button
                    onClick={() => deleteProduct(product._id)}
                    className="px-4 py-1.5 rounded-xl text-sm font-medium
                               bg-red-100 text-red-600
                               hover:bg-red-500 hover:text-white
                               transition"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}

            {products.length === 0 && (
              <div className="text-center py-12 text-sm text-[#2F4F3A]">
                No products found
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductList;
