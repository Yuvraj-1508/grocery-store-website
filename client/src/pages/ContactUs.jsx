import React, { useState } from "react";
import { useAppContext } from "../context/AppContext";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

function ContactUs() {
  const { axios, user } = useAppContext();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  // Redirect to login if not authenticated
  if (!user) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center px-4 mt-16">
        <div className="w-full max-w-2xl bg-white rounded-2xl shadow-sm border p-6 sm:p-8 text-center">
          <h1 className="text-3xl font-semibold text-gray-800 mb-4">
            Login Required
          </h1>
          <p className="text-gray-500 mb-6">
            Please log in to your account to contact us.
          </p>
          <button
            onClick={() => navigate("/login")}
            className="px-6 py-3 bg-primary text-white font-medium rounded-lg hover:bg-primary-dull transition"
          >
            Login Now
          </button>
        </div>
      </div>
    );
  }

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!name || !email || !message) {
      return toast.error("Please fill all fields");
    }

    try {
      setLoading(true);
      const { data } = await axios.post("/api/contact/contactbyuser", {
        name,
        email,
        message,
      });

      if (data.success) {
        toast.success(data.message || "Message sent successfully");
        setName("");
        setEmail("");
        setMessage("");
      } else {
        toast.error(data.message || "Failed to send message");
      }
    } catch (err) {
      toast.error(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 mt-16">
      <div className="w-full max-w-2xl bg-white rounded-2xl shadow-sm border p-6 sm:p-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-semibold text-gray-800">Contact Us</h1>
          <p className="text-gray-500 mt-2 text-sm sm:text-base">
            Have a question, feedback, or need support? We’d love to hear from
            you.
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Name
            </label>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your full name"
              className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition"
            />
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition"
            />
          </div>

          {/* Message */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Message
            </label>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Write your message here..."
              rows={5}
              className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition resize-none"
            />
          </div>

          {/* Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-primary text-white font-medium rounded-lg hover:bg-primary-dull transition disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {loading ? "Sending message..." : "Send Message"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default ContactUs;
