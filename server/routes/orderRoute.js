import express from "express";
import authUser from "../middlewares/authUser.js";
import {
  getAllOrders,
  getDeliveryOrders,
  getUserOrders,
  placeOrderCOD,
  placeOrderStripe,
  assignDeliveryBoy,
  getAssignedOrders,
  updateOrderStatus,
} from "../controllers/orderController.js";
import authSeller from "../middlewares/authSeller.js";
import authDelivery from "../middlewares/authDelivery.js";

const orderRouter = express.Router();

orderRouter.post("/cod", authUser, placeOrderCOD);
orderRouter.get("/user", authUser, getUserOrders);
orderRouter.get("/seller", authSeller, getAllOrders);
orderRouter.post("/stripe", authUser, placeOrderStripe);
orderRouter.get("/delivery", getDeliveryOrders);
orderRouter.post("/assign-delivery", authSeller, assignDeliveryBoy);
orderRouter.post("/assigned-delivery", authDelivery, getAssignedOrders);
orderRouter.post("/update-status", authDelivery, updateOrderStatus);

export default orderRouter;
