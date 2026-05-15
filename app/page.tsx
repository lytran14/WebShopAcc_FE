"use client";

import React from "react";
import {
  Search,
  User,
  ShoppingCart,
  Gamepad2,
  CreditCard,
  Headphones,
  Zap,
} from "lucide-react";
import Link from "next/link";

export default function FFShopHome() {
  return (
    <div className="min-h-screen bg-ff-dark text-white font-sans selection:bg-ff-blue selection:text-ff-dark">
      <main className="pt-24 pb-20 max-w-7xl mx-auto px-4">
        {/* HERO SECTION */}
        <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-ff-blue/20 via-transparent to-transparent border border-white/10 p-8 md:p-16 mb-12">
          <div className="relative z-10 md:w-3/5">
            <div className="inline-block px-4 py-1 rounded-full bg-ff-blue/10 border border-ff-blue/30 text-ff-blue text-xs font-bold mb-6">
              🔥 HỆ THỐNG GIAO DỊCH TỰ ĐỘNG 24/7
            </div>
            <h2 className="text-4xl md:text-6xl font-black leading-tight mb-6">
              SỞ HỮU <span className="text-ff-blue italic">ACC VIP</span> <br />
              CHINH PHỤC HUYỀN THOẠI
            </h2>
            <p className="text-gray-400 text-lg mb-8 max-w-md">
              Cộng đồng mua bán uy tín, bảo mật số 1. Nạp kim cương ID nhận ngay
              trong 30s.
            </p>
            <div className="flex gap-4">
              <Link
                href="/shop-acc"
                className="px-8 py-4 bg-ff-blue text-ff-dark rounded-xl font-black text-lg hover:scale-105 transition btn-glow"
              >
                MUA ACC NGAY
              </Link>
              <Link
                href="/nap-kc"
                className="px-8 py-4 bg-white/5 border border-white/10 rounded-xl font-bold hover:bg-white/10 transition"
              >
                NẠP KIM CƯƠNG
              </Link>
            </div>
          </div>
          <div className="absolute right-0 top-0 w-full md:w-1/2 h-full opacity-30 md:opacity-100 pointer-events-none bg-gradient-to-l from-ff-blue/20 to-transparent">
            {/* Chỗ này sau này bạn chèn ảnh nhân vật vào */}
          </div>
        </section>

        {/* ACCOUNT GRID */}
        <section className="mb-16">
          <div className="flex justify-between items-end mb-8 border-l-4 border-ff-blue pl-4">
            <div>
              <h3 className="text-3xl font-black italic uppercase">
                Danh mục Acc VIP
              </h3>
              <p className="text-gray-500 text-sm">
                Lọc theo các tiêu chí siêu phẩm
              </p>
            </div>
            <a
              href="#"
              className="text-ff-blue hover:text-white font-bold transition"
            >
              Xem tất cả →
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((item) => (
              <div
                key={item}
                className="group bg-white/5 border border-white/10 rounded-2xl overflow-hidden hover:border-ff-blue/50 transition-all duration-300"
              >
                <div className="relative h-44 bg-gray-800">
                  <img
                    src={`https://picsum.photos/seed/ff${item}/400/300`}
                    alt="Game Acc"
                    className="w-full h-full object-cover group-hover:scale-110 transition duration-500 opacity-80"
                  />
                  <div className="absolute top-2 right-2 bg-red-600 text-white text-[10px] font-bold px-2 py-1 rounded">
                    GIẢM 20%
                  </div>
                  <div className="absolute bottom-2 left-2 flex gap-1">
                    <span className="bg-black/60 backdrop-blur-md text-[10px] p-1 rounded border border-white/10">
                      SKIN SÚNG 💎
                    </span>
                  </div>
                </div>
                <div className="p-4">
                  <h4 className="font-bold text-base mb-2 line-clamp-1">
                    ACC FF SIÊU PHẨM MP40 MÃNG XÀ
                  </h4>
                  <div className="grid grid-cols-2 gap-2 text-[11px] text-gray-400 mb-4 uppercase font-bold">
                    <div className="bg-white/5 p-1 rounded">
                      Rank: <span className="text-white">H.Thoại</span>
                    </div>
                    <div className="bg-white/5 p-1 rounded">
                      Cấp: <span className="text-white">72</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between mt-4">
                    <div>
                      <p className="text-[10px] text-gray-500 line-through">
                        1.200.000đ
                      </p>
                      <p className="text-xl font-black text-ff-blue">990k</p>
                    </div>
                    <button className="bg-ff-blue/10 text-ff-blue border border-ff-blue/20 hover:bg-ff-blue hover:text-ff-dark p-2 rounded-lg transition">
                      <ShoppingCart size={18} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
