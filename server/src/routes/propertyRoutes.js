import express from "express";
import {
  getAllProperties,
  getPropertyById,
  createProperty,
  updateProperty,
  deleteProperty,
} from "../controllers/propertyController.js";
import { protect, authorize } from "../middlewares/authMiddleware.js";
const router = express.Router();

router.route("/")
  .get(getAllProperties) // ทุกคนดูรายการได้
  .post(protect, authorize("agent", "admin"), createProperty); // เฉพาะ agent/admin ที่ login แล้ว

router.route("/:id")
  .get(getPropertyById) // ทุกคนดูรายละเอียดได้
  .put(protect, authorize("agent", "admin"), updateProperty)
  .delete(protect, authorize("agent", "admin"), deleteProperty);

export default router;