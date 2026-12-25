import mongoose from "mongoose";

const propertySchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "กรุณาระบุหัวข้อประกาศ"],
      trim: true,
      maxlength: [120, "หัวข้อประกาศต้องไม่เกิน 120 ตัวอักษร"],
    },
    description: {
      type: String,
      required: [true, "กรุณาระบุรายละเอียดอสังหาริมทรัพย์"],
    },
    listingType: {
      type: String,
      enum: ["sale", "rent"],
      required: [true, "กรุณาระบุประเภทประกาศ (ขาย หรือ เช่า)"],
    },
    propertyType: {
      type: String,
      enum: ["condo", "house", "townhouse", "land", "commercial"],
      required: [true, "กรุณาระบุประเภทอสังหาริมทรัพย์"],
    },
    price: {
      type: Number,
      required: [true, "กรุณาระบุราคา"],
      min: [0, "ราคาต้องไม่ต่ำกว่า 0"],
    },
    location: {
      address: { type: String, required: true },
      district: { type: String, required: true }, // เขต / อำเภอ
      province: { type: String, required: true }, // จังหวัด
      postalCode: { type: String },
      coordinates: {
        lat: { type: Number },
        lng: { type: Number },
      },
    },
    specs: {
      bedrooms: { type: Number, default: 0, min: 0 },
      bathrooms: { type: Number, default: 0, min: 0 },
      areaSqm: { type: Number, required: true, min: 1 }, // พื้นที่ใช้สอย (ตร.ม.)
      parking: { type: Number, default: 0, min: 0 },
    },
    amenities: [
      {
        type: String, // เช่น "สระว่ายน้ำ", "ฟิตเนส", "ใกล้ BTS", "รปภ. 24 ชม."
      },
    ],
    images: [
      {
        type: String, // URL ของรูปภาพ
      },
    ],
    status: {
      type: String,
      enum: ["reserved","available", "pending", "sold", "rented"],
      default: "available",
    },
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

// สร้าง Index เพื่อเพิ่มความเร็วในการค้นหาและกรองข้อมูล
propertySchema.index({ price: 1, listingType: 1, propertyType: 1 });
propertySchema.index({ "location.province": 1, "location.district": 1 });

const Property = mongoose.model("Property", propertySchema);
export default Property;