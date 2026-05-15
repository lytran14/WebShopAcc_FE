"use client";

import React, { useState } from "react"; // Thêm useState
import { User, Mail, Lock, ShieldCheck, UserPlus } from "lucide-react";
import axios from "axios"; // Thêm axios

export default function RegisterPage() {
  // 1. Tạo state để lưu trữ thông tin form
  const [formData, setFormData] = useState({
    full_name: "",
    email: "",
    username: "", // Thêm username để khớp với Backend
    password: "",
    confirmPassword: "",
  });

  const [loading, setLoading] = useState(false);

  // 2. Hàm xử lý thay đổi input
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };
  // 3. Hàm gửi dữ liệu lên Backend
  const handleRegister = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Kiểm tra mật khẩu khớp nhau
    if (formData.password !== formData.confirmPassword) {
      alert("Mật khẩu xác nhận không khớp!");
      return;
    }

    setLoading(true);
    try {
      const response = await axios.post("http://localhost:5000/api/register", {
        username: formData.username, // Dùng email làm username hoặc thêm input username riêng
        password: formData.password,
        email: formData.email,
        full_name: formData.full_name,
      });

      alert(response.data.message);
      // Chuyển hướng sang trang login nếu cần: window.location.href = "/login";
    } catch (error: unknown) {
      const message =
        axios.isAxiosError(error) && error.response?.data?.message
          ? error.response.data.message
          : "Đăng ký thất bại";
      alert(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0a0a0c] p-4 font-sans text-white">
      <div className="relative w-full max-w-[500px] space-y-6">
        <div className="text-center space-y-2">
          <h1 className="text-4xl font-black italic tracking-tighter text-white uppercase">
            Create <span className="text-cyan-400">Account</span>
          </h1>
          <p className="text-gray-500 text-sm font-medium">
            Gia nhập cộng đồng nạp game uy tín nhất
          </p>
        </div>

        <div className="bg-[#16171d]/80 border border-white/5 backdrop-blur-xl p-8 rounded-3xl shadow-2xl">
          <form className="grid grid-cols-2 gap-5" onSubmit={handleRegister}>
            {/* Full Name */}
            <div className="col-span-2 space-y-2">
              <label className="text-[11px] font-black uppercase text-gray-500 ml-1">
                Họ và tên
              </label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center text-gray-500 group-focus-within:text-cyan-400 transition-colors">
                  <User size={18} />
                </div>
                <input
                  name="full_name"
                  type="text"
                  required
                  onChange={handleChange}
                  placeholder="Nguyễn Văn A"
                  className="w-full bg-black/40 border-2 border-white/5 rounded-2xl py-3.5 pl-12 outline-none focus:border-cyan-500/50 transition-all text-sm"
                />
              </div>
            </div>

            {/* Username - Cần thêm trường này để khớp CSDL */}
            <div className="col-span-2 space-y-2">
              <label className="text-[11px] font-black uppercase text-gray-500 ml-1">
                Tên đăng nhập
              </label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center text-gray-500 group-focus-within:text-cyan-400 transition-colors">
                  <ShieldCheck size={18} />
                </div>
                <input
                  name="username"
                  type="text"
                  required
                  onChange={handleChange}
                  placeholder="user123"
                  className="w-full bg-black/40 border-2 border-white/5 rounded-2xl py-3.5 pl-12 outline-none focus:border-cyan-500/50 transition-all text-sm"
                />
              </div>
            </div>

            {/* Email */}
            <div className="col-span-2 space-y-2">
              <label className="text-[11px] font-black uppercase text-gray-500 ml-1">
                Địa chỉ Email
              </label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center text-gray-500 group-focus-within:text-cyan-400 transition-colors">
                  <Mail size={18} />
                </div>
                <input
                  name="email"
                  type="email"
                  required
                  onChange={handleChange}
                  placeholder="contact@domain.com"
                  className="w-full bg-black/40 border-2 border-white/5 rounded-2xl py-3.5 pl-12 outline-none focus:border-cyan-500/50 transition-all text-sm"
                />
              </div>
            </div>

            {/* Passwords */}
            <div className="col-span-1 space-y-2 text-left">
              <label className="text-[11px] font-black uppercase text-gray-500 ml-1">
                Mật khẩu
              </label>
              <input
                name="password"
                type="password"
                required
                onChange={handleChange}
                placeholder="••••••••"
                className="w-full bg-black/40 border-2 border-white/5 rounded-2xl py-3.5 px-4 outline-none focus:border-cyan-500/50 transition-all text-sm"
              />
            </div>
            <div className="col-span-1 space-y-2 text-left">
              <label className="text-[11px] font-black uppercase text-gray-500 ml-1">
                Xác nhận
              </label>
              <input
                name="confirmPassword"
                type="password"
                required
                onChange={handleChange}
                placeholder="••••••••"
                className="w-full bg-black/40 border-2 border-white/5 rounded-2xl py-3.5 px-4 outline-none focus:border-cyan-500/50 transition-all text-sm"
              />
            </div>

            <button
              disabled={loading}
              className="col-span-2 py-4 bg-cyan-400 text-black font-black rounded-2xl shadow-[0_0_20px_rgba(34,211,238,0.3)] hover:scale-[1.01] active:scale-95 transition-all flex items-center justify-center gap-2 uppercase disabled:bg-gray-600"
            >
              <UserPlus size={20} />{" "}
              {loading ? "Đang xử lý..." : "Tạo tài khoản ngay"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
