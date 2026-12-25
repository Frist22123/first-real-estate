import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Building2,
  LogOut,
  User as UserIcon,
  PlusCircle,
  LayoutDashboard,
  ShieldCheck,
  Heart,
  Menu,
  X,
} from "lucide-react";
import { useAuth } from "../contexts/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = async () => {
    await logout();
    setMobileMenuOpen(false);
    navigate("/login");
  };

  const closeMenu = () => setMobileMenuOpen(false);
  const canManageProperties = user && (user.role === "agent" || user.role === "admin");

  return (
    <nav className="bg-white shadow-sm border-b sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        {/* โลโก้ */}
        <Link
          to="/"
          onClick={closeMenu}
          className="flex items-center gap-2 text-blue-600 font-bold text-lg sm:text-xl shrink-0"
        >
          <Building2 className="w-6 h-6 sm:w-7 sm:h-7" />
          <span>RealEstate TH</span>
        </Link>

        {/* เมนูสำหรับหน้าจอ Desktop (md ขึ้นไป) */}
        <div className="hidden md:flex items-center gap-4 lg:gap-5">
          <Link to="/" className="text-gray-600 hover:text-blue-600 font-medium text-sm">
            รายการอสังหาฯ
          </Link>

          {user && (
            <Link
              to="/saved"
              className="inline-flex items-center gap-1.5 text-gray-700 hover:text-rose-600 text-sm font-medium"
            >
              <Heart className="w-4 h-4 text-rose-500" />
              รายการโปรด
              {user.savedProperties?.length > 0 && (
                <span className="bg-rose-100 text-rose-600 text-xs font-semibold px-2 py-0.5 rounded-full">
                  {user.savedProperties.length}
                </span>
              )}
            </Link>
          )}

          {user?.role === "admin" && (
            <Link
              to="/admin"
              className="inline-flex items-center gap-1.5 text-indigo-600 hover:text-indigo-700 text-sm font-semibold"
            >
              <ShieldCheck className="w-4 h-4" />
              Admin
            </Link>
          )}

          {canManageProperties && (
            <>
              <Link
                to="/my-properties"
                className="inline-flex items-center gap-1.5 text-gray-700 hover:text-blue-600 text-sm font-medium"
              >
                <LayoutDashboard className="w-4 h-4" />
                ประกาศของฉัน
              </Link>
              <Link
                to="/properties/new"
                className="inline-flex items-center gap-1.5 bg-emerald-600 text-white px-3.5 py-1.5 rounded-lg text-sm font-medium hover:bg-emerald-700 transition"
              >
                <PlusCircle className="w-4 h-4" />
                ลงประกาศ
              </Link>
            </>
          )}

          {user ? (
            <div className="flex items-center gap-2.5 pl-2 border-l">
              <span className="flex items-center gap-1.5 text-xs lg:text-sm bg-blue-50 text-blue-700 px-3 py-1.5 rounded-full font-medium max-w-40 truncate">
                <UserIcon className="w-4 h-4 shrink-0" />
                <span className="truncate">{user.name}</span>
              </span>
              <button
                onClick={handleLogout}
                className="flex items-center gap-1 text-sm text-red-600 hover:bg-red-50 px-2.5 py-1.5 rounded-lg transition"
                title="ออกจากระบบ"
              >
                <LogOut className="w-4 h-4" />
                <span className="hidden lg:inline">ออกจากระบบ</span>
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Link
                to="/login"
                className="px-3.5 py-2 text-sm font-medium text-gray-700 hover:text-blue-600"
              >
                เข้าสู่ระบบ
              </Link>
              <Link
                to="/register"
                className="px-4 py-2 text-sm font-medium bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
              >
                สมัครสมาชิก
              </Link>
            </div>
          )}
        </div>

        {/* ปุ่มเปิด/ปิดเมนูสำหรับหน้าจอมือถือ (ต่ำกว่า md) */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 rounded-lg text-gray-600 hover:bg-gray-100 transition"
          aria-label="Toggle Menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Dropdown เมนูบนหน้าจอมือถือ */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t px-4 py-4 space-y-2 shadow-lg">
          {user && (
            <div className="flex items-center gap-2.5 px-3 py-2.5 mb-2 bg-blue-50/70 rounded-xl">
              <div className="w-9 h-9 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-sm shrink-0">
                {user.name?.charAt(0).toUpperCase()}
              </div>
              <div className="min-w-0">
                <p className="text-sm font-semibold text-gray-900 truncate">{user.name}</p>
                <p className="text-xs text-blue-600 uppercase font-medium">สิทธิ์: {user.role}</p>
              </div>
            </div>
          )}

          <Link
            to="/"
            onClick={closeMenu}
            className="block px-3 py-2.5 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50"
          >
            รายการอสังหาฯ
          </Link>

          {user && (
            <Link
              to="/saved"
              onClick={closeMenu}
              className="flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50"
            >
              <span className="flex items-center gap-2">
                <Heart className="w-4 h-4 text-rose-500" />
                รายการโปรดของฉัน
              </span>
              {user.savedProperties?.length > 0 && (
                <span className="bg-rose-100 text-rose-600 text-xs font-semibold px-2 py-0.5 rounded-full">
                  {user.savedProperties.length}
                </span>
              )}
            </Link>
          )}

          {user?.role === "admin" && (
            <Link
              to="/admin"
              onClick={closeMenu}
              className="flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm font-semibold text-indigo-600 hover:bg-indigo-50"
            >
              <ShieldCheck className="w-4 h-4" />
              Admin Dashboard
            </Link>
          )}

          {canManageProperties && (
            <>
              <Link
                to="/my-properties"
                onClick={closeMenu}
                className="flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50"
              >
                <LayoutDashboard className="w-4 h-4" />
                ประกาศของฉัน
              </Link>
              <Link
                to="/properties/new"
                onClick={closeMenu}
                className="flex items-center justify-center gap-2 w-full bg-emerald-600 text-white px-4 py-2.5 rounded-lg text-sm font-medium hover:bg-emerald-700 transition mt-2"
              >
                <PlusCircle className="w-4 h-4" />
                ลงประกาศอสังหาฯ
              </Link>
            </>
          )}

          <div className="pt-3 mt-2 border-t">
            {user ? (
              <button
                onClick={handleLogout}
                className="flex items-center justify-center gap-2 w-full py-2.5 rounded-lg text-sm font-medium text-red-600 bg-red-50 hover:bg-red-100 transition"
              >
                <LogOut className="w-4 h-4" />
                ออกจากระบบ
              </button>
            ) : (
              <div className="grid grid-cols-2 gap-2">
                <Link
                  to="/login"
                  onClick={closeMenu}
                  className="text-center py-2.5 rounded-lg border border-gray-200 text-sm font-medium text-gray-700 hover:bg-gray-50"
                >
                  เข้าสู่ระบบ
                </Link>
                <Link
                  to="/register"
                  onClick={closeMenu}
                  className="text-center py-2.5 rounded-lg bg-blue-600 text-white text-sm font-medium hover:bg-blue-700"
                >
                  สมัครสมาชิก
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}