import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  Users,
  Building2,
  UserCheck,
  ShieldCheck,
  Trash2,
  Search,
  ExternalLink,
} from "lucide-react";
import api from "../services/api";
import { useAuth } from "../contexts/AuthContext";

export default function AdminDashboard() {
  const { user, loading: authLoading } = useAuth();
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchAdminData = async () => {
      if (!user || user.role !== "admin") return;
      setLoading(true);
      try {
        const [statsRes, usersRes] = await Promise.all([
          api.get("/admin/stats"),
          api.get("/admin/users"),
        ]);

        if (statsRes.data.success) setStats(statsRes.data.data);
        if (usersRes.data.success) setUsers(usersRes.data.data);
      } catch (err) {
        setError(err.response?.data?.message || "ไม่สามารถโหลดข้อมูล Admin Dashboard ได้");
      } finally {
        setLoading(false);
      }
    };

    if (!authLoading) {
      fetchAdminData();
    }
  }, [user, authLoading]);

  const handleRoleChange = async (userId, newRole) => {
    try {
      const res = await api.put(`/admin/users/${userId}/role`, { role: newRole });
      if (res.data.success) {
        setUsers((prev) =>
          prev.map((u) => (u._id === userId ? { ...u, role: newRole } : u))
        );
        // อัปเดตสถิตินายหน้าเบื้องต้น
        const statsRes = await api.get("/admin/stats");
        if (statsRes.data.success) setStats(statsRes.data.data);
      }
    } catch (err) {
      alert(err.response?.data?.message || "ไม่สามารถเปลี่ยนสิทธิ์ผู้ใช้งานได้");
    }
  };

  const handleDeleteUser = async (userId, userName) => {
    const confirmed = window.confirm(`ยืนยันการลบบัญชีผู้ใช้ "${userName}" ใช่หรือไม่?`);
    if (!confirmed) return;

    try {
      const res = await api.delete(`/admin/users/${userId}`);
      if (res.data.success) {
        setUsers((prev) => prev.filter((u) => u._id !== userId));
        setStats((prev) => (prev ? { ...prev, totalUsers: prev.totalUsers - 1 } : prev));
      }
    } catch (err) {
      alert(err.response?.data?.message || "เกิดข้อผิดพลาดในการลบผู้ใช้งาน");
    }
  };

  if (authLoading || loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center text-gray-500">
        กำลังโหลดข้อมูลระบบผู้ดูแล...
      </div>
    );
  }

  if (!user || user.role !== "admin") {
    return (
      <div className="max-w-lg mx-auto mt-16 bg-white p-8 rounded-xl border text-center">
        <p className="text-red-600 font-medium mb-4">
          คุณไม่มีสิทธิ์เข้าถึงหน้า Admin Dashboard
        </p>
        <Link to="/" className="text-blue-600 hover:underline text-sm font-medium">
          ← กลับหน้าหลัก
        </Link>
      </div>
    );
  }

  const filteredUsers = users.filter(
    (u) =>
      u.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      u.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-8">
      {/* ส่วนหัว */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-indigo-50 text-indigo-600 rounded-xl">
            <ShieldCheck className="w-7 h-7" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Admin Dashboard</h1>
            <p className="text-sm text-gray-500">จัดการผู้ใช้งาน สิทธิ์การเข้าถึง และภาพรวมระบบ</p>
          </div>
        </div>

        <Link
          to="/my-properties"
          className="inline-flex items-center justify-center gap-2 bg-white border border-gray-200 text-gray-700 px-4 py-2.5 rounded-lg text-sm font-medium hover:bg-gray-50 transition"
        >
          <ExternalLink className="w-4 h-4" />
          จัดการประกาศทั้งหมดในระบบ
        </Link>
      </div>

      {error && (
        <div className="bg-red-50 text-red-600 text-sm p-4 rounded-xl">{error}</div>
      )}

      {/* การ์ดสถิติภาพรวม */}
      {stats && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm flex items-center gap-4">
            <div className="p-3 bg-blue-50 text-blue-600 rounded-xl">
              <Users className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs text-gray-500 font-medium">ผู้ใช้งานทั้งหมด</p>
              <p className="text-2xl font-bold text-gray-900">{stats.totalUsers} คน</p>
            </div>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm flex items-center gap-4">
            <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl">
              <UserCheck className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs text-gray-500 font-medium">นายหน้า (Agents)</p>
              <p className="text-2xl font-bold text-gray-900">{stats.totalAgents} คน</p>
            </div>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm flex items-center gap-4">
            <div className="p-3 bg-amber-50 text-amber-600 rounded-xl">
              <Building2 className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs text-gray-500 font-medium">ประกาศทั้งหมด</p>
              <p className="text-2xl font-bold text-gray-900">{stats.totalProperties} รายการ</p>
              <p className="text-[11px] text-gray-400">
                ขาย {stats.saleProperties} / เช่า {stats.rentProperties}
              </p>
            </div>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm flex items-center gap-4">
            <div className="p-3 bg-indigo-50 text-indigo-600 rounded-xl">
              <Building2 className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs text-gray-500 font-medium">ประกาศที่เปิดขาย/เช่าอยู่</p>
              <p className="text-2xl font-bold text-gray-900">{stats.availableProperties} รายการ</p>
            </div>
          </div>
        </div>
      )}

      {/* ตารางจัดการผู้ใช้งาน */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-5 border-b flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <h2 className="text-lg font-bold text-gray-900">
            รายชื่อสมาชิกในระบบ ({filteredUsers.length})
          </h2>

          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="ค้นหาชื่อ หรือ อีเมล..."
              className="w-full pl-9 pr-3 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 border-b text-xs font-semibold text-gray-500 uppercase">
                <th className="py-3.5 px-4">ชื่อผู้ใช้งาน</th>
                <th className="py-3.5 px-4">อีเมล / เบอร์โทร</th>
                <th className="py-3.5 px-4">วันที่สมัคร</th>
                <th className="py-3.5 px-4">สิทธิ์ (Role)</th>
                <th className="py-3.5 px-4 text-right">จัดการ</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-sm">
              {filteredUsers.map((item) => {
                const isSelf = item._id === user._id;
                return (
                  <tr key={item._id} className="hover:bg-gray-50/70 transition">
                    <td className="py-3.5 px-4 font-medium text-gray-900">
                      {item.name}{" "}
                      {isSelf && (
                        <span className="ml-1.5 text-xs bg-indigo-50 text-indigo-600 px-2 py-0.5 rounded-full">
                          คุณ
                        </span>
                      )}
                    </td>
                    <td className="py-3.5 px-4">
                      <p className="text-gray-700">{item.email}</p>
                      <p className="text-xs text-gray-400">{item.phone || "-"}</p>
                    </td>
                    <td className="py-3.5 px-4 text-gray-500 text-xs">
                      {new Date(item.createdAt).toLocaleDateString("th-TH")}
                    </td>
                    <td className="py-3.5 px-4">
                      <select
                        value={item.role}
                        disabled={isSelf}
                        onChange={(e) => handleRoleChange(item._id, e.target.value)}
                        className={`px-2.5 py-1.5 rounded-lg border text-xs font-semibold bg-white disabled:opacity-60 ${
                          item.role === "admin"
                            ? "text-indigo-700 border-indigo-200 bg-indigo-50/50"
                            : item.role === "agent"
                            ? "text-emerald-700 border-emerald-200 bg-emerald-50/50"
                            : "text-gray-700 border-gray-200"
                        }`}
                      >
                        <option value="user">user</option>
                        <option value="agent">agent</option>
                        <option value="admin">admin</option>
                      </select>
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <button
                        type="button"
                        disabled={isSelf}
                        onClick={() => handleDeleteUser(item._id, item.name)}
                        className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition disabled:opacity-30 disabled:pointer-events-none"
                        title="ลบบัญชีผู้ใช้"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}