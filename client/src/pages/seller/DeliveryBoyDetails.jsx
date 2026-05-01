import React, { useEffect, useState, useCallback } from "react";
import { useAppContext } from "../../context/AppContext";
import toast from "react-hot-toast";
import Loading from "../../components/Loading";

function DeliveryBoyDetails() {
  const { axios } = useAppContext();
  const [deliveryBoys, setDeliveryBoys] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [showModal, setShowModal] = useState(false);
  const [selectedDeliveryBoy, setSelectedDeliveryBoy] = useState(null);

  const fetchDeliveryBoys = useCallback(async () => {
    try {
      setLoading(true);
      const { data } = await axios.get("/api/deliveryboy/all");
      if (data.success) setDeliveryBoys(data.deliveryBoys);
      else toast.error(data.message);
    } catch {
      toast.error("Failed to fetch delivery boys");
    } finally {
      setLoading(false);
    }
  }, [axios]);

  const fetchOrders = useCallback(async () => {
    try {
      const { data } = await axios.get("/api/order/seller");
      if (data.success) setOrders(data.orders);
      else toast.error(data.message);
    } catch {
      toast.error("Failed to fetch orders");
    }
  }, [axios]);

  useEffect(() => {
    fetchDeliveryBoys();
    fetchOrders();
  }, [fetchDeliveryBoys, fetchOrders]);

  const unassignedOrders = orders.filter((o) => !o.deliveryBoyData?._id);

  const getActiveOrder = (boyId) =>
    orders.find(
      (o) =>
        o.deliveryBoyData?._id === boyId &&
        !["Delivered", "Cancelled"].includes(o.status),
    );

  const canAccept = (boyId) => !getActiveOrder(boyId);

  const filteredDeliveryBoys = deliveryBoys.filter((boy) => {
    const match =
      boy.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      boy.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      boy.phone?.includes(searchQuery);

    if (filterStatus === "available") return match && boy.isAvailable;
    if (filterStatus === "unavailable") return match && !boy.isAvailable;
    return match;
  });

  if (loading) return <Loading />;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-4 md:p-8">
      {/* ===== HEADER ===== */}
      <div className="mb-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            Delivery Partners
          </h1>
          <p className="text-gray-500 text-sm">
            Manage delivery boys & assign orders
          </p>
        </div>

        <div className="flex gap-4">
          <div className="bg-white px-5 py-3 rounded-xl shadow-sm border">
            <p className="text-xs text-gray-500">Total</p>
            <p className="text-xl font-bold">{deliveryBoys.length}</p>
          </div>
          <div className="bg-white px-5 py-3 rounded-xl shadow-sm border">
            <p className="text-xs text-gray-500">Unassigned Orders</p>
            <p className="text-xl font-bold">{unassignedOrders.length}</p>
          </div>
        </div>
      </div>

      {/* ===== FILTER BAR ===== */}
      <div className="bg-white rounded-2xl shadow-sm border p-5 mb-8 grid grid-cols-1 md:grid-cols-3 gap-4">
        <input
          type="text"
          placeholder="Search name, email or phone"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="border rounded-xl px-4 py-3 focus:ring-2 focus:ring-black outline-none"
        />

        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
          className="border rounded-xl px-4 py-3 focus:ring-2 focus:ring-black outline-none"
        >
          <option value="all">All Status</option>
          <option value="available">Available</option>
          <option value="unavailable">Unavailable</option>
        </select>

        <div className="bg-black text-white rounded-xl px-4 py-3 flex justify-between items-center">
          <span className="text-sm">Showing</span>
          <span className="text-lg font-bold">
            {filteredDeliveryBoys.length}
          </span>
        </div>
      </div>

      {/* ===== DELIVERY BOYS ===== */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredDeliveryBoys.map((boy) => (
          <div
            key={boy._id}
            className="bg-white rounded-2xl shadow-sm border hover:shadow-md transition overflow-hidden"
          >
            {/* CARD HEADER */}
            <div className="p-4 flex justify-between items-center border-b">
              <h3 className="font-semibold text-gray-900">{boy.name}</h3>
              <span
                className={`px-3 py-1 text-xs rounded-full font-semibold ${
                  boy.isAvailable
                    ? "bg-green-100 text-green-700"
                    : "bg-red-100 text-red-600"
                }`}
              >
                {boy.isAvailable ? "Available" : "Unavailable"}
              </span>
            </div>

            {/* CARD BODY */}
            <div className="p-5 space-y-2">
              <p className="text-sm text-gray-700 break-all">📧 {boy.email}</p>
              <p className="text-sm text-gray-700">📞 {boy.phone || "N/A"}</p>

              {boy.createdAt && (
                <p className="text-xs text-gray-500">
                  Joined: {new Date(boy.createdAt).toLocaleDateString()}
                </p>
              )}

              <button
                disabled={!canAccept(boy._id)}
                onClick={() => {
                  if (!canAccept(boy._id)) {
                    toast.error("Delivery boy already has active order");
                    return;
                  }
                  setSelectedDeliveryBoy(boy);
                  setShowModal(true);
                }}
                className={`w-full mt-4 py-2.5 rounded-xl font-semibold transition ${
                  canAccept(boy._id)
                    ? "bg-black text-white hover:bg-gray-900"
                    : "bg-gray-200 text-gray-500 cursor-not-allowed"
                }`}
              >
                {canAccept(boy._id) ? "Assign Order" : "Busy"}
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* ===== ASSIGN MODAL ===== */}
      {showModal && selectedDeliveryBoy && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl w-full max-w-2xl p-6 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold">
                Assign Order → {selectedDeliveryBoy.name}
              </h2>
              <button
                onClick={() => {
                  setShowModal(false);
                  setSelectedDeliveryBoy(null);
                }}
                className="text-2xl"
              >
                ×
              </button>
            </div>

            {unassignedOrders.length > 0 ? (
              <div className="space-y-4">
                {unassignedOrders.map((order) => (
                  <div
                    key={order._id}
                    className="border rounded-xl p-4 flex justify-between items-center"
                  >
                    <div>
                      <p className="font-semibold text-gray-900">
                        Order #{order._id.slice(-6).toUpperCase()}
                      </p>
                      <p className="text-sm text-gray-500">
                        {order.address?.city}
                      </p>
                    </div>
                    <button
                      onClick={async () => {
                        try {
                          const { data } = await axios.post(
                            "/api/order/assign-delivery",
                            {
                              orderId: order._id,
                              deliveryBoyId: selectedDeliveryBoy._id,
                              deliveryBoyData: selectedDeliveryBoy,
                            },
                          );
                          if (data.success) {
                            toast.success("Order assigned");
                            setShowModal(false);
                            setSelectedDeliveryBoy(null);
                            fetchOrders();
                          } else toast.error(data.message);
                        } catch {
                          toast.error("Assignment failed");
                        }
                      }}
                      className="bg-black text-white px-4 py-2 rounded-xl hover:bg-gray-900"
                    >
                      Assign
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-center text-gray-500">No unassigned orders</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default DeliveryBoyDetails;
