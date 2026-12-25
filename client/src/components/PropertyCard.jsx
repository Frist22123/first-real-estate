import { Link, useNavigate } from "react-router-dom";
import { Bed, Bath, Maximize, MapPin, Heart, PhoneCall } from "lucide-react";
import { useAuth } from "../contexts/AuthContext";

const PROPERTY_TYPE_LABELS = {
  condo: "คอนโดมิเนียม",
  house: "บ้านเดี่ยว",
  townhouse: "ทาวน์โฮม",
  land: "ที่ดิน",
  commercial: "อาคารพาณิชย์",
};

export default function PropertyCard({ property }) {
  const { _id, title, listingType, propertyType, price, location, specs, images, owner } = property;
  const { user, isPropertySaved, toggleSave } = useAuth();
  const navigate = useNavigate();

  const saved = isPropertySaved(_id);
  const fallbackImage = "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800";

  const handleFavoriteClick = async (e) => {
    e.preventDefault();
    e.stopPropagation();

    if (!user) {
      navigate("/login");
      return;
    }

    try {
      await toggleSave(_id);
    } catch (error) {
      console.error("Error toggling favorite:", error);
    }
  };

  return (
    <Link
      to={`/properties/${_id}`}
      className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden hover:shadow-xl hover:shadow-slate-200/70 hover:-translate-y-1 transition-all duration-300 flex flex-col group"
    >
      {/* รูปภาพและป้ายสถานะ */}
      <div className="relative h-56 bg-slate-200 overflow-hidden">
        <img
          src={images?.[0] || fallbackImage}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
        />
        {/* เงาไล่ระดับด้านบนและล่างของรูป */}
        <div className="absolute inset-0s bg-linear-to-t  from-black/40 via-transparent to-black/20 opacity-80" />

        <div className="absolute top-3.5 left-3.5 flex gap-2">
          <span
            className={`px-3 py-1 text-xs font-semibold rounded-lg text-white shadow-sm ${
              listingType === "sale" ? "bg-emerald-600" : "bg-amber-500"
            }`}
          >
            {listingType === "sale" ? "ขาย" : "เช่า"}
          </span>
          <span className="px-3 py-1 text-xs font-medium rounded-lg bg-slate-900/75 backdrop-blur-sm text-white">
            {PROPERTY_TYPE_LABELS[propertyType] || propertyType}
          </span>
        </div>

        {/* ปุ่มหัวใจบันทึกรายการโปรด */}
        <button
          type="button"
          onClick={handleFavoriteClick}
          title={saved ? "นำออกจากรายการโปรด" : "บันทึกรายการโปรด"}
          className="absolute top-3.5 right-3.5 p-2 rounded-full bg-white/90 hover:bg-white shadow-md transition active:scale-90"
        >
          <Heart
            className={`w-4 h-4 transition ${
              saved ? "fill-rose-500 text-rose-500" : "text-slate-600 hover:text-rose-500"
            }`}
          />
        </button>

        {/* แถบทำเลที่ตั้งบนมุมล่างซ้ายของรูป */}
        <div className="absolute bottom-3 left-3.5 right-3.5 flex items-center gap-1 text-white text-xs font-medium drop-shadow">
          <MapPin className="w-3.5 h-3.5 shrink-0 text-blue-300" />
          <span className="truncate">
            {location?.district}, {location?.province}
          </span>
        </div>
      </div>

      {/* รายละเอียด */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          <p className="text-2xl font-bold text-blue-600 mb-1.5">
            ฿{price.toLocaleString()}
            {listingType === "rent" && (
              <span className="text-xs font-normal text-slate-500"> / เดือน</span>
            )}
          </p>
          <h3 className="font-semibold text-slate-800 text-base line-clamp-2 mb-4 group-hover:text-blue-600 transition">
            {title}
          </h3>
        </div>

        <div>
          {/* สเปคห้องนอน / ห้องน้ำ / พื้นที่ */}
          <div className="grid grid-cols-3 gap-2 text-xs text-slate-600 bg-slate-50 rounded-xl p-2.5 mb-3.5">
            <span className="flex items-center justify-center gap-1.5">
              <Bed className="w-4 h-4 text-blue-500" /> {specs?.bedrooms || 0} นอน
            </span>
            <span className="flex items-center justify-center gap-1.5 border-x border-slate-200">
              <Bath className="w-4 h-4 text-blue-500" /> {specs?.bathrooms || 0} น้ำ
            </span>
            <span className="flex items-center justify-center gap-1.5">
              <Maximize className="w-4 h-4 text-blue-500" /> {specs?.areaSqm || 0} ตร.ม.
            </span>
          </div>

          {/* ข้อมูลนายหน้า */}
          {owner && (
            <div className="flex items-center justify-between text-xs text-slate-500 pt-1">
              <div className="flex items-center gap-2 min-w-0">
                <div className="w-6 h-6 rounded-full bg-blue-100 text-blue-700 font-bold flex items-center justify-center text-[11px] shrink-0">
                  {owner.name?.charAt(0)}
                </div>
                <span className="truncate font-medium text-slate-600">{owner.name}</span>
              </div>
              <span className="inline-flex items-center gap-1 text-slate-400 shrink-0">
                <PhoneCall className="w-3 h-3" />
                {owner.phone}
              </span>
            </div>
          )}
        </div>
      </div>
    </Link>
  );
}