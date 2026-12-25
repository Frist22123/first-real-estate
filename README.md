# First Real Estate

เว็บไซต์ประกาศขายและให้เช่าอสังหาริมทรัพย์ รองรับการค้นหา การสมัครสมาชิก รายการโปรด การจัดการประกาศ และการจัดการสมาชิกตามสิทธิ์ผู้ใช้งาน

## 1. เทคโนโลยีที่ใช้

| เทคโนโลยี | หน้าที่ |
|---|---|
| React + Vite | สร้างและ Build หน้าเว็บไซต์ |
| React Router | จัดการเส้นทางหน้าเว็บ |
| Axios | ส่ง HTTP Request ไปยัง REST API |
| Node.js + Express | ประมวลผล Backend และให้บริการหน้าเว็บ |
| MongoDB + Mongoose | จัดเก็บข้อมูลและกำหนด Schema |
| JWT + bcryptjs | ยืนยันตัวตนและแฮชรหัสผ่าน |
| GitHub / Render | จัดเก็บซอร์สโค้ดและรองรับการเผยแพร่เว็บไซต์ |

## 2. โครงสร้างโปรเจกต์

```text
first-real-estate-main/
├── client/
│   ├── public/
│   │   ├── favicon.svg
│   │   └── icons.svg
│   ├── src/
│   │   ├── assets/
│   │   │   ├── hero.png
│   │   │   ├── react.svg
│   │   │   └── vite.svg
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   └── PropertyCard.jsx
│   │   ├── contexts/
│   │   │   └── AuthContext.jsx
│   │   ├── pages/
│   │   │   ├── AdminDashboard.jsx
│   │   │   ├── CreateProperty.jsx
│   │   │   ├── EditProperty.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── MyProperties.jsx
│   │   │   ├── PropertyDetail.jsx
│   │   │   ├── PropertyList.jsx
│   │   │   ├── Register.jsx
│   │   │   └── SavedProperties.jsx
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.css
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── .gitignore
│   ├── eslint.config.js
│   ├── index.html
│   ├── package-lock.json
│   ├── package.json
│   ├── README.md
│   └── vite.config.js
├── server/
│   ├── src/
│   │   ├── config/
│   │   │   └── db.js
│   │   ├── controllers/
│   │   │   ├── adminController.js
│   │   │   ├── authController.js
│   │   │   └── propertyController.js
│   │   ├── middlewares/
│   │   │   └── authMiddleware.js
│   │   ├── models/
│   │   │   ├── Property.js
│   │   │   └── User.js
│   │   ├── routes/
│   │   │   ├── adminRoutes.js
│   │   │   ├── authRoutes.js
│   │   │   └── propertyRoutes.js
│   │   ├── app.js
│   │   └── seed.js
│   ├── .env.example
│   ├── .gitignore
│   ├── package-lock.json
│   ├── package.json
│   └── server.js
├── .gitignore
├── README.md
├── render.yaml
├── setup.mjs
└── Start.cmd
```

### 2.1 ไฟล์หลัก

| ไฟล์ | หน้าที่ |
|---|---|
| `README.md` | คู่มือโปรเจกต์ การติดตั้ง และ API |
| `Start.cmd` | เปิด MongoDB แบบ Local เมื่อจำเป็น เปิดเซิร์ฟเวอร์ และเปิด Chrome |
| `setup.mjs` | สร้างไฟล์ตั้งค่า `server/.env` และสุ่ม JWT_SECRET |
| `render.yaml` | กำหนดการ Deploy บน Render |
| `.gitignore` | กำหนดไฟล์ที่ไม่ควรติดตามใน Git |

### 2.2 Frontend (`client/`)

