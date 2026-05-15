"use client";

import React, { useState, useMemo } from "react";
import {
  Zap,
  History,
  Diamond,
  CheckCircle2,
  Plus,
  Minus,
  User,
  ShoppingCart,
  TrendingUp,
  AlertCircle,
  RefreshCcw,
  XCircle,
  Clock3,
} from "lucide-react";

interface Package {
  id: number;
  name: string;
  diamonds: string;
  discount: string;
  originalPrice: string;
  finalPrice: string;
  isHot?: boolean;
}

interface HistoryItem {
  id: number;
  player: string;
  pack: string;
  price: string;
  time: string;
  status: "Thành công" | "Chờ xử lý" | "Huỷ";
}

const PACKAGES: Package[] = [
  {
    id: 1,
    name: "20.000 VND",
    diamonds: "113",
    discount: "10%",
    originalPrice: "20.000đ",
    finalPrice: "18.000đ",
  },
  {
    id: 2,
    name: "50.000 VND",
    diamonds: "283",
    discount: "16%",
    originalPrice: "50.000đ",
    finalPrice: "47.000đ",
  },
  {
    id: 3,
    name: "100.000 VND",
    diamonds: "566",
    discount: "16%",
    originalPrice: "100.000đ",
    finalPrice: "93.000đ",
  },
  {
    id: 4,
    name: "200.000 VND",
    diamonds: "1132",
    discount: "16%",
    originalPrice: "200.000đ",
    finalPrice: "186.000đ",
  },
  {
    id: 5,
    name: "500.000 VND",
    diamonds: "2830",
    discount: "16%",
    originalPrice: "500.000đ",
    finalPrice: "464.000đ",
    isHot: true,
  },
  {
    id: 6,
    name: "THẺ TUẦN",
    diamonds: "450",
    discount: "15%",
    originalPrice: "50.000đ",
    finalPrice: "46.500đ",
  },
  {
    id: 7,
    name: "THẺ THÁNG",
    diamonds: "2600",
    discount: "15%",
    originalPrice: "220.000đ",
    finalPrice: "204.000đ",
  },
];

const INITIAL_HISTORY: HistoryItem[] = [
  {
    id: 1,
    player: "ID 128552345",
    pack: "235 💎",
    price: "47.000đ",
    time: "2 phút trước",
    status: "Thành công",
  },
  {
    id: 2,
    player: "ID 992452712",
    pack: "Thẻ Tháng",
    price: "204.000đ",
    time: "5 phút trước",
    status: "Huỷ",
  },
  {
    id: 3,
    player: "ID 44125588",
    pack: "980 💎",
    price: "186.000đ",
    time: "12 phút trước",
    status: "Chờ xử lý",
  },
];

