import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Heart, ArrowLeft } from "lucide-react";
import api from "../services/api";
import { useAuth } from "../contexts/AuthContext";
import PropertyCard from "../components/PropertyCard";

export default function SavedProperties() {
  const { user, loading: authLoading } = useAuth();
  const [savedList, setSavedList] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSaved = async () => {
      if (!user) return;
      setLoading(true);
      try {
        const res = await api.get("/auth/saved");
        if (res.data.success) {
          setSavedList(res.data.data);
        }
      } catch (error) {
        console.error("Error fetching saved properties:", error);
      } finally {
        setLoading(false);
      }
    };

    if (!authLoading) {
      fetchSaved();
    }
  }, [user, authLoading, user?.savedProperties?.length]);

  if (authLoading || loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center text-gray-500">
        กำลังโหลดรายการโปรดของคุณ...
      </div>
    );
  }

  if (!user) {
    return (
      <div className="max-w-md mx-auto mt-16 bg-white p-8 rounded-xl border text-center">
        <p className="text-gray-700 font-medium mb-4">กรุณาเข้าสู่ระบบเพื่อดูรายการโปรดของคุณ</p>
        <Link
          to="/login"
          className="inline-block bg-blue-600 text-white px-5 py-2 rounded-lg text-sm font-medium hover:bg-blue-700"
        >
          เข้าสู่ระบบ
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <Link
        to="/"
        className="inline-flex items-center gap-2 text-sm text-gray-600 hover:text-blue-600 mb-6 font-medium"
      >
        <ArrowLeft className="w-4 h-4" />
        กลับไปหน้ารายการอสังหาฯ
      </Link>

      <div className="flex items-center gap-3 mb-8">
        <div className="p-2.5 bg-rose-50 text-rose-600 rounded-xl">
          <Heart className="w-6 h-6 fill-rose-500" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">รายการโปรดของฉัน</h1>
          <p className="text-sm text-gray-500">อสังหาริมทรัพย์ที่คุณบันทึกไว้ ({savedList.length} รายการ)</p>
        </div>
      </div>

      {savedList.length === 0 ? (
        <div className="bg-white rounded-2xl border border-gray-100 p-16 text-center">
          <Heart className="w-12 h-12 text-gray-300 mx-auto mb-3" />
          <p className="text-gray-600 font-medium mb-2">ยังไม่มีรายการโปรดที่บันทึกไว้</p>
          <p className="text-sm text-gray-400 mb-6">
            กดปุ่มรูปหัวใจบนการ์ดอสังหาริมทรัพย์ที่สนใจเพื่อเก็บไว้ดูภายหลัง
          </p>
          <Link
            to="/"
            className="inline-block bg-blue-600 text-white px-5 py-2.5 rounded-lg text-sm font-medium hover:bg-blue-700 transition"
          >
            เลือกดูอสังหาริมทรัพย์
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {savedList.map((item) => (
            <PropertyCard key={item._id} property={item} />
          ))}
        </div>
      )}
    </div>
  );
}