"use client";

import React, { useEffect, useState, use } from "react";

import {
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
import axios from "axios";

interface ProductDetail {
  id: number;
  ms: string;
  title: string;
  price: number;
  rank_level: string;
  skin_count: number;
  description: string;
  status: string;
  images: string[];
}

interface PageProps {
  params: Promise<{ id: string }>;
}

export default function AccountDetailPage({ params }: PageProps) {
  const { id } = use(params);

  const [product, setProduct] = useState<ProductDetail | null>(null);

  const [loading, setLoading] = useState(true);

  const [activeImg, setActiveImg] = useState(0);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await axios.get(
          `http://localhost:5000/api/products/${id}`,
        );

        setProduct(response.data);
      } catch (error) {
        console.error("Lỗi lấy chi tiết acc:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  const formatPrice = (num: number) => {
    return new Intl.NumberFormat("vi-VN").format(num) + "đ";
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0a0a0c] flex items-center justify-center text-gray-500">
        Đang tải dữ liệu...
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-[#0a0a0c] flex items-center justify-center text-red-500">
        Không tìm thấy tài khoản
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0a0a0c] text-white pt-28 pb-20 px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        {/* TOP */}
        <div className="flex items-center justify-between mb-8">
          <Link
            href="/shop-acc"
            className="flex items-center gap-2 text-gray-400 hover:text-cyan-400 transition-colors font-bold text-sm uppercase"
          >
            <ChevronLeft size={20} />
            Quay lại cửa hàng
          </Link>

          <button className="p-2 bg-white/5 rounded-xl border border-white/10 hover:bg-white/10 transition-all text-gray-400">
            <Share2 size={18} />
          </button>
        </div>

        <div className="grid lg:grid-cols-12 gap-8">
          {/* LEFT */}
          <div className="lg:col-span-7 space-y-4">
            {/* MAIN IMAGE */}
            <div className="relative aspect-video rounded-[2.5rem] overflow-hidden border border-white/5 shadow-2xl group">
              <img
                src={
                  product.images?.[activeImg] || "https://picsum.photos/800/500"
                }
                alt={product.title}
                className="w-full h-full object-cover"
              />

              <div className="absolute bottom-6 right-6 bg-black/60 backdrop-blur-md px-4 py-2 rounded-2xl border border-white/10 text-xs font-black">
                Hình {activeImg + 1} / {product.images?.length || 0}
              </div>
            </div>

            {/* THUMBNAILS */}
            <div className="grid grid-cols-4 gap-4">
              {product.images?.map((img, index) => (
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

            {/* DESCRIPTION */}
            <div className="bg-[#16171d] p-8 rounded-[2rem] border border-white/5 mt-8 space-y-6">
              <h2 className="text-xl font-black italic uppercase flex items-center gap-2">
                <Fingerprint className="text-cyan-400" />
                Đặc điểm nổi bật
              </h2>

              <p className="text-gray-400 leading-relaxed">
                {product.description}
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

          {/* RIGHT */}
          <div className="lg:col-span-5">
            <div className="sticky top-28 space-y-6">
              <div className="bg-[#16171d] rounded-[2.5rem] p-8 border border-cyan-500/20 shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/10 blur-[60px] rounded-full -mr-16 -mt-16" />

                <div className="relative space-y-6">
                  {/* HEADER */}
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="text-[10px] bg-white/5 px-3 py-1 rounded-full text-gray-400 font-black uppercase tracking-widest border border-white/10">
                        Mã số: {product.ms}
                      </span>

                      <h1 className="text-3xl font-black italic mt-4 uppercase tracking-tighter">
                        {product.title}
                      </h1>
                    </div>

                    <div className="bg-cyan-500/10 p-3 rounded-2xl border border-cyan-500/20">
                      <ShieldCheck className="text-cyan-400" size={24} />
                    </div>
                  </div>

                  <div className="h-px bg-white/5 w-full" />

                  {/* INFO */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <p className="text-[10px] text-gray-500 font-black uppercase">
                        Rank hiện tại
                      </p>

                      <div className="flex items-center gap-2 text-white font-bold">
                        <Trophy size={16} className="text-yellow-500" />

                        {product.rank_level || "N/A"}
                      </div>
                    </div>

                    <div className="space-y-1">
                      <p className="text-[10px] text-gray-500 font-black uppercase">
                        Trạng thái
                      </p>

                      <div
                        className={`font-bold ${
                          product.status === "available"
                            ? "text-green-500"
                            : "text-red-500"
                        }`}
                      >
                        {product.status === "available" ? "Còn hàng" : "Đã bán"}
                      </div>
                    </div>

                    <div className="space-y-1">
                      <p className="text-[10px] text-gray-500 font-black uppercase">
                        Trang phục
                      </p>

                      <div className="flex items-center gap-2 text-white font-bold">
                        <ImageIcon size={16} className="text-purple-500" />
                        {product.skin_count} skins
                      </div>
                    </div>

                    <div className="space-y-1">
                      <p className="text-[10px] text-gray-500 font-black uppercase">
                        Bảo hành
                      </p>

                      <div className="flex items-center gap-2 text-white font-bold">
                        <Zap size={16} className="text-orange-500" />
                        Trọn đời
                      </div>
                    </div>
                  </div>

                  <div className="h-px bg-white/5 w-full" />

                  {/* PRICE */}
                  <div className="space-y-4">
                    <div className="flex items-end justify-between">
                      <span className="text-4xl font-black text-white tracking-tighter italic">
                        {formatPrice(product.price)}
                      </span>

                      <span className="text-[10px] bg-green-500/10 text-green-500 px-3 py-1 rounded-lg font-black border border-green-500/20 uppercase">
                        Chính hãng
                      </span>
                    </div>

                    <Link
                      href={`/shop-acc/${product.ms}/checkout`}
                      className="w-full py-5 bg-cyan-400 text-black font-black rounded-2xl hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-3 uppercase text-lg"
                    >
                      <ShoppingCart size={22} />
                      Mua tài khoản ngay
                    </Link>

                    <button className="w-full py-4 bg-white/5 text-white font-bold rounded-2xl hover:bg-white/10 transition-all border border-white/5 uppercase text-xs">
                      Thêm vào yêu thích
                    </button>
                  </div>

                  {/* NOTE */}
                  <div className="bg-black/40 p-4 rounded-2xl border border-white/5 space-y-3">
                    <div className="flex items-center gap-2 text-[10px] font-bold text-gray-400">
                      <AlertCircle size={14} className="text-yellow-500" />
                      LƯU Ý KHI MUA HÀNG
                    </div>

                    <p className="text-[10px] text-gray-500 leading-relaxed">
                      Tài khoản sẽ được gửi trực tiếp vào lịch sử mua hàng ngay
                      sau khi thanh toán thành công.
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
