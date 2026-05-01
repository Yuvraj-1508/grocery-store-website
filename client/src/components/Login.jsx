import React, { useState } from "react";
import { useAppContext } from "../context/AppContext";
import toast from "react-hot-toast";

const Login = () => {
  const { setShowUserLogin, setUser, axios, navigate } = useAppContext();

  const [state, setState] = useState("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const onSubmitHandler = async (e) => {
    e.preventDefault();
    try {
      const { data } = await axios.post(`/api/user/${state}`, {
        name,
        email,
        password,
      });

      if (data.success) {
        setUser(data.user);
        setShowUserLogin(false);
        navigate("/");
        toast.success(`Welcome ${data.user.name || ""}`);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  return (
    <div
      onClick={() => setShowUserLogin(false)}
      className="fixed inset-0 z-40 flex items-center justify-center bg-black/60 backdrop-blur-sm"
    >
      <form
        onClick={(e) => e.stopPropagation()}
        onSubmit={onSubmitHandler}
        className="w-[90%] max-w-md bg-white rounded-2xl shadow-2xl p-8 space-y-5 animate-fadeIn"
      >
        {/* Header */}
        <div className="text-center">
          <h2 className="text-3xl font-bold text-gray-800">
            {state === "login" ? "Welcome Back 👋" : "Create Account 🚀"}
          </h2>
          <p className="text-sm text-gray-500 mt-1">
            {state === "login"
              ? "Login to continue shopping"
              : "Sign up to get started"}
          </p>
        </div>

        {/* Name */}
        {state === "register" && (
          <div>
            <label className="text-sm font-medium text-gray-600">
              Full Name
            </label>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="John Doe"
              className="mt-1 w-full px-4 py-2.5 rounded-xl border border-gray-300 
                         focus:ring-2 focus:ring-primary focus:border-primary outline-none"
              required
            />
          </div>
        )}

        {/* Email */}
        <div>
          <label className="text-sm font-medium text-gray-600">Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="mt-1 w-full px-4 py-2.5 rounded-xl border border-gray-300 
                       focus:ring-2 focus:ring-primary focus:border-primary outline-none"
            required
          />
        </div>

        {/* Password */}
        <div>
          <label className="text-sm font-medium text-gray-600">Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            className="mt-1 w-full px-4 py-2.5 rounded-xl border border-gray-300 
                       focus:ring-2 focus:ring-primary focus:border-primary outline-none"
            required
          />
        </div>

        {/* Switch */}
        <p className="text-sm text-center text-gray-500">
          {state === "login" ? (
            <>
              Don’t have an account?{" "}
              <span
                onClick={() => setState("register")}
                className="text-primary font-medium cursor-pointer hover:underline"
              >
                Sign up
              </span>
            </>
          ) : (
            <>
              Already have an account?{" "}
              <span
                onClick={() => setState("login")}
                className="text-primary font-medium cursor-pointer hover:underline"
              >
                Login
              </span>
            </>
          )}
        </p>

        {/* Button */}
        <button
          type="submit"
          className="w-full py-3 rounded-xl bg-primary text-white font-semibold
                     hover:bg-primary-dull transition-all active:scale-95"
        >
          {state === "login" ? "Login" : "Create Account"}
        </button>
      </form>
    </div>
  );
};

export default Login;
