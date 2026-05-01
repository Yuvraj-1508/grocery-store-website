import mongoose from "mongoose";

const orderSchema = new mongoose.Schema(
  {
    userId: { type: String, required: true, ref: "user" },
    items: [
      {
        product: { type: String, required: true, ref: "product" },
        quantity: { type: Number, required: true },
        pname: { type: String, required: true },
        price: { type: Number, required: true },
      },
    ],
    amount: { type: Number, required: true },
    address: { type: Object, required: true, default: {} },
    status: { type: String, default: "Order Placed" },
    paymentType: { type: String, required: true },
    isPaid: { type: Boolean, required: true, default: false },
    isAccept: { type: Boolean, required: true, default: false },
    deliveryBoyData: { type: Object, required: true, default: {} },
    cancellationReason: { type: String, default: "" },
    cancelledAt: { type: Date, default: null },
  },
  { timestamps: true },
);

const Order = mongoose.models.order || mongoose.model("order", orderSchema);

export default Order;
