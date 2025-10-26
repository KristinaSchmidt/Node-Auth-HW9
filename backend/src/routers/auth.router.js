import { Router } from "express";
import {
  registerController,
  loginController,
  changePasswordController,
  changeEmailController,
  deleteAccountController,
} from "../controllers/auth.controller.js";
import { authenticate, adminOnly } from "../middleware/auth.js";

const authRouter = Router();

authRouter.post("/register", registerController);
authRouter.post("/login", loginController);

authRouter.post("/change-password", authenticate, changePasswordController);
authRouter.post("/change-email", authenticate, changeEmailController);
authRouter.post("/delete-account", authenticate, deleteAccountController);

authRouter.get(
  "/admin",
  authenticate,
  adminOnly,
  (_req, res) => res.json({ message: "Welcome, admin!" })
);

export default authRouter;