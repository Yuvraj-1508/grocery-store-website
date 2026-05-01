import React, { useEffect, useState } from "react";
import { assets } from "../assets/assets";
import { useAppContext } from "../context/AppContext";
import toast from "react-hot-toast";

/* Input Field Component */
const InputField = ({ type, placeholder, name, handleChange, address }) => (
  <input
    type={type}
    name={name}
    value={address[name]}
    onChange={handleChange}
    placeholder={placeholder}
    required
    className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm text-gray-700 outline-none transition focus:border-[#4CAF50] focus:ring-2 focus:ring-[#4CAF50]/20"
  />
);

const AddAddress = () => {
  const { axios, user, navigate } = useAppContext();

  const [address, setAddress] = useState({
    firstName: "",
    lastName: "",
    email: "",
    street: "",
    city: "",
    state: "",
    zipcode: "",
    country: "",
    phone: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setAddress((prev) => ({ ...prev, [name]: value }));
  };

  const onSubmitHandler = async (e) => {
    e.preventDefault();
    try {
      const { data } = await axios.post("/api/address/add", { address });

      if (data.success) {
        toast.success(data.message);
        navigate("/cart");
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  useEffect(() => {
    if (!user) {
      navigate("/cart");
    }
  }, []);

  return (
    <section className="mt-20 px-4 sm:px-6 lg:px-8 pb-20">
      {/* Header */}
      <div className="mb-10">
        <span className="inline-block mb-3 px-4 py-1 rounded-full text-xs font-semibold bg-[#EAF5EA] text-[#2E7D32]">
          Checkout
        </span>

        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#1F3D2B]">
          Add Shipping Address
        </h1>

        <p className="text-sm sm:text-base text-gray-600 mt-2 max-w-xl">
          Please enter your delivery details to complete your order
        </p>
      </div>

      {/* Content */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Form Card */}
        <div className="bg-white rounded-3xl shadow-xl p-6 sm:p-8 max-w-xl">
          <form onSubmit={onSubmitHandler} className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <InputField
                handleChange={handleChange}
                address={address}
                name="firstName"
                type="text"
                placeholder="First Name"
              />
              <InputField
                handleChange={handleChange}
                address={address}
                name="lastName"
                type="text"
                placeholder="Last Name"
              />
            </div>

            <InputField
              handleChange={handleChange}
              address={address}
              name="email"
              type="email"
              placeholder="Email Address"
            />

            <InputField
              handleChange={handleChange}
              address={address}
              name="street"
              type="text"
              placeholder="Street Address"
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <InputField
                handleChange={handleChange}
                address={address}
                name="city"
                type="text"
                placeholder="City"
              />
              <InputField
                handleChange={handleChange}
                address={address}
                name="state"
                type="text"
                placeholder="State"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <InputField
                handleChange={handleChange}
                address={address}
                name="zipcode"
                type="number"
                placeholder="Zip Code"
              />
              <InputField
                handleChange={handleChange}
                address={address}
                name="country"
                type="text"
                placeholder="Country"
              />
            </div>

            <InputField
              handleChange={handleChange}
              address={address}
              name="phone"
              type="text"
              placeholder="Phone Number"
            />

            <button
              type="submit"
              className="w-full mt-4 rounded-xl py-3 text-sm sm:text-base font-semibold text-white shadow-lg transition hover:shadow-xl"
              style={{
                background: "linear-gradient(to right, #4CAF50, #2E7D32)",
              }}
            >
              Save Address
            </button>
          </form>
        </div>

        {/* Illustration */}
        <div className="hidden lg:flex justify-center">
          <img
            src={assets.add_address_iamge}
            alt="Add Address"
            className="max-w-md drop-shadow-xl"
          />
        </div>
      </div>
    </section>
  );
};

export default AddAddress;
