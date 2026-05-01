import React, { useEffect, useState } from "react";
import { useAppContext } from "../../context/AppContext";
import toast from "react-hot-toast";

function Dashbord() {
  const { axios, devliveryBoy } = useAppContext();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchAssigned = async () => {
    if (!devliveryBoy?._id) return;
    try {
      setLoading(true);
      const { data } = await axios.post("/api/order/assigned-delivery", {
        deliveryBoyId: devliveryBoy._id,
      });
      if (data.success) setOrders(data.orders || []);
      else toast.error(data.message);
    } catch (err) {
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  };

  const markDelivered = async (orderId) => {
    try {
      const { data } = await axios.post("/api/order/update-status", {
        orderId,
        status: "Delivered",
      });
      if (data.success) {
        toast.success("Order delivered 🚀");
        setOrders((prev) =>
          prev.map((o) => (o._id === orderId ? data.order : o)),
        );
      }
    } catch (err) {
      toast.error(err.message);
    }
  };

  useEffect(() => {
    fetchAssigned();
  }, [devliveryBoy]);

  const total = orders.length;
  const delivered = orders.filter((o) => o.status === "Delivered").length;
  const pending = total - delivered;
  const earnings = orders.reduce((a, o) => a + (o.amount || 0), 0);

  const customerName = (a) =>
    [a?.firstName, a?.lastName].filter(Boolean).join(" ") || "Customer";

  const addressText = (a) =>
    [a?.street || a?.address, a?.city, a?.state, a?.zipcode]
      .filter(Boolean)
      .join(", ");

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 to-gray-200 px-4 pt-5 pb-24 md:px-8 md:pb-8">
      {/* ================= HEADER ================= */}
      <div className="mb-8">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
          Welcome, {devliveryBoy?.name || "Delivery Partner"} 👋
        </h1>
        <p className="text-gray-600 mt-1 text-sm md:text-base">
          Here’s your delivery performance overview
        </p>
      </div>

      {/* ================= STATS ================= */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
        <StatCard title="Total Orders" value={total} />
        <StatCard title="Delivered" value={delivered} accent="green" />
        <StatCard title="Pending" value={pending} accent="yellow" />
        <StatCard title="Earnings" value={`₹${earnings}`} accent="blue" />
      </div>

      {/* ================= ACTIVE ORDERS ================= */}
      <div className="mb-10">
        <h2 className="text-lg md:text-xl font-semibold mb-4">Active Orders</h2>

        {loading ? (
          <p className="text-sm text-gray-500">Loading...</p>
        ) : orders.filter((o) => o.status !== "Delivered").length === 0 ? (
          <EmptyState />
        ) : (
          <div className="space-y-4">
            {orders
              .filter((order) => order.status !== "Delivered")
              .map((order) => (
                <div
                  key={order._id}
                  className="bg-white rounded-2xl shadow-md p-4 border-l-4 border-yellow-400"
                >
                  {/* TOP */}
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <p className="text-xs text-gray-500">ORDER ID</p>
                      <p className="font-semibold text-sm">#{order._id}</p>
                    </div>

                    <span className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-xs font-semibold">
                      Pending
                    </span>
                  </div>

                  {/* CUSTOMER */}
                  <div className="mb-2">
                    <p className="text-xs text-gray-500">CUSTOMER</p>
                    <p className="text-sm font-medium">
                      {customerName(order.address)}
                    </p>
                  </div>

                  {/* ADDRESS */}
                  <div className="mb-4">
                    <p className="text-xs text-gray-500">DELIVERY ADDRESS</p>
                    <p className="text-sm text-gray-700">
                      {addressText(order.address)}
                    </p>
                  </div>

                  {/* ACTION */}
                  <button
                    onClick={() => markDelivered(order._id)}
                    className="w-full bg-[#4CAF50] text-white py-2.5 rounded-xl font-semibold active:scale-95 transition"
                  >
                    Mark as Delivered
                  </button>
                </div>
              ))}
          </div>
        )}
      </div>

      {/* ================= RECENT ================= */}
      <div>
        <h2 className="text-lg md:text-xl font-semibold mb-3">
          Recent Deliveries
        </h2>

        <div className="bg-white rounded-2xl shadow p-4">
          {orders.filter((o) => o.status === "Delivered").length === 0 ? (
            <p className="text-gray-500 text-sm">No recent deliveries</p>
          ) : (
            <ul className="divide-y">
              {orders
                .filter((o) => o.status === "Delivered")
                .slice(0, 5)
                .map((o) => (
                  <li key={o._id} className="py-3 flex justify-between text-sm">
                    <span>#{o._id}</span>
                    <span className="text-green-600 font-medium">
                      Delivered
                    </span>
                  </li>
                ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}

/* ================= COMPONENTS ================= */

const StatCard = ({ title, value, accent = "gray" }) => (
  <div
    className={`rounded-2xl p-4 shadow bg-gradient-to-br ${
      accent === "green"
        ? "from-green-50 to-green-100"
        : accent === "yellow"
          ? "from-yellow-50 to-yellow-100"
          : accent === "blue"
            ? "from-blue-50 to-blue-100"
            : "from-white to-gray-100"
    }`}
  >
    <p className="text-xs text-gray-500">{title}</p>
    <h2 className="text-xl font-bold text-gray-900 mt-1">{value}</h2>
  </div>
);

const EmptyState = () => (
  <div className="bg-white rounded-2xl p-8 text-center shadow">
    <p className="text-base font-semibold">No active deliveries 🚚</p>
    <p className="text-gray-500 text-sm mt-1">You’re all caught up for now</p>
  </div>
);

export default Dashbord;
