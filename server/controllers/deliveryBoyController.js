import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import DeliveryBoy from "../models/DeliveryBoy.js";
import { v2 as cloudinary } from "cloudinary";

// REGISTER
export const register = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.json({
        success: false,
        message: "Missing Details",
      });
    }

    const exists = await DeliveryBoy.findOne({ email });
    if (exists) {
      return res.json({
        success: false,
        message: "Delivery Boy already exists",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const deliveryBoy = await DeliveryBoy.create({
      name,
      email,
      password: hashedPassword,
    });

    const token = jwt.sign({ id: deliveryBoy._id }, process.env.JWT_SECRET, {
      expiresIn: "7d",
    });

    res.cookie("deliveryBoyToken", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: process.env.NODE_ENV === "production" ? "none" : "strict",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    return res.json({
      success: true,
      deliveryBoy: {
        name: deliveryBoy.name,
        email: deliveryBoy.email,
      },
    });
  } catch (error) {
    res.json({
      success: false,
      message: error.message,
    });
  }
};

// LOGIN
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.json({
        success: false,
        message: "Missing Credentials",
      });
    }

    const deliveryBoy = await DeliveryBoy.findOne({ email });
    if (!deliveryBoy) {
      return res.json({
        success: false,
        message: "Invalid Credentials",
      });
    }

    const isMatch = await bcrypt.compare(password, deliveryBoy.password);

    if (!isMatch) {
      return res.json({
        success: false,
        message: "Invalid Credentials",
      });
    }

    const token = jwt.sign({ id: deliveryBoy._id }, process.env.JWT_SECRET, {
      expiresIn: "7d",
    });

    res.cookie("deliveryBoyToken", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: process.env.NODE_ENV === "production" ? "none" : "strict",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    return res.json({
      success: true,
      deliveryBoy: {
        name: deliveryBoy.name,
        email: deliveryBoy.email,
      },
    });
  } catch (error) {
    res.json({
      success: false,
      message: error.message,
    });
  }
};

// LOGOUT
export const logout = async (req, res) => {
  res.clearCookie("deliveryBoyToken", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: process.env.NODE_ENV === "production" ? "none" : "strict",
  });

  return res.json({
    success: true,
    message: "Logged Out",
  });
};

// IS AUTH
export const isDeliveryBoyAuth = async (req, res) => {
  try {
    const { deliveryBoyId } = req.body;

    const deliveryBoy =
      await DeliveryBoy.findById(deliveryBoyId).select("-password");

    return res.json({
      success: true,
      deliveryBoy,
    });
  } catch (error) {
    res.json({
      success: false,
      message: error.message,
    });
  }
};
export const updateDeliveryBoy = async (req, res) => {
  try {
    const { deliveryBoyId } = req.body;
    const { name, phone, isAvailable } = req.body;

    const deliveryBoy = await DeliveryBoy.findByIdAndUpdate(deliveryBoyId, {
      name,
      phone,
      isAvailable,
    });

    return res.json({
      success: true,
      message: "Delivery Boy Updated",
      deliveryBoy,
    });
  } catch (error) {
    res.json({
      success: false,
      message: error.message,
    });
  }
};

export const updateDeliveryBoyImage = async (req, res) => {
  try {
    const deliveryBoyId = req.deliveryBoyId || req.body.deliveryBoyId;

    if (!req.file) {
      return res.json({
        success: false,
        message: "No image provided",
      });
    }

    const deliveryBoy = await DeliveryBoy.findById(deliveryBoyId);

    if (!deliveryBoy) {
      return res.json({
        success: false,
        message: "Delivery Boy not found",
      });
    }

    // Upload to cloudinary
    const result = await cloudinary.uploader.upload(req.file.path, {
      resource_type: "auto",
      folder: "greencart/deliveryboy",
    });

    // Update delivery boy with image URL
    deliveryBoy.image = result.secure_url;
    await deliveryBoy.save();

    return res.json({
      success: true,
      message: "Profile image updated",
      deliveryBoy,
    });
  } catch (error) {
    res.json({
      success: false,
      message: error.message,
    });
  }
};

// GET ALL DELIVERY BOYS
export const getAllDeliveryBoys = async (req, res) => {
  try {
    const deliveryBoys = await DeliveryBoy.find({}).select("-password");
    return res.json({
      success: true,
      deliveryBoys,
    });
  } catch (error) {
    res.json({
      success: false,
      message: error.message,
    });
  }
};
