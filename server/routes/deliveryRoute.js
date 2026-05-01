import express from "express";
import {
  register,
  login,
  isDeliveryBoyAuth,
  logout,
  updateDeliveryBoy,
  updateDeliveryBoyImage,
  getAllDeliveryBoys,
} from "../controllers/deliveryBoyController.js";
import authDelivery from "../middlewares/authDelivery.js";
import { upload } from "../configs/multer.js";

const deliveryRoute = express.Router();

deliveryRoute.post("/register", register);
deliveryRoute.post("/login", login);
deliveryRoute.get("/is-auth", authDelivery, isDeliveryBoyAuth);
deliveryRoute.get("/logout", logout);
deliveryRoute.post("/update", authDelivery, updateDeliveryBoy);
deliveryRoute.post(
  "/update-image",
  authDelivery,
  upload.single("image"),
  updateDeliveryBoyImage,
);
deliveryRoute.get("/all", getAllDeliveryBoys);

export default deliveryRoute;
