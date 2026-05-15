"use client";
import Link from "next/link";
import { Search, Zap } from "lucide-react";
import { usePathname } from "next/navigation"; // Thêm cái này để làm hiệu ứng active link

export default function Navbar() {
  const pathname = usePathname(); // Lấy đường dẫn hiện tại

  return (
    <header className="fixed top-0 w-full z-50 bg-ff-dark/80 backdrop-blur-md border-b border-ff-blue/20">
      <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between">
        <div className="flex items-center gap-8">
          {/* Gắn Link vào Logo */}
          <Link
            href="/"
            className="text-2xl font-black italic text-ff-blue tracking-tighter flex items-center gap-2 hover:scale-105 transition-transform"
          >
            <Zap fill="currentColor" /> FF{" "}
            <span className="text-white">BLUE SHOP</span>
          </Link>

          <nav className="hidden md:flex gap-6 text-sm font-semibold uppercase tracking-wider">
            <Link
              href="/"
              className={`${pathname === "/" ? "text-ff-blue border-b-2 border-ff-blue" : "hover:text-ff-blue"} pb-1 transition-all`}
            >
              Trang Chủ
            </Link>

            <Link
              href="/shop-acc"
              className={`${pathname === "/shop-acc" ? "text-ff-blue border-b-2 border-ff-blue" : "hover:text-ff-blue"} pb-1 transition-all`}
            >
              Shop Acc
            </Link>

            <Link
              href="/nap-kc"
              className={`${pathname === "/nap-kc" ? "text-ff-blue border-b-2 border-ff-blue" : "hover:text-ff-blue"} pb-1 transition-all`}
            >
              Nạp Kim Cương ID
            </Link>
          </nav>
        </div>

        <div className="flex items-center gap-4">
          <div className="relative hidden lg:block">
            <input
              type="text"
              placeholder="Tìm Acc nhanh..."
              className="bg-white/5 border border-white/10 rounded-full py-2 px-10 focus:border-ff-blue outline-none w-64 transition-all"
            />
            <Search className="absolute left-3 top-2.5 text-gray-400 w-4 h-4" />
          </div>
          <Link
            href="/dang-nhap"
            className={`px-5 py-2 rounded-lg border transition font-bold inline-block ${
              pathname === "/dang-nhap"
                ? "bg-ff-blue text-ff-dark border-ff-blue" // Style khi đang ở trang Đăng nhập
                : "border-ff-blue text-ff-blue hover:bg-ff-blue hover:text-ff-dark" // Style mặc định
            }`}
          >
            ĐĂNG NHẬP
          </Link>
          <Link
            href="/dang-ky"
            className={`px-5 py-2 rounded-lg transition font-bold uppercase text-sm inline-block ${
              pathname === "/dang-ky"
                ? "bg-ff-blue text-ff-dark btn-glow" // Khi đang ở trang đăng ký
                : "border border-ff-blue text-ff-blue hover:bg-ff-blue hover:text-ff-dark" // Khi ở trang khác
            }`}
          >
            ĐĂNG KÝ
          </Link>
        </div>
      </div>
    </header>
  );
}
