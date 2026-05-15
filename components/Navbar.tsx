"use client";

import Link from "next/link";
import { Search, Zap, LogOut } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

interface User {
  id: number;
  full_name: string;
  balance?: number;
}

export default function Navbar() {
  const pathname = usePathname();

  // 1. Khởi tạo state bằng function để tránh setState trong effect
  const [user, setUser] = useState<User | null>(() => {
    try {
      if (typeof window !== "undefined") {
        const stored = localStorage.getItem("user");
        return stored ? JSON.parse(stored) : null;
      }
    } catch (e) {
      // ignore invalid JSON
    }
    return null;
  });

  // 2. Thêm một state để kiểm tra xem đã "mounted" (lên trình duyệt) chưa
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // Chỉ đánh dấu mounted sau một chu kỳ để tránh gọi setState đồng bộ trong effect
    const timeoutId = window.setTimeout(() => setMounted(true), 0);
    return () => window.clearTimeout(timeoutId);
  }, []);

  // LOGOUT
  const handleLogout = () => {
    localStorage.removeItem("user");
    window.location.reload();
  };

  return (
    <header className="fixed top-0 w-full z-50 bg-ff-dark/80 backdrop-blur-md border-b border-cyan-400/20">
      <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between">
        {/* LEFT (Giữ nguyên) */}
        <div className="flex items-center gap-8">
          <Link
            href="/"
            className="text-2xl font-black italic text-cyan-400 tracking-tighter flex items-center gap-2 hover:scale-105 transition-transform"
          >
            <Zap fill="currentColor" />
            FF <span className="text-white">BLUE SHOP</span>
          </Link>

          <nav className="hidden md:flex gap-6 text-sm font-semibold uppercase tracking-wider">
            <Link
              href="/"
              className={`${pathname === "/" ? "text-cyan-400 border-b-2 border-cyan-400" : "hover:text-cyan-400"} pb-1 transition-all`}
            >
              Trang Chủ
            </Link>
            <Link
              href="/shop-acc"
              className={`${pathname.startsWith("/shop-acc") ? "text-cyan-400 border-b-2 border-cyan-400" : "hover:text-cyan-400"} pb-1 transition-all`}
            >
              Shop Acc
            </Link>
          </nav>
        </div>

        {/* RIGHT */}
        <div className="flex items-center gap-4">
          <div className="relative hidden lg:block">
            <input
              type="text"
              placeholder="Tìm Acc nhanh..."
              className="bg-white/5 border border-white/10 rounded-full py-2 px-10 focus:border-cyan-400 outline-none w-64 transition-all"
            />
            <Search className="absolute left-3 top-2.5 text-gray-400 w-4 h-4" />
          </div>

          {/* 4. CHỖ QUAN TRỌNG: Chỉ hiển thị phần User khi đã mounted để tránh lỗi Hydration */}
          {!mounted ? (
            <div className="w-20 h-8"></div> // Render placeholder trống hoặc loading nhẹ
          ) : user ? (
            <div className="flex items-center gap-3">
              <div className="text-right hidden sm:block">
                <p className="text-[10px] text-gray-500 uppercase font-bold">
                  Xin chào
                </p>
                <p className="text-sm font-black text-cyan-400 line-clamp-1 max-w-[140px]">
                  {user.full_name}
                </p>
                {user.balance !== undefined && (
                  <p className="text-[10px] text-yellow-400 font-bold">
                    {Number(user.balance).toLocaleString()}đ
                  </p>
                )}
              </div>

              <button
                onClick={handleLogout}
                className="p-2 rounded-lg border border-red-500/20 text-red-500 hover:bg-red-500 hover:text-white transition"
                title="Đăng xuất"
              >
                <LogOut size={18} />
              </button>
            </div>
          ) : (
            <div className="flex gap-2">
              <Link
                href="/dang-nhap"
                className={`px-5 py-2 rounded-lg border transition font-bold text-sm ${
                  pathname === "/dang-nhap"
                    ? "bg-cyan-400 text-black border-cyan-400"
                    : "border-cyan-400 text-cyan-400 hover:bg-cyan-400 hover:text-black"
                }`}
              >
                ĐĂNG NHẬP
              </Link>
              <Link
                href="/dang-ky"
                className={`px-5 py-2 rounded-lg transition font-bold uppercase text-sm ${
                  pathname === "/dang-ky"
                    ? "bg-cyan-400 text-black"
                    : "border border-cyan-400 text-cyan-400 hover:bg-cyan-400 hover:text-black"
                }`}
              >
                ĐĂNG KÝ
              </Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
