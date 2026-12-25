import mongoose from "mongoose";
import User from "../models/User.js";
import Property from "../models/Property.js";

// @desc    ดึงสถิติภาพรวมสำหรับ Admin Dashboard
// @route   GET /api/v1/admin/stats
export const getDashboardStats = async (req, res) => {
  try {
    const [
      totalUsers,
      totalAgents,
      totalProperties,
      saleProperties,
      rentProperties,
      availableProperties,
    ] = await Promise.all([
      User.countDocuments(),
      User.countDocuments({ role: "agent" }),
      Property.countDocuments(),
      Property.countDocuments({ listingType: "sale" }),
      Property.countDocuments({ listingType: "rent" }),
      Property.countDocuments({ status: "available" }),
    ]);

    res.status(200).json({
      success: true,
      data: {
        totalUsers,
        totalAgents,
        totalProperties,
        saleProperties,
        rentProperties,
        availableProperties,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "เกิดข้อผิดพลาดในการดึงข้อมูลสถิติ",
      error: error.message,
    });
  }
};

// @desc    ดึงรายชื่อผู้ใช้งานทั้งหมด
// @route   GET /api/v1/admin/users
export const getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select("-password").sort("-createdAt");
    res.status(200).json({
      success: true,
      count: users.length,
      data: users,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "ไม่สามารถดึงรายชื่อผู้ใช้งานได้",
      error: error.message,
    });
  }
};

// @desc    เปลี่ยน Role ของผู้ใช้งาน
// @route   PUT /api/v1/admin/users/:id/role
export const updateUserRole = async (req, res) => {
  try {
    const { id } = req.params;
    const { role } = req.body;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ success: false, message: "รหัสผู้ใช้งานไม่ถูกต้อง" });
    }

    if (!["user", "agent", "admin"].includes(role)) {
      return res.status(400).json({ success: false, message: "สิทธิ์ (Role) ที่ระบุไม่ถูกต้อง" });
    }

    // ป้องกัน Admin ลดสิทธิ์ตัวเองโดยไม่ตั้งใจ
    if (id === req.user._id.toString() && role !== "admin") {
      return res.status(400).json({
        success: false,
        message: "ไม่สามารถเปลี่ยนสิทธิ์บัญชี Admin ของตัวเองได้",
      });
    }

    const user = await User.findByIdAndUpdate(
      id,
      { role },
      { new: true, runValidators: true }
    ).select("-password");

    if (!user) {
      return res.status(404).json({ success: false, message: "ไม่พบผู้ใช้งานนี้" });
    }

    res.status(200).json({
      success: true,
      message: `อัปเดตสิทธิ์ของ ${user.name} เป็น ${role} เรียบร้อยแล้ว`,
      data: user,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "เกิดข้อผิดพลาดในการอัปเดตสิทธิ์",
      error: error.message,
    });
  }
};

// @desc    ลบผู้ใช้งาน
// @route   DELETE /api/v1/admin/users/:id
export const deleteUser = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ success: false, message: "รหัสผู้ใช้งานไม่ถูกต้อง" });
    }

    if (id === req.user._id.toString()) {
      return res.status(400).json({
        success: false,
        message: "ไม่สามารถลบบัญชี Admin ที่กำลังใช้งานอยู่ได้",
      });
    }

    const user = await User.findById(id);
    if (!user) {
      return res.status(404).json({ success: false, message: "ไม่พบผู้ใช้งานที่ต้องการลบ" });
    }

    await user.deleteOne();

    res.status(200).json({
      success: true,
      message: "ลบผู้ใช้งานเรียบร้อยแล้ว",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "เกิดข้อผิดพลาดในการลบผู้ใช้งาน",
      error: error.message,
    });
  }
};