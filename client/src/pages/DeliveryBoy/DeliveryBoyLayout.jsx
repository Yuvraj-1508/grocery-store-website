import { Link, NavLink, Outlet } from "react-router-dom";
// import { assets } from "../../assets/assets";
import { useAppContext } from "../../context/AppContext";
import toast from "react-hot-toast";
import { LayoutGrid, ClipboardList, User } from "lucide-react";

function DeliveryBoyLayout() {
  const { axios, navigate, setDevliveryBoy, devliveryBoy } = useAppContext();

  const handleLogout = async () => {
    try {
      const { data } = await axios.get("/api/deliveryboy/logout");
      if (data.success) {
        toast.success(data.message);
        setDevliveryBoy(null);
        navigate("/delivery");
      } else toast.error(data.message);
    } catch (error) {
      toast.error(error.message);
    }
  };

  const sidebarLinks = [
    {
      name: "Dashboard",
      path: "/delivery/delivery-dashbord",
      icon: LayoutGrid,
    },
    {
      name: "Orders",
      path: "/delivery/product-list",
      icon: ClipboardList,
    },
    {
      name: "Profile",
      path: "/delivery/profile",
      icon: User,
    },
  ];

  return (
    <div className="h-screen flex flex-col bg-[#EAF5EA]">
      {/* ================= TOP BAR ================= */}
      <header className="h-16 flex items-center justify-between px-4 md:px-8 bg-[#4CAF50] shadow z-30">
        <Link to="/" className="flex items-center gap-3">
          <h1 className=" text-white text-xl font-semibold w-28 md:w-32">
           Blinkto
          </h1>
        </Link>

        <div className="flex items-center gap-4 text-white">
          <div className="hidden sm:flex flex-col text-right">
            <span className="text-sm font-semibold">
              {devliveryBoy?.name || "Delivery Partner"}
            </span>
            <span className="text-xs opacity-80">Active Delivery Account</span>
          </div>

          <button
            onClick={handleLogout}
            className="bg-white/10 hover:bg-white/20 transition px-4 py-1.5 rounded-full text-sm font-medium"
          >
            Logout
          </button>
        </div>
      </header>

      {/* ================= BODY ================= */}
      <div className="flex flex-1 overflow-hidden">
        {/* ============ SIDEBAR (DESKTOP ONLY) ============ */}
        <aside className="hidden md:flex bg-[#196135] text-[#DDEEDC] w-64 flex-col">
          <nav className="flex-1 mt-6 space-y-1">
            {sidebarLinks.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.name}
                  to={item.path}
                  className={({ isActive }) =>
                    `group flex items-center gap-4 px-4 py-3 mx-3 rounded-xl transition-all
                  ${
                    isActive
                      ? "bg-[#4CAF50] text-white shadow-md"
                      : "hover:bg-[#2F4F3A]"
                  }`
                  }
                >
                  <Icon className="w-6 h-6 text-white" />
                  <span className="font-medium">{item.name}</span>
                </NavLink>
              );
            })}
          </nav>

          <div className="p-4 border-t border-white/10">
            <p className="text-xs text-[#DDEEDC]">
              © {new Date().getFullYear()} Delivery Panel
            </p>
          </div>
        </aside>

        {/* ============ MAIN CONTENT ============ */}
        <main className="flex-1 overflow-y-auto bg-[#EAF5EA] p-4 md:p-6 pb-20 md:pb-6">
          <div className="bg-[#E8F3E8] rounded-2xl shadow-sm p-4 md:p-6 min-h-full">
            <Outlet />
          </div>
        </main>
      </div>

      {/* ============ BOTTOM NAV (MOBILE ONLY) ============ */}
      <nav className="fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-gray-200 shadow md:hidden">
        <div className="flex justify-around">
          {sidebarLinks.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.name}
                to={item.path}
                className={({ isActive }) =>
                  `flex flex-col items-center justify-center py-2 px-3 w-full transition
                ${isActive ? "text-[#4CAF50] font-semibold" : "text-gray-500"}`
                }
              >
                <Icon className="h-6 w-6" />
                <span className="text-xs">{item.name}</span>
              </NavLink>
            );
          })}
        </div>
      </nav>
    </div>
  );
}

export default DeliveryBoyLayout;
