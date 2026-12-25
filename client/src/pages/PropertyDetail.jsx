import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import {
  ArrowLeft,
  Bed,
  Bath,
  Maximize,
  Car,
  MapPin,
  CheckCircle2,
  Phone,
  Mail,
  User as UserIcon,
} from "lucide-react";
import api from "../services/api";

export default function PropertyDetail() {
  const { id } = useParams();
  const [property, setProperty] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    const fetchPropertyDetail = async () => {
      setLoading(true);
      try {
        const res = await api.get(`/properties/${id}`);
        if (res.data.success) {
          setProperty(res.data.data);
        }
      } catch (err) {
        setError(err.response?.data?.message || "ไม่พบข้อมูลประกาศอสังหาริมทรัพย์นี้");
      } finally {
        setLoading(false);
      }
    };

    fetchPropertyDetail();
  }, [id]);

  if (loading) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-20 text-center text-gray-500">
        กำลังโหลดรายละเอียดอสังหาริมทรัพย์...
      </div>
    );
  }

  if (error || !property) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-20 text-center">
        <p className="text-red-600 mb-4">{error}</p>
        <Link to="/" className="text-blue-600 hover:underline font-medium">
          ← กลับไปหน้ารายการอสังหาริมทรัพย์
        </Link>
      </div>
    );
  }

  const {
    title,
    description,
    listingType,
    propertyType,
    price,
    location,
    specs,
    amenities,
    images,
    status,
    owner,
    createdAt,
  } = property;

  const fallbackImage = "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=1000";
  const imageList = images?.length > 0 ? images : [fallbackImage];

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      {/* ปุ่มย้อนกลับ */}
      <Link
        to="/"
        className="inline-flex items-center gap-2 text-sm text-gray-600 hover:text-blue-600 mb-6 font-medium"
      >
        <ArrowLeft className="w-4 h-4" />
        กลับไปหน้ารายการอสังหาฯ
      </Link>

      {/* ส่วนหัวข้อและราคา */}
      <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-6">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span
              className={`px-3 py-1 text-xs font-semibold rounded-md text-white ${
                listingType === "sale" ? "bg-emerald-600" : "bg-amber-600"
              }`}
            >
              {listingType === "sale" ? "ประกาศขาย" : "ประกาศให้เช่า"}
            </span>
            <span className="px-3 py-1 text-xs font-medium rounded-md bg-gray-800 text-white uppercase">
              {propertyType}
            </span>
            <span className="px-3 py-1 text-xs font-medium rounded-md bg-blue-50 text-blue-700 capitalize">
              สถานะ: {status}
            </span>
          </div>
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900">{title}</h1>
          <p className="text-gray-500 flex items-center gap-1.5 mt-2 text-sm">
            <MapPin className="w-4 h-4 text-blue-600 shrink-0" />
            <span>
              {location?.address} {location?.district} {location?.province} {location?.postalCode}
            </span>
          </p>
        </div>

        <div className="md:text-right shrink-0">
          <p className="text-3xl font-bold text-blue-600">
            ฿{price.toLocaleString()}
            {listingType === "rent" && (
              <span className="text-base font-normal text-gray-500"> / เดือน</span>
            )}
          </p>
          <p className="text-xs text-gray-400 mt-1">
            ลงประกาศเมื่อ: {new Date(createdAt).toLocaleDateString("th-TH")}
          </p>
        </div>
      </div>

      {/* แกลเลอรีรูปภาพ */}
      <div className="mb-8">
        <div className="h-72 sm:h-96 md:h-[460px] bg-gray-200 rounded-2xl overflow-hidden mb-3">
          <img
            src={imageList[activeImage]}
            alt={title}
            className="w-full h-full object-cover"
          />
        </div>
        {imageList.length > 1 && (
          <div className="flex gap-3 overflow-x-auto pb-2">
            {imageList.map((img, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setActiveImage(idx)}
                className={`h-20 w-28 rounded-lg overflow-hidden border-2 shrink-0 transition ${
                  activeImage === idx ? "border-blue-600 opacity-100" : "border-transparent opacity-60 hover:opacity-100"
                }`}
              >
                <img src={img} alt={`รูปที่ ${idx + 1}`} className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* เนื้อหาหลัก 2 คอลัมน์ (ซ้าย: รายละเอียด / ขวา: ข้อมูลติดต่อนายหน้า) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          {/* ข้อมูลจำเพาะ (Specs) */}
          <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-blue-50 text-blue-600 rounded-lg">
                <Bed className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs text-gray-500">ห้องนอน</p>
                <p className="font-semibold text-gray-800">{specs?.bedrooms || 0} ห้อง</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-blue-50 text-blue-600 rounded-lg">
                <Bath className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs text-gray-500">ห้องน้ำ</p>
                <p className="font-semibold text-gray-800">{specs?.bathrooms || 0} ห้อง</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-blue-50 text-blue-600 rounded-lg">
                <Maximize className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs text-gray-500">พื้นที่ใช้สอย</p>
                <p className="font-semibold text-gray-800">{specs?.areaSqm || 0} ตร.ม.</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-blue-50 text-blue-600 rounded-lg">
                <Car className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs text-gray-500">ที่จอดรถ</p>
                <p className="font-semibold text-gray-800">{specs?.parking || 0} คัน</p>
              </div>
            </div>
          </div>

          {/* คำอธิบายรายละเอียด */}
          <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
            <h2 className="text-lg font-bold text-gray-800 mb-3">รายละเอียดอสังหาริมทรัพย์</h2>
            <p className="text-gray-600 leading-relaxed whitespace-pre-line">{description}</p>
          </div>

          {/* สิ่งอำนวยความสะดวก */}
          {amenities?.length > 0 && (
            <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
              <h2 className="text-lg font-bold text-gray-800 mb-4">สิ่งอำนวยความสะดวก</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                {amenities.map((item, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-sm text-gray-700">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* คอลัมน์ขวา: การ์ดติดต่อผู้ลงประกาศ */}
        <div>
          <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm sticky top-24">
            <h3 className="text-base font-bold text-gray-800 mb-4">ข้อมูลติดต่อผู้ลงประกาศ</h3>

            {owner ? (
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  {owner.avatar ? (
                    <img
                      src={owner.avatar}
                      alt={owner.name}
                      className="w-12 h-12 rounded-full object-cover border"
                    />
                  ) : (
                    <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center">
                      <UserIcon className="w-6 h-6" />
                    </div>
                  )}
                  <div>
                    <p className="font-semibold text-gray-900">{owner.name}</p>
                    <p className="text-xs text-gray-500 capitalize">{owner.role}</p>
                  </div>
                </div>

                <div className="space-y-2.5 pt-3 border-t text-sm">
                  {owner.phone && (
                    <a
                      href={`tel:${owner.phone}`}
                      className="flex items-center justify-center gap-2 w-full bg-blue-600 text-white py-2.5 rounded-lg font-medium hover:bg-blue-700 transition"
                    >
                      <Phone className="w-4 h-4" />
                      โทร {owner.phone}
                    </a>
                  )}
                  {owner.email && (
                    <a
                      href={`mailto:${owner.email}`}
                      className="flex items-center justify-center gap-2 w-full border border-gray-200 text-gray-700 py-2.5 rounded-lg font-medium hover:bg-gray-50 transition"
                    >
                      <Mail className="w-4 h-4" />
                      {owner.email}
                    </a>
                  )}
                </div>
              </div>
            ) : (
              <p className="text-sm text-gray-500">ไม่มีข้อมูลผู้ลงประกาศ</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}