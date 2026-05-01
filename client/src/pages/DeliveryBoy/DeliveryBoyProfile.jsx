import React, { useEffect, useState } from "react";
import { useAppContext } from "../../context/AppContext";
import toast from "react-hot-toast";

function Profile() {
  const [deliveryBoy, setDeliveryBoy] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);

  const { axios, devliveryBoy } = useAppContext();

  const updateProfile = async () => {
    try {
      const { data } = await axios.post("/api/deliveryboy/update", {
        name: deliveryBoy.name,
        phone: deliveryBoy.phone,
        isAvailable: deliveryBoy.isAvailable,
      });

      if (!data.success) return toast.error(data.message);

      let updatedBoy = data.deliveryBoy;

      if (imageFile) {
        const formData = new FormData();
        formData.append("image", imageFile);

        const { data: imageData } = await axios.post(
          "/api/deliveryboy/update-image",
          formData,
          { headers: { "Content-Type": "multipart/form-data" } },
        );

        if (!imageData.success) return toast.error(imageData.message);
        updatedBoy = imageData.deliveryBoy;
      }

      setDeliveryBoy(updatedBoy);
      setImageFile(null);
      setImagePreview(null);
      setIsEditing(false);
      toast.success("Profile updated successfully");
    } catch (error) {
      toast.error(error.message);
    }
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setImageFile(file);
    setImagePreview(URL.createObjectURL(file));
  };

  useEffect(() => {
    if (devliveryBoy) setDeliveryBoy(devliveryBoy);
  }, [devliveryBoy]);

  if (!deliveryBoy) return null;

  return (
    <div className="min-h-screen bg-[#EAF5EA] px-4 pt-6 pb-28 md:px-8 md:pb-8 flex justify-center">
      <div className="w-full max-w-xl bg-white rounded-3xl shadow-lg p-6 md:p-8">
        {/* ================= HEADER ================= */}
        <div className="flex flex-col items-center mb-8">
          <div className="relative group">
            <div className="w-28 h-28 md:w-32 md:h-32 rounded-full overflow-hidden border-4 border-[#4CAF50] bg-gray-100">
              {imagePreview || deliveryBoy.image ? (
                <img
                  src={imagePreview || deliveryBoy.image}
                  alt="profile"
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-3xl font-bold text-[#4CAF50]">
                  {deliveryBoy.name?.[0]}
                </div>
              )}
            </div>

            {isEditing && (
              <label className="absolute inset-0 bg-black/50 rounded-full flex items-center justify-center text-white text-xs opacity-0 group-hover:opacity-100 transition cursor-pointer">
                Change Photo
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={handleImageChange}
                />
              </label>
            )}
          </div>

          <h2 className="mt-4 text-xl md:text-2xl font-bold text-[#1F3D2B]">
            {deliveryBoy.name}
          </h2>
          <p className="text-sm text-gray-600">{deliveryBoy.email}</p>
        </div>

        {/* ================= FORM ================= */}
        <div className="space-y-5">
          {/* NAME */}
          <div>
            <label className="text-xs text-gray-500">Full Name</label>
            <input
              disabled={!isEditing}
              value={deliveryBoy.name}
              onChange={(e) =>
                setDeliveryBoy((p) => ({ ...p, name: e.target.value }))
              }
              className="w-full mt-1 px-4 py-3 rounded-xl border border-gray-300
                         focus:outline-none focus:border-[#4CAF50]
                         bg-white disabled:bg-gray-100"
            />
          </div>

          {/* PHONE */}
          <div>
            <label className="text-xs text-gray-500">Phone</label>
            <input
              disabled={!isEditing}
              value={deliveryBoy.phone}
              onChange={(e) =>
                setDeliveryBoy((p) => ({ ...p, phone: e.target.value }))
              }
              className="w-full mt-1 px-4 py-3 rounded-xl border border-gray-300
                         focus:outline-none focus:border-[#4CAF50]
                         bg-white disabled:bg-gray-100"
            />
          </div>
        </div>

        {/* ================= AVAILABILITY ================= */}
        <div className="mt-6 flex items-center justify-between bg-[#F6FBF6] rounded-xl p-4 border">
          <div>
            <p className="font-semibold text-[#1F3D2B]">Availability</p>
            <p className="text-xs text-gray-500">Accept new deliveries</p>
          </div>

          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              className="sr-only peer"
              checked={deliveryBoy.isAvailable}
              disabled={!isEditing}
              onChange={(e) =>
                setDeliveryBoy((p) => ({
                  ...p,
                  isAvailable: e.target.checked,
                }))
              }
            />
            <div className="w-14 h-8 bg-gray-300 rounded-full peer-checked:bg-[#4CAF50] transition" />
            <div className="absolute left-1 top-1 w-6 h-6 bg-white rounded-full transition peer-checked:translate-x-6" />
          </label>
        </div>

        {/* ================= ACTION ================= */}
        <button
          onClick={() => (isEditing ? updateProfile() : setIsEditing(true))}
          className="mt-8 w-full py-3 rounded-2xl font-semibold text-white
                     bg-[#4CAF50] hover:bg-[#2E7D32]
                     active:scale-95 transition shadow-md"
        >
          {isEditing ? "Save Changes" : "Edit Profile"}
        </button>
      </div>
    </div>
  );
}

export default Profile;
