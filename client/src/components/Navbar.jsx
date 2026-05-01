import React, { useEffect } from "react";
import { NavLink } from "react-router-dom";
import { useAppContext } from "../context/AppContext";
import toast from "react-hot-toast";
import {
  Search,
  ShoppingCart,
  User,
  Menu,
  X,
  Package,
  Home,
  Contact,
  LogOut,
  ChevronDown,
  ShoppingBag,
} from "lucide-react";

const Navbar = () => {
  const [open, setOpen] = React.useState(false);
  const {
    user,
    setUser,
    setShowUserLogin,
    navigate,
    setSearchQuery,
    searchQuery,
    getCartCount,
    axios,
  } = useAppContext();

  const logout = async () => {
    try {
      const { data } = await axios.get("/api/user/logout");
      if (data.success) {
        toast.success(data.message);
        setUser(null);
        navigate("/");
      } else toast.error(data.message);
    } catch (error) {
      toast.error(error.message);
    }
  };

  useEffect(() => {
    if (searchQuery.length > 0) navigate("/products");
  }, [searchQuery]);

  return (
    <nav
      className="sticky top-0 z-50 w-full border-b backdrop-blur-md"
      style={{
        background: "linear-gradient(to right, #EAF5EA, #FFFFFF, #EAF5EA)",
        borderColor: "#DDEEDC",
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 sm:h-18 lg:h-20 items-center justify-between">
          {/* Logo */}
          <NavLink
            to="/"
            onClick={() => setOpen(false)}
            className="flex items-center gap-3"
          >
            <div
              className="p-2 sm:p-2.5 rounded-xl sm:rounded-2xl shadow-md transition hover:scale-105"
              style={{
                background: "linear-gradient(135deg, #4CAF50, #2E7D32)",
              }}
            >
              <ShoppingBag className="h-5 w-5 sm:h-6 sm:w-6 text-white" />
            </div>
            <div className="leading-tight">
              <span
                className="block text-lg sm:text-xl lg:text-2xl font-bold"
                style={{
                  background: "linear-gradient(to right, #1F3D2B, #4CAF50)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                Blinkto
              </span>
              <span className="text-[10px] sm:text-xs text-[#2F4F3A]">
                Organic Store
              </span>
            </div>
          </NavLink>

          {/* Desktop */}
          <div className="hidden md:flex items-center gap-6">
            {/* Links */}
            <div className="flex bg-[#EAF5EA] px-2 py-1.5 rounded-full">
              {[
                { to: "/", label: "Home", icon: Home },
                { to: "/products", label: "Products", icon: Package },
                { to: "/contactus", label: "Contact", icon: Contact },
              ].map(({ to, label, icon: Icon }) => (
                <NavLink
                  key={label}
                  to={to}
                  className={({ isActive }) =>
                    `flex items-center gap-2 px-3 lg:px-4 py-2 rounded-full transition ${
                      isActive ? "bg-white shadow" : "hover:bg-[#E8F3E8]"
                    }`
                  }
                  style={({ isActive }) => ({
                    color: isActive ? "#2E7D32" : "#2F4F3A",
                  })}
                >
                  <Icon className="h-4 w-4" />
                  <span className="text-sm font-medium">{label}</span>
                </NavLink>
              ))}
            </div>

            {/* Search */}
            <div className="hidden lg:flex items-center bg-white border border-[#DDEEDC] px-4 py-2 rounded-full shadow-sm focus-within:ring-2 focus-within:ring-[#4CAF50]">
              <Search className="h-4 w-4 mr-2 text-[#4CAF50]" />
              <input
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search products..."
                className="outline-none bg-transparent w-44 xl:w-56 text-sm"
              />
            </div>

            {/* Cart */}
            <div
              onClick={() => navigate("/cart")}
              className="relative cursor-pointer"
            >
              <ShoppingCart className="h-6 w-6 text-[#2E7D32]" />
              <span
                className="absolute -top-2 -right-2 text-[10px] font-bold text-white rounded-full px-1.5 py-0.5"
                style={{
                  background: "linear-gradient(to right, #4CAF50, #2E7D32)",
                }}
              >
                {getCartCount()}
              </span>
            </div>

            {/* Auth */}
            {!user ? (
              <button
                onClick={() => setShowUserLogin(true)}
                className="px-5 lg:px-6 py-2.5 text-sm lg:text-base text-white font-semibold rounded-full shadow-lg transition hover:shadow-xl"
                style={{
                  background: "linear-gradient(to right, #4CAF50, #2E7D32)",
                }}
              >
                Sign In
              </button>
            ) : (
              <div className="relative group">
                <button className="flex items-center gap-2">
                  <div
                    className="h-9 w-9 lg:h-10 lg:w-10 rounded-full flex items-center justify-center text-white shadow"
                    style={{
                      background: "linear-gradient(135deg, #4CAF50, #2E7D32)",
                    }}
                  >
                    <User className="h-4 w-4 lg:h-5 lg:w-5" />
                  </div>
                  <ChevronDown className="h-4 w-4 text-[#2E7D32]" />
                </button>

                <div className="absolute right-0 mt-2 w-56 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition">
                  <div className="bg-white border border-[#DDEEDC] rounded-xl shadow-xl overflow-hidden">
                    <div className="px-4 py-3 border-b border-[#EAF5EA]">
                      <p className="font-semibold text-[#1F3D2B]">
                        {user.name}
                      </p>
                      <p className="text-sm text-[#4CAF50] truncate">
                        {user.email}
                      </p>
                    </div>

                    <button
                      onClick={() => navigate("my-orders")}
                      className="w-full px-4 py-3 flex items-center gap-3 hover:bg-[#EAF5EA]"
                    >
                      <Package className="h-4 w-4 text-[#4CAF50]" />
                      My Orders
                    </button>

                    <button
                      onClick={logout}
                      className="w-full px-4 py-3 flex items-center gap-3 hover:bg-[#EAF5EA] text-[#2E7D32]"
                    >
                      <LogOut className="h-4 w-4" />
                      Logout
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Mobile */}
          <div className="md:hidden flex items-center gap-4">
            <ShoppingCart
              onClick={() => navigate("/cart")}
              className="h-6 w-6 text-[#2E7D32]"
            />
            <button
              onClick={() => setOpen(!open)}
              className="p-2 rounded-full bg-[#EAF5EA]"
            >
              {open ? (
                <X className="h-5 w-5 text-[#2E7D32]" />
              ) : (
                <Menu className="h-5 w-5 text-[#2E7D32]" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-white border-t border-[#DDEEDC] px-4 py-6 space-y-3">
          <input
            placeholder="Search products..."
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full px-4 py-3 rounded-xl border border-[#DDEEDC] bg-[#EAF5EA] outline-none"
          />

          {[
            { to: "/", label: "Home", icon: Home },
            { to: "/products", label: "Products", icon: Package },
            { to: "/contactus", label: "Contact", icon: Contact },
            { to: "/my-orders", label: "My Order", icon: ShoppingCart },
          ].map(({ to, label, icon: Icon }) => (
            <NavLink
              key={label}
              to={to}
              onClick={() => setOpen(false)}
              className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-[#EAF5EA]"
            >
              <Icon className="h-5 w-5 text-[#4CAF50]" />
              {label}
            </NavLink>
          ))}

          {user ? (
            <button
              onClick={() => {
                setOpen(false);
                logout();
              }}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-[#EAF5EA] text-[#4CAF50]"
            >
              <LogOut className="h-5 w-5" />
              Logout
            </button>
          ) : (
            <button
              onClick={() => {
                setOpen(false);
                setShowUserLogin(true);
              }}
              className="w-full px-4 py-3 rounded-xl text-white font-semibold"
              style={{
                background: "linear-gradient(to right, #4CAF50, #2E7D32)",
              }}
            >
              Sign In
            </button>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
