import React, { useEffect, useState } from "react";
import { useAppContext } from "../context/AppContext";
import { NavLink } from "react-router-dom";

const statusColors = {
  Pending: "bg-yellow-100 text-yellow-700",
  Processing: "bg-blue-100 text-blue-700",
  Shipped: "bg-purple-100 text-purple-700",
  Delivered: "bg-green-100 text-green-700",
  Cancelled: "bg-red-100 text-red-700",
};

const MyOrders = () => {
  const [myOrders, setMyOrders] = useState([]);
  const { currency, axios, user } = useAppContext();

  const fetchMyOrders = async () => {
    try {
      const { data } = await axios.get("/api/order/user");
      if (data.success) setMyOrders(data.orders);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    if (user) fetchMyOrders();
  }, [user]);

  return (
    <section className="mt-20 px-4 sm:px-6 lg:px-10 pb-20">
      {/* Header */}
      <div className="mb-12">
        <h1 className="text-3xl sm:text-4xl font-bold text-gray-900">
          My Orders
        </h1>
        <p className="text-gray-500 mt-2 text-sm sm:text-base">
          Track, manage and review your purchases
        </p>
      </div>

      {/* Empty State */}
      {myOrders.length === 0 ? (
        <div className="mt-24 text-center">
          <p className="text-lg font-medium text-gray-600">No orders yet</p>
          <p className="text-sm text-gray-400 mt-1">
            Start shopping and your orders will appear here
          </p>
        </div>
      ) : (
        <div className="space-y-10">
          {myOrders.map((order) => (
            <div
              key={order._id}
              className="bg-white rounded-3xl shadow-[0_10px_30px_rgba(0,0,0,0.06)]"
            >
              {/* Order Meta */}
              <div className="px-6 py-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                  <p className="text-sm text-gray-400">Order ID</p>
                  <p className="font-medium text-gray-800">{order._id}</p>
                </div>

                <div className="flex flex-wrap gap-4">
                  <span
                    className={`px-4 py-1.5 rounded-full text-xs font-semibold ${
                      statusColors[order.status] || "bg-gray-100 text-gray-600"
                    }`}
                  >
                    {order.status}
                  </span>

                  <span className="px-4 py-1.5 rounded-full text-xs font-semibold bg-gray-100 text-gray-700">
                    {order.paymentType}
                  </span>
                </div>

                <div className="text-right">
                  <p className="text-sm text-gray-400">Total</p>
                  <p className="text-xl font-bold text-primary">
                    {currency}
                    {order.amount}
                  </p>
                </div>
              </div>

              {/* Items */}
              <div className="px-6 pb-6 space-y-4">
                {order.items.map((item, index) =>
                  item.product ? (
                    <div
                      key={index}
                      className="flex flex-col md:flex-row md:items-center gap-5 bg-gray-50 rounded-2xl p-4"
                    >
                      {/* Image */}
                      <div className="w-20 h-20 rounded-xl bg-white flex items-center justify-center shadow-sm">
                        <img
                          src={item.product.image[0]}
                          alt={item.product.name}
                          className="w-14 h-14 object-contain"
                        />
                      </div>

                      {/* Info */}
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900">
                          {item.product.name}
                        </h3>
                        <p className="text-sm text-gray-500">
                          {item.product.category}
                        </p>

                        <div className="flex flex-wrap gap-4 mt-2 text-sm text-gray-600">
                          <span>Qty: {item.quantity}</span>
                          <span>
                            {new Date(order.createdAt).toLocaleDateString()}
                          </span>
                        </div>
                      </div>

                      {/* Price */}
                      <p className="text-lg font-semibold text-gray-900">
                        {currency}
                        {item.product.offerPrice * item.quantity}
                      </p>
                    </div>
                  ) : (
                    <div
                      key={index}
                      className="flex flex-col md:flex-row md:items-center gap-5 bg-gray-50 rounded-2xl p-4"
                    >
                      <p className="text-gray-500 italic">
                        Product unavailable
                      </p>
                      <p className="text-sm text-gray-600">
                        Qty: {item.quantity}
                      </p>
                    </div>
                  ),
                )}
              </div>

              {/* Footer */}
              <div className="px-6 py-4 border-t flex justify-end">
                <NavLink
                  to={`/trackorder?orderId=${order._id}`}
                  className="px-6 py-2.5 rounded-xl bg-primary text-white font-medium hover:bg-primary-dull transition"
                >
                  Track Order
                </NavLink>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};

export default MyOrders;
