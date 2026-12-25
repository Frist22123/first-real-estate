import jwt from "jsonwebtoken";
import User from "../models/User.js";

// ตรวจสอบว่าผู้ใช้ Login หรือยัง (ดึง Token จาก Cookie หรือ Authorization Header)
export const protect = async (req, res, next) => {
  let token;

  if (req.cookies && req.cookies.token) {
    token = req.cookies.token;
  } else if (req.headers.authorization && req.headers.authorization.startsWith("Bearer")) {
    token = req.headers.authorization.split(" ")[1];
  }

  if (!token) {
    return res.status(401).json({
      success: false,
      message: "กรุณาเข้าสู่ระบบก่อนดำเนินการ (ไม่พบ Token)",
    });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = await User.findById(decoded.id).select("-password");

    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: "ไม่พบข้อมูลผู้ใช้งานของ Token นี้",
      });
    }

    next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: "Token ไม่ถูกต้องหรือหมดอายุ กรุณาเข้าสู่ระบบใหม่",
    });
  }
};

// ตรวจสอบสิทธิ์ตาม Role เช่น authorize("agent", "admin")
export const authorize = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        message: `สิทธิ์ของคุณ (${req.user.role}) ไม่ได้รับอนุญาตให้เข้าถึงส่วนนี้`,
      });
    }
    next();
  };
};