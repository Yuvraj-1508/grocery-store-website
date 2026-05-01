import React, { useState } from "react";
import { assets, categories } from "../../assets/assets";
import { useAppContext } from "../../context/AppContext";
import toast from "react-hot-toast";

const AddProduct = () => {
  const [files, setFiles] = useState([]);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [price, setPrice] = useState("");
  const [offerPrice, setOfferPrice] = useState("");

  const { axios } = useAppContext();

  const onSubmitHandler = async (event) => {
    try {
      event.preventDefault();

      const productData = {
        name,
        description: description.split("\n"),
        category,
        price,
        offerPrice,
      };

      const formData = new FormData();
      formData.append("productData", JSON.stringify(productData));
      for (let i = 0; i < files.length; i++) {
        formData.append("images", files[i]);
      }

      const { data } = await axios.post("/api/product/add", formData);

      if (data.success) {
        toast.success(data.message);
        setName("");
        setDescription("");
        setCategory("");
        setPrice("");
        setOfferPrice("");
        setFiles([]);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  return (
    <div className="min-h-screen p-4 md:p-8 bg-gradient-to-br from-[#E8F3E8] to-[#DDEEDC]">
      <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-xl border border-[#DDEEDC] p-6 md:p-10">
        {/* ===== HEADER ===== */}
        <div className="mb-8">
          <h2 className="text-2xl md:text-3xl font-bold text-[#1F3D2B]">
            Add New Product
          </h2>
          <p className="text-sm text-[#2F4F3A] mt-1">
            Fill in product details and upload images
          </p>
        </div>

        <form onSubmit={onSubmitHandler} className="space-y-8">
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
                    className="relative aspect-square rounded-2xl
                               border-2 border-dashed border-[#DDEEDC]
                               bg-[#E8F3E8]
                               flex items-center justify-center
                               cursor-pointer overflow-hidden
                               hover:border-[#4CAF50] hover:bg-[#4CAF50]/10
                               transition w-30 h-30"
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
                          : assets.upload_area
                      }
                      alt="upload"
                      className="w-full h-full object-cover"
                    />
                  </label>
                ))}
            </div>
          </div>

          {/* ===== PRODUCT NAME ===== */}
          <div className="flex flex-col gap-1">
            <label className="text-sm font-semibold text-[#1F3D2B]">
              Product Name
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter product name"
              className="px-4 py-3 rounded-xl border border-[#DDEEDC]
                         focus:ring-2 focus:ring-[#4CAF50]
                         outline-none transition"
              required
            />
          </div>

          {/* ===== DESCRIPTION ===== */}
          <div className="flex flex-col gap-1">
            <label className="text-sm font-semibold text-[#1F3D2B]">
              Product Description
            </label>
            <textarea
              rows={4}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Write product description..."
              className="px-4 py-3 rounded-xl border border-[#DDEEDC]
                         focus:ring-2 focus:ring-[#4CAF50]
                         outline-none resize-none transition"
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
                         focus:ring-2 focus:ring-[#4CAF50]
                         outline-none transition bg-white"
            >
              <option value="">Select category</option>
              {categories.map((item, index) => (
                <option key={index} value={item.path}>
                  {item.path}
                </option>
              ))}
            </select>
          </div>

          {/* ===== PRICE ===== */}
          <div className="grid md:grid-cols-2 gap-6">
            <div className="flex flex-col gap-1">
              <label className="text-sm font-semibold text-[#1F3D2B]">
                Product Price
              </label>
              <input
                type="number"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                placeholder="0"
                className="px-4 py-3 rounded-xl border border-[#DDEEDC]
                           focus:ring-2 focus:ring-[#4CAF50]
                           outline-none transition"
                required
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-sm font-semibold text-[#1F3D2B]">
                Offer Price
              </label>
              <input
                type="number"
                value={offerPrice}
                onChange={(e) => setOfferPrice(e.target.value)}
                placeholder="0"
                className="px-4 py-3 rounded-xl border border-[#DDEEDC]
                           focus:ring-2 focus:ring-[#4CAF50]
                           outline-none transition"
                required
              />
            </div>
          </div>

          {/* ===== BUTTON ===== */}
          <div className="pt-4">
            <button
              type="submit"
              className="w-full md:w-auto px-12 py-3 rounded-2xl
                         bg-gradient-to-r from-[#4CAF50] to-[#2E7D32]
                         text-white font-semibold tracking-wide
                         hover:scale-[1.02] hover:shadow-lg
                         transition"
            >
              Add Product
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddProduct;
