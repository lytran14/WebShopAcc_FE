"use client";

import React, { useState, useEffect } from "react";
import {
  CreditCard,
  Wallet,
  QrCode,
  AlertCircle,
  CheckCircle2,
} from "lucide-react";
import axios from "axios";

interface User {
  id: string;
  username: string;
}

export default function NapTienPage() {
  const [amount, setAmount] = useState<number>(50000);
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState(1); // 1: Nhập tiền, 2: Hiện QR
  const [user, setUser] = useState<User | null>(() => {
    if (typeof window === "undefined") return null;
    const stored = localStorage.getItem("user");
    return stored ? JSON.parse(stored) : null;
  });

  const handleCreateTopup = async () => {
    if (!user) return alert("Vui lòng đăng nhập");
    setLoading(true);
    try {
      await axios.post("http://localhost:5000/api/topup", {
        user_id: user.id,
        amount: amount,
        payment_method: "MOMO/ATM",
      });
      setStep(2);
    } catch (err) {
      alert("Không thể tạo lệnh nạp");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0a0c] text-white pt-28 pb-20 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-black italic uppercase mb-8 border-l-4 border-cyan-400 pl-4">
          Nạp Tiền <span className="text-cyan-400">Tài Khoản</span>
        </h1>

        <div className="grid md:grid-cols-2 gap-8">
          {/* CỘT TRÁI: NHẬP TIỀN */}
          <div className="space-y-6">
            <div className="bg-[#16171d] border border-white/5 p-6 rounded-3xl">
              <label className="text-xs font-bold text-gray-500 uppercase mb-4 block">
                Chọn số tiền nạp
              </label>
              <div className="grid grid-cols-3 gap-3 mb-6">
                {[50000, 100000, 200000, 500000, 1000000, 2000000].map(
                  (val) => (
                    <button
                      key={val}
                      onClick={() => setAmount(val)}
                      className={`py-3 rounded-xl font-bold text-sm transition-all ${
                        amount === val
                          ? "bg-cyan-400 text-black shadow-[0_0_15px_rgba(34,211,238,0.3)]"
                          : "bg-white/5 hover:bg-white/10"
                      }`}
                    >
                      {val / 1000}K
                    </button>
                  ),
                )}
              </div>

              <input
                type="number"
                value={amount}
                onChange={(e) => setAmount(Number(e.target.value))}
                className="w-full bg-black/40 border border-white/10 rounded-xl py-4 px-6 outline-none focus:border-cyan-400 transition mb-6"
                placeholder="Nhập số tiền khác..."
              />

              <button
                onClick={handleCreateTopup}
                disabled={loading || amount < 10000}
                className="w-full py-4 bg-cyan-400 text-black font-black rounded-xl uppercase hover:scale-[1.02] transition-all disabled:opacity-50"
              >
                {loading ? "Đang xử lý..." : "Tiếp tục thanh toán"}
              </button>
            </div>

            <div className="bg-yellow-500/5 border border-yellow-500/20 p-5 rounded-2xl flex gap-4">
              <AlertCircle className="text-yellow-500 shrink-0" />
              <p className="text-sm text-gray-400">
                Tiền sẽ được cộng tự động sau 1-5 phút. Nếu quá lâu không nhận
                được tiền, vui lòng liên hệ Admin.
              </p>
            </div>
          </div>

          {/* CỘT PHẢI: THÔNG TIN CHUYỂN KHOẢN */}
          <div className="bg-[#16171d] border border-cyan-400/20 p-8 rounded-[2.5rem] relative overflow-hidden">
            {step === 1 ? (
              <div className="h-full flex flex-col items-center justify-center text-center space-y-4 opacity-50">
                <Wallet size={64} className="text-gray-600" />
                <p className="font-bold text-gray-500">
                  Vui lòng nhập số tiền để xem thông tin chuyển khoản
                </p>
              </div>
            ) : (
              <div className="relative z-10">
                <div className="flex items-center gap-2 text-cyan-400 font-bold mb-6">
                  <QrCode size={20} /> QUÉT MÃ THANH TOÁN
                </div>

                {/* QR CODE GIẢ LẬP */}
                <div className="bg-white p-4 rounded-2xl w-48 h-48 mx-auto mb-6">
                  <img
                    src={`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=ChuyenKhoanNapTienUser${user?.id}`}
                    alt="QR"
                    className="w-full h-full"
                  />
                </div>

                <div className="space-y-4 text-sm">
                  <div className="flex justify-between border-b border-white/5 pb-2">
                    <span className="text-gray-500">Ngân hàng</span>
                    <span className="font-bold">MB BANK (Quân Đội)</span>
                  </div>
                  <div className="flex justify-between border-b border-white/5 pb-2">
                    <span className="text-gray-500">Số tài khoản</span>
                    <span className="font-bold text-cyan-400">0987654321</span>
                  </div>
                  <div className="flex justify-between border-b border-white/5 pb-2">
                    <span className="text-gray-500">Chủ tài khoản</span>
                    <span className="font-bold">NGUYEN VAN ADMIN</span>
                  </div>
                  <div className="p-4 bg-cyan-400/10 rounded-xl border border-cyan-400/20 mt-4">
                    <p className="text-[10px] uppercase text-cyan-400 font-black mb-1">
                      Nội dung chuyển khoản
                    </p>
                    <p className="text-lg font-black tracking-widest text-white">
                      NAP {user?.username}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
