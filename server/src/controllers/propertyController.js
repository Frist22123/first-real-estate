import mongoose from "mongoose";
import Property from "../models/Property.js";
import "../models/User.js";
// @desc    ดึงรายการอสังหาริมทรัพย์ทั้งหมด (รองรับ Filter, Search, Sort และ Pagination)
// @route   GET /api/v1/properties
export const getAllProperties = async (req, res) => {
  try {
    const {
      owner,
      allStatus,
      search,
      listingType,
      propertyType,
      province,
      district,
      minPrice,
      maxPrice,
      bedrooms,
      status,
      sort = "-createdAt",
      page = 1,
      limit = 10,
    } = req.query;

   // 1. สร้าง Query Object สำหรับกรองข้อมูล
    const queryObj = {};

    if (owner) {
      queryObj.owner = owner;
      if (status) queryObj.status = status;
    } else if (allStatus === "true") {
      // สำหรับหน้า Admin จัดการประกาศทั้งหมด: แสดงทุกสถานะ (ว่าง, ติดจอง, ขายแล้ว, เช่าแล้ว)
      if (status) queryObj.status = status;
    } else {
      // หน้าสาธารณะทั่วไป แสดงเฉพาะสถานะ available เป็นค่าเริ่มต้น
      queryObj.status = status || "available";
    }

    if (listingType) queryObj.listingType = listingType;
    if (propertyType) queryObj.propertyType = propertyType;
    if (province) queryObj["location.province"] = { $regex: RegExp.escape(String(province).slice(0,120)), $options: "i" };
    if (district) queryObj["location.district"] = { $regex: RegExp.escape(String(district).slice(0,120)), $options: "i" };
    // ค้นหาจากคำสำคัญใน title หรือ description
    if (search) {
      queryObj.$or = [
        { title: { $regex: RegExp.escape(String(search).slice(0,120)), $options: "i" } },
        { description: { $regex: RegExp.escape(String(search).slice(0,120)), $options: "i" } },
        { "location.address": { $regex: RegExp.escape(String(search).slice(0,120)), $options: "i" } },
      ];
    }

    // กรองช่วงราคา
    if (minPrice || maxPrice) {
      queryObj.price = {};
      if (minPrice) queryObj.price.$gte = Number(minPrice);
      if (maxPrice) queryObj.price.$lte = Number(maxPrice);
    }

    // กรองจำนวนห้องนอนขั้นต่ำ
    if (bedrooms) {
      queryObj["specs.bedrooms"] = { $gte: Number(bedrooms) };
    }

    // 2. คำนวณ Pagination
    const pageNum = Math.max(1, Number(page));
    const limitNum = Math.max(1, Number(limit));
    const skip = (pageNum - 1) * limitNum;

    // 3. Query ข้อมูลพร้อมดึงข้อมูลเจ้าของประกาศ (owner)
    const properties = await Property.find(queryObj)
      .populate("owner", "name email phone avatar role")
      .sort(sort)
      .skip(skip)
      .limit(limitNum);

    const total = await Property.countDocuments(queryObj);

    res.status(200).json({
      success: true,
      count: properties.length,
      total,
      totalPages: Math.ceil(total / limitNum),
      currentPage: pageNum,
      data: properties,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "เกิดข้อผิดพลาดในการดึงข้อมูลอสังหาริมทรัพย์",
      error: error.message,
    });
  }
};

// @desc    ดึงรายละเอียดอสังหาริมทรัพย์ตาม ID
// @route   GET /api/v1/properties/:id
export const getPropertyById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ success: false, message: "รูปแบบรหัสประกาศไม่ถูกต้อง" });
    }

    const property = await Property.findById(id).populate("owner", "name email phone avatar role");

    if (!property) {
      return res.status(404).json({ success: false, message: "ไม่พบประกาศอสังหาริมทรัพย์นี้" });
    }

    res.status(200).json({
      success: true,
      data: property,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "เกิดข้อผิดพลาดในการดึงรายละเอียดประกาศ",
      error: error.message,
    });
  }
};

