import express from "express";
const userRouter = express.Router();
import {
  registerUser,
  loginUser,
  adminLogin,
  getMyProfile,
} from "../controllers/userController.js";
import authUser from "../middlewares/auth.js";

userRouter.post("/register", registerUser);
userRouter.post("/login", loginUser);
userRouter.post("/admin", adminLogin);
userRouter.get("/me", authUser, getMyProfile);

export default userRouter;
