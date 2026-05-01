import { useEffect, useState } from "react";
import { useAppContext } from "../context/AppContext";
import { assets } from "../assets/assets";
import toast from "react-hot-toast";

const Cart = () => {
  const {
    products,
    currency,
    cartItems,
    removeFromCart,
    getCartCount,
    updateCartItem,
    navigate,
    getCartAmount,
    axios,
    user,
    setCartItems,
  } = useAppContext();

  const [cartArray, setCartArray] = useState([]);
  const [addresses, setAddresses] = useState([]);
  const [showAddress, setShowAddress] = useState(false);
  const [selectedAddress, setSelectedAddress] = useState(null);
  const [paymentOption, setPaymentOption] = useState("COD");

  useEffect(() => {
    if (!products.length) return;
    const temp = [];
    for (const id in cartItems) {
      const product = products.find(p => p._id === id);
      if (product) temp.push({ ...product, quantity: cartItems[id] });
    }
    setCartArray(temp);
  }, [products, cartItems]);

  useEffect(() => {
    if (!user) return;
    axios.get("/api/address/get").then(({ data }) => {
      if (data.success) {
        setAddresses(data.addresses);
        setSelectedAddress(data.addresses[0] || null);
      }
    });
  }, [user]);

  const placeOrder = async () => {
    if (!selectedAddress) return toast.error("Select delivery address");

    try {
      const payload = {
        userId: user._id,
        items: cartArray.map(i => ({
          product: i._id,
          quantity: i.quantity,
          pname: i.name,
          price: i.offerPrice,
        })),
        address: selectedAddress,
      };

      const url =
        paymentOption === "COD" ? "/api/order/cod" : "/api/order/stripe";

      const { data } = await axios.post(url, payload);

      if (data.success) {
        if (paymentOption === "COD") {
          toast.success("Order placed successfully");
          setCartItems({});
          navigate("/my-orders");
        } else {
          window.location.replace(data.url);
        }
      } else toast.error(data.message);
    } catch (err) {
      toast.error(err.message);
    }
  };

  if (!cartArray.length) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center">
        <img src={assets.empty_cart} className="w-48 mb-6" />
        <h2 className="text-2xl font-semibold">Your cart is empty</h2>
        <p className="text-gray-500 mt-2">
          Add items to get started
        </p>
        <button
          onClick={() => navigate("/products")}
          className="mt-6 px-8 py-3 bg-primary text-white rounded-lg hover:bg-primary-dull transition"
        >
          Browse Products
        </button>
      </div>
    );
  }

  return (
    <div className="mt-16 grid lg:grid-cols-[1fr_420px] gap-10">
      {/* CART ITEMS */}
      <div>
        <h1 className="text-3xl font-semibold mb-6">
          Shopping Cart
          <span className="text-sm text-primary ml-2">
            ({getCartCount()} items)
          </span>
        </h1>

        <div className="space-y-5">
          {cartArray.map(product => (
            <div
              key={product._id}
              className="bg-white rounded-xl shadow-sm border p-4 flex gap-4"
            >
              <img
                src={product.image[0]}
                className="w-28 h-28 object-cover rounded-lg border"
              />

              <div className="flex-1">
                <p className="font-semibold text-lg">{product.name}</p>
                <p className="text-sm text-gray-500 mt-1">
                  Weight: {product.weight || "N/A"}
                </p>

                <div className="flex items-center gap-4 mt-4">
                  <select
                    value={cartItems[product._id]}
                    onChange={e =>
                      updateCartItem(product._id, Number(e.target.value))
                    }
                    className="border rounded-md px-3 py-1 outline-none"
                  >
                    {Array(10)
                      .fill("")
                      .map((_, i) => (
                        <option key={i} value={i + 1}>
                          {i + 1}
                        </option>
                      ))}
                  </select>

                  <button
                    onClick={() => removeFromCart(product._id)}
                    className="text-red-500 text-sm hover:underline"
                  >
                    Remove
                  </button>
                </div>
              </div>

              <div className="text-right font-semibold text-lg">
                {currency}
                {product.offerPrice * product.quantity}
              </div>
            </div>
          ))}
        </div>

        <button
          onClick={() => navigate("/products")}
          className="mt-6 text-primary font-medium hover:underline"
        >
          ← Continue Shopping
        </button>
      </div>

      {/* SUMMARY */}
      <div className="sticky top-24 h-fit bg-white border rounded-xl shadow-sm p-6">
        <h2 className="text-xl font-semibold">Order Summary</h2>

        <div className="mt-6 space-y-5">
          {/* ADDRESS */}
          <div>
            <p className="text-sm font-medium">Delivery Address</p>
            <p className="text-gray-500 text-sm mt-1">
              {selectedAddress
                ? `${selectedAddress.street}, ${selectedAddress.city}`
                : "No address selected"}
            </p>

            <button
              onClick={() => setShowAddress(!showAddress)}
              className="text-primary text-sm mt-1 hover:underline"
            >
              Change
            </button>

            {showAddress && (
              <div className="mt-2 border rounded-md overflow-hidden">
                {addresses.map(addr => (
                  <p
                    key={addr._id}
                    onClick={() => {
                      setSelectedAddress(addr);
                      setShowAddress(false);
                    }}
                    className="p-2 text-sm hover:bg-gray-100 cursor-pointer"
                  >
                    {addr.street}, {addr.city}
                  </p>
                ))}
                <p
                  onClick={() => navigate("/add-address")}
                  className="p-2 text-primary text-center hover:bg-primary/10 cursor-pointer"
                >
                  + Add New Address
                </p>
              </div>
            )}
          </div>

          {/* PAYMENT */}
          <div>
            <p className="text-sm font-medium">Payment Method</p>
            <select
              onChange={e => setPaymentOption(e.target.value)}
              className="w-full border rounded-md px-3 py-2 mt-2 outline-none"
            >
              <option value="COD">Cash on Delivery</option>
              {/* <option value="Online">Online Payment</option> */}
            </select>
          </div>

          <hr />

          {/* PRICE */}
          <div className="space-y-2 text-sm text-gray-600">
            <p className="flex justify-between">
              <span>Subtotal</span>
              <span>{currency}{getCartAmount()}</span>
            </p>
            <p className="flex justify-between">
              <span>Tax (2%)</span>
              <span>{currency}{(getCartAmount() * 2) / 100}</span>
            </p>
            <p className="flex justify-between text-lg font-semibold text-black pt-2">
              <span>Total</span>
              <span>
                {currency}
                {getCartAmount() + (getCartAmount() * 2) / 100}
              </span>
            </p>
          </div>

          <button
            onClick={placeOrder}
            className="w-full py-3 bg-primary text-white rounded-lg hover:bg-primary-dull transition font-medium"
          >
            {paymentOption === "COD" ? "Place Order" : "Proceed to Pay"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Cart;
