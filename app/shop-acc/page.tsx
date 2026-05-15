"use client";

import React, { useState } from "react";
import {
  Search,
  Filter,
  Diamond,
  ShieldCheck,
  Tag,
  ShoppingCart,
  Eye,
  ChevronRight,
  Gamepad2,
  Trophy,
  Star,
} from "lucide-react";
import Link from "next/link";

// Dữ liệu mẫu (Có thể thay thế bằng API)
const ACCOUNTS = [
  {
    id: 1,
    code: "ACC8892",
    rank: "Thách Đấu",
    level: 95,
    skins: 240,
    price: 1500000,
    oldPrice: 2000000,
    tags: ["Full Skin", "Súng Evo Max", "Acc Hiếm"],
    image:
      "https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=2070",
    isSold: false,
  },
  {
    id: 2,
    code: "ACC4421",
    rank: "Huyền Thoại",
    level: 68,
    skins: 120,
    price: 450000,
    oldPrice: 600000,
    tags: ["Có Pet", "Nhiều Súng"],
    image:
      "https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=2070",
    isSold: true,
  },
  {
    id: 3,
    code: "ACC1102",
    rank: "Kim Cương",
    level: 45,
    skins: 50,
    price: 150000,
    oldPrice: 250000,
    tags: ["Giá rẻ", "Cày chay"],
    image:
      "https://images.unsplash.com/photo-1538481199705-c710c4e965fc?q=80&w=2130",
    isSold: false,
  },
  {
    id: 4,
    code: "ACC9932",
    rank: "Thách Đấu",
    level: 100,
    skins: 500,
    price: 5500000,
    oldPrice: 7000000,
    tags: ["VIP", "Limited"],
    image:
      "https://images.unsplash.com/photo-1614017422527-2bd18eb1f574?q=80&w=2070",
    isSold: false,
  },
];

