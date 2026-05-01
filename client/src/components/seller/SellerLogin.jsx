import React, { useEffect, useState } from "react";
import { useAppContext } from "../../context/AppContext";
import toast from "react-hot-toast";

const SellerLogin = () => {
  const { isSeller, setIsSeller, navigate, axios } = useAppContext();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const onSubmitHandler = async (event) => {
    try {
      event.preventDefault();
      const { data } = await axios.post("/api/seller/login", {
        email,
        password,
      });
      if (data.success) {
        setIsSeller(true);
        navigate("/seller");
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  useEffect(() => {
    if (isSeller) {
      navigate("/seller");
    }
  }, [isSeller]);

  return (
    !isSeller && (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 px-4">
        <form
          onSubmit={onSubmitHandler}
          className="w-full max-w-md bg-white rounded-2xl shadow-xl border border-gray-200 p-8 space-y-6"
        >
          {/* Header */}
          <div className="text-center">
            <h2 className="text-3xl font-semibold text-gray-800">
              <span className="text-primary">Seller</span> Login
            </h2>
            <p className="text-sm text-gray-500 mt-1">
              Access your seller dashboard
            </p>
          </div>

          {/* Email */}
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-600">
              Email Address
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              required
              className="w-full px-4 py-2.5 rounded-lg border border-gray-300 
                         focus:ring-2 focus:ring-primary/40 focus:border-primary 
                         outline-none transition"
            />
          </div>

          {/* Password */}
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-600">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
              className="w-full px-4 py-2.5 rounded-lg border border-gray-300 
                         focus:ring-2 focus:ring-primary/40 focus:border-primary 
                         outline-none transition"
            />
          </div>

          {/* Button */}
          <button
            type="submit"
            className="w-full py-2.5 rounded-lg bg-primary text-white font-medium
                       hover:bg-primary/90 active:scale-[0.98] transition"
          >
            Login
          </button>

          {/* Footer */}
          <p className="text-xs text-center text-gray-400">
            © {new Date().getFullYear()} Seller Panel
          </p>
        </form>
      </div>
    )
  );
};

export default SellerLogin;
