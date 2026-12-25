# First Real Estate

เว็บประกาศขายและให้เช่าอสังหาริมทรัพย์ ใช้ React + Vite, Express และ MongoDB ผ่าน Mongoose หน้าเว็บและ API ใช้โดเมนเดียวกัน

## เริ่มใช้งานบน Windows

เครื่องที่ตั้งค่าไว้แล้วเปิด Start.cmd เพื่อเข้า http://127.0.0.1:5188 หากเซิร์ฟเวอร์เปิดอยู่แล้วจะเปิด Chrome ให้ทันที

สำหรับสำเนาใหม่ ให้ใช้ Node.js 26 กับ npm และเลือก MongoDB Atlas หรือ MongoDB Community 8 ที่เรียก mongod.exe ได้จาก PATH ตรวจด้วย `node -v` และ `npm.cmd -v` เปิด PowerShell ในโฟลเดอร์เดียวกับ README แล้วรันครั้งแรก

```powershell
node setup.mjs
npm.cmd ci --prefix server
npm.cmd ci --prefix client
npm.cmd run build --prefix client
```

1. setup.mjs สร้าง server/.env และสุ่ม JWT_SECRET ให้ครั้งแรก ถ้ามีไฟล์อยู่แล้วให้ข้ามคำสั่งนี้
2. ค่าเริ่มต้นคือ mongodb://127.0.0.1:27188/first_estate ใช้ Start.cmd เปิดฐานใน ../work/db และเว็บ หากใช้ Atlas ให้แก้ MONGODB_URI ใน server/.env เป็น URI ของผู้ใช้ฐานข้อมูลที่มีสิทธิ์ readWrite เฉพาะ first_estate ใส่ /first_estate ก่อนเครื่องหมาย ? และอนุญาต IP เครื่องที่รันเซิร์ฟเวอร์ก่อนเปิด Start.cmd
3. เมื่อเชื่อมต่อสำเร็จ ให้เปิดอีกหน้าต่างในโฟลเดอร์โปรเจกต์ รัน `npm.cmd run seed --prefix server` เพียงครั้งเดียว แล้วรีเฟรชเว็บ สคริปต์เพิ่ม 35 ประกาศและ 4 บัญชีเฉพาะเมื่อ users และ properties ว่างทั้งคู่ ไม่ล้างข้อมูลเก่า ไม่เขียนทับไฟล์รหัสเดิม
4. หากใช้ MongoDB ที่ทำงานอยู่แล้วให้ตั้ง URI ให้ตรงพอร์ต แล้วรัน `npm.cmd start --prefix server` ตรวจสถานะที่ /api/v1/health

## บัญชีทดสอบ

| อีเมล | ชื่อ | สิทธิ์ |
|---|---|---|
| admin@estate.test | ผู้ดูแลระบบ สมมติ | จัดการสมาชิกที่ /admin และทุกประกาศที่ /my-properties |
| agent1@estate.test | นายหน้า สมชาย ใจดี | ลงประกาศและแก้ไขของตน |
| agent2@estate.test | นายหน้า สุดา รักงาน | ทดสอบการแยกสิทธิ์จากนายหน้าคนแรก |
| customer@estate.test | ลูกค้า ทดสอบระบบ | ค้นหาและเก็บรายการโปรดที่ /saved |

เข้าสู่ระบบที่ /login รหัสจะสุ่มแยกบัญชีและเก็บใน Test-IDs.txt ที่เครื่องซึ่งรัน seed เท่านั้น อย่าส่งไฟล์นี้หรือ .env ขึ้น GitHub ให้เพื่อนเฉพาะบัญชีทดสอบที่ต้องใช้ ข้อมูลติดต่อนายหน้าในประกาศเปิดเผยต่อผู้ชม ใช้ข้อมูลสมมติในการทดสอบ

## API ทั้ง 16 เส้นทาง

เติม /api/v1 หน้าทุกเส้นทาง ส่ง JSON และเก็บคุกกี้ token จากการเข้าสู่ระบบเพื่อเรียก API ที่จำกัดสิทธิ์

