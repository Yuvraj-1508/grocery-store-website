import React, { useEffect, useState, useCallback } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useAppContext } from "../context/AppContext";
import Loading from "../components/Loading";
import toast from "react-hot-toast";

function TrackOrder() {
  const [searchParams] = useSearchParams();
  const orderId = searchParams.get("orderId");
  const { axios, user, currency } = useAppContext();
  const navigate = useNavigate();

  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  const statusSteps = [
    {
      status: "Order Placed",
      description: "Your order has been successfully placed",
      icon: "📦",
    },
    {
      status: "Order Accepted",
      description: "Your order has been confirmed by seller",
      icon: "✅",
    },
    {
      status: "In Transit",
      description: "Your order is on the way to you",
      icon: "🚚",
    },
    {
      status: "Delivered",
      description: "Your order has been delivered",
      icon: "🎉",
    },
  ];

  const getStatusIndex = (currentStatus) => {
    if (currentStatus === "Cancelled") return -1;
    return statusSteps.findIndex((step) => step.status === currentStatus);
  };

  const fetchOrder = useCallback(async () => {
    try {
      setLoading(true);
      const { data } = await axios.get("/api/order/user");

      if (data.success) {
        const selectedOrder = data.orders.find((o) => o._id === orderId);
        if (selectedOrder) {
          setOrder(selectedOrder);
        } else {
          toast.error("Order not found");
        }
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error("Failed to fetch order details");
    } finally {
      setLoading(false);
    }
  }, [orderId, axios]);

  useEffect(() => {
    if (user && orderId) {
      fetchOrder();
    }
  }, [user, orderId, fetchOrder]);

  // Show toast message when order is delivered
  useEffect(() => {
    if (order && order.status === "Delivered") {
      toast.success("Order is delivered! 🎉");
    }
  }, [order?.status]);

  if (loading) {
    return <Loading />;
  }

  if (!order) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-semibold text-gray-800">
            Order Not Found
          </h2>
          <p className="text-gray-600 mt-2">
            The order you're looking for doesn't exist.
          </p>
        </div>
      </div>
    );
  }

  const currentStatusIndex = getStatusIndex(order.status);

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-gray-50 pt-20 pb-10">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#44ae7c] to-[#2d8659] text-white p-6 rounded-b-3xl shadow-lg">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-2xl font-bold">Order Tracking</h1>
          <p className="text-green-100 mt-1">
            Order ID: {order._id.slice(-8).toUpperCase()}
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 mt-8 space-y-6">
        {/* Cancellation Alert */}
        {order.status === "Cancelled" && (
          <div className="bg-red-50 border-l-4 border-red-500 rounded-xl p-6 shadow-md">
            <div className="flex items-start gap-4">
              <div className="text-3xl">❌</div>
              <div className="flex-1">
                <h2 className="text-xl font-bold text-red-800 mb-2">
                  Order Cancelled
                </h2>
                <p className="text-red-700 mb-3">
                  {order.cancellationReason ||
                    "Your order has been cancelled by the delivery partner."}
                </p>
                {order.cancelledAt && (
                  <p className="text-sm text-red-600">
                    Cancelled on:{" "}
                    {new Date(order.cancelledAt).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </p>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Order Status Timeline */}
        <div className="bg-white rounded-2xl p-6 shadow-md">
          <h2 className="text-xl font-bold text-gray-800 mb-6">Order Status</h2>

          <div className="relative">
            {/* Timeline Steps */}
            <div className="space-y-0">
              {statusSteps.map((step, index) => {
                const isCompleted = index <= currentStatusIndex;
                const isCurrent = index === currentStatusIndex;

                return (
                  <div key={index} className="relative flex gap-4 pb-8">
                    {/* Timeline Line */}
                    <div className="flex flex-col items-center">
                      {/* Circle */}
                      <div
                        className={`w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold transition-all
                        ${isCompleted ? "bg-[#44ae7c] text-white shadow-lg" : "bg-gray-200 text-gray-400"}
                        ${isCurrent ? "ring-4 ring-[#44ae7c] ring-opacity-30 scale-110" : ""}`}
                      >
                        {isCompleted ? "✓" : index + 1}
                      </div>

                      {/* Connector Line */}
                      {index !== statusSteps.length - 1 && (
                        <div
                          className={`w-1 h-16 mt-2 transition-all
                          ${isCompleted ? "bg-[#44ae7c]" : "bg-gray-300"}`}
                        />
                      )}
                    </div>

                    {/* Step Content */}
                    <div className="pt-2 pb-4 flex-1">
                      <div
                        className={`font-semibold text-lg transition-colors
                        ${isCompleted ? "text-gray-800" : "text-gray-500"}`}
                      >
                        {step.status}
                      </div>
                      <p className="text-sm text-gray-600 mt-1">
                        {step.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Delivery Boy Details */}
        {order.deliveryBoyData &&
          order.deliveryBoyData._id &&
          order.status !== "Cancelled" && (
            <div className="bg-white rounded-2xl p-6 shadow-md">
              <h2 className="text-xl font-bold text-gray-800 mb-4">
                Delivery Partner
              </h2>
              <div className="flex items-center gap-4 p-4 bg-green-50 rounded-xl">
                {order.deliveryBoyData.image ? (
                  <img
                    src={order.deliveryBoyData.image}
                    alt={order.deliveryBoyData.name}
                    className="w-16 h-16 rounded-full object-cover border-2 border-[#44ae7c]"
                  />
                ) : (
                  <div className="w-16 h-16 rounded-full bg-[#44ae7c] flex items-center justify-center text-xl text-white font-bold">
                    {order.deliveryBoyData.name.charAt(0).toUpperCase()}
                  </div>
                )}
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-gray-800">
                    {order.deliveryBoyData.name}
                  </h3>
                  <p className="text-gray-600 mt-1">
                    📞 {order.deliveryBoyData.phone || "N/A"}
                  </p>
                  <p className="text-gray-600">
                    ✉️ {order.deliveryBoyData.email || "N/A"}
                  </p>
                </div>
                <button className="bg-[#44ae7c] text-white px-4 py-2 rounded-lg hover:bg-[#3a8f69] transition">
                  Contact
                </button>
              </div>
            </div>
          )}

        {/* Order Items */}
        <div className="bg-white rounded-2xl p-6 shadow-md">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Order Items</h2>
          <div className="space-y-3">
            {order.items.map((item, index) => (
              <div
                key={index}
                className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl"
              >
                {item.product?.image && (
                  <img
                    src={item.product.image[0]}
                    alt={item.pname}
                    className="w-16 h-16 rounded-lg object-cover"
                  />
                )}
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-800">{item.pname}</h3>
                  <p className="text-sm text-gray-600 mt-1">
                    Quantity:{" "}
                    <span className="font-medium">{item.quantity}</span>
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-[#44ae7c]">
                    {currency}
                    {item.price * item.quantity}
                  </p>
                  <p className="text-sm text-gray-600">
                    {currency}
                    {item.price} each
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Delivery Address */}
        {order.address && (
          <div className="bg-white rounded-2xl p-6 shadow-md">
            <h2 className="text-xl font-bold text-gray-800 mb-4">
              Delivery Address
            </h2>
            <div className="p-4 bg-blue-50 rounded-xl border-l-4 border-[#44ae7c]">
              <p className="font-semibold text-gray-800">
                {order.address.flatNo && `${order.address.flatNo}, `}
                {order.address.building}
              </p>
              <p className="text-gray-600 mt-2">
                {order.address.street && `${order.address.street}, `}
                {order.address.area}
              </p>
              <p className="text-gray-600">
                {order.address.city}, {order.address.state} -{" "}
                {order.address.zipCode}
              </p>
              <p className="text-gray-600 mt-2">📞 {order.address.phone}</p>
            </div>
          </div>
        )}

        {/* Order Summary */}
        <div className="bg-white rounded-2xl p-6 shadow-md">
          <h2 className="text-xl font-bold text-gray-800 mb-4">
            Order Summary
          </h2>
          <div className="space-y-3">
            <div className="flex justify-between items-center pb-3 border-b border-gray-200">
              <span className="text-gray-600">Order Date:</span>
              <span className="font-medium text-gray-800">
                {new Date(order.createdAt).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </span>
            </div>
            <div className="flex justify-between items-center pb-3 border-b border-gray-200">
              <span className="text-gray-600">Payment Method:</span>
              <span className="font-medium text-gray-800">
                {order.paymentType}
              </span>
            </div>
            <div className="flex justify-between items-center pb-3 border-b border-gray-200">
              <span className="text-gray-600">Payment Status:</span>
              <span
                className={`font-medium px-3 py-1 rounded-full text-sm ${
                  order.isPaid
                    ? "bg-green-100 text-green-800"
                    : "bg-yellow-100 text-yellow-800"
                }`}
              >
                {order.isPaid ? "Paid" : "Pending"}
              </span>
            </div>
            <div className="flex justify-between items-center pt-3">
              <span className="text-lg font-bold text-gray-800">
                Total Amount:
              </span>
              <span className="text-2xl font-bold text-[#44ae7c]">
                {currency}
                {order.amount}
              </span>
            </div>
          </div>
        </div>

        {/* Cancellation Help Section */}
        {order.status === "Cancelled" && (
          <div className="bg-gradient-to-r from-red-500 to-red-700 text-white rounded-2xl p-6 shadow-md">
            <h2 className="text-lg font-bold mb-3">Order Cancelled</h2>
            <p className="text-red-100 mb-4">
              Your order has been cancelled. If you need assistance or want to
              place a new order, contact our support team.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => navigate("/contactus")}
                className="bg-white text-red-600 px-4 py-2 rounded-lg font-semibold hover:bg-red-50 transition"
              >
                Contact Support
              </button>
              <button
                onClick={() => navigate("/")}
                className="border border-white px-4 py-2 rounded-lg font-semibold hover:bg-white hover:text-red-600 transition"
              >
                Place New Order
              </button>
            </div>
          </div>
        )}

        {/* Help Section */}
        {order.status !== "Cancelled" && (
          <div className="bg-gradient-to-r from-[#44ae7c] to-[#2d8659] text-white rounded-2xl p-6 shadow-md">
            <h2 className="text-lg font-bold mb-3">Need Help?</h2>
            <p className="text-green-100 mb-4">
              If you have any questions about your order, contact our customer
              support.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => navigate("/contactus")}
                className="bg-white text-[#44ae7c] px-4 py-2 rounded-lg font-semibold hover:bg-green-50 transition"
              >
                Contact us
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default TrackOrder;
