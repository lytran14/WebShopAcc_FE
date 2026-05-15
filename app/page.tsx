"use client";

import React, { useState, useEffect } from "react";
import axios from "axios";
import Link from "next/link";

import Navbar from "@/components/Navbar";

interface Product {
  id: string;
  ms: string;
  title: string;
  image_url?: string;
  rank_level?: string;
  skin_count?: number;
  price: number;
}

export default function FFShopHome() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  const [user, setUser] = useState(() => {
    if (typeof window === "undefined") return null;

    const storedUser = localStorage.getItem("user");

    return storedUser ? JSON.parse(storedUser) : null;
  });

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await axios.get("http://localhost:5000/api/products");

        setProducts(response.data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("user");
    window.location.reload();
  };

  return (
    <div className="min-h-screen bg-[#0a0a0c] text-white">
      {/* NAVBAR */}
      {/* <Navbar user={user} onLogout={handleLogout} /> */}

      {/* PAGE CONTENT */}
      <main className="pt-28 pb-20 max-w-7xl mx-auto px-4">
        {/* HERO */}
        <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-cyan-400/20 via-transparent to-transparent border border-white/10 p-8 md:p-16 mb-12">
          <div className="relative z-10 md:w-3/5">
            <div className="inline-block px-4 py-1 rounded-full bg-cyan-400/10 border border-cyan-400/30 text-cyan-400 text-xs font-bold mb-6">
              🔥 HỆ THỐNG GIAO DỊCH TỰ ĐỘNG 24/7
            </div>

            <h2 className="text-4xl md:text-6xl font-black leading-tight mb-6 uppercase">
              Sở hữu <span className="text-cyan-400 italic">Acc VIP</span>
              <br />
              chinh phục huyền thoại
            </h2>

            <div className="flex gap-4">
              <button className="px-8 py-4 bg-cyan-400 text-black rounded-xl font-black text-lg hover:scale-105 transition">
                MUA ACC NGAY
              </button>
            </div>
          </div>
        </section>

        {/* PRODUCTS */}
        <section>
          <div className="flex justify-between items-end mb-8 border-l-4 border-cyan-400 pl-4">
            <div>
              <h3 className="text-3xl font-black italic uppercase">
                Danh mục Acc VIP
              </h3>

              <p className="text-gray-500 text-sm">
                Hiển thị các tài khoản đang sẵn có
              </p>
            </div>
          </div>

          {loading ? (
            <div className="text-center py-20 text-gray-500">Đang tải...</div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {products.map((item) => (
                <div
                  key={item.id}
                  className="group bg-[#16171d]/80 border border-white/5 rounded-2xl overflow-hidden hover:border-cyan-400/50 transition-all duration-300"
                >
                  {/* IMAGE */}
                  <div className="relative h-44 bg-gray-900 overflow-hidden">
                    <img
                      src={
                        item.image_url ||
                        `https://picsum.photos/seed/${item.ms}/400/300`
                      }
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition duration-500 opacity-80"
                    />

                    <div className="absolute top-2 left-2 bg-black/60 backdrop-blur-md text-[10px] px-2 py-1 rounded font-bold border border-white/10">
                      MÃ SỐ: {item.ms}
                    </div>
                  </div>

                  {/* CONTENT */}
                  <div className="p-4">
                    <h4 className="font-bold text-base mb-2 line-clamp-1 uppercase italic">
                      {item.title}
                    </h4>

                    <div className="grid grid-cols-2 gap-2 text-[10px] text-gray-400 mb-4 uppercase font-bold">
                      <div className="bg-black/40 p-2 rounded border border-white/5">
                        Rank:{" "}
                        <span className="text-white">
                          {item.rank_level || "N/A"}
                        </span>
                      </div>

                      <div className="bg-black/40 p-2 rounded border border-white/5">
                        Skin:{" "}
                        <span className="text-white">
                          {item.skin_count || 0}+
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between mt-4">
                      <p className="text-xl font-black text-cyan-400">
                        {Number(item.price).toLocaleString()}đ
                      </p>

                      <Link
                        href={`/shop-acc/${item.ms}`}
                        className="bg-cyan-400/10 text-cyan-400 border border-cyan-400/20 hover:bg-cyan-400 hover:text-black px-4 py-2 rounded-lg transition font-bold"
                      >
                        Xem
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
