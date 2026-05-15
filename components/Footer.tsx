"use client";
import React from "react";
import { Phone, Mail, ShieldCheck, Zap } from "lucide-react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-black/80 border-t border-ff-blue/20 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Cột 1: Giới thiệu */}
          <div className="space-y-4">
            <h2 className="text-xl font-black italic text-ff-blue tracking-tighter flex items-center gap-2">
              <Zap fill="currentColor" size={20} /> FF BLUE SHOP
            </h2>
            <p className="text-gray-400 text-sm leading-relaxed">
              Hệ thống mua bán tài khoản Free Fire và nạp Kim Cương tự động uy
              tín, nhanh chóng và an toàn hàng đầu Việt Nam.
            </p>
            {/* <div className="flex gap-4 pt-2">
              <Link
                href="#"
                className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-ff-blue hover:text-ff-dark transition shadow-sm"
              >
                <Facebook size={20} />
              </Link>
              <Link
                href="#"
                className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-red-600 transition shadow-sm"
              >
                <Youtube size={20} />
              </Link>
            </div> */}
          </div>

          {/* Cột 2: Danh mục */}
          <div>
            <h4 className="font-bold text-white mb-6 uppercase tracking-widest text-sm">
              Danh mục
            </h4>
            <ul className="space-y-3 text-gray-400 text-sm">
              <li>
                <Link href="/" className="hover:text-ff-blue transition">
                  Trang Chủ
                </Link>
              </li>
              <li>
                <Link href="/nap-kc" className="hover:text-ff-blue transition">
                  Nạp Kim Cương ID
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-ff-blue transition">
                  Shop Account VIP
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-ff-blue transition">
                  Vòng Quay May Mắn
                </Link>
              </li>
            </ul>
          </div>

          {/* Cột 3: Hỗ trợ & Chính sách */}
          <div>
            <h4 className="font-bold text-white mb-6 uppercase tracking-widest text-sm">
              Hỗ trợ
            </h4>
            <ul className="space-y-3 text-gray-400 text-sm">
              <li>
                <Link href="#" className="hover:text-ff-blue transition">
                  Điều khoản dịch vụ
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-ff-blue transition">
                  Chính sách bảo mật
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-ff-blue transition">
                  Chế độ bảo hành Acc
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-ff-blue transition">
                  Câu hỏi thường gặp
                </Link>
              </li>
            </ul>
          </div>

          {/* Cột 4: Liên hệ */}
          <div>
            <h4 className="font-bold text-white mb-6 uppercase tracking-widest text-sm">
              Liên hệ trực tiếp
            </h4>
            <div className="space-y-4">
              <div className="flex items-center gap-3 text-gray-400 text-sm">
                <Phone className="text-ff-blue" size={18} />
                <span>
                  Hotline: <b className="text-white">1900 XXXX</b>
                </span>
              </div>
              <div className="flex items-center gap-3 text-gray-400 text-sm">
                <Mail className="text-ff-blue" size={18} />
                <span>Email: support@ffblue.com</span>
              </div>
              <div className="flex items-center gap-2 p-3 bg-ff-blue/5 border border-ff-blue/20 rounded-xl">
                <ShieldCheck className="text-ff-cyan" size={24} />
                <span className="text-[10px] text-ff-cyan font-bold leading-tight italic uppercase">
                  Giao dịch an toàn <br /> SSL Protected
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-white/5 pt-8 text-center">
          <p className="text-gray-500 text-xs tracking-widest uppercase">
            © 2026 FF BLUE SHOP
          </p>
        </div>
      </div>
    </footer>
  );
}