export default function TopUpForm() {
  const [selectedPack, setSelectedPack] = useState<Package | null>(null);
  const [playerID, setPlayerID] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [history, setHistory] = useState(INITIAL_HISTORY);
  const [refreshing, setRefreshing] = useState(false);

  const { totalAmount, totalDiamonds } = useMemo(() => {
    if (!selectedPack) return { totalAmount: 0, totalDiamonds: 0 };

    const price = parseInt(selectedPack.finalPrice.replace(/\D/g, ""));
    const dmnds = parseInt(selectedPack.diamonds.replace(/\D/g, ""));

    return {
      totalAmount: price * quantity,
      totalDiamonds: dmnds * quantity,
    };
  }, [selectedPack, quantity]);

  const handleSelectPack = (pack: Package) => {
    setSelectedPack(pack);
    if (quantity < 1) setQuantity(1);
  };

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat("vi-VN").format(val) + "đ";
  };

  // Nút làm mới lịch sử
  const handleRefreshHistory = () => {
    setRefreshing(true);

    setTimeout(() => {
      setHistory((prev) => [...prev]);
      setRefreshing(false);
    }, 1200);
  };

  const getStatusStyle = (status: HistoryItem["status"]) => {
    switch (status) {
      case "Thành công":
        return {
          className:
            "bg-green-500/10 text-green-500 border border-green-500/20",
          icon: <CheckCircle2 size={10} />,
        };

      case "Chờ xử lý":
        return {
          className:
            "bg-yellow-500/10 text-yellow-400 border border-yellow-500/20",
          icon: <Clock3 size={10} />,
        };

      case "Huỷ":
        return {
          className: "bg-red-500/10 text-red-500 border border-red-500/20",
          icon: <XCircle size={10} />,
        };

      default:
        return {
          className: "bg-white/10 text-white border border-white/10",
          icon: null,
        };
    }
  };

  return (
    <div className="max-w-6xl mx-auto p-4 space-y-8 animate-in fade-in duration-500">
      <div className="grid lg:grid-cols-12 gap-8">
        {/* CỘT TRÁI */}
        <div className="lg:col-span-8 space-y-6">
          {/* ID */}
          <div className="bg-[#1a1b23] border border-white/5 rounded-2xl p-6 shadow-2xl">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 rounded-lg bg-cyan-500/20 flex items-center justify-center text-cyan-400">
                <User size={18} />
              </div>

              <h2 className="text-xl font-bold text-white tracking-tight">
                NHẬP ID NHÂN VẬT
              </h2>
            </div>

            <div className="relative group">
              <input
                type="text"
                value={playerID}
                onChange={(e) => setPlayerID(e.target.value)}
                placeholder="Nhập ID (Ví dụ: 18239420)..."
                className="w-full bg-black/40 border-2 border-white/5 rounded-xl py-4 px-5 text-lg outline-none focus:border-cyan-500/50 transition-all placeholder:text-gray-600"
              />

              <div className="absolute right-4 top-1/2 -translate-y-1/2 flex items-center gap-2 text-xs text-gray-500">
                <AlertCircle size={14} />
                <span>Kiểm tra kỹ ID</span>
              </div>
            </div>
          </div>

          {/* GÓI NẠP */}
          <div className="bg-[#1a1b23] border border-white/5 rounded-2xl overflow-hidden shadow-2xl">
            <div className="p-6 border-b border-white/5 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-yellow-500/20 flex items-center justify-center text-yellow-400">
                  <TrendingUp size={18} />
                </div>

                <h2 className="text-xl font-bold text-white tracking-tight">
                  CHỌN GÓI KIM CƯƠNG
                </h2>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="text-[11px] uppercase text-gray-500 bg-black/20 font-black">
                    <th className="px-6 py-4 text-left">Sản phẩm</th>
                    <th className="px-6 py-4 text-center">Kim Cương</th>
                    <th className="px-6 py-4 text-right">Đơn giá</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-white/5">
                  {PACKAGES.map((pack) => (
                    <tr
                      key={pack.id}
                      onClick={() => handleSelectPack(pack)}
                      className={`group cursor-pointer transition-all hover:bg-white/[0.02] ${
                        selectedPack?.id === pack.id ? "bg-cyan-500/10" : ""
                      }`}
                    >
                      <td className="px-6 py-5">
                        <div className="flex items-center gap-3">
                          <div
                            className={`w-2 h-2 rounded-full transition-all ${
                              selectedPack?.id === pack.id
                                ? "bg-cyan-400 shadow-[0_0_8px_#22d3ee]"
                                : "bg-white/10"
                            }`}
                          />

                          <span className="font-bold text-gray-200 group-hover:text-white">
                            {pack.name}
                          </span>

                          {pack.isHot && (
                            <span className="text-[9px] bg-red-600 px-1.5 py-0.5 rounded-full font-black animate-pulse text-white uppercase">
                              Hot
                            </span>
                          )}
                        </div>
                      </td>

                      <td className="px-6 py-5 text-center">
                        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/5 text-cyan-400 font-black italic border border-cyan-500/10">
                          <Diamond size={14} className="fill-cyan-400" />
                          {pack.diamonds}
                        </div>
                      </td>

                      <td className="px-6 py-5 text-right">
                        <div className="text-[10px] text-gray-500 line-through leading-none mb-1">
                          {pack.originalPrice}
                        </div>

                        <div className="text-lg font-black text-white group-hover:text-cyan-400 transition-colors">
                          {pack.finalPrice}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* CỘT PHẢI */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-gradient-to-b from-[#1e293b] to-[#0f172a] border border-cyan-500/20 rounded-2xl p-6 sticky top-6 shadow-2xl overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/10 blur-[60px] rounded-full -mr-16 -mt-16" />

            <div className="relative">
              <h3 className="text-lg font-black italic flex items-center gap-2 text-white mb-6 uppercase tracking-tighter">
                <ShoppingCart className="text-cyan-400" size={20} />
                Chi tiết đơn hàng
              </h3>

              <div className="space-y-4 mb-8">
                <div className="flex justify-between items-center text-sm">
                  <span className="text-gray-400 font-medium">Nhân vật:</span>

                  <span className="text-white font-bold">
                    {playerID || "Chưa nhập"}
                  </span>
                </div>

                <div className="flex justify-between items-center text-sm">
                  <span className="text-gray-400 font-medium">Gói nạp:</span>

                  <span className="text-cyan-400 font-bold">
                    {selectedPack?.name || "---"}
                  </span>
                </div>

                {/* SỐ LƯỢNG */}
                <div className="pt-2">
                  <label className="text-[10px] text-gray-500 font-black uppercase mb-2 block">
                    Số lượng gói
                  </label>

                  <div className="flex items-center justify-between bg-black/40 border border-white/10 rounded-xl p-1.5">
                    <button
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      className="w-10 h-10 flex items-center justify-center rounded-lg bg-white/5 hover:bg-white/10 transition-colors text-white active:scale-90"
                    >
                      <Minus size={16} />
                    </button>

                    <span className="text-xl font-black text-white">
                      {quantity}
                    </span>

                    <button
                      onClick={() => setQuantity((q) => Math.min(99, q + 1))}
                      className="w-10 h-10 flex items-center justify-center rounded-lg bg-white/5 hover:bg-white/10 transition-colors text-white active:scale-90"
                    >
                      <Plus size={16} />
                    </button>
                  </div>
                </div>

                <div className="h-px bg-white/5 my-4" />

                <div className="flex flex-col items-end gap-1">
                  <span className="text-[10px] text-gray-400 font-bold uppercase">
                    Tổng kim cương nhận:
                  </span>

                  <span className="text-xl font-black text-white italic flex items-center gap-2">
                    {totalDiamonds.toLocaleString()}

                    <Diamond
                      size={18}
                      className="fill-cyan-400 text-cyan-400"
                    />
                  </span>
                </div>

                <div className="flex flex-col items-end gap-1 pt-2">
                  <span className="text-[10px] text-cyan-500 font-black uppercase">
                    Tổng tiền thanh toán:
                  </span>

                  <span className="text-4xl font-black text-white tracking-tighter drop-shadow-[0_0_15px_rgba(34,211,238,0.3)]">
                    {formatCurrency(totalAmount)}
                  </span>
                </div>
              </div>

              <button
                disabled={!selectedPack || !playerID}
                className="group relative w-full py-4 bg-cyan-500 text-black font-black rounded-xl overflow-hidden transition-all hover:scale-[1.02] active:scale-95 disabled:opacity-20 disabled:grayscale disabled:cursor-not-allowed shadow-[0_0_20px_rgba(6,182,212,0.4)]"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]" />

                <span className="relative flex items-center justify-center gap-2 text-lg uppercase">
                  <Zap size={20} fill="currentColor" />
                  Nạp ngay
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* LỊCH SỬ */}
      <div className="bg-[#1a1b23] border border-white/5 rounded-2xl overflow-hidden shadow-2xl">
        <div className="p-4 bg-black/20 border-b border-white/5 flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs font-black uppercase text-gray-400">
            <History size={16} className="text-cyan-500" />
            Lịch sử giao dịch
          </div>

          <div className="flex items-center gap-3">
            {/* NÚT LÀM MỚI */}
            <button
              onClick={handleRefreshHistory}
              className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-500/20 text-cyan-400 text-[11px] font-bold uppercase transition-all active:scale-95"
            >
              <RefreshCcw
                size={12}
                className={refreshing ? "animate-spin" : ""}
              />

              {refreshing ? "Đang tải..." : "Làm mới"}
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="text-[11px] uppercase text-gray-500 bg-black/20 font-black">
                <th className="p-4">Người chơi</th>
                <th className="p-4">Gói nạp</th>
                <th className="p-4">Giá tiền</th>
                <th className="p-4">Thời gian</th>
                <th className="p-4 text-right">Trạng thái</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-white/5">
              {history.map((item) => {
                const statusStyle = getStatusStyle(item.status);

                return (
                  <tr key={item.id} className="hover:bg-white/[0.01]">
                    <td className="p-4 font-medium text-gray-400">
                      {item.player}
                    </td>

                    <td className="p-4 text-cyan-400 font-bold">{item.pack}</td>

                    <td className="p-4">
                      <span className="font-black text-white">
                        {item.price}
                      </span>
                    </td>

                    <td className="p-4 text-gray-600 text-xs">{item.time}</td>

                    <td className="p-4 text-right">
                      <span
                        className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-[10px] font-bold uppercase ${statusStyle.className}`}
                      >
                        {statusStyle.icon}
                        {item.status}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      <style jsx>{`
        @keyframes shimmer {
          100% {
            transform: translateX(100%);
          }
        }
      `}</style>
    </div>
  );
}
