import express from "express";
import {
  register,
  login,
  logout,
  getMe,
  toggleSavedProperty,
  getSavedProperties,
} from "../controllers/authController.js";
import { protect } from "../middlewares/authMiddleware.js";

const router = express.Router();

router.post("/register", register);
router.post("/login", login);
router.post("/logout", logout);
router.get("/me", protect, getMe);

// รายการโปรด (ต้อง Login)
router.get("/saved", protect, getSavedProperties);
router.put("/saved/:propertyId", protect, toggleSavedProperty);

export default router;