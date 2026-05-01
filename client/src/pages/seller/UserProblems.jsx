import React, { useEffect, useState } from "react";
import { useAppContext } from "../../context/AppContext";
import toast from "react-hot-toast";

function UserProblems() {
  const { axios } = useAppContext();
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchMessages = async () => {
    try {
      setLoading(true);
      const { data } = await axios.get("/api/contact");
      if (data.success) {
        setMessages(data.contacts || []);
      } else {
        toast.error(data.message || "Failed to fetch messages");
      }
    } catch (err) {
      toast.error(err.message || "Failed to fetch messages");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMessages();
  }, []);

  const markHandled = async (id) => {
    try {
      const { data } = await axios.patch(`/api/contact/${id}/handle`);
      if (data.success) {
        toast.success("Marked as handled");
        setMessages((prev) =>
          prev.map((m) => (m._id === id ? data.contact : m))
        );
      } else {
        toast.error(data.message);
      }
    } catch (err) {
      toast.error(err.message || "Failed to update");
    }
  };

  const total = messages.length;
  const pending = messages.filter((m) => !m.handled).length;
  const resolved = messages.filter((m) => m.handled).length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-4 md:p-8">
      {/* ===== HEADER ===== */}
      <div className="mb-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            User Support Center
          </h1>
          <p className="text-gray-500 text-sm mt-1">
            Track and resolve customer issues
          </p>
        </div>
      </div>

      {/* ===== STATS ===== */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        <div className="bg-white rounded-2xl border shadow-sm p-5">
          <p className="text-xs text-gray-500">Total Messages</p>
          <p className="text-2xl font-bold text-gray-900">{total}</p>
        </div>
        <div className="bg-white rounded-2xl border shadow-sm p-5">
          <p className="text-xs text-gray-500">Pending</p>
          <p className="text-2xl font-bold text-yellow-600">{pending}</p>
        </div>
        <div className="bg-white rounded-2xl border shadow-sm p-5">
          <p className="text-xs text-gray-500">Resolved</p>
          <p className="text-2xl font-bold text-green-600">{resolved}</p>
        </div>
      </div>

      {/* ===== CONTENT ===== */}
      {loading ? (
        <div className="space-y-4">
          {[...Array(3)].map((_, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl p-6 border shadow-sm animate-pulse"
            >
              <div className="h-4 bg-gray-200 rounded w-1/3 mb-3" />
              <div className="h-3 bg-gray-200 rounded w-1/2 mb-4" />
              <div className="h-3 bg-gray-200 rounded w-full" />
            </div>
          ))}
        </div>
      ) : messages.length === 0 ? (
        <div className="bg-white rounded-2xl p-16 text-center shadow border">
          <h2 className="text-xl font-bold text-gray-900">
            No user messages 🎉
          </h2>
          <p className="text-gray-500 mt-2">
            Everything looks good right now
          </p>
        </div>
      ) : (
        <div className="grid gap-6">
          {messages.map((m) => (
            <div
              key={m._id}
              className="bg-white rounded-2xl border shadow-sm hover:shadow-md transition"
            >
              {/* HEADER */}
              <div className="p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b">
                <div>
                  <h3 className="font-semibold text-gray-900">
                    {m.name}
                  </h3>
                  <p className="text-sm text-gray-500 break-all">
                    {m.email}
                  </p>
                </div>

                <span
                  className={`px-3 py-1 text-xs rounded-full font-semibold w-fit ${
                    m.handled
                      ? "bg-green-100 text-green-700"
                      : "bg-yellow-100 text-yellow-700"
                  }`}
                >
                  {m.handled ? "Resolved" : "Pending"}
                </span>
              </div>

              {/* MESSAGE */}
              <div className="p-5">
                <p className="text-gray-800 leading-relaxed">
                  {m.message}
                </p>
              </div>

              {/* FOOTER */}
              <div className="px-5 pb-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                {!m.handled && (
                  <button
                    onClick={() => markHandled(m._id)}
                    className="bg-black text-white px-4 py-2 rounded-xl text-sm font-semibold hover:bg-gray-900 transition"
                  >
                    Mark as Resolved
                  </button>
                )}

                <span className="text-xs text-gray-500">
                  {new Date(m.createdAt).toLocaleString()}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default UserProblems;
