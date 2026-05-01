import React from "react";
import { useAppContext } from "../../context/AppContext";
import toast from "react-hot-toast";

function DeliveryBoyLogin() {
  const [state, setState] = React.useState("login");
  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");

  const {
    setShowDeliveryLogin,
    axios,
    navigate,
    setIsDeliveryBoy,
    fetchDeliveryBoy,
  } = useAppContext();

  const onSubmitHandler = async (event) => {
    event.preventDefault();

    try {
      const endpoint =
        state === "login"
          ? "/api/deliveryboy/login"
          : "/api/deliveryboy/register";

      const { data } = await axios.post(endpoint, {
        name,
        email,
        password,
      });

      if (data.success) {
        setIsDeliveryBoy(true);
        await fetchDeliveryBoy();
        navigate("/delivery");
        setShowDeliveryLogin(false);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 px-4">
      <form
        onSubmit={onSubmitHandler}
        className="w-full max-w-md bg-white rounded-2xl shadow-xl border border-gray-200 p-8 space-y-6"
      >
        {/* Header */}
        <div className="text-center">
          <h2 className="text-3xl font-semibold text-gray-800">
            <span className="text-primary">Delivery Boy</span>{" "}
            {state === "login" ? "Login" : "Registration"}
          </h2>
          <p className="text-sm text-gray-500 mt-1">
            {state === "login"
              ? "Access your delivery dashboard"
              : "Create your delivery account"}
          </p>
        </div>

        {/* Name (Sign Up only) */}
        {state === "sign up" && (
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-600">
              Full Name
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your full name"
              required
              className="w-full px-4 py-2.5 rounded-lg border border-gray-300
                         focus:ring-2 focus:ring-primary/40 focus:border-primary
                         outline-none transition"
            />
          </div>
        )}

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
          <label className="text-sm font-medium text-gray-600">Password</label>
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
          {state === "login" ? "Login" : "Create Account"}
        </button>

        {/* Switch */}
        {state === "login" ? (
          <p className="text-sm text-center text-gray-500">
            Don&apos;t have an account?{" "}
            <span
              onClick={() => setState("sign up")}
              className="text-primary font-medium cursor-pointer hover:underline"
            >
              Sign Up
            </span>
          </p>
        ) : (
          <p className="text-sm text-center text-gray-500">
            Already have an account?{" "}
            <span
              onClick={() => setState("login")}
              className="text-primary font-medium cursor-pointer hover:underline"
            >
              Login
            </span>
          </p>
        )}

        {/* Footer */}
        <p className="text-xs text-center text-gray-400">
          © {new Date().getFullYear()} Delivery Panel
        </p>
      </form>
    </div>
  );
}

export default DeliveryBoyLogin;
