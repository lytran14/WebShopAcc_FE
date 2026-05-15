"use client";

import React, { useState } from "react";
import { Mail, Lock, LogIn, Eye, EyeOff } from "lucide-react";
import Link from "next/link";
import axios from "axios"; // Import axios
import type { AxiosError } from "axios";
import { useRouter } from "next/navigation"; // Để chuyển hướng trang

export default function LoginPage() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  // 1. Khai báo State cho form
  const [credentials, setCredentials] = useState({
    username: "",
    password: "",
  });

  // 2. Hàm xử lý khi nhập input
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCredentials({ ...credentials, [e.target.name]: e.target.value });
  };

  // 3. Hàm xử lý Đăng nhập
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await axios.post("http://localhost:5000/api/login", {
        username: credentials.username,
        password: credentials.password,
      });

      // Lưu thông tin người dùng vào localStorage để dùng cho các trang sau (như hiển thị số dư)
      localStorage.setItem("user", JSON.stringify(response.data.user));

      alert("Đăng nhập thành công!");

      // Chuyển hướng về trang chủ
      router.push("/");
      // Hoặc làm mới trang để cập nhật Header: window.location.href = "/";
    } catch (error) {
      const axiosError = error as AxiosError<{ message: string }>;
      alert(
        axiosError.response?.data?.message || "Sai tài khoản hoặc mật khẩu",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0a0a0c] p-4 text-white">
      <div className="relative w-full max-w-[450px] space-y-6">
        <div className="bg-[#16171d]/80 border border-white/5 backdrop-blur-xl p-8 rounded-3xl shadow-2xl">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-black italic uppercase tracking-tighter">
              Đăng <span className="text-cyan-400">Nhập</span>
            </h1>
          </div>

          <form className="space-y-5" onSubmit={handleLogin}>
            {/* Username/Email */}
            <div className="space-y-2">
              <label className="text-[11px] font-black uppercase text-gray-500 ml-1">
                Tài khoản
              </label>
              <div className="relative group">
                <Mail
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-cyan-400"
                  size={18}
                />
                <input
                  name="username" // Quan trọng: Trùng với key trong state
                  type="text"
                  required
                  onChange={handleChange}
                  placeholder="Tên đăng nhập của bạn"
                  className="w-full bg-black/40 border-2 border-white/5 rounded-2xl py-3.5 pl-12 pr-4 outline-none focus:border-cyan-500/50 transition-all text-sm"
                />
              </div>
            </div>

            {/* Mật khẩu */}
            <div className="space-y-2">
              <label className="text-[11px] font-black uppercase text-gray-500 ml-1">
                Mật khẩu
              </label>
              <div className="relative group">
                <Lock
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-cyan-400"
                  size={18}
                />
                <input
                  name="password" // Quan trọng
                  type={showPassword ? "text" : "password"}
                  required
                  onChange={handleChange}
                  placeholder="••••••••"
                  className="w-full bg-black/40 border-2 border-white/5 rounded-2xl py-3.5 pl-12 pr-12 outline-none focus:border-cyan-500/50 transition-all text-sm"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <button
              disabled={loading}
              className="w-full py-4 bg-cyan-400 text-black font-black rounded-2xl shadow-[0_0_20px_rgba(34,211,238,0.3)] hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-2 uppercase mt-2 disabled:bg-gray-600"
            >
              <LogIn size={20} />{" "}
              {loading ? "Đang kiểm tra..." : "Vào game ngay"}
            </button>
          </form>
        </div>

        <p className="text-center text-gray-500 text-sm mt-6">
          Chưa có tài khoản?{" "}
          <Link
            href="/register" // Đảm bảo đường dẫn này khớp với file Đăng ký của bạn
            className="text-cyan-400 font-bold hover:underline transition-all hover:text-cyan-300"
          >
            Đăng ký tại đây
          </Link>
        </p>
      </div>
    </div>
  );
}
