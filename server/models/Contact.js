import mongoose from "mongoose";

const contactSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true },
    message: { type: String, required: true },
    handled: { type: Boolean, required: true, default: false },
    handledAt: { type: Date, default: null },
  },
  { timestamps: true },
);

const Contact =
  mongoose.models.contact || mongoose.model("contact", contactSchema);

export default Contact;
