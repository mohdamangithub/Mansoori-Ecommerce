import express from "express";
import authUser from "../middlewares/auth.js";
import {
  allOrders,
  placeOrder,
  placeOrderRazorpay,
  verifyRazorpay,
  userOrders,
  updateStatus,
} from "../controllers/orderController.js";
import adminAuth from "../middlewares/adminAuth.js";
const orderRouter = express.Router();

// Admin Features.
orderRouter.post("/list", adminAuth, allOrders);
orderRouter.post("/status", adminAuth, updateStatus);

//Payment Features.
orderRouter.post("/place", authUser, placeOrder);
orderRouter.post("/razorpay", authUser, placeOrderRazorpay);

//verify payment
orderRouter.post("/verifyRazorpay", authUser, verifyRazorpay);

//User Features.
orderRouter.post("/userorders", authUser, userOrders);

export default orderRouter;