// @desc    สร้างประกาศอสังหาริมทรัพย์ใหม่
// @route   POST /api/v1/properties
export const createProperty = async (req, res) => {
  try {
    // หมายเหตุ: เมื่อมีระบบ Auth แล้ว ให้ใช้ req.user._id แทน req.body.owner
    const ownerId = req.user?._id || req.body.owner;

    if (!ownerId) {
      return res.status(400).json({
        success: false,
        message: "กรุณาระบุรหัสผู้ลงประกาศ (owner)",
      });
    }

    const newProperty = await Property.create({
      ...req.body,
      owner: ownerId,
    });

    res.status(201).json({
      success: true,
      message: "สร้างประกาศอสังหาริมทรัพย์สำเร็จ",
      data: newProperty,
    });
  } catch (error) {
    // จัดการ Validation Error จาก Mongoose Schema
    if (error.name === "ValidationError") {
      const messages = Object.values(error.errors).map((val) => val.message);
      return res.status(400).json({ success: false, message: messages.join(", ") });
    }

    res.status(500).json({
      success: false,
      message: "ไม่สามารถสร้างประกาศได้",
      error: error.message,
    });
  }
};

// @desc    แก้ไขข้อมูลประกาศอสังหาริมทรัพย์
// @route   PUT /api/v1/properties/:id
export const updateProperty = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ success: false, message: "รูปแบบรหัสประกาศไม่ถูกต้อง" });
    }

    const property = await Property.findById(id);
    if (!property) {
      return res.status(404).json({ success: false, message: "ไม่พบประกาศที่ต้องการแก้ไข" });
    }

    // ตรวจสอบสิทธิ์เจ้าของประกาศ (เปิดใช้งานเมื่อเชื่อมต่อ Auth Middleware แล้ว)
    if (req.user && property.owner.toString() !== req.user._id.toString() && req.user.role !== "admin") {
      return res.status(403).json({ success: false, message: "คุณไม่มีสิทธิ์แก้ไขประกาศนี้" });
    }

    const updatedProperty = await Property.findByIdAndUpdate(id, { $set: Object.fromEntries(Object.entries(req.body).filter(([key])=>["title","description","listingType","propertyType","price","location","specs","amenities","images","status"].includes(key))) }, {
      new: true, // ส่งคืนข้อมูลล่าสุดหลังอัปเดต
      runValidators: true, // ตรวจสอบเงื่อนไขตาม Schema อีกครั้ง
    });

    res.status(200).json({
      success: true,
      message: "อัปเดตข้อมูลประกาศสำเร็จ",
      data: updatedProperty,
    });
  } catch (error) {
    if (error.name === "ValidationError") {
      const messages = Object.values(error.errors).map((val) => val.message);
      return res.status(400).json({ success: false, message: messages.join(", ") });
    }

    res.status(500).json({
      success: false,
      message: "เกิดข้อผิดพลาดในการอัปเดตข้อมูล",
      error: error.message,
    });
  }
};

// @desc    ลบประกาศอสังหาริมทรัพย์
// @route   DELETE /api/v1/properties/:id
export const deleteProperty = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ success: false, message: "รูปแบบรหัสประกาศไม่ถูกต้อง" });
    }

    const property = await Property.findById(id);
    if (!property) {
      return res.status(404).json({ success: false, message: "ไม่พบประกาศที่ต้องการลบ" });
    }

    // ตรวจสอบสิทธิ์เจ้าของประกาศ (เปิดใช้งานเมื่อเชื่อมต่อ Auth Middleware แล้ว)
    if (req.user && property.owner.toString() !== req.user._id.toString() && req.user.role !== "admin") {
      return res.status(403).json({ success: false, message: "คุณไม่มีสิทธิ์ลบประกาศนี้" });
    }

    await property.deleteOne();

    res.status(200).json({
      success: true,
      message: "ลบประกาศอสังหาริมทรัพย์สำเร็จ",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "เกิดข้อผิดพลาดในการลบประกาศ",
      error: error.message,
    });
  }
};