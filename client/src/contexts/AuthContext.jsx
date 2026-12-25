/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useState, useEffect } from "react";
import api from "../services/api";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const res = await api.get("/auth/me");
        if (res.data.success) {
          setUser(res.data.data);
        }
      } catch {
        setUser(null);
      } finally {
        setLoading(false);
      }
    };
    checkAuth();
  }, []);

  const login = async (email, password) => {
    const res = await api.post("/auth/login", { email, password });
    if (res.data.success) {
      // ดึง /auth/me เพื่อให้ได้ savedProperties ครบถ้วน
      const meRes = await api.get("/auth/me");
      setUser(meRes.data.success ? meRes.data.data : res.data.user);
    }
    return res.data;
  };

  const register = async (formData) => {
    const res = await api.post("/auth/register", formData);
    if (res.data.success) {
      setUser({ ...res.data.user, savedProperties: [] });
    }
    return res.data;
  };

  const logout = async () => {
    await api.post("/auth/logout");
    setUser(null);
  };

  // เช็กว่า propertyId นี้อยู่ในรายการโปรดของผู้ใช้หรือไม่
  const isPropertySaved = (propertyId) => {
    if (!user?.savedProperties) return false;
    return user.savedProperties.some((item) =>
      typeof item === "string" ? item === propertyId : item._id === propertyId
    );
  };

  // กดบันทึก / ยกเลิกรายการโปรด
  const toggleSave = async (propertyId) => {
    const res = await api.put(`/auth/saved/${propertyId}`);
    if (res.data.success) {
      setUser((prev) => ({
        ...prev,
        savedProperties: res.data.savedProperties,
      }));
    }
    return res.data;
  };

  return (
    <AuthContext.Provider
      value={{ user, loading, login, register, logout, isPropertySaved, toggleSave }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);