"use client";

import React, { useEffect, useState } from "react";

import { ChevronRight, Folder, ShieldCheck, Trophy, Star } from "lucide-react";

import Link from "next/link";
import axios from "axios";

interface Category {
  id: number;
  name: string;
  description: string;
}

interface Product {
  id: number;
  ms: string;
  title: string;
  price: number;
  rank_level: string;
  skin_count: number;
  status: string;
  image_url?: string;
}

export default function ShopAccountPage() {
  const [categories, setCategories] = useState<Category[]>([]);

  const [products, setProducts] = useState<Product[]>([]);

  const [selectedCategory, setSelectedCategory] = useState<number | null>(null);

  const [loadingCategories, setLoadingCategories] = useState(true);

  const [loadingProducts, setLoadingProducts] = useState(false);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await axios.get(
          "http://localhost:5000/api/shop-categories",
        );

        setCategories(response.data);
      } catch (error) {
        console.error("Lỗi lấy danh mục:", error);
      } finally {
        setLoadingCategories(false);
      }
    };

    fetchCategories();
  }, []);

  const handleShowAccounts = async (categoryId: number) => {
    try {
      setSelectedCategory(categoryId);

      setLoadingProducts(true);

      const response = await axios.get(
        `http://localhost:5000/api/shop-accounts-by-category/${categoryId}`,
      );

      setProducts(response.data);
    } catch (error) {
      console.error("Lỗi lấy acc:", error);
    } finally {
      setLoadingProducts(false);
    }
  };

  const formatPrice = (num: number) => {
    return new Intl.NumberFormat("vi-VN").format(num) + "đ";
  };

  return (
    <div className="min-h-screen bg-[#0a0a0c] text-white pt-28 pb-20 px-4 md:px-8">
      <div className="max-w-7xl mx-auto space-y-10">
        {/* HEADER */}
        <div className="relative overflow-hidden rounded-[2.5rem] bg-[#16171d] border border-white/5 p-10">
          <div className="absolute top-0 right-0 w-72 h-72 bg-cyan-500/10 blur-[120px] rounded-full" />

          <div className="relative z-10">
            <p className="text-cyan-400 uppercase tracking-[0.3em] text-xs font-black mb-4">
              Free Fire Marketplace
            </p>

            <h1 className="text-5xl font-black italic uppercase tracking-tighter">
              Danh mục <span className="text-cyan-400">tài khoản</span>
            </h1>

            <p className="text-gray-500 mt-4 max-w-2xl">
              Chọn danh mục để xem toàn bộ tài khoản chưa bán trong hệ thống.
            </p>
          </div>
        </div>

        {/* CATEGORY LIST */}
        {loadingCategories ? (
          <div className="text-center py-20 text-gray-500 animate-pulse">
            Đang tải danh mục...
          </div>
        ) : (
          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
            {categories.map((category) => (
              <div
                key={category.id}
                className={`relative overflow-hidden rounded-[2rem] border transition-all duration-300 p-8 group ${
                  selectedCategory === category.id
                    ? "border-cyan-500 bg-cyan-500/5"
                    : "border-white/5 bg-[#16171d] hover:border-cyan-500/30"
                }`}
              >
                <div className="absolute top-0 right-0 w-40 h-40 bg-cyan-500/10 blur-[90px] rounded-full opacity-0 group-hover:opacity-100 transition-all" />

                <div className="relative z-10">
                  <div className="w-16 h-16 rounded-2xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center mb-6">
                    <Folder className="text-cyan-400" size={28} />
                  </div>

                  <h2 className="text-2xl font-black uppercase italic">
                    {category.name}
                  </h2>

                  <p className="text-sm text-gray-500 mt-3 leading-relaxed min-h-[60px]">
                    {category.description}
                  </p>

                  <button
                    onClick={() => handleShowAccounts(category.id)}
                    className="mt-6 w-full py-4 rounded-2xl bg-cyan-500 text-black font-black uppercase text-sm hover:scale-[1.02] transition-all flex items-center justify-center gap-2"
                  >
                    Xem tài khoản
                    <ChevronRight size={18} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* PRODUCTS */}
        {selectedCategory && (
          <div className="space-y-8 pt-10">
            <div className="border-l-4 border-cyan-500 pl-5">
              <h2 className="text-4xl font-black italic uppercase">
                Tài khoản đang bán
              </h2>

              <p className="text-gray-500 mt-2">
                Hiển thị toàn bộ acc chưa bán thuộc danh mục đã chọn.
              </p>
            </div>

            {loadingProducts ? (
              <div className="text-center py-20 text-gray-500 animate-pulse">
                Đang tải tài khoản...
              </div>
            ) : (
              <>
                {products.length === 0 ? (
                  <div className="bg-[#16171d] border border-dashed border-white/10 rounded-[2rem] p-20 text-center text-gray-500">
                    Chưa có tài khoản nào.
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {products.map((acc) => (
                      <div
                        key={acc.id}
                        className="group bg-[#16171d] rounded-[2rem] border border-white/5 overflow-hidden hover:border-cyan-500/30 transition-all"
                      >
                        {/* IMAGE */}
                        <div className="relative aspect-[4/3] overflow-hidden">
                          <img
                            src={
                              acc.image_url ||
                              `https://picsum.photos/seed/${acc.ms}/500/300`
                            }
                            alt={acc.title}
                            className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
                          />

                          <div className="absolute inset-0 bg-gradient-to-t from-[#16171d] to-transparent" />

                          <div className="absolute top-4 left-4 bg-black/70 backdrop-blur-md px-3 py-1 rounded-xl border border-white/10">
                            <span className="text-[10px] font-black text-cyan-400 uppercase tracking-widest">
                              #{acc.ms}
                            </span>
                          </div>
                        </div>

                        {/* CONTENT */}
                        <div className="p-5 space-y-5">
                          <div>
                            <h3 className="text-lg font-black italic uppercase line-clamp-1">
                              {acc.title}
                            </h3>
                          </div>

                          <div className="grid grid-cols-2 gap-3">
                            <div className="flex items-center gap-2 bg-white/5 p-2 rounded-xl border border-white/5">
                              <Trophy size={14} className="text-yellow-500" />

                              <span className="text-[11px] font-bold text-gray-300 truncate">
                                {acc.rank_level}
                              </span>
                            </div>

                            <div className="flex items-center gap-2 bg-white/5 p-2 rounded-xl border border-white/5">
                              <Star size={14} className="text-cyan-400" />

                              <span className="text-[11px] font-bold text-gray-300">
                                {acc.skin_count} skins
                              </span>
                            </div>
                          </div>

                          <div className="flex items-end justify-between">
                            <div>
                              <p className="text-xs text-gray-500 font-bold">
                                Giá bán
                              </p>

                              <p className="text-2xl font-black italic">
                                {formatPrice(Number(acc.price))}
                              </p>
                            </div>

                            <Link
                              href={`/shop-acc/${acc.ms}`}
                              className="w-12 h-12 rounded-2xl bg-cyan-500 text-black flex items-center justify-center hover:bg-cyan-400 transition-all"
                            >
                              <ChevronRight size={24} strokeWidth={3} />
                            </Link>
                          </div>

                          <div className="flex items-center gap-2 text-green-500 text-xs font-bold uppercase">
                            <ShieldCheck size={14} />
                            Có thể mua ngay
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
