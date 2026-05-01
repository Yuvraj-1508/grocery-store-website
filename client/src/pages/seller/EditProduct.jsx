import React, { useEffect, useState } from "react";
import { assets, categories } from "../../assets/assets";
import { useAppContext } from "../../context/AppContext";
import toast from "react-hot-toast";
import { useParams, useNavigate } from "react-router-dom";

const EditProduct = () => {
  const [files, setFiles] = useState([]);
  const [existingImages, setExistingImages] = useState([]);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [price, setPrice] = useState("");
  const [offerPrice, setOfferPrice] = useState("");

  const { axios } = useAppContext();
  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    if (!id) return;

    const fetchProduct = async () => {
      try {
        const { data } = await axios.get("/api/product/id", { params: { id } });
        if (data.success) {
          const p = data.product;
          setName(p.name || "");
          setDescription((p.description || []).join("\n"));
          setCategory(p.category || "");
          setPrice(p.price || "");
          setOfferPrice(p.offerPrice || "");
          setExistingImages(p.image || []);
        } else toast.error(data.message);
      } catch (err) {
        toast.error(err.message);
      }
    };

    fetchProduct();
  }, [id]);

  const onSubmitHandler = async (event) => {
    try {
      event.preventDefault();

      const productData = {
        id,
        name,
        description: description.split("\n"),
        category,
        price,
        offerPrice,
      };

      const formData = new FormData();
      formData.append("productData", JSON.stringify(productData));
      for (let i = 0; i < files.length; i++) {
        if (files[i]) formData.append("images", files[i]);
      }

      const { data } = await axios.post("/api/product/edit", formData);

      if (data.success) {
        toast.success(data.message);
        navigate("/seller/product-list");
      } else toast.error(data.message);
    } catch (error) {
      toast.error(error.message);
    }
  };

  return (
    <div className="min-h-screen p-4 md:p-10 bg-gradient-to-br from-[#E8F3E8] to-[#DDEEDC]">
      <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-2xl border border-[#DDEEDC]">
        {/* ===== HEADER ===== */}
        <div className="px-6 md:px-10 py-6 border-b border-[#DDEEDC]">
          <h2 className="text-2xl font-bold text-[#1F3D2B]">Edit Product</h2>
          <p className="text-sm text-[#2F4F3A] mt-1">
            Update product details and images
          </p>
        </div>

        <form
          onSubmit={onSubmitHandler}
          className="px-6 md:px-10 py-8 space-y-8"
        >
          {/* ===== IMAGES ===== */}
          <div>
            <p className="text-sm font-semibold text-[#1F3D2B] mb-3">
              Product Images
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-1">
              {Array(4)
                .fill("")
                .map((_, index) => (
                  <label
                    key={index}
                    htmlFor={`image${index}`}
                    className="relative group w-full aspect-square
                               rounded-2xl border-2 border-dashed border-[#DDEEDC]
                               bg-[#E8F3E8]/50 cursor-pointer
                               flex items-center justify-center
                               hover:border-[#4CAF50] transition w-30 h-30"
                  >
                    <input
                      type="file"
                      id={`image${index}`}
                      hidden
                      onChange={(e) => {
                        const updatedFiles = [...files];
                        updatedFiles[index] = e.target.files[0];
                        setFiles(updatedFiles);
                      }}
                    />

                    <img
                      src={
                        files[index]
                          ? URL.createObjectURL(files[index])
                          : existingImages[index]
                            ? existingImages[index]
                            : assets.upload_area
                      }
                      alt="upload"
                      className="w-full h-full object-cover rounded-2xl"
                    />

                    <div
                      className="absolute inset-0 bg-black/40 opacity-0
                                 group-hover:opacity-100 transition
                                 rounded-2xl flex items-center justify-center
                                 text-white text-xs font-medium"
                    >
                      Change Image
                    </div>
                  </label>
                ))}
            </div>
          </div>

          {/* ===== NAME ===== */}
          <InputField
            label="Product Name"
            value={name}
            onChange={setName}
            placeholder="Enter product name"
          />

          {/* ===== DESCRIPTION ===== */}
          <div className="flex flex-col gap-1">
            <label className="text-sm font-semibold text-[#1F3D2B]">
              Product Description
            </label>
            <textarea
              rows={4}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Enter product description"
              className="px-4 py-3 rounded-xl border border-[#DDEEDC]
                         focus:ring-2 focus:ring-[#4CAF50] outline-none
                         resize-none bg-[#F9F9F9]"
            />
          </div>

          {/* ===== CATEGORY ===== */}
          <div className="flex flex-col gap-1">
            <label className="text-sm font-semibold text-[#1F3D2B]">
              Category
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="px-4 py-3 rounded-xl border border-[#DDEEDC]
                         focus:ring-2 focus:ring-[#4CAF50] outline-none
                         bg-[#F9F9F9]"
            >
              <option value="">Select category</option>
              {categories.map((item, index) => (
                <option key={index} value={item.path}>
                  {item.path}
                </option>
              ))}
            </select>
          </div>

          {/* ===== PRICES ===== */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <InputField
              label="Product Price"
              type="number"
              value={price}
              onChange={setPrice}
              placeholder="0"
            />
            <InputField
              label="Offer Price"
              type="number"
              value={offerPrice}
              onChange={setOfferPrice}
              placeholder="0"
            />
          </div>

          {/* ===== ACTIONS ===== */}
          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <button
              type="submit"
              className="px-10 py-3 rounded-xl font-semibold
                         bg-[#4CAF50] text-white
                         hover:bg-[#2E7D32] transition shadow-lg"
            >
              Update Product
            </button>

            <button
              type="button"
              onClick={() => navigate("/seller/product-list")}
              className="px-10 py-3 rounded-xl font-semibold
                         border border-[#4CAF50] text-[#2E7D32]
                         hover:bg-[#E8F3E8] transition"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

/* ===== REUSABLE INPUT ===== */
const InputField = ({ label, value, onChange, placeholder, type = "text" }) => (
  <div className="flex flex-col gap-1">
    <label className="text-sm font-semibold text-[#1F3D2B]">{label}</label>
    <input
      type={type}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      className="px-4 py-3 rounded-xl border border-[#DDEEDC]
                 focus:ring-2 focus:ring-[#4CAF50] outline-none
                 bg-[#F9F9F9]"
      required
    />
  </div>
);

export default EditProduct;
