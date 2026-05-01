import mongoose from "mongoose";
const deliveryBoySchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    phone: String,
    image: { type: String, default: "" },
    isAvailable: { type: Boolean, default: true },
    isCurrentStatus: { type: Boolean, default: false },
  },
  { timestamps: true },
);
export default mongoose.model("DeliveryBoy", deliveryBoySchema);
