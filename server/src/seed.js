import {randomBytes} from "node:crypto";
import {writeFileSync} from "node:fs";
import mongoose from "mongoose";
import dotenv from "dotenv";
import User from "./models/User.js";
import Property from "./models/Property.js";

dotenv.config();

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("เชื่อมต่อ MongoDB สำเร็จ...");

    if (await User.exists({}) || await Property.exists({})) {
      console.log("Database already in use. Skipping seed.");
      await mongoose.disconnect();
      return;
    }
    const accounts = [
      {
        name: "ผู้ดูแลระบบ สมมติ",
        email: "admin@estate.test",
        password: randomBytes(12).toString("base64url"),
        phone: "080-000-0001",
        role: "admin",
      },
      {
        name: "นายหน้า สมชาย ใจดี",
        email: "agent1@estate.test",
        password: randomBytes(12).toString("base64url"),
        phone: "080-000-0002",
        role: "agent",
      },
      {
        name: "นายหน้า สุดา รักงาน",
        email: "agent2@estate.test",
        password: randomBytes(12).toString("base64url"),
        phone: "080-000-0003",
        role: "agent",
      },
      {
        name: "ลูกค้า ทดสอบระบบ",
        email: "customer@estate.test",
        password: randomBytes(12).toString("base64url"),
        phone: "080-000-0004",
        role: "user",
      },
    ];
    const supplied = process.env.DEMO_PASSWORDS;
    if (supplied) {
      const passwords = supplied.split(",");
      if (passwords.length !== accounts.length || passwords.some(p => p.length < 12 || p.length > 64) || new Set(passwords).size !== 4) throw new Error("Provide 4 distinct test passwords");
      accounts.forEach((account,i) => {account.password = passwords[i]});
    } else if (process.env.RENDER) {
      throw new Error("Missing DEMO_PASSWORDS");
    } else writeFileSync("../Test-IDs.txt", accounts.map(a=>[a.role,a.name,a.email,a.password].join(" | ")).join("\r\n"),{flag:"wx"});
    const users = await User.create(accounts);

    const agent1Id = users[1]._id;
    const agent2Id = users[2]._id;

    // 2. ชุดข้อมูลตั้งต้นสำหรับสร้างประกาศสมมติ 35 รายการ
    const propertyTemplates = [
      {
        title: "เดอะ สกาย คอนโดมิเนียม อโศก ใกล้ BTS",
        listingType: "sale",
        propertyType: "condo",
        price: 4590000,
        district: "วัฒนา",
        province: "กรุงเทพมหานคร",
        address: "101 ซอยสุขุมวิท 21",
        postalCode: "10110",
        specs: { bedrooms: 1, bathrooms: 1, areaSqm: 38, parking: 1 },
        image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800",
      },
      {
        title: "บ้านเดี่ยว 2 ชั้น หมู่บ้านพนาลี ราชพฤกษ์",
        listingType: "sale",
        propertyType: "house",
        price: 7850000,
        district: "ปากเกร็ด",
        province: "นนทบุรี",
        address: "88/12 ถนนราชพฤกษ์",
        postalCode: "11120",
        specs: { bedrooms: 3, bathrooms: 3, areaSqm: 185, parking: 2 },
        image: "https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=800",
      },
      {
        title: "ให้เช่าคอนโด ลุมพินี พาร์ค วิวแม่น้ำเจ้าพระยา",
        listingType: "rent",
        propertyType: "condo",
        price: 14500,
        district: "บางซื่อ",
        province: "กรุงเทพมหานคร",
        address: "55 ถนนประชาราษฎร์ สาย 1",
        postalCode: "10800",
        specs: { bedrooms: 1, bathrooms: 1, areaSqm: 32, parking: 1 },
        image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800",
      },
      {
        title: "ทาวน์โฮม 3 ชั้น โมเดิร์นลอฟท์ ลาดพร้าว 71",
        listingType: "sale",
        propertyType: "townhouse",
        price: 5200000,
        district: "ลาดพร้าว",
        province: "กรุงเทพมหานคร",
        address: "24/9 ซอยนาคนิวาส",
        postalCode: "10230",
        specs: { bedrooms: 3, bathrooms: 3, areaSqm: 150, parking: 2 },
        image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800",
      },
      {
        title: "ที่ดินเปล่าถมแล้ว 100 ตร.ว. ทำเลทองบางนา",
        listingType: "sale",
        propertyType: "land",
        price: 3900000,
        district: "บางพลี",
        province: "สมุทรปราการ",
        address: "ซอยบางนา-ตราด 39",
        postalCode: "10540",
        specs: { bedrooms: 0, bathrooms: 0, areaSqm: 400, parking: 0 },
        image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800",
      },
      {
        title: "อาคารพาณิชย์ 4 ชั้น ติดถนนใหญ่ รังสิต",
        listingType: "rent",
        propertyType: "commercial",
        price: 35000,
        district: "ธัญบุรี",
        province: "ปทุมธานี",
        address: "312 ถนนรังสิต-นครนายก",
        postalCode: "12110",
        specs: { bedrooms: 2, bathrooms: 4, areaSqm: 240, parking: 3 },
        image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800",
      },
      {
        title: "ให้เช่าบ้านเดี่ยวพร้อมสระว่ายน้ำส่วนตัว พัทยา",
        listingType: "rent",
        propertyType: "house",
        price: 45000,
        district: "บางละมุง",
        province: "ชลบุรี",
        address: "77/4 ซอยชัยพฤกษ์ 2",
        postalCode: "20150",
        specs: { bedrooms: 4, bathrooms: 4, areaSqm: 260, parking: 2 },
        image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800",
      },
    ];

    const allAmenities = [
      "สระว่ายน้ำ",
      "ฟิตเนส",
      "รปภ. 24 ชม.",
      "กล้องวงจรปิด (CCTV)",
      "ที่จอดรถ",
      "ใกล้รถไฟฟ้า BTS/MRT",
      "สวนสาธารณะ",
      "เฟอร์นิเจอร์ครบ",
      "เครื่องปรับอากาศ",
    ];

    // สร้างรายการอสังหาฯ สมมติครบ 35 รายการ
    const propertiesData = Array.from({ length: 35 }, (_, index) => {
      const tpl = propertyTemplates[index % propertyTemplates.length];
      const batchNumber = Math.floor(index / propertyTemplates.length) + 1;
      const priceAdjustment = (index % 5) * (tpl.listingType === "sale" ? 150000 : 1000);

      return {
        title: `${tpl.title} (ยูนิตที่ ${index + 1})`,
        description: `ประกาศอสังหาริมทรัพย์สมมติรายการที่ ${index + 1} โครงการคุณภาพในเขต${tpl.district} จังหวัด${tpl.province} เดินทางสะดวก ใกล้แหล่งอำนวยความสะดวก ห้างสรรพสินค้า และสถานศึกษา สภาพพร้อมเข้าอยู่ทันที`,
        listingType: tpl.listingType,
        propertyType: tpl.propertyType,
        price: tpl.price + priceAdjustment,
        location: {
          address: `${tpl.address} แปลงที่ ${batchNumber}-${index + 1}`,
          district: tpl.district,
          province: tpl.province,
          postalCode: tpl.postalCode,
        },
        specs: tpl.specs,
        amenities: allAmenities.slice(0, 4 + (index % 5)),
        images: [tpl.image],
        status: "available",
        owner: index % 2 === 0 ? agent1Id : agent2Id,
      };
    });

    await Property.insertMany(propertiesData);
    console.log(`สร้างข้อมูลอสังหาริมทรัพย์สมมติ ${propertiesData.length} รายการ สำเร็จ!`);

    process.exit(0);
  } catch (error) {
    console.error("เกิดข้อผิดพลาดในการ Seed ข้อมูล:", error);
    process.exit(1);
  }
};

seedDatabase();