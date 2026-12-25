import jwt from "jsonwebtoken";
import User from "../models/User.js";
import Property from "../models/Property.js";

// ฟังก์ชันสร้าง JWT และส่งกลับพร้อม HttpOnly Cookie
const sendTokenResponse = (user, statusCode, res) => {
  const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRE || "7d",
  });

  const cookieOptions = {
    expires: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 วัน
    httpOnly: true, // ป้องกัน XSS ไม่ให้ JavaScript ฝั่ง Browser อ่าน Cookie ได้
    secure: res.req.secure || res.req.headers["x-forwarded-proto"] === "https",
    sameSite: "lax",
  };

  res
    .status(statusCode)
    .cookie("token", token, cookieOptions)
    .json({
      success: true,
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        role: user.role,
        avatar: user.avatar,
      },
    });
};

// @desc    สมัครสมาชิกใหม่
// @route   POST /api/v1/auth/register
export const register = async (req, res) => {
  try {
    const { name, email, password, phone, role } = req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ success: false, message: "อีเมลนี้ถูกใช้งานในระบบแล้ว" });
    }

    // อนุญาตให้สมัครเป็น "user" หรือ "agent" เท่านั้น (ป้องกันการสมัครเป็น admin เอง)
    const allowedRole = role === "agent" ? "agent" : "user";

    const user = await User.create({
      name,
      email,
      password,
      phone,
      role: allowedRole,
    });

    sendTokenResponse(user, 201, res);
  } catch (error) {
    if (error.name === "ValidationError") {
      const messages = Object.values(error.errors).map((val) => val.message);
      return res.status(400).json({ success: false, message: messages.join(", ") });
    }
    res.status(500).json({ success: false, message: "เกิดข้อผิดพลาดในการสมัครสมาชิก", error: error.message });
  }
};

// @desc    เข้าสู่ระบบ
// @route   POST /api/v1/auth/login
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (typeof email !== "string" || typeof password !== "string" || !email || !password) {
      return res.status(400).json({ success: false, message: "กรุณาระบุอีเมลและรหัสผ่าน" });
    }

    // ต้องใช้ .select("+password") เพราะใน Schema ตั้ง select: false ไว้
    const user = await User.findOne({ email }).select("+password");

    if (!user || !(await user.matchPassword(password))) {
      return res.status(401).json({ success: false, message: "อีเมลหรือรหัสผ่านไม่ถูกต้อง" });
    }

    sendTokenResponse(user, 200, res);
  } catch (error) {
    res.status(500).json({ success: false, message: "เกิดข้อผิดพลาดในการเข้าสู่ระบบ", error: error.message });
  }
};

// @desc    ออกจากระบบ (ล้าง Cookie)
// @route   POST /api/v1/auth/logout
export const logout = (req, res) => {
  res.cookie("token", "none", {
    expires: new Date(Date.now() + 5 * 1000),
    httpOnly: true,
  });

  res.status(200).json({
    success: true,
    message: "ออกจากระบบเรียบร้อยแล้ว",
  });
};

// @desc    ดึงข้อมูลผู้ใช้งานที่กำลัง Login อยู่
// @route   GET /api/v1/auth/me
export const getMe = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).populate("savedProperties");
    res.status(200).json({
      success: true,
      data: user,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: "ไม่สามารถดึงข้อมูลผู้ใช้งานได้", error: error.message });
  }
};

export const toggleSavedProperty = async (req, res) => {
  try {
    const { propertyId } = req.params;

    const property = await Property.findById(propertyId);
    if (!property) {
      return res.status(404).json({ success: false, message: "ไม่พบประกาศอสังหาริมทรัพย์นี้" });
    }

    const user = await User.findById(req.user._id);
    const currentSaved = user.savedProperties || [];
    const isSaved = currentSaved.some((id) => id.toString() === propertyId);

    const updatedSaved = isSaved
      ? currentSaved.filter((id) => id.toString() !== propertyId)
      : [...currentSaved, propertyId];

    const updatedUser = await User.findByIdAndUpdate(
      req.user._id,
      { savedProperties: updatedSaved },
      { new: true }
    );

    res.status(200).json({
      success: true,
      saved: !isSaved,
      savedProperties: updatedUser.savedProperties,
      message: !isSaved ? "บันทึกรายการโปรดแล้ว" : "นำออกจากรายการโปรดแล้ว",
    });
  } catch (error) {
    console.error("Toggle Saved Error:", error);
    res.status(500).json({
      success: false,
      message: "เกิดข้อผิดพลาดในการบันทึกรายการโปรด",
      error: error.message,
    });
  }
};

// @desc    ดึงรายการอสังหาริมทรัพย์ที่ผู้ใช้บันทึกไว้ทั้งหมด (Populate รายละเอียดเต็ม)
// @route   GET /api/v1/auth/saved
export const getSavedProperties = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).populate({
      path: "savedProperties",
      populate: { path: "owner", select: "name email phone avatar role" },
    });

    res.status(200).json({
      success: true,
      count: user.savedProperties.length,
      data: user.savedProperties,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "ไม่สามารถดึงรายการโปรดได้",
      error: error.message,
    });
  }
};
