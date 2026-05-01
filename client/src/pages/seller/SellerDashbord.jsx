import React, { useEffect, useState } from "react";
import { useAppContext } from "../../context/AppContext";
import toast from "react-hot-toast";

function SellerDashbord() {
  const { axios } = useAppContext();
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [pRes, oRes] = await Promise.all([
        axios.get("/api/product/list"),
        axios.get("/api/order/seller"),
      ]);

      if (pRes.data?.success) setProducts(pRes.data.products || []);
      else toast.error(pRes.data?.message || "Failed to fetch products");

      if (oRes.data?.success) setOrders(oRes.data.orders || []);
      else toast.error(oRes.data?.message || "Failed to fetch orders");
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  const toggleStock = async (id, inStock) => {
    try {
      const { data } = await axios.post("/api/product/stock", {
        id,
        inStock: !inStock,
      });
      if (data.success) {
        setProducts((prev) =>
          prev.map((p) => (p._id === id ? { ...p, inStock: !inStock } : p)),
        );
        toast.success(data.message || "Stock updated");
      } else toast.error(data.message || "Failed to update stock");
    } catch (error) {
      toast.error(error.message);
    }
  };

  useEffect(() => {
    fetchData();
    // eslint-disable-next-line
  }, []);

  const totalProducts = products.length;
  const totalOrders = orders.length;
  const delivered = orders.filter((o) => o.status === "Delivered").length;
  const pending = totalOrders - delivered;
  const earnings = orders.reduce((acc, o) => acc + (o.amount || 0), 0);

  return (
    <div className="min-h-screen p-4 md:p-8 bg-gradient-to-br from-[#E8F3E8] to-[#DDEEDC]">
      {/* ===== HEADER ===== */}
      <div className="mb-10">
        <h1 className="text-3xl md:text-4xl font-bold text-[#1F3D2B]">
          Seller Dashboard
        </h1>
        <p className="text-sm text-[#2F4F3A] mt-1">
          Overview of your store performance
        </p>
      </div>

      {/* ===== STATS ===== */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-12">
        <StatCard title="Products" value={loading ? "..." : totalProducts} />
        <StatCard title="Orders" value={totalOrders} />
        <StatCard title="Pending" value={pending} highlight />
        <StatCard title="Earnings" value={`₹${earnings}`} dark />
      </div>

      {/* ===== MAIN CONTENT ===== */}
      <div className="grid xl:grid-cols-2 gap-8">
        {/* ===== PRODUCTS ===== */}
        <div className="bg-white rounded-3xl shadow-lg p-6 border border-[#DDEEDC]">
          <h2 className="text-xl font-semibold text-[#1F3D2B] mb-6">
            Products
          </h2>

          {products.length === 0 ? (
            <p className="text-sm text-gray-500">No products available</p>
          ) : (
            <ul className="space-y-5">
              {products.map((p) => (
                <li
                  key={p._id}
                  className="flex items-center justify-between gap-4
                             p-4 rounded-2xl bg-[#E8F3E8]
                             hover:shadow-md transition"
                >
                  <div>
                    <p className="font-semibold text-[#1F3D2B]">{p.name}</p>
                    <p className="text-sm text-[#2F4F3A]">₹{p.offerPrice}</p>
                  </div>

                  <div className="flex items-center gap-3">
                    <span
                      className={`text-xs px-3 py-1 rounded-full font-semibold
                        ${
                          p.inStock
                            ? "bg-[#4CAF50]/15 text-[#2E7D32]"
                            : "bg-red-100 text-red-600"
                        }`}
                    >
                      {p.inStock ? "In Stock" : "Out of Stock"}
                    </span>

                    <button
                      onClick={() => toggleStock(p._id, p.inStock)}
                      className="px-4 py-1.5 rounded-xl text-xs font-medium
                                 border border-[#4CAF50]
                                 text-[#1F3D2B]
                                 hover:bg-[#4CAF50] hover:text-white
                                 transition"
                    >
                      Toggle
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* ===== ORDERS ===== */}
        <div className="bg-white rounded-3xl shadow-lg p-6 border border-[#DDEEDC]">
          <h2 className="text-xl font-semibold text-[#1F3D2B] mb-6">
            Recent Orders
          </h2>

          {orders.length === 0 ? (
            <p className="text-sm text-gray-500">No orders yet</p>
          ) : (
            <ul className="space-y-5">
              {orders.slice(0, 8).map((o) => (
                <li
                  key={o._id}
                  className="flex items-center justify-between
                             p-4 rounded-2xl bg-[#E8F3E8]
                             hover:shadow-md transition text-sm"
                >
                  <div>
                    <p className="font-semibold text-[#1F3D2B]">
                      #{o._id.slice(-6)}
                    </p>
                    <p className="text-[#2F4F3A]">
                      {o.items?.length || 0} items
                    </p>
                  </div>

                  <div className="text-right">
                    <p className="font-bold text-[#1F3D2B]">₹{o.amount}</p>
                    <p
                      className={`text-xs font-semibold
                        ${
                          o.status === "Delivered"
                            ? "text-[#2E7D32]"
                            : "text-yellow-700"
                        }`}
                    >
                      {o.status}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}

/* ===== STAT CARD ===== */
const StatCard = ({ title, value, highlight, dark }) => {
  return (
    <div
      className={`rounded-3xl p-6 shadow-lg transition
        ${
          dark
            ? "bg-gradient-to-br from-[#1F3D2B] to-[#2F4F3A] text-white"
            : "bg-white border border-[#DDEEDC] text-[#1F3D2B]"
        }`}
    >
      <p className="text-sm opacity-70">{title}</p>
      <h2
        className={`text-3xl font-bold mt-2
          ${highlight ? "text-[#4CAF50]" : ""}`}
      >
        {value}
      </h2>
    </div>
  );
};

export default SellerDashbord;