export default function ShopAccountPage() {
  const [search, setSearch] = useState("");

  const formatPrice = (num: number) => {
    return new Intl.NumberFormat("vi-VN").format(num) + "đ";
  };

  return (
    // pt-28 giúp đẩy nội dung xuống dưới Header cố định
    <div className="min-h-screen bg-[#0a0a0c] text-white pt-28 pb-20 px-4 md:px-8">
      <div className="max-w-7xl mx-auto space-y-10">
        {/* --- PHẦN TIÊU ĐỀ & BỘ LỌC --- */}
        <div className="relative group p-8 rounded-3xl bg-[#16171d] border border-white/5 overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/10 blur-[100px] -mr-32 -mt-32 rounded-full" />

          <div className="relative flex flex-col lg:flex-row justify-between items-center gap-8">
            <div className="space-y-3 text-center lg:text-left">
              <div className="flex items-center justify-center lg:justify-start gap-2 text-cyan-400 font-black text-xs uppercase tracking-[0.3em]">
                <Gamepad2 size={16} /> Best Marketplace
              </div>
              <h1 className="text-4xl md:text-5xl font-black italic uppercase tracking-tighter">
                DANH MỤC{" "}
                <span className="text-cyan-400 drop-shadow-[0_0_15px_rgba(34,211,238,0.4)]">
                  TÀI KHOẢN
                </span>
              </h1>
              <p className="text-gray-500 text-sm max-w-md">
                Khám phá hàng ngàn tài khoản siêu cấp với đầy đủ skin hiếm và
                vật phẩm giới hạn.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row w-full lg:w-auto gap-4">
              <div className="relative flex-grow min-w-[300px]">
                <Search
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-cyan-400 transition-colors"
                  size={20}
                />
                <input
                  type="text"
                  placeholder="Tìm theo mã số, rank, súng..."
                  className="w-full bg-black/40 border-2 border-white/5 rounded-2xl py-4 pl-12 pr-4 outline-none focus:border-cyan-500/50 transition-all placeholder:text-gray-600"
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
              <button className="flex items-center justify-center gap-2 bg-white/5 border border-white/10 px-8 py-4 rounded-2xl font-black uppercase text-xs hover:bg-white/10 transition-all">
                <Filter size={18} /> Bộ lọc
              </button>
            </div>
          </div>
        </div>

        {/* --- DANH SÁCH ACCOUNT --- */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {ACCOUNTS.map((acc) => (
            <div
              key={acc.id}
              className="group relative bg-[#16171d] rounded-[2rem] border border-white/5 overflow-hidden transition-all duration-500 hover:border-cyan-500/40 hover:-translate-y-2 hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.7)]"
            >
              {/* Ảnh bìa & Trạng thái */}
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={acc.image}
                  alt={acc.code}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#16171d] via-transparent to-transparent" />

                {/* Badge Mã số */}
                <div className="absolute top-4 left-4 bg-black/70 backdrop-blur-md px-3 py-1.5 rounded-xl border border-white/10">
                  <span className="text-[10px] font-black text-cyan-400 uppercase tracking-widest">
                    #{acc.code}
                  </span>
                </div>

                {/* Overly khi đã bán */}
                {acc.isSold && (
                  <div className="absolute inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-20">
                    <div className="border-2 border-red-500/50 p-1 rounded-xl">
                      <div className="bg-red-500 text-white font-black px-6 py-2 rounded-lg uppercase tracking-tighter -rotate-12 text-xl shadow-lg">
                        Đã Bán
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Chi tiết nội dung */}
              <div className="p-6 pt-2 space-y-5">
                <div className="grid grid-cols-2 gap-3">
                  <div className="flex items-center gap-2 bg-white/5 p-2 rounded-xl border border-white/5">
                    <Trophy size={14} className="text-yellow-500" />
                    <span className="text-[11px] font-bold text-gray-300 truncate">
                      {acc.rank}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 bg-white/5 p-2 rounded-xl border border-white/5">
                    <Star size={14} className="text-cyan-400" />
                    <span className="text-[11px] font-bold text-gray-300">
                      Lv.{acc.level}
                    </span>
                  </div>
                </div>

                {/* Tags đặc điểm */}
                <div className="flex flex-wrap gap-2">
                  {acc.tags.map((tag, index) => (
                    <span
                      key={index}
                      className="text-[9px] font-black uppercase px-2 py-1 rounded-md bg-cyan-500/10 text-cyan-400 border border-cyan-500/20"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex items-end justify-between pt-2">
                  <div className="flex flex-col">
                    <span className="text-[10px] text-gray-500 line-through font-bold">
                      {formatPrice(acc.oldPrice)}
                    </span>
                    <span className="text-2xl font-black text-white tracking-tighter italic">
                      {formatPrice(acc.price)}
                    </span>
                  </div>

                  <Link
                    href={`/shop-acc/${acc.id}`}
                    className="flex items-center justify-center w-12 h-12 rounded-2xl bg-cyan-500 text-black hover:bg-cyan-400 transition-all shadow-lg shadow-cyan-500/20"
                  >
                    <ChevronRight size={24} strokeWidth={3} />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* --- PHÂN TRANG (PAGINATION) --- */}
        <div className="flex justify-center items-center gap-3 pt-10">
          <button className="w-12 h-12 rounded-2xl border border-white/10 flex items-center justify-center hover:bg-white/5 transition-all disabled:opacity-20 cursor-not-allowed">
            <ChevronRight className="rotate-180" size={20} />
          </button>
          <div className="flex gap-2">
            {[1, 2, 3].map((num) => (
              <button
                key={num}
                className={`w-12 h-12 rounded-2xl font-black transition-all ${
                  num === 1
                    ? "bg-cyan-500 text-black shadow-lg shadow-cyan-500/40"
                    : "bg-white/5 border border-white/10 text-gray-400 hover:bg-white/10"
                }`}
              >
                {num}
              </button>
            ))}
          </div>
          <button className="w-12 h-12 rounded-2xl border border-white/10 flex items-center justify-center hover:bg-white/5 transition-all">
            <ChevronRight size={20} />
          </button>
        </div>
      </div>
    </div>
  );
}