| ไฟล์หรือโฟลเดอร์ | หน้าที่ |
|---|---|
| `index.html` | HTML หลักของ Vite |
| `package.json`, `package-lock.json` | กำหนด Dependencies, scripts และล็อกเวอร์ชันแพ็กเกจ |
| `vite.config.js` | ตั้งค่า Vite |
| `eslint.config.js` | ตั้งค่าตรวจสอบคุณภาพโค้ด |
| `README.md`, `.gitignore` | เอกสารฝั่ง Client และรายการไฟล์ที่ Git ไม่ติดตาม |
| `public/` | ไฟล์สาธารณะ เช่น favicon.svg และ icons.svg |
| `src/assets/` | ภาพและ SVG ที่ใช้ในโปรเจกต์ เช่น hero.png |
| `src/main.jsx` | จุดเริ่มต้น React |
| `src/App.jsx` | กำหนดเส้นทางและองค์ประกอบหลักของหน้าเว็บ |
| `src/App.css`, `src/index.css` | สไตล์ของเว็บไซต์ |
| `src/components/Navbar.jsx` | แถบนำทาง |
| `src/components/PropertyCard.jsx` | การ์ดแสดงข้อมูลอสังหาริมทรัพย์ |
| `src/contexts/AuthContext.jsx` | จัดการสถานะการเข้าสู่ระบบ |
| `src/services/api.js` | ตั้งค่า Axios, Base URL และส่ง Cookie |
| `src/pages/PropertyList.jsx` | หน้ารายการและค้นหาอสังหาริมทรัพย์ |
| `src/pages/PropertyDetail.jsx` | หน้ารายละเอียดประกาศ |
| `src/pages/CreateProperty.jsx` | หน้าสร้างประกาศ |
| `src/pages/EditProperty.jsx` | หน้าแก้ไขประกาศ |
| `src/pages/MyProperties.jsx` | หน้าจัดการประกาศ |
| `src/pages/Login.jsx` | หน้าเข้าสู่ระบบ |
| `src/pages/Register.jsx` | หน้าสมัครสมาชิก |
| `src/pages/SavedProperties.jsx` | หน้ารายการโปรด |
| `src/pages/AdminDashboard.jsx` | หน้าสถิติและจัดการสมาชิก |

### 2.3 Backend (`server/`)

| ไฟล์ | หน้าที่ |
|---|---|
| `server.js` | เชื่อมต่อฐานข้อมูลก่อนเริ่ม Express Server |
| `.env.example` | ตัวอย่างตัวแปรสภาพแวดล้อม |
| `.gitignore` | กำหนดไฟล์ที่ Git ไม่ติดตาม |
| `package.json`, `package-lock.json` | Dependencies, scripts และเวอร์ชันแพ็กเกจ |
| `src/app.js` | ตั้งค่า Middleware, REST API และให้บริการหน้าเว็บที่ Build แล้ว |
| `src/config/db.js` | เชื่อมต่อ MongoDB |
| `src/routes/authRoutes.js` | เส้นทางสมาชิกและรายการโปรด |
| `src/routes/propertyRoutes.js` | เส้นทาง CRUD ประกาศ |
| `src/routes/adminRoutes.js` | เส้นทางสำหรับ Admin |
| `src/controllers/authController.js` | สมัครสมาชิก เข้าสู่ระบบ ออกจากระบบ และรายการโปรด |
| `src/controllers/propertyController.js` | ค้นหา เพิ่ม แก้ไข และลบประกาศ |
| `src/controllers/adminController.js` | สถิติ เปลี่ยนสิทธิ์ และลบสมาชิก |
| `src/middlewares/authMiddleware.js` | ตรวจ JWT และสิทธิ์ผู้ใช้ |
| `src/models/User.js` | Schema สมาชิกและการแฮชรหัสผ่าน |
| `src/models/Property.js` | Schema ประกาศและ Index สำหรับค้นหา |
| `src/seed.js` | เพิ่มข้อมูลและบัญชีทดสอบ |

### 2.4 การทำงานของระบบ

```mermaid
flowchart LR
    A[React Frontend] -->|HTTP / JSON| B[Express Routes]
    B --> C[Middleware / Controllers]
    C --> D[Mongoose Models]
    D --> E[(MongoDB)]
    E --> D --> C -->|JSON Response| A
```

## 3. วิธีดาวน์โหลดและเปิดใช้งานบน Windows

### 3.1 ดาวน์โหลดและเตรียมโปรแกรม

