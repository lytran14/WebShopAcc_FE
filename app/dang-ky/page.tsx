"use client";

import React from "react";
import { User, Mail, Lock, ShieldCheck, UserPlus } from "lucide-react";

export default function RegisterPage() {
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
          <form
            className="grid grid-cols-2 gap-5"
            onSubmit={(e) => e.preventDefault()}
          >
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
                  type="text"
                  placeholder="Nguyễn Văn A"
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
                  type="email"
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
                type="password"
                placeholder="••••••••"
                className="w-full bg-black/40 border-2 border-white/5 rounded-2xl py-3.5 px-4 outline-none focus:border-cyan-500/50 transition-all text-sm"
              />
            </div>
            <div className="col-span-1 space-y-2 text-left">
              <label className="text-[11px] font-black uppercase text-gray-500 ml-1">
                Xác nhận
              </label>
              <input
                type="password"
                placeholder="••••••••"
                className="w-full bg-black/40 border-2 border-white/5 rounded-2xl py-3.5 px-4 outline-none focus:border-cyan-500/50 transition-all text-sm"
              />
            </div>

            {/* Terms Checkbox */}
            <div className="col-span-2 flex items-start gap-3 py-2">
              <input
                type="checkbox"
                className="mt-1 w-4 h-4 accent-cyan-400"
                id="terms"
              />
              <label
                htmlFor="terms"
                className="text-[11px] text-gray-500 leading-tight"
              >
                Tôi đồng ý với{" "}
                <span className="text-cyan-400 font-bold underline">
                  Điều khoản sử dụng
                </span>{" "}
                và chính sách bảo mật của hệ thống.
              </label>
            </div>

            <button className="col-span-2 py-4 bg-cyan-400 text-black font-black rounded-2xl shadow-[0_0_20px_rgba(34,211,238,0.3)] hover:scale-[1.01] active:scale-95 transition-all flex items-center justify-center gap-2 uppercase">
              <UserPlus size={20} /> Tạo tài khoản ngay
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