| วิธี | เส้นทาง | สิทธิ์ | งานและข้อมูลที่ส่ง |
|---|---|---|---|
| GET | /health | ทุกคน | ตรวจ API |
| POST | /auth/register | ทุกคน | name, email, password อย่างน้อย 6 ตัว, phone, role เป็น user หรือ agent |
| POST | /auth/login | ทุกคน | email, password |
| POST | /auth/logout | ทุกคน | ล้างคุกกี้ |
| GET | /auth/me | สมาชิก | โปรไฟล์ตนเอง |
| GET | /auth/saved | สมาชิก | รายการโปรด |
| PUT | /auth/saved/:propertyId | สมาชิก | เพิ่มหรือนำออกจากรายการโปรด |
| GET | /properties | ทุกคน | ค้นหาและแบ่งหน้า |
| GET | /properties/:id | ทุกคน | รายละเอียดประกาศ |
| POST | /properties | agent, admin | เพิ่มประกาศ |
| PUT | /properties/:id | agent เจ้าของหรือ admin | ส่งฟิลด์ที่ต้องการแก้ |
| DELETE | /properties/:id | agent เจ้าของหรือ admin | ลบประกาศ |
| GET | /admin/stats | admin | สถิติภาพรวม |
| GET | /admin/users | admin | รายชื่อสมาชิก |
| PUT | /admin/users/:id/role | admin | ส่ง role เป็น user, agent หรือ admin |
| DELETE | /admin/users/:id | admin | ลบสมาชิก ตรวจประกาศที่ผูกไว้ก่อน เพราะไม่ลบตาม |

ตัวอย่างค้นหา `GET /api/v1/properties?listingType=rent&propertyType=condo&page=1&limit=10` รองรับ search, province, district, minPrice, maxPrice, bedrooms, owner, status, allStatus และ sort เช่น -price ผลลัพธ์มี data, total, currentPage และ totalPages

ตัวอย่าง JSON สำหรับเพิ่มประกาศ

```json
{
  "title":"คอนโดตัวอย่างใกล้รถไฟฟ้า",
  "description":"ห้องพร้อมอยู่ ชั้น 5",
  "listingType":"rent",
  "propertyType":"condo",
  "price":12000,
  "location":{"address":"ถนนตัวอย่าง","district":"บางเขน","province":"กรุงเทพมหานคร"},
  "specs":{"areaSqm":32,"bedrooms":1,"bathrooms":1},
  "images":[],
  "amenities":["ที่จอดรถ"],
  "status":"available"
}
```

รูปใช้ URL แบบ HTTPS ชนิดประกาศ sale หรือ rent ประเภททรัพย์ condo, house, townhouse, land, commercial สถานะ available, reserved, pending, sold, rented เมื่อได้ 401 ให้ล็อกอินใหม่ ส่วน 403 หมายถึงบัญชีไม่มีสิทธิ์

## เปิดออนไลน์โดยปิดคอมได้

1. สร้างคลัสเตอร์ใน [MongoDB Atlas](https://cloud.mongodb.com/) และผู้ใช้ฐานข้อมูลตามขั้นตอนด้านบน ให้สิทธิ์เฉพาะฐานของเว็บ
2. เชื่อม repo ส่วนตัวกับ [Render](https://dashboard.render.com/) เลือก New → Blueprint และใช้ render.yaml กำหนด MONGODB_URI เป็นความลับในระบบ Render จะสร้าง JWT_SECRET แยกให้
3. เพิ่มช่วง Outbound IP ของบริการ Render ใน Atlas Network Access และ IP เครื่องที่ใช้เริ่มข้อมูลเท่าที่จำเป็น หากรอบแรกยังเชื่อมไม่ได้ให้ Deploy ใหม่หลังบันทึก IP
4. เมื่อใช้ Blueprint ให้ตั้ง DEMO_PASSWORDS เป็นรหัสสุ่มต่างกัน 4 ค่า ยาว 12–64 ตัวอักษร คั่นด้วยจุลภาคโดยไม่เว้นวรรค เรียง admin, agent1, agent2, customer ระบบจะเพิ่มข้อมูลเมื่อฐานว่างเท่านั้น เมื่อสร้างแล้วเอา DEMO_PASSWORDS ออกจาก Render ได้ การเปลี่ยนค่านี้ไม่เปลี่ยนรหัสเดิมในฐาน
5. ตรวจ /api/v1/health และ /api/v1/properties ผ่านโดเมน onrender.com แล้วแชร์เฉพาะลิงก์เว็บ บริการฟรีพักเมื่อไม่มีการใช้งาน 15 นาทีและเริ่มเองเมื่อมีคนเข้าอีกครั้ง

## แก้ไขและดูแล

แก้หน้าเว็บใน client/src/pages และส่วนประกอบใน client/src/components แล้วรัน `npm.cmd run build --prefix client` อีกครั้ง แก้ API ใน server/src/routes และ server/src/controllers แล้วรีสตาร์ต Node ฐานข้อมูลเก็บใน collections users และ properties ให้จัดการผ่านหน้าเว็บหรือ Atlas Data Explorer ห้ามแก้ไฟล์ .wt โดยตรง

เอกสาร [Render Free](https://render.com/docs/free) · [Atlas IP Access List](https://www.mongodb.com/docs/atlas/security/ip-access-list/)