1. เปิด GitHub Repository ของโปรเจกต์ แล้วเลือก **Code → Download ZIP** (ต้องมีสิทธิ์เข้าถึง Repository)
2. แตกไฟล์ ZIP ด้วย Extract All แล้วเปิดโฟลเดอร์ที่มี `README.md` และ `Start.cmd`
3. ติดตั้ง [Node.js 26](https://nodejs.org/en/download) พร้อม npm และเลือก [MongoDB Community 8](https://www.mongodb.com/try/download/community) หรือ [MongoDB Atlas](https://cloud.mongodb.com/)
4. สำหรับ MongoDB Community ให้เพิ่มโฟลเดอร์ `bin` ที่มี `mongod.exe` ลงใน PATH หากยังเรียกคำสั่งไม่ได้ แล้วเปิด PowerShell ใหม่
5. เปิด PowerShell ในโฟลเดอร์โปรเจกต์ ตรวจสอบด้วยคำสั่งต่อไปนี้ (คำสั่ง mongod สำหรับ Community เท่านั้น)

```powershell
node -v
npm.cmd -v
mongod --version
```

### 3.2 ติดตั้งครั้งแรก

รันทีละคำสั่งและรอให้เสร็จ โดยต้องเชื่อมต่ออินเทอร์เน็ตสำหรับดาวน์โหลด Dependencies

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

### 3.3 เปิดเว็บไซต์

ดับเบิลคลิก `Start.cmd` หลังติดตั้งเสร็จ หาก Chrome ไม่เปิด ให้เข้า <http://127.0.0.1:5188> ด้วยเบราว์เซอร์เอง การเปิดครั้งถัดไปไม่ต้องติดตั้ง Dependencies ซ้ำหากไม่มีการเปลี่ยนแปลง

ตรวจสอบ API ที่ <http://127.0.0.1:5188/api/v1/health> และอย่าปิดหน้าต่างเซิร์ฟเวอร์ระหว่างใช้งาน

## 4. REST API Documentation (16 เส้นทาง)

Base URL: `http://127.0.0.1:5188/api/v1`

ส่ง Request Body แบบ JSON (`Content-Type: application/json`) และเก็บคุกกี้ HttpOnly ชื่อ `token` จากการเข้าสู่ระบบสำหรับ API ที่จำกัดสิทธิ์ ตารางด้านล่างใช้เส้นทางต่อจาก Base URL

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

### 4.1 ตัวอย่าง CRUD และ Path Parameter

| CRUD | HTTP Method | Endpoint | ข้อมูลที่ใช้ |
|---|---|---|---|
| Create | POST | `/api/v1/properties` | `req.body` ข้อมูลประกาศ |
| Read | GET | `/api/v1/properties/:id` | `req.params.id` รหัสประกาศ |
| Update | PUT | `/api/v1/properties/:id` | `req.params.id` และ `req.body` |
| Delete | DELETE | `/api/v1/properties/:id` | `req.params.id` |

แทน `:id` ด้วย `_id` ของประกาศจริงจาก MongoDB ส่วน `:propertyId` คือรหัสประกาศสำหรับรายการโปรด และ `:id` ในเส้นทาง admin/users คือรหัสสมาชิก

ตัวอย่าง Body สำหรับ PUT (แก้ไขราคา):

```json
{"price": 15000}
```

### 4.2 HTTP Status Code

| Code | ความหมาย |
|---|---|
| 200 | ดำเนินการสำเร็จ |
| 201 | สร้างข้อมูลสำเร็จ |
| 400 | ข้อมูลหรือรูปแบบรหัสไม่ถูกต้อง |
| 401 | ยังไม่ได้เข้าสู่ระบบหรือ Token ไม่ถูกต้อง |
| 403 | ไม่มีสิทธิ์ดำเนินการ |
| 404 | ไม่พบข้อมูลหรือเส้นทาง |
| 500 | เกิดข้อผิดพลาดฝั่งเซิร์ฟเวอร์ |

## 5. โครงสร้างฐานข้อมูล

| Collection | ข้อมูลหลัก |
|---|---|
| `users` | name, email, password (hash), phone, avatar, role, savedProperties |
| `properties` | title, description, listingType, propertyType, price, location, specs, amenities, images, status, owner |

ทั้งสอง Schema มี createdAt และ updatedAt โดย `properties.owner` อ้างอิง User และ `users.savedProperties` อ้างอิง Property ผ่าน ObjectId

## 6. บัญชีทดสอบ

| อีเมล | ชื่อ | สิทธิ์ |
|---|---|---|
| admin@estate.test | ผู้ดูแลระบบ สมมติ | จัดการสมาชิกที่ /admin และทุกประกาศที่ /my-properties |
| agent1@estate.test | นายหน้า สมชาย ใจดี | ลงประกาศและแก้ไขของตน |
| agent2@estate.test | นายหน้า สุดา รักงาน | ทดสอบการแยกสิทธิ์จากนายหน้าคนแรก |
| customer@estate.test | ลูกค้า ทดสอบระบบ | ค้นหาและเก็บรายการโปรดที่ /saved |

เข้าสู่ระบบที่ /login รหัสจะสุ่มแยกบัญชีและเก็บใน Test-IDs.txt ที่เครื่องซึ่งรัน seed เท่านั้น อย่าส่งไฟล์นี้หรือ .env ขึ้น GitHub ให้เพื่อนเฉพาะบัญชีทดสอบที่ต้องใช้ ข้อมูลติดต่อนายหน้าในประกาศเปิดเผยต่อผู้ชม ใช้ข้อมูลสมมติในการทดสอบ

## 7. เปิดออนไลน์โดยปิดคอมได้

1. สร้างคลัสเตอร์ใน [MongoDB Atlas](https://cloud.mongodb.com/) และผู้ใช้ฐานข้อมูลตามขั้นตอนด้านบน ให้สิทธิ์เฉพาะฐานของเว็บ
2. เชื่อม repo ส่วนตัวกับ [Render](https://dashboard.render.com/) เลือก New → Blueprint และใช้ render.yaml กำหนด MONGODB_URI เป็นความลับในระบบ Render จะสร้าง JWT_SECRET แยกให้
3. เพิ่มช่วง Outbound IP ของบริการ Render ใน Atlas Network Access และ IP เครื่องที่ใช้เริ่มข้อมูลเท่าที่จำเป็น หากรอบแรกยังเชื่อมไม่ได้ให้ Deploy ใหม่หลังบันทึก IP
4. เมื่อใช้ Blueprint ให้ตั้ง DEMO_PASSWORDS เป็นรหัสสุ่มต่างกัน 4 ค่า ยาว 12–64 ตัวอักษร คั่นด้วยจุลภาคโดยไม่เว้นวรรค เรียง admin, agent1, agent2, customer ระบบจะเพิ่มข้อมูลเมื่อฐานว่างเท่านั้น เมื่อสร้างแล้วเอา DEMO_PASSWORDS ออกจาก Render ได้ การเปลี่ยนค่านี้ไม่เปลี่ยนรหัสเดิมในฐาน
5. ตรวจ /api/v1/health และ /api/v1/properties ผ่านโดเมน onrender.com แล้วแชร์เฉพาะลิงก์เว็บ บริการฟรีพักเมื่อไม่มีการใช้งาน 15 นาทีและเริ่มเองเมื่อมีคนเข้าอีกครั้ง

## 8. แก้ไขและดูแล

แก้หน้าเว็บใน client/src/pages และส่วนประกอบใน client/src/components แล้วรัน `npm.cmd run build --prefix client` อีกครั้ง แก้ API ใน server/src/routes และ server/src/controllers แล้วรีสตาร์ต Node ฐานข้อมูลเก็บใน collections users และ properties ให้จัดการผ่านหน้าเว็บหรือ Atlas Data Explorer ห้ามแก้ไฟล์ .wt โดยตรง

เอกสาร [Render Free](https://render.com/docs/free) · [Atlas IP Access List](https://www.mongodb.com/docs/atlas/security/ip-access-list/)
