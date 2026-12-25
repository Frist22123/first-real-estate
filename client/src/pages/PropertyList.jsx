import { useState, useEffect, useCallback } from "react";
import {
  Search,
  RotateCcw,
  ChevronLeft,
  ChevronRight,
  Building2,
  Home,
  Landmark,
  Store,
  Layers,
  Sparkles,
} from "lucide-react";
import api from "../services/api";
import PropertyCard from "../components/PropertyCard";

const PROPERTY_CATEGORIES = [
  { value: "", label: "ทั้งหมด", icon: Layers },
  { value: "condo", label: "คอนโดมิเนียม", icon: Building2 },
  { value: "house", label: "บ้านเดี่ยว", icon: Home },
  { value: "townhouse", label: "ทาวน์โฮม", icon: Home },
  { value: "land", label: "ที่ดิน", icon: Landmark },
  { value: "commercial", label: "อาคารพาณิชย์", icon: Store },
];

export default function PropertyList() {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [pagination, setPagination] = useState({
    currentPage: 1,
    totalPages: 1,
    total: 0,
  });

  const [filters, setFilters] = useState({
    search: "",
    listingType: "",
    propertyType: "",
    maxPrice: "",
  });

  const fetchProperties = useCallback(async (targetPage = 1, activeFilters = {}) => {
    setLoading(true);
    try {
      const cleanFilters = Object.fromEntries(
        Object.entries(activeFilters).filter(([, v]) => v !== "")
      );

      const res = await api.get("/properties", {
        params: { ...cleanFilters, page: targetPage, limit: 9 },
      });

      if (res.data.success) {
        setProperties(res.data.data);
        setPagination({
          currentPage: res.data.currentPage || 1,
          totalPages: res.data.totalPages || 1,
          total: res.data.total || res.data.data.length,
        });
      }
    } catch (error) {
      console.error("Error fetching properties:", error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const initLoad = async () => {
      await fetchProperties(1, {});
    };
    initLoad();
  }, [fetchProperties]);

  const handleFilterChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    fetchProperties(1, filters);
  };

  const handleQuickCategory = (categoryValue) => {
    const updated = { ...filters, propertyType: categoryValue };
    setFilters(updated);
    fetchProperties(1, updated);
  };

  const handleResetFilters = () => {
    const emptyFilters = {
      search: "",
      listingType: "",
      propertyType: "",
      maxPrice: "",
    };
    setFilters(emptyFilters);
    fetchProperties(1, emptyFilters);
  };

  const hasActiveFilters = Object.values(filters).some((v) => v !== "");

  return (
    <div>
      {/* Hero Banner ส่วนหัวเว็บ */}
      <section className="relative bg-linear-to-br from-slate-900 via-blue-950 to-indigo-950 text-white pt-12 pb-24 sm:pt-16 sm:pb-28 px-4 overflow-hidden">
        {/* แสงตกแต่งพื้นหลัง */}
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-80 h-80 bg-indigo-500/20 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto text-center relative z-10">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white/10 border border-white/15 text-blue-200 text-xs font-medium mb-4">
            <Sparkles className="w-3.5 h-3.5 text-amber-300" />
            แพลตฟอร์มค้นหาและจองอสังหาริมทรัพย์ครบวงจร
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-3">
            ค้นหาบ้านและคอนโดที่ใช่ ในทำเลที่คุณชอบ
          </h1>
          <p className="text-slate-300 text-sm sm:text-base max-w-2xl mx-auto">
            รวมประกาศซื้อ-ขายและเช่าอสังหาริมทรัพย์คุณภาพทั่วประเทศ อัปเดตสถานะเรียลไทม์ พร้อมนัดเข้าชมและจองออนไลน์ได้ทันที
          </p>
        </div>
      </section>

      {/* เนื้อหาหลัก + แถบค้นหาลอยตัว */}
      <div className="max-w-7xl mx-auto px-4 -mt-14 sm:-mt-16 pb-12 relative z-20">
        {/* กล่องค้นหาและตัวกรอง */}
        <form
          onSubmit={handleSearchSubmit}
          className="bg-white p-4 sm:p-6 rounded-2xl shadow-xl shadow-slate-200/70 border border-slate-100 mb-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3"
        >
          <div className="sm:col-span-2 relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              name="search"
              value={filters.search}
              onChange={handleFilterChange}
              placeholder="ค้นหาทำเล, ชื่อโครงการ, คีย์เวิร์ด..."
              className="w-full pl-10 pr-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
            />
          </div>

          <select
            name="listingType"
            value={filters.listingType}
            onChange={handleFilterChange}
            className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
          >
            <option value="">ซื้อ / เช่า (ทั้งหมด)</option>
            <option value="sale">ขาย</option>
            <option value="rent">เช่า</option>
          </select>

          <select
            name="propertyType"
            value={filters.propertyType}
            onChange={handleFilterChange}
            className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
          >
            <option value="">ประเภททรัพย์ (ทั้งหมด)</option>
            <option value="condo">คอนโดมิเนียม</option>
            <option value="house">บ้านเดี่ยว</option>
            <option value="townhouse">ทาวน์โฮม</option>
            <option value="land">ที่ดิน</option>
            <option value="commercial">อาคารพาณิชย์</option>
          </select>

          <input
            type="number"
            name="maxPrice"
            min="0"
            value={filters.maxPrice}
            onChange={handleFilterChange}
            placeholder="งบไม่เกิน (บาท)"
            className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
          />

          <div className="flex gap-2 sm:col-span-2 lg:col-span-1">
            <button
              type="submit"
              className="flex-1 bg-blue-600 text-white font-medium py-2.5 px-4 rounded-xl hover:bg-blue-700 active:scale-[0.99] shadow-sm shadow-blue-600/20 transition text-sm"
            >
              ค้นหา
            </button>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={handleResetFilters}
                title="ล้างตัวกรอง"
                className="px-3 py-2.5 border border-slate-200 text-slate-600 rounded-xl hover:bg-slate-50 transition"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            )}
          </div>
        </form>

        {/* แถบปุ่มกรองหมวดหมู่ด่วน (Quick Category Pills) */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 mb-6 no-scrollbar">
          {PROPERTY_CATEGORIES.map((cat) => {
            const Icon = cat.icon;
            const active = filters.propertyType === cat.value;
            return (
              <button
                key={cat.value}
                type="button"
                onClick={() => handleQuickCategory(cat.value)}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs sm:text-sm font-medium whitespace-nowrap transition ${
                  active
                    ? "bg-blue-600 text-white shadow-sm shadow-blue-600/25"
                    : "bg-white text-slate-600 border border-slate-200 hover:border-blue-300 hover:text-blue-600"
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* แถบแสดงจำนวนผลลัพธ์ */}
        {!loading && (
          <div className="flex items-center justify-between mb-5 text-sm text-slate-500">
            <span>
              พบอสังหาริมทรัพย์ทั้งหมด{" "}
              <strong className="text-slate-800">{pagination.total}</strong> รายการ
            </span>
            {pagination.totalPages > 1 && (
              <span className="bg-white px-3 py-1 rounded-full border border-slate-200 text-xs font-medium text-slate-600">
                หน้า {pagination.currentPage} จาก {pagination.totalPages}
              </span>
            )}
          </div>
        )}

        {/* แสดงผลรายการ */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <div
                key={i}
                className="bg-white rounded-2xl border border-slate-100 h-96 animate-pulse p-4 space-y-4"
              >
                <div className="h-48 bg-slate-200 rounded-xl" />
                <div className="h-6 bg-slate-200 rounded w-1/2" />
                <div className="h-4 bg-slate-200 rounded w-3/4" />
                <div className="h-4 bg-slate-200 rounded w-1/3" />
              </div>
            ))}
          </div>
        ) : properties.length === 0 ? (
          <div className="text-center py-16 px-4 bg-white rounded-2xl border border-slate-100 text-slate-500">
            <p className="mb-3 font-medium">ไม่พบรายการอสังหาริมทรัพย์ที่ตรงกับเงื่อนไข</p>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={handleResetFilters}
                className="text-blue-600 hover:underline text-sm font-medium"
              >
                ล้างตัวกรองทั้งหมด
              </button>
            )}
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {properties.map((item) => (
                <PropertyCard key={item._id} property={item} />
              ))}
            </div>

            {/* ปุ่มเปลี่ยนหน้า (Pagination) */}
            {pagination.totalPages > 1 && (
              <div className="mt-12 flex items-center justify-center gap-2">
                <button
                  type="button"
                  disabled={pagination.currentPage <= 1}
                  onClick={() => fetchProperties(pagination.currentPage - 1, filters)}
                  className="inline-flex items-center gap-1 px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:pointer-events-none transition"
                >
                  <ChevronLeft className="w-4 h-4" />
                  ก่อนหน้า
                </button>

                <span className="px-4 py-2 text-sm font-semibold text-slate-700 bg-white border border-slate-200 rounded-xl">
                  {pagination.currentPage} / {pagination.totalPages}
                </span>

                <button
                  type="button"
                  disabled={pagination.currentPage >= pagination.totalPages}
                  onClick={() => fetchProperties(pagination.currentPage + 1, filters)}
                  className="inline-flex items-center gap-1 px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:pointer-events-none transition"
                >
                  ถัดไป
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}