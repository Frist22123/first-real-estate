import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { PlusCircle, Pencil, Trash2, Eye, MapPin, Building2 } from "lucide-react";
import api from "../services/api";
import { useAuth } from "../contexts/AuthContext";

export default function MyProperties() {
  const { user, loading: authLoading } = useAuth();
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

 useEffect(() => {
    const fetchMyProperties = async () => {
      if (!user) return;
      setLoading(true);
      try {
        // หากเป็น admin ดึงทั้งหมดทุกสถานะ แต่ถ้าเป็น agent ดึงเฉพาะของตัวเอง
        const params =
          user.role === "admin"
            ? { allStatus: "true", limit: 1000 }
            : { owner: user._id, limit: 1000 };

        const res = await api.get("/properties", { params });
        if (res.data.success) {
          setProperties(res.data.data);
        }
      } catch (err) {
        setError(err.response?.data?.message || "ไม่สามารถโหลดรายการประกาศได้");
      } finally {
        setLoading(false);
      }
    };

    if (!authLoading) {
      fetchMyProperties();
    }
  }, [user, authLoading]);

  const handleDelete = async (id, title) => {
    const confirmed = window.confirm(`ยืนยันการลบประกาศ "${title}" ใช่หรือไม่?`);
    if (!confirmed) return;

    try {
      const res = await api.delete(`/properties/${id}`);
      if (res.data.success) {
        setProperties((prev) => prev.filter((item) => item._id !== id));
      }
    } catch (err) {
      alert(err.response?.data?.message || "เกิดข้อผิดพลาดในการลบประกาศ");
    }
  };

  if (authLoading || loading) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-20 text-center text-gray-500">
        กำลังโหลดข้อมูลประกาศของคุณ...
      </div>
    );
  }

  if (!user || (user.role !== "agent" && user.role !== "admin")) {
    return (
      <div className="max-w-lg mx-auto mt-16 bg-white p-8 rounded-xl border text-center">
        <p className="text-red-600 font-medium mb-4">
          เฉพาะบัญชีนายหน้า (Agent) หรือผู้ดูแลระบบ (Admin) เท่านั้นที่เข้าถึงหน้านี้ได้
        </p>
        <Link to="/" className="text-blue-600 hover:underline text-sm font-medium">
          ← กลับหน้าหลัก
        </Link>
      </div>
    );
  }

  const fallbackImage = "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=400";

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">จัดการประกาศของฉัน</h1>
          <p className="text-sm text-gray-500 mt-1">
            ทั้งหมด {properties.length} รายการ (บัญชี: {user.name})
          </p>
        </div>

        <Link
          to="/properties/new"
          className="inline-flex items-center justify-center gap-2 bg-emerald-600 text-white px-4 py-2.5 rounded-lg text-sm font-medium hover:bg-emerald-700 transition"
        >
          <PlusCircle className="w-4 h-4" />
          ลงประกาศใหม่
        </Link>
      </div>

      {error && (
        <div className="bg-red-50 text-red-600 text-sm p-4 rounded-xl mb-6">{error}</div>
      )}

      {properties.length === 0 ? (
        <div className="bg-white rounded-2xl border border-gray-100 p-16 text-center">
          <Building2 className="w-12 h-12 text-gray-300 mx-auto mb-3" />
          <p className="text-gray-600 font-medium mb-2">คุณยังไม่มีประกาศอสังหาริมทรัพย์</p>
          <p className="text-sm text-gray-400 mb-6">เริ่มต้นลงประกาศขายหรือให้เช่าทรัพย์สินแรกของคุณได้เลย</p>
          <Link
            to="/properties/new"
            className="inline-flex items-center gap-2 bg-blue-600 text-white px-5 py-2.5 rounded-lg text-sm font-medium hover:bg-blue-700 transition"
          >
            <PlusCircle className="w-4 h-4" />
            สร้างประกาศแรก
          </Link>
        </div>
      ) : (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50 border-b text-xs font-semibold text-gray-500 uppercase">
                  <th className="py-3.5 px-4">อสังหาริมทรัพย์</th>
                  <th className="py-3.5 px-4">ประเภท</th>
                  <th className="py-3.5 px-4">ราคา</th>
                  <th className="py-3.5 px-4">สถานะ</th>
                  <th className="py-3.5 px-4 text-right">จัดการ</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 text-sm">
                {properties.map((item) => (
                  <tr key={item._id} className="hover:bg-gray-50/70 transition">
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={item.images?.[0] || fallbackImage}
                          alt={item.title}
                          className="w-16 h-12 rounded-lg object-cover bg-gray-100 shrink-0"
                        />
                        <div className="min-w-0">
                          <p className="font-semibold text-gray-900 truncate max-w-xs">{item.title}</p>
                          <p className="text-xs text-gray-500 flex items-center gap-1 mt-0.5">
                            <MapPin className="w-3.5 h-3.5 shrink-0" />
                            {item.location?.district}, {item.location?.province}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="py-3.5 px-4">
                      <span
                        className={`inline-block px-2 py-0.5 text-xs font-medium rounded text-white mr-1.5 ${
                          item.listingType === "sale" ? "bg-emerald-600" : "bg-amber-600"
                        }`}
                      >
                        {item.listingType === "sale" ? "ขาย" : "เช่า"}
                      </span>
                      <span className="text-xs text-gray-600 uppercase">{item.propertyType}</span>
                    </td>

                    <td className="py-3.5 px-4 font-semibold text-blue-600">
                      ฿{item.price.toLocaleString()}
                    </td>

                    <td className="py-3.5 px-4">
                      <span
                        className={`inline-flex px-2.5 py-1 rounded-full text-xs font-medium ${
                          item.status === "available"
                            ? "bg-emerald-50 text-emerald-700"
                            : item.status === "reserved"
                            ? "bg-amber-50 text-amber-700"
                            : "bg-gray-100 text-gray-700"
                        }`}
                      >
                        {item.status === "available"
                          ? "ว่าง"
                          : item.status === "reserved"
                          ? "ติดจอง"
                          : "ปิดการขาย/เช่า"}
                      </span>
                    </td>

                    <td className="py-3.5 px-4">
                      <div className="flex items-center justify-end gap-2">
                        <Link
                          to={`/properties/${item._id}`}
                          className="p-2 text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition"
                          title="ดูหน้าประกาศ"
                        >
                          <Eye className="w-4 h-4" />
                        </Link>
                        <Link
                          to={`/properties/${item._id}/edit`}
                          className="p-2 text-amber-600 hover:bg-amber-50 rounded-lg transition"
                          title="แก้ไขประกาศ"
                        >
                          <Pencil className="w-4 h-4" />
                        </Link>
                        <button
                          type="button"
                          onClick={() => handleDelete(item._id, item.title)}
                          className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition"
                          title="ลบประกาศ"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}