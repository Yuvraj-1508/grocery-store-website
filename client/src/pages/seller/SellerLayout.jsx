import { Link, NavLink, Outlet } from "react-router-dom";
import { useAppContext } from "../../context/AppContext";
import toast from "react-hot-toast";
import {
  LayoutGrid,
  Plus,
  Boxes,
  ClipboardList,
  Bike,
  AlertCircle,
  LogOut,
} from "lucide-react";

const SellerLayout = () => {
  const { axios, navigate } = useAppContext();

  const sidebarLinks = [
    { name: "Dashboard", path: "/seller", icon: LayoutGrid },
    { name: "Add Product", path: "/seller/add-product", icon: Plus },
    { name: "Products", path: "/seller/product-list", icon: Boxes },
    { name: "Orders", path: "/seller/orders", icon: ClipboardList },
    { name: "Delivery Boys", path: "/seller/delivery-boy-details", icon: Bike },
    { name: "User Problems", path: "/seller/user-problems", icon: AlertCircle },
  ];

  const logout = async () => {
    try {
      const { data } = await axios.get("/api/seller/logout");
      if (data.success) {
        toast.success(data.message);
        navigate("/");
      } else toast.error(data.message);
    } catch (error) {
      toast.error(error.message);
    }
  };

  return (
    <div className="min-h-screen bg-[#E8F3E8]">
      {/* ================= DESKTOP SIDEBAR ================= */}
      <aside className="hidden md:flex fixed left-4 top-4 bottom-4 w-64 bg-[#1F3D2B] rounded-3xl shadow-2xl flex-col p-5 z-50">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3 mb-10 px-2">
          <div className="w-11 h-11 rounded-xl bg-[#4CAF50] text-white flex items-center justify-center font-bold text-lg shadow">
            B
          </div>
          <span className="text-lg font-semibold text-[#E8F3E8]">
            Seller Panel
          </span>
        </Link>

        {/* Navigation */}
        <nav className="flex-1 flex flex-col gap-2">
          {sidebarLinks.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.name}
                to={item.path}
                end={item.path === "/seller"}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200
                  ${
                    isActive
                      ? "bg-[#4CAF50] text-white shadow-md"
                      : "text-[#DDEEDC] hover:bg-[#2F4F3A] hover:text-white"
                  }`
                }
              >
                <Icon size={20} />
                <span className="text-sm font-medium">{item.name}</span>
              </NavLink>
            );
          })}
        </nav>

        {/* Logout */}
        <button
          onClick={logout}
          className="mt-6 flex items-center gap-3 px-4 py-3 rounded-xl
          text-[#DDEEDC] hover:bg-red-500/10 hover:text-red-400 transition"
        >
          <LogOut size={20} />
          <span className="text-sm font-medium">Logout</span>
        </button>
      </aside>

      {/* ================= MAIN ================= */}
      <div className="md:ml-[280px]">
        {/* Top Header */}
        <header className="sticky top-0 z-40 bg-white/80 backdrop-blur border-b border-[#DDEEDC] px-4 md:px-8 py-4 flex items-center justify-between">
          <h1 className="text-lg md:text-xl font-semibold text-[#1F3D2B]">
            Seller Dashboard
          </h1>

          <div className="w-10 h-10 rounded-full bg-[#4CAF50] text-white flex items-center justify-center font-semibold shadow">
            A
          </div>
        </header>

        {/* Page Content */}
        <main className="p-4 md:p-8 pb-28 md:pb-8">
          <Outlet />
        </main>
      </div>

      {/* ================= MOBILE BOTTOM NAV ================= */}
      <nav className="fixed md:hidden bottom-0 left-0 right-0 bg-[#1F3D2B] border-t border-[#2F4F3A] flex justify-around items-center py-3 z-50">
        {sidebarLinks.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.name}
              to={item.path}
              end={item.path === "/seller"}
              className={({ isActive }) =>
                `flex flex-col items-center gap-1 text-[11px] transition
                ${isActive ? "text-[#4CAF50]" : "text-[#DDEEDC]"}`
              }
            >
              <Icon size={18} />
              <span className="text-center">{item.name}</span>
            </NavLink>
          );
        })}
      </nav>
    </div>
  );
};

export default SellerLayout;
