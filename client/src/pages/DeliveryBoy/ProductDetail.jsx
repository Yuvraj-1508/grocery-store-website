import React, { useEffect, useState } from "react";
import { useAppContext } from "../../context/AppContext";
import toast from "react-hot-toast";

function ProductList() {
  const { currency, axios, devliveryBoy } = useAppContext();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);
  const [updatingOrderId, setUpdatingOrderId] = useState(null);

  const statuses = [
    "Order Placed",
    "Order Accepted",
    "In Transit",
    "Delivered",
    "Cancelled",
  ];

  const fetchAssignedOrders = async () => {
    if (!devliveryBoy?._id) return;
    setLoading(true);
    try {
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

  const handleStatusUpdate = async (orderId, status) => {
    setUpdatingOrderId(orderId);
    try {
      const { data } = await axios.post("/api/order/update-status", {
        orderId,
        status,
      });
      if (data.success) {
        toast.success("Status updated");
        fetchAssignedOrders();
      } else toast.error(data.message);
    } catch (err) {
      toast.error(err.message);
    } finally {
      setUpdatingOrderId(null);
    }
  };

  useEffect(() => {
    fetchAssignedOrders();
  }, [devliveryBoy]);

  if (loading) {
    return (
      <div className="flex-1 min-h-screen flex items-center justify-center bg-[#EAF5EA]">
        <p className="text-[#2F4F3A]">Loading assigned orders…</p>
      </div>
    );
  }

  return (
    <div className="flex-1 min-h-screen bg-[#EAF5EA] px-4 pt-6 pb-28 md:px-8 md:pb-8">
      {/* ================= HEADER ================= */}
      <h1 className="text-2xl md:text-3xl font-bold text-[#1F3D2B] mb-6">
        Assigned Orders
      </h1>

      {/* ================= EMPTY ================= */}
      {orders.length === 0 ? (
        <div className="bg-white rounded-2xl p-10 text-center shadow">
          <p className="text-gray-600">
            No orders assigned yet 📦
          </p>
        </div>
      ) : (
        <div className="space-y-5">
          {orders.map((order) => (
            <div
              key={order._id}
              className="bg-white rounded-2xl shadow-md p-5 border border-[#DDEEDC]"
            >
              {/* ===== HEADER ===== */}
              <div className="flex justify-between items-start mb-4">
                <div>
                  <p className="text-xs text-gray-500">ORDER ID</p>
                  <p className="font-semibold text-[#1F3D2B] text-sm">
                    #{order._id.slice(-8).toUpperCase()}
                  </p>
                </div>

                <span
                  className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    order.status === "Delivered"
                      ? "bg-green-100 text-green-700"
                      : order.status === "Cancelled"
                      ? "bg-red-100 text-red-700"
                      : "bg-yellow-100 text-yellow-700"
                  }`}
                >
                  {order.status}
                </span>
              </div>

              {/* ===== DETAILS ===== */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Info label="Product" value={order.items[0].pname} />
                <Info
                  label="Price"
                  value={`${currency} ${order.items[0].price}`}
                />
                <Info
                  label="Quantity"
                  value={order.items[0].quantity}
                />
                <Info
                  label="Customer"
                  value={`${order.address.firstName} ${order.address.lastName}`}
                />
                <Info label="Phone" value={order.address.phone} />
                <Info
                  label="Address"
                  value={order.address.street}
                />
              </div>

              {/* ===== STATUS ACTIONS ===== */}
              <div className="mt-5 border-t pt-4">
                <p className="text-xs text-gray-500 mb-2">
                  Update Order Status
                </p>

                <div className="flex gap-3 overflow-x-auto pb-1">
                  {statuses.map((status) => (
                    <button
                      key={status}
                      disabled={updatingOrderId === order._id}
                      onClick={() =>
                        handleStatusUpdate(order._id, status)
                      }
                      className={`whitespace-nowrap px-4 py-2 rounded-xl text-xs font-semibold
                        transition disabled:opacity-50
                        ${
                          order.status === status
                            ? "bg-[#4CAF50] text-white"
                            : "bg-[#F6FBF6] border border-[#DDEEDC] text-[#2F4F3A] active:scale-95"
                        }`}
                    >
                      {status}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

const Info = ({ label, value }) => (
  <div>
    <p className="text-xs text-gray-500">{label}</p>
    <p className="font-medium text-[#1F3D2B] mt-0.5 break-words text-sm">
      {value}
    </p>
  </div>
);

export default ProductList;
