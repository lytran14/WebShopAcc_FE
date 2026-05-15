"use client";

import React, { useState, use } from "react";
import {
  Diamond,
  ShieldCheck,
  ShoppingCart,
  ChevronLeft,
  Share2,
  AlertCircle,
  CheckCircle2,
  Trophy,
  Star,
  Zap,
  Image as ImageIcon,
  Fingerprint,
} from "lucide-react";
import Link from "next/link";

// Dữ liệu mẫu cho 1 account chi tiết
const ACC_DETAIL = {
  id: 1,
  code: "ACC8892",
  price: 1500000,
  oldPrice: 2000000,
  rank: "Thách Đấu",
  level: 95,
  skins: 240,
  pet: "Full Pet",
  char: "Full Nhân Vật",
  images: [
    "https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=2070",
    "https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=2070",
    "https://images.unsplash.com/photo-1538481199705-c710c4e965fc?q=80&w=2130",
    "https://images.unsplash.com/photo-1614017422527-2bd18eb1f574?q=80&w=2070",
  ],
  description:
    "Acc cực ngon cho anh em cày rank, súng Evo max level, đầy đủ thẻ vô cực các mùa cũ. Cam kết chính chủ, bảo hành trọn đời.",
};
interface PageProps {
  params: Promise<{ id: string }>;
}
export default function AccountDetailPage({ params }: PageProps) {
  // Giải nén id từ params bằng React.use() vì đây là Client Component
  const { id } = use(params);

  const [activeImg, setActiveImg] = useState(0);

  const formatPrice = (num: number) => {
    return new Intl.NumberFormat("vi-VN").format(num) + "đ";
  };

  return (
    <div className="min-h-screen bg-[#0a0a0c] text-white pt-28 pb-20 px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Nút quay lại & Breadcrumb */}
        <div className="flex items-center justify-between mb-8">
          <Link
            href="/shop-acc"
            className="flex items-center gap-2 text-gray-400 hover:text-cyan-400 transition-colors font-bold text-sm uppercase"
          >
            <ChevronLeft size={20} /> Quay lại cửa hàng
          </Link>
          <div className="flex gap-4">
            <button className="p-2 bg-white/5 rounded-xl border border-white/10 hover:bg-white/10 transition-all text-gray-400">
              <Share2 size={18} />
            </button>
          </div>
        </div>

        <div className="grid lg:grid-cols-12 gap-8">
          {/* --- CỘT TRÁI: HÌNH ẢNH (8 cols) --- */}
          <div className="lg:col-span-7 space-y-4">
            <div className="relative aspect-video rounded-[2.5rem] overflow-hidden border border-white/5 shadow-2xl group">
              <img
                src={ACC_DETAIL.images[activeImg]}
                alt="Account detail"
                className="w-full h-full object-cover transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="absolute bottom-6 right-6 bg-black/60 backdrop-blur-md px-4 py-2 rounded-2xl border border-white/10 text-xs font-black">
                Hình {activeImg + 1} / {ACC_DETAIL.images.length}
              </div>
            </div>

            {/* Danh sách ảnh nhỏ (Thumbnails) */}
            <div className="grid grid-cols-4 gap-4">
              {ACC_DETAIL.images.map((img, index) => (
                <button
                  key={index}
                  onClick={() => setActiveImg(index)}
                  className={`relative aspect-video rounded-2xl overflow-hidden border-2 transition-all ${
                    activeImg === index
                      ? "border-cyan-500 shadow-[0_0_15px_rgba(6,182,212,0.4)]"
                      : "border-white/5 opacity-50 hover:opacity-100"
                  }`}
                >
                  <img src={img} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>

            {/* Mô tả chi tiết bên dưới */}
            <div className="bg-[#16171d] p-8 rounded-[2rem] border border-white/5 mt-8 space-y-6">
              <h2 className="text-xl font-black italic uppercase flex items-center gap-2">
                <Fingerprint className="text-cyan-400" /> Đặc điểm nổi bật
              </h2>
              <p className="text-gray-400 leading-relaxed">
                {ACC_DETAIL.description}
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex items-center gap-3 p-4 bg-black/40 rounded-2xl border border-white/5">
                  <CheckCircle2 className="text-green-500" size={18} />
                  <span className="text-sm font-medium">
                    Thông tin trắng hoàn toàn
                  </span>
                </div>
                <div className="flex items-center gap-3 p-4 bg-black/40 rounded-2xl border border-white/5">
                  <CheckCircle2 className="text-green-500" size={18} />
                  <span className="text-sm font-medium">
                    Hỗ trợ đổi thông tin từ A-Z
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* --- CỘT PHẢI: THÔNG TIN & THANH TOÁN (5 cols) --- */}
          <div className="lg:col-span-5">
            <div className="sticky top-28 space-y-6">
              {/* Card Thanh Toán */}
              <div className="bg-[#16171d] rounded-[2.5rem] p-8 border border-cyan-500/20 shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/10 blur-[60px] rounded-full -mr-16 -mt-16" />

                <div className="relative space-y-6">
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="text-[10px] bg-white/5 px-3 py-1 rounded-full text-gray-400 font-black uppercase tracking-widest border border-white/10">
                        Mã số: {ACC_DETAIL.code}
                      </span>
                      <h1 className="text-3xl font-black italic mt-4 uppercase tracking-tighter">
                        Premium <span className="text-cyan-400">Account</span>
                      </h1>
                    </div>
                    <div className="bg-cyan-500/10 p-3 rounded-2xl border border-cyan-500/20">
                      <ShieldCheck className="text-cyan-400" size={24} />
                    </div>
                  </div>

                  <div className="h-px bg-white/5 w-full" />

                  {/* Thông số kỹ thuật */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <p className="text-[10px] text-gray-500 font-black uppercase">
                        Rank hiện tại
                      </p>
                      <div className="flex items-center gap-2 text-white font-bold">
                        <Trophy size={16} className="text-yellow-500" />{" "}
                        {ACC_DETAIL.rank}
                      </div>
                    </div>
                    <div className="space-y-1">
                      <p className="text-[10px] text-gray-500 font-black uppercase">
                        Cấp độ
                      </p>
                      <div className="flex items-center gap-2 text-white font-bold">
                        <Star size={16} className="text-cyan-400" /> Level{" "}
                        {ACC_DETAIL.level}
                      </div>
                    </div>
                    <div className="space-y-1">
                      <p className="text-[10px] text-gray-500 font-black uppercase">
                        Trang phục
                      </p>
                      <div className="flex items-center gap-2 text-white font-bold">
                        <ImageIcon size={16} className="text-purple-500" />{" "}
                        {ACC_DETAIL.skins} Skins
                      </div>
                    </div>
                    <div className="space-y-1">
                      <p className="text-[10px] text-gray-500 font-black uppercase">
                        Thú cưng
                      </p>
                      <div className="flex items-center gap-2 text-white font-bold">
                        <Zap size={16} className="text-orange-500" />{" "}
                        {ACC_DETAIL.pet}
                      </div>
                    </div>
                  </div>

                  <div className="h-px bg-white/5 w-full" />

                  {/* Giá & Nút mua */}
                  <div className="space-y-4">
                    <div className="flex items-end justify-between">
                      <div className="flex flex-col">
                        <span className="text-xs text-gray-500 line-through font-bold">
                          {formatPrice(ACC_DETAIL.oldPrice)}
                        </span>
                        <span className="text-4xl font-black text-white tracking-tighter drop-shadow-[0_0_15px_rgba(34,211,238,0.3)] italic">
                          {formatPrice(ACC_DETAIL.price)}
                        </span>
                      </div>
                      <span className="text-[10px] bg-green-500/10 text-green-500 px-3 py-1 rounded-lg font-black border border-green-500/20 uppercase animate-pulse">
                        Giảm 25%
                      </span>
                    </div>

                    <button className="w-full py-5 bg-cyan-400 text-black font-black rounded-2xl hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-3 uppercase text-lg shadow-xl shadow-cyan-500/20">
                      <ShoppingCart size={22} /> Mua tài khoản ngay
                    </button>

                    <button className="w-full py-4 bg-white/5 text-white font-bold rounded-2xl hover:bg-white/10 transition-all border border-white/5 uppercase text-xs">
                      Thêm vào yêu thích
                    </button>
                  </div>

                  {/* Cam kết */}
                  <div className="bg-black/40 p-4 rounded-2xl border border-white/5 space-y-3">
                    <div className="flex items-center gap-2 text-[10px] font-bold text-gray-400">
                      <AlertCircle size={14} className="text-yellow-500" /> LƯU
                      Ý KHI MUA HÀNG
                    </div>
                    <p className="text-[10px] text-gray-500 leading-relaxed">
                      Tài khoản sẽ được gửi trực tiếp vào mục{" "}
                      <b>Lịch sử mua hàng</b> ngay sau khi thanh toán thành
                      công. Vui lòng đổi mật khẩu ngay lập tức.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
