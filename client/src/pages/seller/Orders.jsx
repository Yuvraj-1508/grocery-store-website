import React, { useEffect, useState, useCallback } from "react";
import { useAppContext } from "../../context/AppContext";
import { assets } from "../../assets/assets";
import toast from "react-hot-toast";

const Orders = () => {
  const { currency, axios } = useAppContext();
  const [orders, setOrders] = useState([]);

  const fetchOrders = useCallback(async () => {
    try {
      const { data } = await axios.get("/api/order/seller");
      if (data.success) {
        setOrders(data.orders);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  }, [axios]);

  useEffect(() => {
    fetchOrders();
  }, [fetchOrders]);

  return (
    <div className="flex-1 min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-4 md:p-8">
      {/* ===== HEADER ===== */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900">Orders</h2>
        <p className="text-sm text-gray-500">
          Manage and track customer orders
        </p>
      </div>

      {/* ===== EMPTY STATE ===== */}
      {orders.length === 0 && (
        <div className="bg-white rounded-2xl p-10 text-center shadow-sm">
          <p className="text-gray-500">No orders found</p>
        </div>
      )}

      {/* ===== ORDERS ===== */}
      <div className="space-y-6">
        {orders.map((order, index) => (
          <div
            key={index}
            className="bg-white rounded-2xl shadow-sm border border-gray-200
                       hover:shadow-md transition p-6"
          >
            {/* ===== TOP ROW ===== */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              {/* ITEMS */}
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-xl bg-yellow-100 flex items-center justify-center">
                  <img src={assets.box_icon} alt="box" className="w-6 h-6" />
                </div>

                <div className="space-y-1">
                  {order.items.map((item, idx) => (
                    <p key={idx} className="text-sm font-medium text-gray-900">
                      {item.product?.name || "Product unavailable"}
                      <span className="ml-2 text-yellow-600">
                        × {item.quantity}
                      </span>
                    </p>
                  ))}
                </div>
              </div>

              {/* AMOUNT */}
              <div className="text-xl font-bold text-gray-900">
                {currency}
                {order.amount}
              </div>
            </div>

            {/* ===== DIVIDER ===== */}
            <div className="my-5 border-t border-gray-200"></div>

            {/* ===== BOTTOM GRID ===== */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 text-sm">
              {/* ADDRESS */}
              <div>
                <p className="text-gray-500 mb-1">Customer</p>
                <p className="font-medium text-gray-900">
                  {order.address.firstName} {order.address.lastName}
                </p>
                <p className="text-gray-600">
                  {order.address.street}, {order.address.city}
                </p>
                <p className="text-gray-600">
                  {order.address.state} - {order.address.zipcode}
                </p>
                <p className="text-gray-600">{order.address.country}</p>
                <p className="text-gray-800 mt-1">📞 {order.address.phone}</p>
              </div>

              {/* PAYMENT */}
              <div>
                <p className="text-gray-500 mb-1">Payment</p>
                <p className="font-medium text-gray-900">{order.paymentType}</p>

                <span
                  className={`inline-block mt-2 px-3 py-1 rounded-full text-xs font-semibold
                    ${
                      order.isPaid
                        ? "bg-green-100 text-green-700"
                        : "bg-red-100 text-red-600"
                    }`}
                >
                  {order.isPaid ? "Paid" : "Pending"}
                </span>
              </div>

              {/* STATUS */}
              <div>
                <p className="text-gray-500 mb-1">Order Status</p>
                <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-yellow-100 text-yellow-700">
                  {order.status}
                </span>
              </div>

              {/* DATE */}
              <div>
                <p className="text-gray-500 mb-1">Order Date</p>
                <p className="font-medium text-gray-900">
                  {new Date(order.createdAt).toLocaleDateString()}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Orders;
