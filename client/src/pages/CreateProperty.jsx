import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Plus, Trash2, ArrowLeft, Building2 } from "lucide-react";
import api from "../services/api";
import { useAuth } from "../contexts/AuthContext";

const AMENITY_OPTIONS = [
  "สระว่ายน้ำ",
  "ฟิตเนส",
  "รปภ. 24 ชม.",
  "กล้องวงจรปิด (CCTV)",
  "ที่จอดรถ",
  "ใกล้รถไฟฟ้า BTS/MRT",
  "สวนสาธารณะ",
  "เฟอร์นิเจอร์ครบ",
  "เครื่องปรับอากาศ",
  "สัตว์เลี้ยงอยู่ได้",
];

export default function CreateProperty() {
  const { user, loading } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    listingType: "sale",
    propertyType: "condo",
    price: "",
    address: "",
    district: "",
    province: "กรุงเทพมหานคร",
    postalCode: "",
    bedrooms: 1,
    bathrooms: 1,
    areaSqm: "",
    parking: 1,
  });

  const [selectedAmenities, setSelectedAmenities] = useState([]);
  const [images, setImages] = useState([""]);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  if (loading) {
    return <div className="text-center py-20 text-gray-500">กำลังตรวจสอบสิทธิ์...</div>;
  }

  if (!user || (user.role !== "agent" && user.role !== "admin")) {
    return (
      <div className="max-w-lg mx-auto mt-16 bg-white p-8 rounded-xl border text-center">
        <p className="text-red-600 font-medium mb-4">
          เฉพาะบัญชีนายหน้า (Agent) หรือผู้ดูแลระบบ (Admin) เท่านั้นที่สามารถลงประกาศได้
        </p>
        <Link to="/" className="text-blue-600 hover:underline text-sm font-medium">
          ← กลับหน้าหลัก
        </Link>
      </div>
    );
  }

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const toggleAmenity = (amenity) => {
    setSelectedAmenities((prev) =>
      prev.includes(amenity) ? prev.filter((item) => item !== amenity) : [...prev, amenity]
    );
  };

  const handleImageChange = (index, value) => {
    const updated = [...images];
    updated[index] = value;
    setImages(updated);
  };

  const addImageField = () => setImages([...images, ""]);

  const removeImageField = (index) => {
    if (images.length === 1) return setImages([""]);
    setImages(images.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      const payload = {
        title: formData.title,
        description: formData.description,
        listingType: formData.listingType,
        propertyType: formData.propertyType,
        price: Number(formData.price),
        location: {
          address: formData.address,
          district: formData.district,
          province: formData.province,
          postalCode: formData.postalCode,
        },
        specs: {
          bedrooms: Number(formData.bedrooms),
          bathrooms: Number(formData.bathrooms),
          areaSqm: Number(formData.areaSqm),
          parking: Number(formData.parking),
        },
        amenities: selectedAmenities,
        images: images.map((url) => url.trim()).filter((url) => url !== ""),
      };

      const res = await api.post("/properties", payload);
      if (res.data.success) {
        navigate(`/properties/${res.data.data._id}`);
      }
    } catch (err) {
      setError(err.response?.data?.message || "เกิดข้อผิดพลาดในการลงประกาศ");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <Link
        to="/"
        className="inline-flex items-center gap-2 text-sm text-gray-600 hover:text-blue-600 mb-6 font-medium"
      >
        <ArrowLeft className="w-4 h-4" />
        กลับหน้าหลัก
      </Link>

      <div className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-gray-100">
        <div className="flex items-center gap-3 mb-6 pb-4 border-b">
          <div className="p-2.5 bg-blue-50 text-blue-600 rounded-xl">
            <Building2 className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">ลงประกาศอสังหาริมทรัพย์ใหม่</h1>
            <p className="text-sm text-gray-500">กรอกข้อมูลทรัพย์สินให้ครบถ้วนเพื่อให้ผู้สนใจค้นหาได้ง่าย</p>
          </div>
        </div>

        {error && (
          <div className="bg-red-50 text-red-600 text-sm p-3.5 rounded-lg mb-6">{error}</div>
        )}

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* 1. ข้อมูลทั่วไป */}
          <section className="space-y-4">
            <h2 className="text-lg font-semibold text-gray-800">1. ข้อมูลทั่วไป</h2>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">หัวข้อประกาศ *</label>
              <input
                type="text"
                name="title"
                required
                value={formData.title}
                onChange={handleChange}
                placeholder="เช่น ขายคอนโดหรู ใกล้ BTS อโศก 2 ห้องนอน วิวเมือง"
                className="w-full px-3.5 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">ประเภทประกาศ *</label>
                <select
                  name="listingType"
                  value={formData.listingType}
                  onChange={handleChange}
                  className="w-full px-3.5 py-2 border rounded-lg bg-white"
                >
                  <option value="sale">ขาย (Sale)</option>
                  <option value="rent">ให้เช่า (Rent)</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">ประเภทอสังหาฯ *</label>
                <select
                  name="propertyType"
                  value={formData.propertyType}
                  onChange={handleChange}
                  className="w-full px-3.5 py-2 border rounded-lg bg-white"
                >
                  <option value="condo">คอนโดมิเนียม</option>
                  <option value="house">บ้านเดี่ยว</option>
                  <option value="townhouse">ทาวน์โฮม</option>
                  <option value="land">ที่ดิน</option>
                  <option value="commercial">อาคารพาณิชย์</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  ราคา (บาท{formData.listingType === "rent" ? " / เดือน" : ""}) *
                </label>
                <input
                  type="number"
                  name="price"
                  required
                  min="0"
                  value={formData.price}
                  onChange={handleChange}
                  placeholder="เช่น 3500000"
                  className="w-full px-3.5 py-2 border rounded-lg"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">รายละเอียดเพิ่มเติม *</label>
              <textarea
                name="description"
                required
                rows="4"
                value={formData.description}
                onChange={handleChange}
                placeholder="บรรยายจุดเด่นของทรัพย์ สภาพห้อง สถานที่ใกล้เคียง..."
                className="w-full px-3.5 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </section>

          {/* 2. ที่ตั้งอสังหาริมทรัพย์ */}
          <section className="space-y-4 pt-4 border-t">
            <h2 className="text-lg font-semibold text-gray-800">2. ที่ตั้งอสังหาริมทรัพย์</h2>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">ที่อยู่ / ซอย / ถนน *</label>
              <input
                type="text"
                name="address"
                required
                value={formData.address}
                onChange={handleChange}
                placeholder="เช่น 99/12 ซอยสุขุมวิท 21"
                className="w-full px-3.5 py-2 border rounded-lg"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">เขต / อำเภอ *</label>
                <input
                  type="text"
                  name="district"
                  required
                  value={formData.district}
                  onChange={handleChange}
                  placeholder="เช่น วัฒนา / ปากเกร็ด"
                  className="w-full px-3.5 py-2 border rounded-lg"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">จังหวัด *</label>
                <input
                  type="text"
                  name="province"
                  required
                  value={formData.province}
                  onChange={handleChange}
                  className="w-full px-3.5 py-2 border rounded-lg"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">รหัสไปรษณีย์</label>
                <input
                  type="text"
                  name="postalCode"
                  value={formData.postalCode}
                  onChange={handleChange}
                  placeholder="เช่น 10110"
                  className="w-full px-3.5 py-2 border rounded-lg"
                />
              </div>
            </div>
          </section>

          {/* 3. ข้อมูลจำเพาะ (Specs) */}
          <section className="space-y-4 pt-4 border-t">
            <h2 className="text-lg font-semibold text-gray-800">3. ข้อมูลจำเพาะ</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">ห้องนอน</label>
                <input
                  type="number"
                  name="bedrooms"
                  min="0"
                  value={formData.bedrooms}
                  onChange={handleChange}
                  className="w-full px-3.5 py-2 border rounded-lg"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">ห้องน้ำ</label>
                <input
                  type="number"
                  name="bathrooms"
                  min="0"
                  value={formData.bathrooms}
                  onChange={handleChange}
                  className="w-full px-3.5 py-2 border rounded-lg"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">พื้นที่ (ตร.ม.) *</label>
                <input
                  type="number"
                  name="areaSqm"
                  required
                  min="1"
                  value={formData.areaSqm}
                  onChange={handleChange}
                  placeholder="เช่น 45"
                  className="w-full px-3.5 py-2 border rounded-lg"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">ที่จอดรถ (คัน)</label>
                <input
                  type="number"
                  name="parking"
                  min="0"
                  value={formData.parking}
                  onChange={handleChange}
                  className="w-full px-3.5 py-2 border rounded-lg"
                />
              </div>
            </div>
          </section>

          {/* 4. สิ่งอำนวยความสะดวก */}
          <section className="space-y-3 pt-4 border-t">
            <h2 className="text-lg font-semibold text-gray-800">4. สิ่งอำนวยความสะดวก</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2.5">
              {AMENITY_OPTIONS.map((item) => {
                const checked = selectedAmenities.includes(item);
                return (
                  <button
                    key={item}
                    type="button"
                    onClick={() => toggleAmenity(item)}
                    className={`px-3 py-2 rounded-lg border text-xs font-medium text-left transition ${
                      checked
                        ? "bg-blue-50 border-blue-500 text-blue-700"
                        : "bg-white border-gray-200 text-gray-600 hover:bg-gray-50"
                    }`}
                  >
                    {checked ? "✓ " : "+ "}
                    {item}
                  </button>
                );
              })}
            </div>
          </section>

          {/* 5. ลิงก์รูปภาพ (Image URLs) */}
          <section className="space-y-3 pt-4 border-t">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-gray-800">5. รูปภาพอสังหาริมทรัพย์ (URL)</h2>
              <button
                type="button"
                onClick={addImageField}
                className="inline-flex items-center gap-1 text-xs font-medium text-blue-600 hover:text-blue-700"
              >
                <Plus className="w-4 h-4" /> เพิ่มช่องรูปภาพ
              </button>
            </div>

            <div className="space-y-2.5">
              {images.map((url, idx) => (
                <div key={idx} className="flex gap-2">
                  <input
                    type="url"
                    value={url}
                    onChange={(e) => handleImageChange(idx, e.target.value)}
                    placeholder={`ลิงก์รูปภาพที่ ${idx + 1} (https://...)`}
                    className="flex-1 px-3.5 py-2 border rounded-lg text-sm"
                  />
                  <button
                    type="button"
                    onClick={() => removeImageField(idx)}
                    className="p-2 text-red-500 hover:bg-red-50 rounded-lg border border-gray-200"
                    title="ลบรูปภาพนี้"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </section>

          {/* ปุ่มบันทึก */}
          <div className="pt-4 border-t flex justify-end gap-3">
            <Link
              to="/"
              className="px-5 py-2.5 rounded-lg border text-sm font-medium text-gray-700 hover:bg-gray-50"
            >
              ยกเลิก
            </Link>
            <button
              type="submit"
              disabled={submitting}
              className="px-6 py-2.5 rounded-lg bg-blue-600 text-white text-sm font-medium hover:bg-blue-700 transition disabled:opacity-50"
            >
              {submitting ? "กำลังบันทึกประกาศ..." : "เผยแพร่ประกาศ"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}