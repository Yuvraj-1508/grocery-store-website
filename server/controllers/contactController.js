import Contact from "../models/Contact.js";

// Simple contact controller — accepts contact form submissions and stores them
export const submitContact = async (req, res) => {
  try {
    const { name, email, message } = req.body;
    if (!name || !email || !message) {
      return res.json({ success: false, message: "Missing required fields" });
    }

    const contact = await Contact.create({ name, email, message });

    return res.json({
      success: true,
      message: "Message received. We will contact you soon.",
      contact,
    });
  } catch (error) {
    return res.json({ success: false, message: error.message });
  }
};

// Get all contact messages
export const getContacts = async (req, res) => {
  try {
    const contacts = await Contact.find().sort({ createdAt: -1 });
    return res.json({ success: true, contacts });
  } catch (error) {
    return res.json({ success: false, message: error.message });
  }
};

// Mark a contact message as handled
export const handleContact = async (req, res) => {
  try {
    const { id } = req.params;
    if (!id) return res.json({ success: false, message: "Missing id" });

    const contact = await Contact.findByIdAndUpdate(
      id,
      { handled: true, handledAt: new Date() },
      { new: true },
    );

    if (!contact)
      return res.json({ success: false, message: "Contact not found" });

    return res.json({
      success: true,
      message: "Contact marked handled",
      contact,
    });
  } catch (error) {
    return res.json({ success: false, message: error.message });
  }
};
