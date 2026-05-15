"use client";

import React, { useEffect, useState } from "react";

import {
  ShieldCheck,
  AlertTriangle,
  ChevronLeft,
  Receipt,
  CheckCircle2,
  Loader2,
} from "lucide-react";

import Link from "next/link";
import axios from "axios";

interface Product {
  id: number;
  ms: string;
  title: string;
  price: number;
  rank_level: string;
  skin_count: number;
  image_url?: string;
}
interface PageProps {
  params: Promise<{ id: string }>;
}
export default function CheckoutPage({ params }: PageProps) {
  const [product, setProduct] = useState<Product | null>(null);

  const [loading, setLoading] = useState(true);

  const [buying, setBuying] = useState(false);

  const [success, setSuccess] = useState(false);

  const [orderCode, setOrderCode] = useState("");

  const [message, setMessage] = useState("");

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const resolved = await params;
        const id = resolved?.id;

        const response = await axios.get(
          `http://localhost:5000/api/products/${id}`,
        );

        setProduct(response.data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [params]);

  const formatPrice = (num: number) => {
    return new Intl.NumberFormat("vi-VN").format(num) + "đ";
  };

  const handleBuy = async () => {
    try {
      setBuying(true);

      const user = JSON.parse(localStorage.getItem("user") || "{}");

      if (!user?.id) {
        alert("Vui lòng đăng nhập!");
        return;
      }

      const response = await axios.post("http://localhost:5000/api/buy", {
        user_id: user.id,
        product_id: product?.id,
      });
      // Cập nhật lại số dư mới cho User ở local (để Header hiển thị đúng tiền ngay lập tức)
      if (product) {
        const updatedUser = { ...user, balance: user.balance - product.price };
        localStorage.setItem("user", JSON.stringify(updatedUser));
      }
      setSuccess(true);

      setOrderCode(response.data.order_code);

      setMessage(response.data.note);
    } catch (error: unknown) {
      const message =
        axios.isAxiosError(error) && error.response?.data?.message
          ? String(error.response.data.message)
          : "Mua thất bại";

      alert(message);
    } finally {
      setBuying(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0a0a0c] flex items-center justify-center text-gray-500">
        Đang tải đơn hàng...
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-[#0a0a0c] flex items-center justify-center text-red-500">
        Không tìm thấy sản phẩm
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0a0a0c] text-white pt-28 pb-20 px-4 md:px-8">
      <div className="max-w-6xl mx-auto">
        {/* SUCCESS */}
        {success ? (
          <div className="max-w-2xl mx-auto">
            <div className="bg-[#16171d] border border-green-500/20 rounded-[2.5rem] p-10 text-center relative overflow-hidden">
              <div className="absolute top-0 right-0 w-72 h-72 bg-green-500/10 blur-[120px] rounded-full" />

              <div className="relative z-10">
                <div className="w-28 h-28 rounded-full bg-green-500/10 border border-green-500/20 flex items-center justify-center mx-auto mb-8">
                  <CheckCircle2 className="text-green-500" size={52} />
                </div>

                <p className="text-green-500 text-xs uppercase tracking-[0.3em] font-black mb-4">
                  Thanh toán thành công
                </p>

                <h1 className="text-5xl font-black italic uppercase">
                  Mua acc thành công
                </h1>

                <p className="text-gray-500 mt-6 leading-relaxed">
                  Hệ thống đã ghi nhận giao dịch của bạn. Vui lòng gửi mã hóa
                  đơn bên dưới qua Zalo để nhận tài khoản.
                </p>

                {/* ORDER */}
                <div className="mt-10 bg-black/40 border border-white/5 rounded-3xl p-8">
                  <p className="text-gray-500 text-xs uppercase font-black tracking-widest">
                    Mã hóa đơn
                  </p>

                  <h2 className="text-4xl font-black text-cyan-400 tracking-widest mt-4">
                    {orderCode}
                  </h2>

                  <p className="text-sm text-gray-500 mt-6">{message}</p>
                </div>

                {/* BUTTONS */}
                <div className="grid md:grid-cols-2 gap-4 mt-10">
                  <Link
                    href="/history"
                    className="py-5 rounded-2xl bg-cyan-500 text-black font-black uppercase hover:scale-[1.02] transition-all"
                  >
                    Lịch sử mua hàng
                  </Link>

                  <Link
                    href="/shop-acc"
                    className="py-5 rounded-2xl border border-white/10 bg-white/5 hover:bg-white/10 transition-all font-black uppercase"
                  >
                    Tiếp tục mua
                  </Link>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="grid lg:grid-cols-12 gap-8">
            {/* LEFT */}
            <div className="lg:col-span-7">
              <div className="bg-[#16171d] border border-white/5 rounded-[2rem] overflow-hidden">
                {/* IMAGE */}
                <div className="relative aspect-video overflow-hidden">
                  <img
                    src={product.image_url || "https://picsum.photos/800/500"}
                    alt={product.title}
                    className="w-full h-full object-cover"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#16171d] to-transparent" />

                  <div className="absolute top-5 left-5 bg-black/70 backdrop-blur-md px-4 py-2 rounded-xl border border-white/10">
                    <span className="text-[10px] font-black text-cyan-400 uppercase tracking-widest">
                      #{product.ms}
                    </span>
                  </div>
                </div>

                {/* CONTENT */}
                <div className="p-8 space-y-8">
                  <div>
                    <p className="text-cyan-400 text-xs uppercase tracking-[0.3em] font-black mb-3">
                      Xác nhận đơn hàng
                    </p>

                    <h1 className="text-4xl font-black italic uppercase">
                      {product.title}
                    </h1>

                    <p className="text-gray-500 mt-4">
                      Kiểm tra thông tin sản phẩm trước khi thanh toán.
                    </p>
                  </div>

                  {/* INFO */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-black/30 border border-white/5 rounded-2xl p-5">
                      <p className="text-[10px] text-gray-500 uppercase font-black">
                        Rank hiện tại
                      </p>

                      <p className="mt-3 text-lg font-bold">
                        {product.rank_level}
                      </p>
                    </div>

                    <div className="bg-black/30 border border-white/5 rounded-2xl p-5">
                      <p className="text-[10px] text-gray-500 uppercase font-black">
                        Skin sở hữu
                      </p>

                      <p className="mt-3 text-lg font-bold">
                        {product.skin_count}
                      </p>
                    </div>
                  </div>

                  {/* ALERT */}
                  <div className="bg-yellow-500/5 border border-yellow-500/20 rounded-2xl p-5">
                    <div className="flex items-center gap-2 text-yellow-500 text-xs font-black uppercase mb-3">
                      <AlertTriangle size={16} />
                      Lưu ý
                    </div>

                    <p className="text-sm text-gray-500 leading-relaxed">
                      Sau khi mua thành công, tài khoản sẽ không thể hoàn tiền.
                      Vui lòng đổi toàn bộ thông tin bảo mật sau khi nhận acc.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT */}
            <div className="lg:col-span-5">
              <div className="sticky top-28">
                <div className="bg-[#16171d] border border-cyan-500/20 rounded-[2rem] p-8 relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-52 h-52 bg-cyan-500/10 blur-[100px] rounded-full" />

                  <div className="relative z-10 space-y-8">
                    {/* TOP */}
                    <div>
                      <div className="flex items-center gap-2 text-cyan-400 text-xs uppercase tracking-[0.3em] font-black mb-4">
                        <Receipt size={16} />
                        Thanh toán
                      </div>

                      <h2 className="text-5xl font-black italic">
                        {formatPrice(Number(product.price))}
                      </h2>
                    </div>

                    {/* DETAIL */}
                    <div className="space-y-5">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-500">Sản phẩm</span>

                        <span className="font-bold">1 Account</span>
                      </div>

                      <div className="flex justify-between text-sm">
                        <span className="text-gray-500">Mã số</span>

                        <span className="font-bold text-cyan-400">
                          #{product.ms}
                        </span>
                      </div>

                      <div className="flex justify-between text-sm">
                        <span className="text-gray-500">Phí giao dịch</span>

                        <span className="font-bold">0đ</span>
                      </div>

                      <div className="h-px bg-white/5" />

                      <div className="flex justify-between items-center">
                        <span className="text-xl font-black uppercase">
                          Tổng cộng
                        </span>

                        <span className="text-3xl font-black text-cyan-400 italic">
                          {formatPrice(Number(product.price))}
                        </span>
                      </div>
                    </div>

                    {/* BUY */}
                    <button
                      onClick={handleBuy}
                      disabled={buying}
                      className="w-full py-5 rounded-2xl bg-cyan-500 text-black font-black uppercase text-lg hover:scale-[1.02] active:scale-95 transition-all shadow-xl shadow-cyan-500/20 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3"
                    >
                      {buying ? (
                        <>
                          <Loader2 className="animate-spin" size={22} />
                          Đang xử lý...
                        </>
                      ) : (
                        "Xác nhận thanh toán"
                      )}
                    </button>

                    {/* SECURITY */}
                    <div className="flex items-center justify-center gap-2 text-green-500 text-xs font-bold uppercase">
                      <ShieldCheck size={16} />
                      Bảo mật giao dịch tuyệt đối
                    </div>

                    {/* BACK */}
                    <Link
                      href={`/shop-acc/${product.ms}`}
                      className="flex items-center justify-center gap-2 text-gray-500 hover:text-cyan-400 transition text-sm font-bold uppercase"
                    >
                      <ChevronLeft size={16} />
                      Quay lại sản phẩm
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
